# PKC Docs

How-to guides for Pickleball Kelowna Club, built with [Docusaurus](https://docusaurus.io/).

## Run it locally

```bash
npm install   # first time only
npm start     # opens http://localhost:3000 and reloads as you edit
```

`npm run build` makes the production site in `/build`. `npm run serve` previews that build.

## Add a page with a video

1. Create a file in the right section folder under `docs/`, for example `docs/memberships/renewing.mdx`.
2. Paste this in and edit it:

   ```mdx
   ---
   sidebar_position: 3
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

3. Save. It shows up in the sidebar automatically, ordered by `sidebar_position`.

### Video sources `<Video>` understands

- **YouTube:** `https://www.youtube.com/watch?v=…` or `https://youtu.be/…`
- **Vimeo:** `https://vimeo.com/123456789` (private links with a hash work too)
- **Loom:** `https://www.loom.com/share/…`
- **Video file:** put it in `static/videos/` and use `src="/videos/my-video.mp4"`

Optional props: `caption="…"`, and `poster="/img/…"` for video files.

## Other building blocks

- **Callouts:** `:::tip`, `:::note`, `:::info`, `:::warning`, `:::danger`
- **Steps:** `<Steps>` with `<Step title="…">` inside
- **Card links:** `<LinkCards>` with `<LinkCard to="/path" title="…">`

The components live in `src/components/` and are registered for every page in `src/theme/MDXComponents.tsx`, so pages don't need import lines.

## Sections

Each folder in `docs/` is a sidebar section. Its `_category_.json` sets the label, order and overview page. To add a section, add a folder with a `_category_.json`.

## Branding

Colours, fonts and callout styling are in `src/css/custom.css`. They use the PKC Framer colour styles: Blue 400 is the primary colour, Blue 200 is used in dark mode, and Orange 300 is the accent. The logo and favicon are in `static/img/`.
