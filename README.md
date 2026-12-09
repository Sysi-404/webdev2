# E5 · Kahvila Kaarna, findable and published

This folder contains the completed E5 implementation based on the supplied
`seo-base-1.zip` starter and the SEAMK Lecture 10 instructions.

## Included

- Unique page titles and meta descriptions on `index.html`, `about.html` and `contact.html`.
- Open Graph title, description, full image URL, page URL and website type on all three pages.
- SVG, ICO and Apple touch icon favicon references.
- `robots.txt` and `sitemap.xml` with the three real pages (not `404.html`).
- A `404.html` page with inline CSS and absolute GitHub Pages links, so it works at nested invalid URLs.
- GitHub Actions workflow: HTML validation and a no-lorem-ipsum check run before deployment.
- Optional `llms.txt`.
- Existing menu, pages, styling and image assets retained.

## Important: verify the GitHub Pages address

The metadata and sitemap currently use:

`https://sysi-404.github.io/seo-base-1/`

This matches the GitHub username found in the repository URL you shared (`sysi-404`)
and the exercise repository name (`seo-base-1`). If your actual Pages repository
has a different name, replace `https://sysi-404.github.io/seo-base-1/` in the three HTML files, `404.html`,
`robots.txt`, and `sitemap.xml`.

## Publish

1. Create a **public** GitHub repository named `seo-base-1` under `sysi-404`
   (or change the URLs above if using another owner/repository).
2. Push this folder's contents to its `main` branch.
3. In GitHub, open **Settings → Pages → Build and deployment → Source** and
   select **GitHub Actions**.
4. Open **Actions** and check that **Publish site** completes successfully.

## Check the site

- Open `/sitemap.xml` and confirm it lists the three pages.
- Open `/robots.txt` and check its sitemap URL.
- Open `/old/menu/` on the published site to test the custom 404 page.
- Share the home page URL in a chat to inspect its Open Graph preview. Preview
  services cache results; try adding `?v=2` when retesting.
- The GitHub Actions workflow checks HTML and fails if `lorem ipsum` appears
  in an HTML file. The intentional failure exercise is not left in the final
  version, so the finished workflow can pass.

## GitHub Pages robots.txt note

For a project site, GitHub Pages serves this file at
`/seo-base-1/robots.txt`, while crawler conventions normally look for
`/robots.txt` at the host root. The file is included as requested by the
course exercise; this limitation is not solved by placing it in the project
repository.

## Local preview

Open this folder in VS Code and use Live Server, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
