# Livros API

API REST para gerenciamento de uma biblioteca pessoal de livros, desenvolvida com Node.js, Express e MongoDB. Faz parte do CRUD do Desafio II e III (React Native + Backend).

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB com Mongoose
- CORS
- Dotenv

## Estrutura do projeto

```
livros-api/
├── src/
│   ├── config/
│   │   └── db.js              # Conexão com o MongoDB
│   ├── controllers/
│   │   └── livroController.js # Lógica das operações CRUD
│   ├── models/
│   │   └── Livro.js           # Schema do Livro (Mongoose)
│   └── routes/
│       └── livroRoutes.js     # Rotas da API
├── index.js                   # Arquivo principal do servidor
├── .env.example                # Exemplo de variáveis de ambiente
└── package.json
```

## Pré-requisitos

- Node.js instalado (versão 18 ou superior recomendada)
- Uma conta no [MongoDB Atlas](https://www.mongodb.com/atlas) (ou MongoDB local instalado)

## Instalação e execução

1. Clone o repositório:
```bash
git clone <link-do-repositorio>
cd livros-api
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:
```bash
cp .env.example .env
```

4. Edite o arquivo `.env` e insira sua string de conexão do MongoDB:
```
MONGO_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/livros-db
PORT=3000
```

5. Inicie o servidor:
```bash
# Modo desenvolvimento (com reinício automático)
npm run dev

# Modo produção
npm start
```

O servidor estará disponível em `http://localhost:3000`.

## Rotas da API

| Método | Rota              | Descrição                     |
|--------|--------------------|-------------------------------|
| GET    | /api/livros        | Lista todos os livros         |
| GET    | /api/livros/:id     | Busca um livro pelo ID        |
| POST   | /api/livros        | Cria um novo livro            |
| PUT    | /api/livros/:id     | Atualiza um livro existente   |
| DELETE | /api/livros/:id     | Remove um livro                |

### Exemplo de corpo de requisição (POST/PUT)

```json
{
  "titulo": "O Hobbit",
  "autor": "J.R.R. Tolkien",
  "genero": "Fantasia",
  "anoPublicacao": 1937,
  "lido": true
}
```

## Observações

- Para que o aplicativo mobile (Expo) consiga acessar a API rodando localmente, utilize o IP da sua máquina na rede local (ex: `http://192.168.0.10:3000`) em vez de `localhost`, já que o emulador/dispositivo físico não reconhece `localhost` como o computador host.
- Caso prefira hospedar a API, serviços como Render ou Railway funcionam bem para projetos Node.js gratuitos.
