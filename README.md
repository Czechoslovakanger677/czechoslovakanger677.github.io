# ehsanmadadi.com

Personal one-page site of Ehsan Madadi. Built with Jekyll and served by GitHub Pages,
with the same palette, fonts and flow-field header as the
[MCF2 Lab website](https://mcf2-lab.github.io). Research details, news, the full
publication list and teaching live on the lab site; this page links to them, so it
rarely needs editing.

## Editing

| What | Where |
| --- | --- |
| Name, title, email, office, profile links, CV link | `_config.yml` |
| Biography and section text | `index.html` |
| Research directions and funder logos | `_data/research.yml` |
| Selected publications and software | `_data/work.yml` |
| Education and appointments | `_data/path.yml` |
| Courses | `_data/courses.yml` |

To add a CV, put the PDF in `assets/` and set `links.cv` in `_config.yml`; a CV button
appears in the header area.

## Local preview

```
bundle exec jekyll serve      # or: jekyll serve
```

Then open http://127.0.0.1:4000.

## Custom domain

1. In the repository, Settings → Pages: Source "Deploy from a branch", branch `main`, folder `/ (root)`.
2. Settings → Pages → Custom domain: `www.ehsanmadadi.com` (this creates a `CNAME` file).
3. At the domain registrar, point the DNS to GitHub Pages:
   - `www` → CNAME → `ehsanma86.github.io`
   - apex `ehsanmadadi.com` → A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Once the certificate is issued, tick "Enforce HTTPS" and set `url` in `_config.yml` to
   `https://www.ehsanmadadi.com`.
