# fdorch.github.io
My personal website.

## Update the site

Edit Markdown directly on GitHub or in a local editor. Keep the header between
the two `---` lines. Use a short lowercase filename with hyphens for new entries.

| To change | Edit or add |
| --- | --- |
| Name | `title` in `_config.yml` |
| Photo | Replace `assets/images/photo.jpg` with a metadata-free JPEG |
| Bio | `index.md` |
| Research agenda | `research.md` |
| Google Scholar, GitHub | `_data/links.yml` |
| Paper | `_publications/paper-title.md` |
| Project | `_projects/project-name.md` |
| Note | `_posts/YYYY-MM-DD-note-title.md` |

For a new paper, project, or note, copy the folder's `_template.md` into a
new file. On GitHub, use **Add file → Create new file** and paste the template.
Remove the leading underscore from the new filename. Replace the sample text.
Uncomment any optional fields you need by removing the leading `# `.
Use a numeric publication year and the full DOI link. A note's filename
sets its date. Future notes stay hidden until a build on or after that date.

The homepage shows the two newest papers and notes. Full lists appear on dedicated pages. Set `image: "/assets/images/figure.jpg"` in a paper header for an optional thumbnail. Papers are sorted by year, projects alphabetically, and notes newest
first. Research appears when you add text below the header in `research.md`. Projects and Notes appear with the first published entry in each folder. Templates are excluded from the generated site.
Files in a public repo are still public even if they don't appear on the site.

## Preview locally

With Ruby 3.3 and Bundler installed, run these commands from the repository root.

```sh
bundle config set --local path vendor/bundle
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000 and restart the server after changing `_config.yml`.
The layouts are in `_layouts/` and the stylesheet is `assets/site.css`.

## Publish

In GitHub **Settings → Pages**, choose **Deploy from a branch**, select
`main` and `/ (root)`, and save. Changes pushed to that branch will rebuild
[fdorch.github.io](https://fdorch.github.io/). No generated files need to be committed.
