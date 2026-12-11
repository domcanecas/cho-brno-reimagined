# Project conventions

- Keep the event landing page in `src/pages/Index.tsx` with its existing section order; this preserves the single-page experience.
- Use semantic HSL tokens in `src/index.css` and Tailwind theme mappings for the event palette; this keeps all sections coordinated with the supplied flyer.
- Store event images in `public/images/` and fixed PDFs in `public/downloads/`, using same-origin paths; this supports the owner's independent hosting without Lovable asset infrastructure.
- Use real external anchors for registration, event materials, and directions; this supports new tabs and reliable navigation.