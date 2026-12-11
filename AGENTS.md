# Project conventions

- Keep the event landing page in `src/pages/Index.tsx` with its existing section order; this preserves the single-page experience.
- Use semantic HSL tokens in `src/index.css` and Tailwind theme mappings for the event palette; this keeps all sections coordinated with the supplied flyer.
- Import uploaded event images through Lovable Assets JSON pointers and use their `url` fields; this keeps media out of the repository.
- Use real external anchors for registration, event materials, and directions; this supports new tabs and reliable navigation.