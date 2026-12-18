# Liuhan Qian’s academic website

This is an independent GitHub Pages edition. It includes the public-facing pages, fonts, illustration and CV. The private editor, account settings and personal drafts stay on the original hosted site. Edits to the two sites are independent.

## Publish on GitHub Free

1. Sign in to GitHub. To use your personal domain, create a **public** repository named `username.github.io` with your actual GitHub username in lowercase. If you already have a site at that address, use a new repository name such as `academic-site` for a separate project site.
2. Review the contents before uploading. The repository and all files in its history are public, including any CV, contact details, photos and unpublished Markdown files. The CV includes academic results. Keep private drafts on your computer.
3. On the repository page choose **Add file → Upload files** or the upload link for an empty repository. Drag in all the extracted files and folders together. The root must contain `index.html`, `_config.yml`, `_layouts`, `_posts`, and `fonts`. Commit the upload to `main`.
4. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**. Select **main**, select **/(root)**, then choose **Save**. Keep the default Jekyll build enabled for the blog.
5. Open the address reported under **Settings → Pages** once deployment finishes. For a personal site this is `https://username.github.io/`. For the example project it is `https://username.github.io/academic-site/`.

## Replace the photo or CV

- Upload a centered portrait as **photo.jpg** to the top level beside `index.html`. Use a JPEG, preferably about 1000 × 1200 pixels. Remove location metadata before uploading. For a replacement, use the same filename and commit the change. The browser fits the photo to a 5:6 frame. The watercolor appears when the image is absent.
- Replace **CV_Liuhan_Qian.pdf** under the same filename to update the CV everywhere.
- To revise your introduction, edit the two paragraphs inside `class="bio"` in `index.html`. Other sections have their own HTML files. Changes appear after the next successful GitHub Pages deployment.

## Add a blog post

Create a new file under `_posts`, for example `_posts/2026-12-18-forecasting.md`. Use the actual publication date and a short filename with hyphens. Paste the following and edit the text.

```markdown
---
layout: post
title: "What makes a forecast useful?"
---

The first paragraph appears in the blog list.

## An example

Write the rest here in Markdown.
```

Commit the file. Jekyll generates the article and refreshes the list automatically. If copying the supplied template, remove the line `published: false` in your new post to list it. This setting only hides an article on the website. Anyone can read files in a public repository.

You can open `index.html` directly on your computer to preview the main pages. GitHub runs Jekyll to generate the blog list and post pages.

## GitHub documentation

- [Creating a site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Choosing a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Writing posts with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll)
