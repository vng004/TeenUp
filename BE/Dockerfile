# Sử dụng node:16 làm base image
FROM node:16

# Cài đặt thư mục làm việc
WORKDIR /app

# Copy package.json và package-lock.json
COPY package*.json ./

# Cài đặt dependencies
RUN npm install

# Copy tất cả các file còn lại vào container
COPY . .

# Cổng mà ứng dụng sẽ chạy
EXPOSE 8686

# Lệnh để chạy ứng dụng
CMD ["npm", "run", "start"]
