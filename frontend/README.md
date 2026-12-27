# Religion & Society

An academic blog for CST308 at BRAC University about social media, religious tolerance and interfaith relationships among university students in Bangladesh.

Built with React, Vite, Tailwind CSS, React Router and Lucide icons. It has no backend, database, login or paid service.

To add or change text, read [CONTENT_EDITING_GUIDE.md](CONTENT_EDITING_GUIDE.md).

## Install

1. Install Node.js (the LTS version, 22.12 or newer) from https://nodejs.org.
2. Open this `frontend` folder in VS Code.
3. Open a terminal with **Terminal > New Terminal**. On Windows, use PowerShell.
4. Run:

```
npm install
```

## Run on your computer

```
npm run dev
```

Open http://localhost:5173. While this is running you also see the **Write** boxes, the word counters and the **Assignment check**. Visitors of the published website do not see them. Press Ctrl + C to stop.

## Build

```
npm run build
npm run preview
```

The finished website is in the `dist` folder. `npm run preview` shows it exactly as visitors will see it.

## Deploy

### Option A: Netlify Drop (no GitHub needed)

1. Run `npm run build`.
2. Sign in at https://app.netlify.com and open https://app.netlify.com/drop.
3. Drag the `dist` folder onto the page.
4. You can change the site name in the site settings.

### Option B: Vercel

1. Put the project on GitHub.
2. At https://vercel.com choose **Add New > Project** and import the repository.
3. Set **Root Directory** to `frontend` if the repository contains the whole project.
4. Vercel should detect Vite. Check that the build command is `npm run build` and the output folder is `dist`, then click **Deploy**.

### Option C: Netlify with GitHub

1. Put the project on GitHub and import it in Netlify.
2. Set the base directory to `frontend`, the build command to `npm run build` and the publish directory to `frontend/dist`.

`vercel.json` and `public/_redirects` make direct links such as `/articles` work on both services.

### After the first deployment

- Open the link in a private window and on a phone.
- In `index.html`, change the `og:image` address to the full one, for example `https://your-site.netlify.app/images/hero.jpg`, then publish again. Facebook and WhatsApp need the full address to show the photo.

## Update the public website

```
npm run live
```

This checks the build, commits every change and pushes to GitHub. Vercel then updates the website. Add your own message with `npm run live "Finish Article 1"`. If the code has an error, nothing is published.

## Folders

```
src/content      all text, references and photo details (edit here)
src/pages        one file for each page
src/components   header, footer, cards, counters and other parts
src/lib          reads the content files and counts words
src/styles.css   colours and fonts
public/images    photos
tools            saves text from the Write boxes (only on your computer)
```

## If something goes wrong

- **Port 5173 is in use:** the website may already be running in another terminal. Use that one, or open the address the terminal shows.
- **The page is blank after editing a `.js` file:** a quotation mark or comma is probably missing. The terminal shows the line.
- **An old version appears:** press Ctrl + F5.

## Photos

The photos are from Unsplash. Photographers are credited on the About the Research page.
