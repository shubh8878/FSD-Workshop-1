FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server.js ./
COPY models ./models

ENV PORT=5000
EXPOSE 5000

CMD ["npm", "start"]
