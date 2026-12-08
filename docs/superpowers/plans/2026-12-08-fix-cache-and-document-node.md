# Fix Image Caching & Document Same-Node Architecture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:writing-plans and superpowers:verification-before-completion. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Eliminate stale cached images on `https://jobtech.dockflow.duckdns.org` by cache-busting image paths (`_v2.png`), purging Next.js internal image cache, restarting the Docker container, and explicitly documenting in `AGENTS.md` that DEV node (`3.78.96.188`) is the identical machine (same node) as the agent workstation.

**Architecture:**
1. Image cache-busting: Next.js and browsers aggressively cache image optimizer responses for identical URLs. By renaming files to `hero_v2.png`, `production_v2.png`, `construction_v2.png`, `logistics_v2.png`, `legal_support_v2.png` and updating `src/app/page.tsx`, we guarantee zero cache collision.
2. Next.js image cache cleanup: Remove `.next/cache/images` inside the mounted volume `/home/ubuntu/apps/job-tech-web/.next/cache/images` to prevent any stale hash lookups.
3. Dokploy container restart: Restart `jobtech_web` to reload Next.js runtime cleanly.
4. Infrastructure documentation: Update `AGENTS.md` (in `ctrl/AGENTS.md`, `congolmerate/AGENTS.md`, and local `piotr_second/AGENTS.md`) with explicit note that DEV host `3.78.96.188` is the exact same host as `localhost`.

**Tech Stack:** Next.js 15, Docker Compose, Dokploy, Traefik, Markdown.

---

### Task 1: Version image files and update `src/app/page.tsx`
**Files:**
- Modify: `public/images/` (create `*_v2.png` copies of the generated caucasian/European photos)
- Modify: `src/app/page.tsx` (point `<Image>` components to `*_v2.png`)

- [ ] **Step 1: Copy images to versioned filenames**
- [ ] **Step 2: Update `src/app/page.tsx` references**
- [ ] **Step 3: Verify git diff for `src/app/page.tsx`**

### Task 2: Purge Next.js image cache and restart container
**Files:**
- Directory: `/home/ubuntu/apps/job-tech-web/.next/cache/images/`

- [ ] **Step 1: Delete all files in `.next/cache/images`**
- [ ] **Step 2: Restart `jobtech_web` container via docker restart**
- [ ] **Step 3: Verify container is healthy and running**

### Task 3: Document same-node architecture in `AGENTS.md`
**Files:**
- Modify: `/micro_home/Workspace/HIGH_PRIORITY/ctrl/AGENTS.md`
- Modify: `/micro_home/Workspace/congolmerate/AGENTS.md`
- Create: `/micro_home/Workspace/HIGH_PRIORITY/piotr_second/AGENTS.md`

- [ ] **Step 1: Update `ctrl/AGENTS.md` Environments section**
- [ ] **Step 2: Update `congolmerate/AGENTS.md` Environments section**
- [ ] **Step 3: Create local `piotr_second/AGENTS.md` with workspace-specific info**

### Task 4: Verify live site end-to-end
**Commands:**
- `curl -k -s https://jobtech.dockflow.duckdns.org | grep -E "_v2\.png"`
- `curl -k -I https://jobtech.dockflow.duckdns.org/images/hero_v2.png`
- `curl -k -I https://jobtech.dockflow.duckdns.org/_next/image?url=%2Fimages%2Fhero_v2.png&w=1200&q=75 -H 'Accept: image/webp'`

- [ ] **Step 1: Run curl tests and verify HTTP 200 on all versioned images**
