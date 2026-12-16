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
| `films.js`   | Films, the Filmography list and the home page slider        |
| `gallery.js` | Photo albums                                                |
| `media.js`   | Videos on the Media page                                    |

Placeholder content is marked with `TODO`.

To publish a film, add its details and `videoUrl` in `films.js`, and build its page in `src/app/(root)/filmography/<slug>`. Films without content show "not found".
