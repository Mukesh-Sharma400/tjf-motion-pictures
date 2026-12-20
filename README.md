# TJF Motion Pictures

Website for TJF Motion Pictures, built with [Next.js](https://nextjs.org/) (App Router) and styled-components.

![The home page, with the latest films](./thumbnail.webp)

**Live site:** https://tjf-motion-pictures.vercel.app

## Getting started

Requires Node.js 24.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm start`     | Serve the production build       |
| `npm run lint`  | Check the code with ESLint       |

## Editing content

Text, films, photos and links live in `src/app/data`:

| File         | Contents                                                    |
| ------------ | ----------------------------------------------------------- |
| `site.js`    | Company details, menu, contact form settings, social links  |
| `pages.js`   | Heading, introduction and search description for each page  |
| `films.js`   | Films, with their awards, credits and videos                |
| `gallery.js` | Photo albums                                                |
| `media.js`   | Videos on the Media page                                    |

## Adding a film

Add its poster to `public/films` and its details to the top of `src/app/data/films.js`. Its page, card and place on the home page are created from that. Leave out `video` until the film can be watched.

## Instagram photos and reels

The Gallery page shows the newest Instagram posts and reels, which open and play on the site. New posts appear within about an hour. Without a token the section is hidden.

1. The Instagram account must be a Business or Creator account (free, in the Instagram app's settings).
2. At [developers.facebook.com](https://developers.facebook.com/apps), create a Business app, add Instagram with Instagram login, connect the account with the `instagram_business_basic` permission and generate a token.
3. Set it as `INSTAGRAM_ACCESS_TOKEN` in Vercel and redeploy. For local work, put it in `.env.local` (see `.env.example`). Never commit it.

A token lasts 60 days. The site asks Instagram to renew it each week while it is in use. If posts stop updating, generate a new token and replace the old one.

## Adding photos

Each photo needs two files in `public/gallery`: `name.jpg` (up to 1600px) and `name-sm.jpg` (640px). List it in `gallery.js` with the width and height of the large one.

## Author

Designed and developed by [Mukesh Sharma](https://mukesh-sharma.vercel.app/).
