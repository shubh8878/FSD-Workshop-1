FROM node:22-alpine

WORKDIR /usr/src/app

# Copy package manifests and install production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy application source files
COPY server.js ./
COPY models ./models

ENV PORT=3000
EXPOSE 3000

CMD ["npm", "start"]
