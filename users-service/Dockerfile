FROM node:18-alpine
WORKDIR /app
COPY package.json peckage-lock.json* ./
RUN npm install
COPY . . 
EXPOSE 3001     
CMD ["node", "src/index.js"]
USER root
RUN chown -R node:node /app
USER node


