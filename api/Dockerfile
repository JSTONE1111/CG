
FROM node:16 AS builder
LABEL "maintainer"="Esra"

WORKDIR /app
COPY package.json yarn.lock /app/

RUN yarn 

COPY tsconfig.json /app/
COPY src /app/src/
RUN yarn build

FROM node:slim AS runtime

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8000
ENV MONGO_URL=mongodb+srv://admin:admin@cluster0.x1mfs.mongodb.net/commongood?retryWrites=true&w=majority
ENV COMMON_GOOD_FACTORY_ADDRESS=0x8e30d731D827b41FfFF6E55BC1624B96833D5C89
ENV COMMON_GOOD_PLEDGE_TOKEN_ADDRESS=0x5AdADf1cE463D2f73D3D35d1bDC45BB6426685C2
ENV WEB3_NODE_PROVIDER=https://ropsten.infura.io/v3/2b07ffe6591f40419b9f0dafc7ccddba

COPY --from=builder "/app/dist/" "/app/dist/"
COPY --from=builder "/app/node_modules/" "/app/node_modules/"
COPY --from=builder "/app/package.json" "/app/package.json"

EXPOSE $PORT

CMD ["yarn", "start"]
