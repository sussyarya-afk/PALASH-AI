FROM node:24-bookworm-slim AS frontend
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci
COPY index.html tsconfig*.json vite.config.ts ./
COPY public ./public
COPY src ./src
ENV VITE_API_BASE_URL=/
RUN npm run build

FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PALASH_WEB_DIR=/app/web AUDIO_DIR=/data/audio SESSION_COOKIE_SECURE=true
WORKDIR /app/backend
COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt \
    && groupadd --gid 10001 palash \
    && useradd --uid 10001 --gid 10001 --no-create-home palash \
    && install -d -o palash -g palash /data/audio
COPY backend/ ./
COPY --from=frontend /build/dist /app/web
USER palash
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
