FROM oven/bun:1 AS base
WORKDIR /app

# 1. Copy manifests (file daftar paket)
COPY package.json bun.lock ./
COPY apps/backend/package.json ./apps/backend/
COPY packages/shared/package.json ./packages/shared/

# 2. Install semua dependensi (tanpa menjalankan script otomatis)
RUN bun install --ignore-scripts

# 3. Copy semua kodingan (termasuk folder prisma)
COPY apps/backend ./apps/backend
COPY packages/shared ./packages/shared

# 4. Pindah ke folder backend untuk generate prisma
WORKDIR /app/apps/backend
RUN bunx prisma generate

EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]