# PC WORTH: KACHI ARENA - game server + browser client on one port.
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY shared/package.json shared/
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci
COPY shared shared
COPY server server
COPY client client
RUN npm run build -w client

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=7350
COPY package.json package-lock.json ./
COPY shared shared
COPY server server
COPY client/package.json client/
RUN npm ci --omit=dev -w server -w shared --include-workspace-root=false || npm ci --omit=dev
COPY --from=build /app/client/dist client/dist
EXPOSE 7350
USER node
CMD ["node", "server/src/index.js"]
