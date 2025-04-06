FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY prisma ./prisma/
RUN npx prisma generate

COPY . .
RUN npm run build

EXPOSE 3000

CMD sh -c "\
  echo 'Waiting for database connection...' && \
  until nc -z mysql_db 3306; do \
    echo 'Database port 3306 not reachable... retrying'; \
    sleep 2; \
  done; \
  echo 'Database is reachable! Running migrations...'; \
  npx prisma migrate deploy && \
  npx prisma db seed && \
  NODE_ENV=production node server.js"