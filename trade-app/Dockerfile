FROM node:22-alpine
WORKDIR /trade-app
COPY package*.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY app ./app
COPY server.js .
USER node
CMD ["npm","start"]
