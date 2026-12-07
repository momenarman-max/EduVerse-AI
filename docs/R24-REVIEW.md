# R24 prototype review and joint-test record

**Decision, 6 December 2026.** The Education prototype is ready for a joint test with Waste Management. Release 73 passed the Education-side checks below. The partner run and Management’s decision on the shared contract are pending.

[Open the published R24 test](https://madinati-city-learning-lab.wael2yasser3.chatgpt.site/education-v8.html#r24) · [Education repository](https://github.com/momenarman-max/EduVerse-AI) · [GitHub implementation commit](https://github.com/momenarman-max/EduVerse-AI/commit/e89172ea6a463cb813f96691870cfbd5edec5428)

Madinati City Learning Lab release **73** was deployed from Sites source commit `ccba1198a3b4ddaf859b468a9fc77e88eaa0d53d`. The GitHub implementation above uses the repository’s reorganized source layout.

## Repeat the prototype test

Open the [homepage](https://madinati-city-learning-lab.wael2yasser3.chatgpt.site/) in a fresh browser session. Select a language, choose the R24 prototype-test link, and keep **Waste** selected. The two download links on the test panel supply the JSON files individually. Use the file input to upload each file.

| Action | Expected and observed on the published release |
| --- | --- |
| Upload the [accepted pair](../integration/review/r24-accepted.json). | The agent accepts **40 and 67 kg**. Enter **27** for the increase, then **67.5** for the percentage. Enter **25** for the independent check using 80 and 100 kg. The teacher guide records three correct responses. |
| Upload the [rejected pair](../integration/review/r24-rejected.json). | Its second payload supplies `weight_g: 67000` in place of `weight_kg: 67`. The activity pauses. The diagnostic identifies `weight_kg`, shows 40 for the first reading and a missing value for the second, and offers unit guidance. |
| Upload a file containing only `[{"payload":`. | The activity pauses with a JSON syntax error and guidance about brackets, commas and quotes. |
| Upload valid JSON containing only `{"schema_version":"1.0"}`. Then try a copy of the accepted pair with only its versions changed to `"1.0"`. | Both documents parse and fail the sector contract. Uploading the accepted pair again restores the activity. |
| Open the agent journey after completing the activity. | The five roles are present. The timestamped browser trace progresses through ED1 → ED2 → ED3, ED3 → ED4 and ED4 → ED5. |
| Download the accepted lesson, disconnect the browser from the network, and open the saved HTML file. | The file retains the language and the 40/67 kg readings. The first question, guided practice, independent check and three-entry teacher record work offline. |

Both downloadable fixtures are Education simulations. We also uploaded `education-json-demo/inputs/waste/both.json` from the supplied Smart_City_Integration folder. The 40/55 kg pair was accepted. The folder identifies this as an Education demo import. A Waste-generated export is still needed for the partner run.

## Homepage walkthrough in screenshots

On 6 December 2026, we opened the published homepage in a fresh browser session, kept Arabic selected and followed the R24 link. We downloaded both JSON files from the panel and checked their contents against the repository fixtures before uploading them.

![R24 panel with separate downloads for the accepted and rejected pairs](r24-review/screenshots/download-panel.png)

**Accepted upload.** The lab displayed 40 and 67 kg and confirmed that the readings passed validation. Entering 27 kg advanced the learner to guided practice.

![The two accepted waste readings and the validation message](r24-review/screenshots/accepted.png)

**Rejected upload.** The second reading in the rejected download supplies `weight_g` instead of `weight_kg`. The activity stopped. Its diagnostic table shows 40 for the first reading and a dash for the second reading’s missing kilogram field.

![Unit mismatch with the affected field and both readings](r24-review/screenshots/rejected-unit.png)

**JSON syntax error.** We uploaded a file containing only `[{"payload":`. The parser could not finish reading it. The Arabic message tells the reviewer to check brackets, commas and quotation marks before uploading again.

![Syntax error on a truncated JSON file](r24-review/screenshots/json-syntax.png)

**Contract error.** We copied the accepted download and changed only `schema_version` from `"3.0"` to `"1.0"` in both events. The document parsed successfully. The lab paused the activity and asked the reviewer to check the required event fields and contract version.

![Contract error on a complete JSON document with an unsupported version](r24-review/screenshots/contract-version.png)

**Recovery.** We uploaded the original accepted file again in the same session. The lab resumed guided practice and retained the first answer. The teacher guide recorded **27**, **67.5** and **25** as correct, including the independent check.

![Teacher guide after recovery showing all three correct answers](r24-review/screenshots/recovered-teacher.png)

## R24 bundle replay from the README

On 6 December 2026, we started at the GitHub README in a fresh browser session, downloaded the [tested ZIP](https://raw.githubusercontent.com/momenarman-max/EduVerse-AI/5bfac31c796fc091e5d538d5c29653f333fbaafb/docs/education-json-demo.zip) and followed the guide inside it. On the published Arabic site, we opened R24 from the homepage and uploaded both files from the extracted bundle. The accepted pair showed 40 and 67 kg. Entering 27 advanced the activity to guided practice. The rejected pair paused the activity and identified the missing second `weight_kg` value.

A truncated JSON file triggered the syntax diagnostic. A separate copy of the accepted pair, with only `schema_version` changed to `"1.0"` in both events, parsed successfully and triggered the contract diagnostic. Re-uploading the accepted file in the same session resumed guided practice. The teacher guide recorded 27, 67.5 and 25 as correct.

**All six new screenshots matched the report images inside the downloaded ZIP pixel for pixel.** We compared each image at its original dimensions. The download panel, accepted readings, rejected unit, JSON syntax error, contract error and recovered teacher guide each had zero differing RGB pixels.

### Updated bundle verification

On 6 December 2026 we repeated the walkthrough in a fresh browser session using the [updated ZIP linked from the README](https://raw.githubusercontent.com/momenarman-max/EduVerse-AI/5023bd47bc686f426cfe6b1763032147f3e2c69e/docs/education-json-demo.zip). We uploaded the extracted R24 fixtures to the published prototype. It accepted 40 and 67 kg, rejected the second reading with the missing `weight_kg` field, and gave distinct messages for truncated JSON and a valid document with schema version `1.0`. After we uploaded the accepted pair again, the teacher guide showed 27, 67.5 and 25 as correct.

**Result: 6 of 6 screenshots matched pixel for pixel.** We used the six report images extracted from this updated ZIP as the references. The download panel, accepted readings, rejected unit, JSON syntax error, contract error and recovered teacher guide each had zero differing RGB pixels.

## What was verified

The homepage link, both downloads, their JSON contents, the three failure paths, recovery, the timestamped trace and the saved lesson passed in separate Arabic, English and Ukrainian browser sessions. In each language, we also completed eight scenario/source paths: waste, energy, all five city-lab sources, and harvest for market. The 24 runs reached the expected numerical or approval outcomes. The English and Ukrainian homepage dictionaries contain the same 1,659 keys. These checks cover functional parity on the reviewed paths. A full linguistic and accessibility review of every screen remains open.

The 13 repository tests passed, including the local mock-Hub integration suite. The deployed `GET /health` returned **503 SERVICE_UNAVAILABLE** on 6 December. No live Hub exchange or Waste-side delivery acknowledgement was observed.

[7 December · R24 and R15 recipient replay, event IDs and outstanding partner receipts](../integration/evidence/r24-r15-trace.md)

## Contract decision and joint run

Page 2 of the supplied **01_Shared_Technical_Reference.pdf** specifies the exact string `"3.0"` for this baseline. Page 8 lists the Phase 1 R24 event. Page 3 of both **07_Waste.pdf** and **09_Education.pdf** identifies B5 → ED1, `waste.coordination` → `education.city-data`, event `waste.collection.summary`. The student integration guide describes the pack as a Management proposal and assigns publication of Hub access and fixture IDs to Management. The review note mentions 1.0. Education currently validates 3.0; Management’s release decision is still required. [Implemented schemas](../integration/contracts.json) · [Cross-sector contract checks](../integration/evidence/partner-contracts.md)

| Joint-run evidence | Current record |
| --- | --- |
| Management decision | Pending. Record approved version, contract revision, date and decision link. |
| Waste producer | Pending. Record Waste repository and commit, shareable simulated JSON export, and producer message IDs. |
| Integration Hub | Pending. Confirm readiness and the enabled R24 direction. Configure the Education key privately in the deployment environment. |
| Education replay | Run the Waste-produced pair through file import, then receive the same events through the authorized Hub. Compare the readings, units, periods and correlation ID with the Waste sender log. Record the rejection reason for the negative case. |
| Both repositories | After execution, add the date, producer and consumer commit IDs, message and correlation IDs, expected and observed outcomes, and both leads’ acknowledgement. Link the two test records to each other. |

## Contribution register

The homepage gives proposed roles for five people. Public GitHub history at the time of review lists one contributor account and no pull requests. The table distinguishes an attributable commit from project artifacts associated with a proposed role. A member can establish individual authorship with a commit, merged pull request, signed test report or reviewed design revision.

| Member | Role shown on the site | Artifact and attribution |
| --- | --- | --- |
| مؤمن · Momen | Cross-sector integration | Git records Momen.N.Arman as author of the [four-scenario integration change](https://github.com/momenarman-max/EduVerse-AI/commit/6b6f889debba4bd1bfe2c79b01b8064bff4097df). |
| وديع | Curriculum | [Subject lesson definitions](../web/activities/subject-lessons.js). Individual authorship pending evidence. |
| محمود | Activity design | [Interactive lesson activities](../web/activities/lesson-labs.js). Individual authorship pending evidence. |
| محمد | Guidance | [Guidance and hints](../web/activities/water-hints.js). Individual authorship pending evidence. |
| محيي | Assessment and teacher view | [Teacher report implementation](../web/activities/report.js). Individual authorship pending evidence. |
