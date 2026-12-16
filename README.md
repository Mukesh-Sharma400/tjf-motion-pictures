# TJF Motion Pictures

Website for TJF Motion Pictures, built with [Next.js](https://nextjs.org/) (App Router) and styled-components.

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

## Adding photos

Each photo needs two files in `public/gallery`: `name.jpg` (up to 1600px) and `name-sm.jpg` (640px). List it in `gallery.js` with the width and height of the large one.
