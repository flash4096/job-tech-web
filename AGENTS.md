# 🤖 Agent Rules & Architecture (`piotr_second / JOB-TECH`)

## 🌐 1. Environment & Architecture
- **Workstation & DEV Node**: `3.78.96.188` (localhost).
  - **ВАЖНО:** Рабочая станция агента и DEV-нода — это **ОДНА И ТА ЖЕ НОДА** (`localhost`).
  - Dokploy, Docker и Traefik крутятся локально прямо на этом сервере.
  - Контейнер приложения: `jobtech_web` (Next.js 15), монтирует папку `/home/ubuntu/apps/job-tech-web -> /app`.
  - Live sync выполняется процессом `python3 /micro_home/Workspace/ctrl/ctrl.py sync --env dev` (синхронизирует `/micro_home/Workspace/HIGH_PRIORITY/piotr_second/` в `/home/ubuntu/apps/job-tech-web/`).

## 🖼️ 2. Static Assets & Images
- Все сгенерированные фото лежат в `public/images/` и `images_gen/`.
- Чтобы предотвратить залипание кэша Next.js (`/.next/cache/images`) и браузерного кэша пользователей, файлы изображений версионируются (`*_v2.png`).
- При замене изображений обязательно очищать кэш Next.js (`docker exec -u 0 jobtech_web rm -rf /app/.next/cache/images`) и перезапускать контейнер при необходимости.
