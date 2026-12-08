# Image Generation Plan: White European Professionals

## Goal
Regenerate all 5 corporate photos ensuring the subjects strictly feature white skin (European/Polish demographic), maintaining a 10/10 professional B2B quality. Integrate them into the live Next.js application.

## Master Prompts
1. **Hero**: Ultra-realistic 8k photo, modern corporate office in Warsaw. A group of professional Polish/European business people (white skin, light complexion) smiling confidently. Natural sunlight, shallow depth of field, sharp focus, high-end corporate photography, 16:9.
2. **Production**: Photorealistic industrial photography. Clean modern factory floor. White European manufacturing workers in safety glasses and clean uniforms inspecting a machine. Bright lighting, professional B2B style, sharp focus, 16:9.
3. **Construction**: Cinematic high-resolution photo of a construction site. White European engineers and builders (light skin) in yellow hard hats and high-vis vests discussing blueprints. Clear blue sky, highly detailed, photorealistic, 16:9.
4. **Logistics**: Professional warehouse photography. White European logistics workers (light skin) holding digital tablets next to tidy warehouse racks. Modern fulfillment center, well-lit, sharp, 8k, 16:9.
5. **Legal**: Photorealistic corporate portrait. A professional white European female HR manager or lawyer smiling warmly across a desk, handing documents to a white European worker. Office setting, trust, compliance, 8k, 16:9.

## Steps
- [x] Create plan
- [ ] Invoke subagent with specific prompt to generate 5 images into `images_gen/` using master prompts.
- [ ] Copy images to `public/images/`.
- [ ] Ensure `src/app/page.tsx` is updated (if filenames change, otherwise just overwrite).
- [ ] Wait for DEV sync.
