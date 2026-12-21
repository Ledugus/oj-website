import { defineConfig } from 'astro/config';

// On GitHub Actions, the address is worked out from the repository name.
// With a custom domain: set site to 'https://your-domain' and base to '/'.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : undefined,
  base: repo && !isUserSite ? `/${repo}` : '/',
});
