# MiniShop — Static site
Simple HTML/CSS/JS demo shop that you can deploy to Google Cloud.

## Local run (VS Code)
1) Open this folder in VS Code.
2) Install the "Live Server" extension (Ritwick Dey), then right‑click `index.html` → "Open with Live Server".
   Or simply double‑click `index.html` to open it in your browser.

---
## Deploy Option A — Firebase Hosting (easiest, free tier)
Requirements: Node.js LTS installed.
```bash
npm i -g firebase-tools
firebase login
firebase init hosting   # choose your Google project (create one if needed), set public dir to "."
firebase deploy
```
Output will show a `*.web.app` URL.

---
## Deploy Option B — Google Cloud Storage static website
Requirements: Google Cloud account, billing enabled, gcloud SDK installed.
```bash
# Login & set project
gcloud auth login
gcloud config set project YOUR_PROJECT_ID

# Create a unique bucket name (must be globally unique)
BUCKET=your-unique-bucket-name-12345
gsutil mb -l asia-south1 -p YOUR_PROJECT_ID gs://$BUCKET

# Allow public read of objects
gsutil iam ch allUsers:objectViewer gs://$BUCKET

# (If you see 'Public access prevention enforced', disable it for the bucket in Cloud Console > Storage > Bucket > Permissions)
# Configure main and 404 pages
gsutil web set -m index.html -e 404.html gs://$BUCKET

# Upload files
gsutil rsync -R . gs://$BUCKET

# Visit your site:
# https://storage.googleapis.com/$BUCKET/index.html
```
