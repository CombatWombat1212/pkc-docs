# PKC Docs

How-to guides for running the Pickleball Kelowna Club website, built with [Docusaurus](https://docusaurus.io/).

## Run it locally

```bash
npm install   # first time only
npm start     # opens http://localhost:3000 and reloads as you edit
```

`npm run build` makes the production site in `/build`. `npm run serve` previews that build.

## Add a page with a video

1. Create a file in `docs/`, for example `docs/renewing.mdx`:

   ```mdx
   ---
   title: Renewing your membership
   ---

   # Renewing your membership

   A sentence or two about what this guide covers.

   ## Video

   <Video src="https://www.youtube.com/watch?v=VIDEO_ID" title="Renewing your membership" />

   ### Steps

   <Steps>
     <Step title="Open the membership page">Short explanation.</Step>
     <Step title="Choose a plan">Short explanation.</Step>
   </Steps>

   :::tip
   A helpful hint.
   :::
   ```

2. Add `'renewing'` to the list in `sidebars.ts`, wherever you want it to appear. The sidebar is one flat list with no dropdowns.

### Video sources `<Video>` understands

- **YouTube:** `https://www.youtube.com/watch?v=…` or `https://youtu.be/…`
- **Vimeo:** `https://vimeo.com/123456789` (private links with a hash work too)
- **Loom:** `https://www.loom.com/share/…`
- **Video file:** put it in `static/videos/` and use `src="/videos/my-video.mp4"`

Optional props: `caption="…"`, and `poster="/img/…"` for video files.

## Other building blocks

- **Steps:** `<Steps>` with `<Step title="…">` inside
- **Callouts:** `:::tip`, `:::note`, `:::warning` (add a title with `:::tip[My title]`)

The components live in `src/components/` and are registered for every page in `src/theme/MDXComponents.tsx`, so pages don't need import lines.

## Branding

There's one light theme that matches the website: Orange 100 background, Orange 300 Paytone One headings, Orange 500 Plus Jakarta Sans body text. It all lives in `src/css/custom.css`. The logo and favicon are in `static/img/`. The two navbar buttons, "Visit website" and "Open in Framer", are set in `docusaurus.config.ts`.
