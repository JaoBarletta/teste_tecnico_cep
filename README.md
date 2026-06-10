# teste_tecnico_cep

Teste técnico para cadastro de clientes com consulta automática de CEP via API externa.

O projeto é dividido em duas partes:

- Backend em PHP puro, responsável por expor a API REST, validar os dados e persistir os cadastros no MySQL.
- Frontend em React + TypeScript + Vite, responsável pela interface de cadastro e pela listagem dos clientes.

## Visão geral

O fluxo principal funciona assim:

1. O usuário informa o CEP no formulário.
2. O backend consulta a API do ViaCEP e retorna os dados do endereço.(A API oficial dos Correios exige credenciais comerciais. Como não há credenciais disponíveis para ambiente de teste, foi utilizada a API pública ViaCEP como fonte de consulta, mantendo a arquitetura preparada para substituir futuramente pelo serviço oficial dos Correios.)
3. O formulário preenche automaticamente logradouro, bairro, cidade e UF.
4. O cadastro é salvo no banco de dados.
5. A lista de clientes é atualizada na tela sem precisar recarregar a página.

## Tecnologias

- PHP 8+
- MySQL
- Composer
- React 19
- TypeScript
- Vite
- Axios

## Estrutura do projeto

```text
teste_tecnico_cep/
├── back-end/
│   ├── composer.json
│   ├── database/
│   │   └── migrations.sql
│   ├── public/
│   │   └── index.php
│   └── src/
│       ├── config/
│       ├── Controllers/
│       ├── Helpers/
│       ├── Repositories/
│       ├── Routes/
│       └── Services/
└── front-end/
    └── front-end/
        ├── package.json
        └── src/
            ├── App.tsx
            ├── components/
            ├── services/
            └── types/
```

## Funcionalidades

- Consulta de CEP com preenchimento automático de endereço.
- Cadastro de clientes com validações básicas no backend.
- Listagem dos clientes cadastrados em uma tabela responsiva.
- Feedback visual para sucesso, erro e carregamento.

## Pré-requisitos

- PHP 8 ou superior
- MySQL ou MariaDB
- Composer
- Node.js 18+ e npm
- Ambiente local com acesso ao XAMPP ou servidor PHP equivalente

## Banco de dados

O schema inicial está em [back-end/database/migrations.sql](back-end/database/migrations.sql).

Ele cria:

- o banco `teste_cep`
- a tabela `customers`

## Variáveis de ambiente

Crie um arquivo `.env` dentro de [back-end](back-end) com as variáveis abaixo:

```env
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=teste_cep
DB_USERNAME=root
DB_PASSWORD=
VIA_CEP_URL=https://viacep.com.br/ws
```

## Instalação e execução

### 1. Backend

Entre na pasta do backend:

```bash
cd back-end
```

Instale as dependências:

```bash
composer install
```

Importe o arquivo [database/migrations.sql](back-end/database/migrations.sql) no MySQL.

Depois inicie o servidor apontando para a pasta `public`.

Exemplo com o servidor embutido do PHP:

```bash
php -S localhost:8000 -t public
```

Se estiver usando XAMPP, configure o Apache para servir a pasta `back-end/public`.

### 2. Frontend

Entre na pasta do frontend:

```bash
cd front-end/front-end
```

Instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

## Endpoints da API

Base local utilizada pelo frontend:

```text
http://localhost/teste_tecnico_cep/back-end/public/api
```

### `GET /api/cep/{cep}`

Consulta o CEP informado na API ViaCEP e devolve os dados do endereço.

Exemplo:

```http
GET /api/cep/01001000
```

### `GET /api/customers`

Retorna a lista de clientes cadastrados em ordem decrescente de `id`.

### `POST /api/customers`

Cria um novo cliente.

Exemplo de payload:

```json
{
	"name": "Maria Silva",
	"email": "maria@email.com",
	"cep": "01001-000",
	"logradouro": "Praça da Sé",
	"numero": "100",
	"complemento": "Apto 12",
	"bairro": "Sé",
	"cidade": "São Paulo",
	"uf": "SP"
}
```

## Validações aplicadas no backend

- `name`, `email`, `cep`, `logradouro`, `numero`, `bairro`, `cidade` e `uf` são obrigatórios.
- O e-mail é validado com `FILTER_VALIDATE_EMAIL`.
- O CEP deve ter formato válido com 8 dígitos.
- A UF deve ter exatamente 2 letras.

## Interface do frontend

O frontend foi organizado em dois blocos principais:

- formulário de cadastro com consulta automática do CEP
- tabela de listagem de clientes

O layout é responsivo e foi pensado para apresentação em teste técnico, com foco em clareza, hierarquia visual e comportamento coerente com o sistema.

## Observações

- O backend libera CORS para consumo local pelo frontend.
- O cadastro de um cliente atualiza a listagem automaticamente na própria interface.
- A integração com ViaCEP depende de acesso à internet durante a consulta do CEP.

## Scripts do frontend

Dentro de [front-end/front-end](front-end/front-end):

- `npm run dev` inicia o ambiente de desenvolvimento.
- `npm run build` gera a build de produção.
- `npm run preview` visualiza a build localmente.
- `npm run lint` executa o ESLint.

## Resultado esperado

Ao rodar a aplicação, você deve conseguir:

1. Consultar um CEP e preencher o endereço automaticamente.
2. Salvar um cliente no banco.
3. Visualizar o cliente imediatamente na tabela, sem atualizar a página.