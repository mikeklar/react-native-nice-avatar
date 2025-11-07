# Use Node 20 LTS which is compatible with Expo 54 and React Native 0.81
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install required system dependencies
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    git \
    bash

# Copy main package files
COPY package.json ./

# Copy package-lock if it exists
COPY package-lock.json* ./

# Increase npm install timeout and retry
RUN npm config set fetch-timeout 300000 && \
    npm config set fetch-retry-mintimeout 20000 && \
    npm config set fetch-retry-maxtimeout 120000 && \
    npm install --legacy-peer-deps --no-optional 2>&1 | tail -50

# Copy entire source first
COPY . .

# Install example dependencies
WORKDIR /app/example
RUN npm install --legacy-peer-deps --no-optional 2>&1 | tail -50

# Go back to app root
WORKDIR /app

# Expose Expo ports
EXPOSE 8081 19000 19001 19002 19003

# Set environment variables for Expo
ENV EXPO_PUBLIC_DOMAIN="localhost:19000" \
    NODE_ENV=development \
    REACT_NATIVE_PACKAGER_HOSTNAME=0.0.0.0 \
    EXPO_USE_STATIC_MEDIA=true

# Start Expo development server
CMD ["sh", "-c", "cd example && npm start"]
