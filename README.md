# EduVerse-AI | City Learning Lab

Smart-city classroom activities in Arabic, English and Ukrainian. Includes the student activities, teacher dashboard, agent journeys, interactive city map and downloadable experiment reports.

## Build

Requires Node.js. Set TEACHER_OWNER_EMAIL to the email authorized for teacher features, then run `node build.mjs`. The worker entry point is `dist/server/index.js`. Deploy with an R2-compatible binding named `BUCKET` and a trusted authentication gateway that supplies the verified teacher identity header. Use your own hosting project ID when deploying a separate instance.
