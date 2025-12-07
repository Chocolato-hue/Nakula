# Use Node 22 Alpine for lightweight image
FROM node:22-alpine

# Install system dependencies
RUN apk add --no-cache git bash

# Set working directory
WORKDIR /app

# Copy package files (for caching)
COPY package*.json ./

# Install all dependencies including dev
RUN npm ci

# Copy the rest of the code (optional, but local mounting will overwrite it)
COPY . .

# Expose Next.js dev server port
EXPOSE 3000

# Start Next.js in development mode
CMD ["npm", "run", "dev"]
