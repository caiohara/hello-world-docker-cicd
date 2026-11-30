# Imagem Alpine para reduzir o tamanho final
FROM node:24-alpine

ENV NODE_ENV=production

WORKDIR /app

# A aplicação não possui dependências externas, portanto não há etapa de npm install
COPY package.json ./
COPY src ./src

# Execução com usuário sem privilégios de root
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]