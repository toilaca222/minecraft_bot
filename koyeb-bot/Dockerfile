FROM node:20-alpine

WORKDIR /app

# Cài dependencies trước (cache layer)
COPY package.json ./
RUN npm install --production

# Copy code
COPY bot.js ./

EXPOSE 8000

CMD ["node", "bot.js"]
