# Image Generation and Integration Plan

## Goal
Generate and integrate maximally appropriate, high-quality professional photos for the JOB-TECH website to enhance the visual trust and perceived value (aligned with UI/UX best practices).

## Architecture & Placements
1. **Hero Section (`src/app/page.tsx`)**:
   - *Image*: `hero.webp`
   - *Placement*: Right side of the hero section, replacing or complementing the current text block or as a background visual, or alongside the `Trzy filary bezpieczeństwa kadrowego` box.
2. **Sectors Section (`src/app/page.tsx`)**:
   - *Images*: `production.webp`, `construction.webp`, `logistics.webp`
   - *Placement*: Above the text in each sector card to make the services tangible.
3. **Legal/Process Section (`src/app/page.tsx` or `oferta`)**:
   - *Image*: `legal_support.webp`
   - *Placement*: Next to the process steps or legal support description.

## Steps
- [ ] Define the prompts for the image generator.
- [ ] Invoke the `image-generator` subagent to generate 5 images into `images_gen/`.
- [ ] Move images to `public/images/`.
- [ ] Modify `src/app/page.tsx` to include `next/image` components.
- [ ] Run `ctrl.py dokploy dev restart --container job-tech-web` (or equivalent) to apply changes.
- [ ] Output the local tunnel / dev server URL for review.
