import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Actions, GITHUB_REPOSITORY is "owner/repo". A project Pages site is
// served from https://owner.github.io/<repo>/, so the production build needs a
// matching base path. Locally (no env var) we stay at "/", and a user/org site
// (owner.github.io) is served from root so it keeps "/" too. This means it just
// works no matter what you name the repo -- nothing to hardcode.
// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
  const isUserOrOrgSite = repo?.endsWith('.github.io')
  const base = command === 'build' && repo && !isUserOrOrgSite ? `/${repo}/` : '/'
  return {
    base,
    plugins: [react()],
  }
})
