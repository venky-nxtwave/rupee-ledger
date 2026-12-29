# Rupee Ledger

## Run
    npm install
    npm run dev
Open the address shown (usually http://localhost:5173).

## Publish changes
    git add .
    git commit -m "Describe the change"
    git push
Vercel redeploys automatically once the repository is imported. Hobby plan: personal, non-commercial use.

## Where data lives
In this browser's local storage, under keys starting `rupee-ledger:`. Not in GitHub or Vercel.
Each device, browser and web address has its own copy.

## It is NOT guaranteed
Data can be lost by clearing browser data, browser cleanup, or losing or resetting the device.

## Weekly routine
1. Settings > Download backup.
2. Move the file to iCloud Drive or Google Drive. Keep older backups too.
3. To recover: Settings > Restore from backup. Test this once.

Never commit backup files to GitHub.

## Next step
A cloud database with login (for example Supabase) for sync between devices. Not included yet.

## Email export (works on the Vercel site, not with npm run dev)
1. Create a free account at resend.com with the email address that should receive exports.
2. Create an API key there.
3. In Vercel: Project > Settings > Environment Variables, add
   RESEND_API_KEY (the key), EMAIL_TO (that same email), EXPORT_CODE (a long password you choose).
4. Redeploy. Never put these values in the code or on GitHub.
# rupee-ledger
