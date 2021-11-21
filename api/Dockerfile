
FROM node:16 AS builder
LABEL "maintainer"="Esra"

WORKDIR /app
COPY package.json yarn.lock /app/

RUN yarn 

COPY tsconfig.json /app/
COPY src /app/src/
RUN yarn build

FROM node:slim AS runtime

USER node

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8000

COPY --chown=node:node --from=builder "/app/dist/" "/app/dist/"
COPY --chown=node:node --from=builder "/app/node_modules/" "/app/node_modules/"
COPY --chown=node:node --from=builder "/app/package.json" "/app/package.json"

EXPOSE $PORT

CMD ["yarn", "start"]
