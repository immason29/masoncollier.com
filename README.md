# masoncollier.com

Personal site of Mason Collier. Static pages in `public/`, served by GitHub Pages.

- Edit words in `tools/content.mjs`, then `node tools/build.mjs`.
- Publish: commit, then `git push origin main && git push --force origin $(git subtree split --prefix public main):refs/heads/gh-pages`.
- DNS for masoncollier.com (Cloudflare, proxied, SSL Full) points at GitHub Pages. The Worker in src/ is only the old preview.
