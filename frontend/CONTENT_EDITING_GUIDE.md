# Content Editing Guide

All your text is in the folder `src/content`. You never need to touch any other folder to write your blog.

There are two ways to edit:

- **In the browser (easiest).** Run `npm run dev`, open http://localhost:5173, and click **Write** or **Edit** under a section. Click **Save**. Your text goes into the correct file. These boxes, the word counters and the notes appear only on your computer. Visitors never see them.
- **In VS Code.** Open the file, edit, and press Ctrl + S.

Rules for the `.md` files:

- Lines starting with `##` are section headings. Write your text **below** them.
- Lines like `<!-- ... -->` are private notes for you. They are removed when the website is published.
- `{120}` after a heading is the word target. Visitors do not see it.
- Leave an empty line between paragraphs.

Rules for the `.js` files:

- Write between the quotation marks and keep the comma at the end of the line.
- If your text has an apostrophe, use double quotes: `"students' views"`.

## 1. Homepage introduction

File: `homepage-introduction.md`. Or click **Edit** under the introduction on the homepage.

The assignment asks for 150 to 250 words. The counter beside the text shows if you are inside the range.

The subtitle, research objectives, research overview and theme cards are in `homepage.js`. In the overview, change `'Planned'` to `'Completed'` only when that work is really finished.

## 2. Article 1

File: `article-1.md`. Or open the article in the browser and click **Write** under each section.

The top of the file, between the two `---` lines, holds the article details:

```
title: Social Media and Religious Tolerance: Opportunities and Challenges
subtitle: 
description: 
category: Religious Tolerance
themes: Digital Religion, Religious Tolerance, Religious Misinformation
date: 
cover: article-1
references: 
```

- `subtitle` appears under the title.
- `description` is one or two sentences for the article card and for search engines.
- `themes` must use the same theme names as `homepage.js`, separated by commas. The filters depend on them.
- `date` can be written as `5 January 2027`.
- `references` lists the ids of the sources you cite, separated by commas (see topic 5).

These details can only be changed in the file, not in the browser.

To add an interview quotation, click **Add interview quotation**, or type:

```
> "Exact words from the recording"
>
> Participant A
```

To add a citation, click **Add APA citation**, then replace `(Author, Year)`.

The article word counter does not count the reference list.

## 3. Article 2

File: `article-2.md`. It works the same way as Article 1. The Constitution is already in its `references` line. Keep it only if you cite it in your text.

## 4. Images

Photos are in `public/images`. Their descriptions and credits are in `images.js`.

To change a photo:

1. Download a real photograph from Unsplash or Freepik. Check that it is not marked as AI-generated.
2. Save it as a `.jpg`, about 1600 pixels wide and smaller than 400 KB. The free website squoosh.app can make it smaller.
3. Give it the same name as the old photo, for example `hero.jpg`, and replace the old one.
4. In `images.js`, change `alt` (what the photo shows), `credit` (the photographer) and `link` (the page you downloaded it from). For Unsplash, only the last part of the web address goes inside `unsplash('...')`. For any other website, write the full address in quotes.

If you use a Freepik photo, also change the sentence under "Photo Credits" in `src/pages/AboutResearch.jsx`, because it says that all photos are from Unsplash.

## 5. APA references

File: `references.js`. Copy the empty block at the top of the file, paste it inside the `[ ]`, remove the `//` marks, and fill it in. The website puts the parts in APA 7 order and sorts them by author.

- `section: 'course'` puts it in Section A. You need at least 7.
- `section: 'external'` puts it in Section B. You need at least 3.
- `annotation` is your own summary and evaluation of the source.

To show a source under an article, add its `id` to the `references:` line of that article:

```
references: constitution, my-second-source
```

Compare every finished reference with the APA 7 rules yourself. Add only sources that you have read.

## 6. Interview findings

Do this only after a real interview with a signed consent form.

1. Add the participant in `interviews.js`. Copy the example line and use a label such as `Participant A`. Never use a real name, phone number or email.
2. Write your findings in `findings.md`, or click **Write** on the Findings & Insights page.
3. Write the "Interview Findings" sections in both articles.
4. Your method and questions go in `methodology.md`.

Numbers and a bar chart are optional. They stay hidden until you add real data in `findings-data.js`. With only one or two interviews, quotations usually say more than a chart.

Never put recordings or consent forms in this project folder. Submit them on Google Classroom.

## 7. Author information

File: `author.js`. Write your name and student ID between the quotes.

Your student ID stays hidden on the public website while `showStudentIdOnWebsite` is `false`. Change it to `true` if you want everyone to see it. Your ID is still inside the published website's code when it is written here, so leave it empty if you want it fully private.

The short project description is in `author-description.md`. The course, instructor and term are in `site.js`.

## 8. Publishing updates

1. Run `npm run dev` and read every page once.
2. Open **Assignment check** at the bottom left. It shows what is still missing.
3. Press Ctrl + C, then run `npm run build`.
4. Publish again:
   - **GitHub with Vercel or Netlify:** commit and push. The website updates by itself.
   - **Netlify Drop:** open your site on Netlify, go to **Deploys**, and drag the new `dist` folder there.
5. Open the public link in a private browser window and check it.

First-time deployment is explained in `README.md`.
