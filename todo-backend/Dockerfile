
# Use Node.js 22
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy project files
COPY . .

# Build NestJS application
RUN npm run build

# Expose backend port
EXPOSE 3001

# Start application
CMD ["node", "dist/main.js"]
