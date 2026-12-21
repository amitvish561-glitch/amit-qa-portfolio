# Amit Vishwakarma | QA Analyst

[Visit the live portfolio](https://amit-vishwakarma-qa.amitvish561.chatgpt.site)

A responsive Next.js portfolio covering manual QA, automation and three testing projects. The **Run tests** panel checks the project anchor, unique section IDs, contact email format and viewport metadata in the visitor's browser.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Edit `app/page.jsx` for content, `app/style.css` for styling and `app/demo.jsx` for the interactive checks.

## Production

Run `npm run build` to generate the static `out/` folder. Serve it at the domain root or set BASE_PATH before building for a subdirectory. The live site is hosted separately from this repository.
