FROM node:24-bookworm-slim AS site
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /src
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . ./
ARG OPENHEALTH_REPOSITORY_URL=https://github.com/whatifthisworks/openhealth
ENV OPENHEALTH_DOCS_URL=https://docs.openhealth.whatifthis.works/ \
    OPENHEALTH_DEMO_URL=https://demo.openhealth.whatifthis.works/
RUN OPENHEALTH_STANDALONE=1 npm run build

FROM node:24-bookworm-slim AS website
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=site --chown=node:node /src/.next/standalone ./
COPY --from=site --chown=node:node /src/.next/static ./.next/static
COPY --from=site --chown=node:node /src/public ./public
RUN install -d -o node -g node -m 0700 /var/lib/openhealth-survey
USER node
CMD ["node", "server.js"]

FROM caddy:2.11.9-alpine AS gateway
COPY deploy/Caddyfile /etc/caddy/Caddyfile
