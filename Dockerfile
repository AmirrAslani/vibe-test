# step 1: build
FROM node:18-alpine AS builder
WORKDIR /app

# install dependencies
COPY package*.json ./
RUN npm install

# copy project code
COPY . .

# build project
RUN npm run build

# step 2: run project
FROM node:18-alpine AS runner
WORKDIR /app

# only necessary files
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
