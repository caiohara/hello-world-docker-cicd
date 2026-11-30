# Hello DevOps

Atividade prática da disciplina Desenvolvimento com DevOps: Gerenciamento de Containers.

Criei uma aplicação simples em Node.js que responde "Hello World!", coloquei ela em um container Docker e configurei um workflow no GitHub Actions para testar e fazer o deploy automaticamente.

## Como rodar

Com Node.js:

    npm test
    npm start

Com Docker:

    docker build -t hello-devops .
    docker run --rm --init -p 3000:3000 hello-devops

Depois é só acessar http://localhost:3000.

## Pipeline

O workflow fica em `.github/workflows/deploy.yml` e roda a cada push na branch `main`. Ele tem duas etapas:

1. **Testes:** instala o Node e roda os testes.
2. **Deploy:** se os testes passarem, gera a imagem Docker e publica no GitHub Container Registry. A imagem aparece na seção Packages do repositório.