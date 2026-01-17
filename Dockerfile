FROM node:18-alpine

WORKDIR /app

# Install deps
COPY package*.json ./
RUN npm install

# Copy all project files
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build TypeScript → JavaScript
RUN npm run build

# ENV
ENV NODE_ENV=production

EXPOSE 7001
CMD ["node", "dist/server.js"]
