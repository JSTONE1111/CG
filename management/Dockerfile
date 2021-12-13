FROM node:16 AS builder

ENV NODE_ENV development

WORKDIR /app
COPY . .
RUN ls -l
COPY gnosis-safe .
RUN yarn 
RUN yarn build

EXPOSE 3000

CMD ["yarn", "start"]
