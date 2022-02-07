FROM node:lts-alpine as builder
WORKDIR /app
COPY . .
RUN apk update && apk add git
RUN yarn
RUN yarn build

FROM nginx:stable-alpine
COPY --from=builder /app/build /usr/share/nginx/html/
RUN apk add --update nodejs
RUN apk add --update npm
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

#CMD ["nginx", "-g", "daemon off;"]
CMD ["/bin/sh", "-c", "npx react-inject-env set -d /usr/share/nginx/html/ && nginx -g \"daemon off;\""]

