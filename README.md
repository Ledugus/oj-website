# Open Jazz Festival website

## Put it online
1. Create a GitHub repository.
2. In the repository: Settings > Pages > Source: **GitHub Actions**.
3. In this folder:

       git init -b main
       git add .
       git commit -m "First version"
       git remote add origin https://github.com/USERNAME/REPO.git
       git push -u origin main

4. Follow the build in the Actions tab. The site address appears in Settings > Pages.

## Edit the content
Change `src/data/site.ts`, then commit and push.

## Preview on your computer (Node 22.23.4+ or 24)
    npm install
    npm run dev

Keep `package-lock.json` in the repository: the deployment needs it.
