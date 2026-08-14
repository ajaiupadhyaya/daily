# Build stage for shared types
FROM node:20-alpine AS shared-builder
WORKDIR /app/shared
COPY shared/package*.json ./
RUN npm ci
COPY shared/ ./
RUN npm run build

# Build stage for client
FROM node:20-alpine AS client-builder
WORKDIR /app
COPY client/package*.json ./client/
COPY --from=shared-builder /app/shared ./shared
WORKDIR /app/client
RUN npm ci
COPY client/ ./
RUN npm run build

# Production stage
FROM node:20-alpine
WORKDIR /app

# Install production dependencies
COPY server/package*.json ./
COPY --from=shared-builder /app/shared /app/node_modules/@daily/shared
RUN npm ci --only=production

# Copy server code
COPY server/ ./

# Copy built client
COPY --from=client-builder /app/client/dist ./public

# Create uploads directory
RUN mkdir -p uploads

# Expose port
EXPOSE 3001

# Set production environment
ENV NODE_ENV=production
ENV UPLOAD_DIR=/app/uploads

# Start server
CMD ["node", "dist/index.js"]
