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

## What was verified

The homepage link, both downloads, their JSON contents, the three failure paths, recovery, the timestamped trace and the saved lesson passed in separate Arabic, English and Ukrainian browser sessions. In each language, we also completed eight scenario/source paths: waste, energy, all five city-lab sources, and harvest for market. The 24 runs reached the expected numerical or approval outcomes. The English and Ukrainian homepage dictionaries contain the same 1,659 keys. These checks cover functional parity on the reviewed paths. A full linguistic and accessibility review of every screen remains open.

The 13 repository tests passed, including the local mock-Hub integration suite. The deployed `GET /health` returned **503 SERVICE_UNAVAILABLE** on 6 December. No live Hub exchange or Waste-side delivery acknowledgement was observed.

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
