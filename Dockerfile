FROM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS runtime-base
ENV NODE_ENV=production PORT=8080 DATA_DIR=/data PUBLIC_ORIGIN=https://swirlit.dev
WORKDIR /app
# Runtime dependencies, including the PostgreSQL driver, are bundled by Vite.
RUN apk upgrade --no-cache \
    && rm -rf /usr/local/lib/node_modules/npm /opt/yarn-* \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/yarn /usr/local/bin/yarnpkg \
    && mkdir -p /data /app/dist/client /app/dist/runtime \
    && chmod 0755 /app/dist /app/dist/client /app/dist/runtime \
    && chown node:node /data
COPY --chown=node:node package.json ./
COPY --chown=node:node db/migrations ./db/migrations
USER node
EXPOSE 8080
CMD ["node", "dist/runtime/main.js"]

# This file builds the site from source; CI packages its verified build with
# Dockerfile.runtime instead.
FROM node:26.13.1-alpine@sha256:6bd9ab43c0ec0190ca7b2d193906cb8b7edf6e7f4afa43ddeccd6452710bffb5 AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# The Swirl Cloud help center comes from the context's .help/ (run `npm run help`
# first); --ignore-scripts skips the prebuild fetch, which needs git and GitLab.
RUN test -r .help/sections.yaml && npm run build --ignore-scripts

FROM runtime-base AS runtime
COPY --from=build --chown=node:node /app/dist/client ./dist/client
COPY --from=build --chown=node:node /app/dist/runtime ./dist/runtime
RUN test -r ./dist/runtime/main.js && test -r ./dist/client/robots.txt \
    && test -r ./dist/client/.well-known/security.txt \
    && node --check ./dist/runtime/main.js
