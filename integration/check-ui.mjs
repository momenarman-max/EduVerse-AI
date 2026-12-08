import assert from 'node:assert/strict';
import {copyFile, readFile, unlink, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const [base = 'http://127.0.0.1:4173', output] = process.argv.slice(2);
const cases = [
  ['energy','SCN-energy-learning','R15','badSpan',['20','20',['20','25']]],
  ['waste','SCN-waste-learning','R24','badMaterial',['15','37.5','25']],
  ['transportation','SCN-city-learning','R04','badTime',['2','4','6']],
  ['healthcare','SCN-city-learning','R10','badUnit',['3','6','9']],
  ['water','SCN-city-learning','R19','badUnit',['8000','16000','24000']],
  ['emergency','SCN-city-learning','R23','badApproval',['APR-DEMO-01','APR-DEMO-01','reject']],
  ['agriculture','SCN-city-learning','R25','badUnit',['30000','60000','90000']],
  ['agriculture','SCN-harvest-market','R25','badSource',['30000','60000','90000']]
];

async function answer(activity, value) {
  const form = activity.locator('form');
  if (await form.locator('select').count()) await form.locator('select').selectOption(value);
  else {
    for (const [i, text] of [value].flat().entries()) await form.locator('input').nth(i).fill(text);
  }
  await form.locator('button').click();
}
async function download(page,button) {
  const pending = page.waitForEvent('download');
  await button.click();
  const file = await pending;
  assert.equal(await file.failure(),null);
  return file.path();
}
async function openDetails(summary) {
  if (await summary.evaluate(node => !node.parentElement.open)) await summary.click();
}
async function trace(page,lab) {
  await openDetails(lab.locator('#partnerTraceTitle'));
  const path = await download(page,lab.locator('#partnerTraceSave'));
  return JSON.parse(await readFile(path,'utf8'));
}

const browser = await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE || undefined});
const report = {base,started_at:new Date().toISOString(),browser:browser.version(),cases:[]};
try {
  for (const [sector,scenario,route,diagnostic,answers] of cases) {
    const ctx = await browser.newContext({viewport:{width:390,height:844}});
    const page = await ctx.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    const row = {sector,scenario,route};
    report.cases.push(row);
    try {
      const url = new URL('/sectors.html',base);
      url.search = new URLSearchParams({sector,scenario,lang:'ar'});
      assert.equal((await page.goto(url.href)).status(),200);
      assert.equal(await page.locator('#scenarioIndex a').count(),8);
      await page.locator('#evidenceToggle').click();
      await page.locator('#evidenceBody[data-state="loaded"]').waitFor();
      assert.ok((await page.locator('.evidence-facts').innerText()).includes('.json'));
      if(sector==='energy'){
        assert.equal(await page.locator('.receipt-path li').count(),3);
        const report = await page.request.get(new URL('/integration/RESULTS-ar.pdf',base).href);
        assert.equal(report.status(),200);
        assert.deepEqual(await report.body(),await readFile(new URL('./RESULTS-ar.pdf',import.meta.url)));
      }
      const full=new URL(await page.locator('#fullLab').getAttribute('href'),url);
      assert.equal(full.searchParams.get('scenario'),scenario);
      const standalone=await ctx.newPage();
      await standalone.goto(full.href);
      assert.equal(await standalone.locator('#scenarioChoice').inputValue(),scenario);
      assert.equal(await standalone.locator('html').getAttribute('lang'),'ar');
      await standalone.close();
      row.case_evidence_and_navigation='passed';
      await page.locator('#reject').click();
      const lab = page.frameLocator('#labFrame'), activity = lab.locator('#activity');
      await lab.locator('#notice[data-hold="true"]').waitFor();
      assert.equal(await activity.isVisible(),false);
      const rejected = await trace(page,lab);
      assert.equal(rejected.diagnostic,diagnostic);
      assert.equal(rejected.status,'rejected');
      row.rejection = diagnostic;
      await lab.locator('#diagnosis button').click();
      await activity.locator('form').waitFor();
      row.recovered = true;
      if(sector==='energy'){
        for(const value of answers) await answer(activity,value);
        await activity.locator('button').filter({hasText:'ED5'}).waitFor();
      }

      // Import the checked-in exchange file through the same control used in class.
      const file = scenario==='SCN-harvest-market'?'agriculture.harvest-market.json':rejected.readings[0].event_type+'.json';
      await page.locator('#files').click();
      await lab.locator('#incoming').setInputFiles(fileURLToPath(new URL('./fixtures/'+file,import.meta.url)));
      await lab.locator('#partnerTraceBody strong').filter({hasText:'ملف مرفوع'}).first().waitFor();
      if(sector==='energy') {
        await activity.locator('form').waitFor();
        row.new_file_after_completed_demo='started at first question';
      }
      await answer(activity,sector==='emergency'?'FIX-MAP-01':'-999');
      for (const value of answers) await answer(activity,value);
      await activity.locator('button').filter({hasText:'ED5'}).waitFor();
      const accepted = await trace(page,lab);
      assert.equal(accepted.status,'accepted');
      assert.equal(accepted.relationship_id,route);
      assert.ok(accepted.readings.every(p=>p.scenario_id===scenario&&p.origin==='file'));
      assert.equal(accepted.partner_acknowledgement,null);
      if(sector==='energy')assert.equal(accepted.return_message.correlation_id,accepted.readings[0].correlation_id);
      row.imported = file;
      row.answers = answers;
      row.return_status = accepted.return_status;
      row.independent_check = 'passed after a deliberately incorrect first-stage answer';
      await page.locator('#journey').click();
      assert.deepEqual(await lab.locator('#agents details').evaluateAll(nodes=>nodes.map(n=>n.dataset.agent)),['ED1','ED2','ED3','ED4','ED5']);
      assert.equal(await lab.locator('#agents [data-agent="ED5"]').getAttribute('data-state'),'done');
      row.agents = 5;
      if(sector==='energy'){
        const saved = await download(page,lab.locator('#offline'));
        const local = await ctx.newPage();
        await ctx.setOffline(true);
        const offlinePath = saved+'.html';
        await copyFile(saved,offlinePath);
        try {
          await local.goto(pathToFileURL(offlinePath).href);
          await local.locator('#activity form').waitFor();
          for (const v of answers) await answer(local.locator('#activity'),v);
          await local.locator('#activity button').filter({hasText:'ED5'}).waitFor();
          row.offline = 'downloaded and solved without network';
        } finally {
          await local.close();
          await unlink(offlinePath);
        }
      }
      assert.deepEqual(errors,[]);
      row.status = 'passed';
    } catch (error) {
      row.status = 'failed';
      row.error = error.message;
      process.exitCode = 1;
    } finally {
      console.log(sector,scenario,row.status,row.error||'');
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  report.finished_at = new Date().toISOString();
  if(output) await writeFile(resolve(output),JSON.stringify(report,null,2)+'\n');
}
