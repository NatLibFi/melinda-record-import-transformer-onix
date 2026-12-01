FROM docker.io/node:26-alpine

WORKDIR /home/node
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --ignore-scripts --omit=dev

COPY --chown=node:node src ./src

CMD ["/usr/local/bin/node", "./src/index.js"]
