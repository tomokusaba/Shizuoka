---
name: preserve-photo-aspect-ratio
description: Preserve the original proportions of photos when adding, resizing, or displaying them in this site. Use whenever a photograph is introduced or its image handling changes.
---

# Preserve photo aspect ratio

Keep the complete photograph and its original width-to-height ratio unless the user explicitly requests a crop.

- When resizing, scale width and height by the same factor. Do not crop, stretch, or use different horizontal and vertical scale factors.
- In HTML, set `width` and `height` to the actual pixel dimensions of the delivered image so the browser can reserve the correct ratio.
- In CSS, use a responsive width and automatic height (`width: 100%; height: auto`). Do not impose a fixed `aspect-ratio`, fixed height, or `object-fit: cover` on photographs.
- If a fixed-size frame is explicitly required, use `object-fit: contain` so the full image remains visible, and accept letterboxing.
- Check that the source and delivered image ratios match before finishing. For dimensions `W × H`, compare `W / H`; resizing should leave that value unchanged.

The site uses the `.photo-grid` and `.photo` styles in `assets/css/site.css`. Set the image metadata (`images: [{ src, width, height, alt, caption }]`) on an entry, group, or section in the relevant content module (for example `tools/content/see.mjs` or `tools/content/access.mjs`). No photographs are published yet.
