FROM node

WORKDIR /app

# Install backend shared dependencies
COPY package*.json ./
RUN npm install

# Copy Gateway package files
COPY gateway/package*.json ./gateway/

# Install Gateway dependencies in its own folder
WORKDIR /app/gateway
RUN npm install

# Copy Gateway and shared code
WORKDIR /app
COPY gateway ./gateway
COPY shared ./shared

WORKDIR /app/gateway

EXPOSE 8000

CMD ["npm", "start"]
