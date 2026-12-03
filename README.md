# Gerenciamento de Estacionamento

Controle de **vagas**, **veículos** e **permanências** (entrada e saída).

## Links

- Código: https://github.com/gabriel2704-cc/GerenciaEstacionamento.git
- API (Render): https://estacionamento-api-f1zu.onrender.com/
- Frontend (Vercel): https://gerencia-estacionamento.vercel.app/

## Segurança

- API protegida com **JWT** (expiração 1h), senhas com **bcrypt**, cabeçalhos via **helmet** e rate limit no login.
- Perfis: **A** (administrador) e **U** (usuário). Usuários se cadastram pelo próprio front (`POST /usuarios`) sempre como tipo `U`.
- CRUD das telas exige autenticação; **remoção** (`DELETE`) é restrita a administradores (backend e front). Cada usuário consulta/edita apenas os próprios dados em `/usuarios/me`.
- Variáveis de ambiente (backend): `SECRET` (segredo JWT, obrigatório), `CORS_ORIGIN` (origem permitida; no Render: `https://gerencia-estacionamento.vercel.app`). Arquivo `.env` não é versionado (ver `.env.example`).
- Para promover um usuário a administrador, altere a coluna tipo para 'A' direto no banco (UPDATE usuarios SET tipo = 'A' WHERE email = '...').
- GET / é um health check público; todas as demais rotas, exceto /login e POST /usuarios, exigem JWT.

**Credenciais de teste:**
- Administrador: `admin@estacionamento.com` / `Admin@123`
- Usuário comum: `usuario@estacionamento.com` / `User@123`

## Antes de começar

- `estacionamento-backend/schema.sql`: cria as tabelas `vagas`, `veiculos`, `permanencias` e `usuarios` (com usuários de teste).
- `estacionamento-backend/config.js`: configuração do Knex/Objection, com o banco local e o de produção.
- `estacionamento-backend/.env.example`: modelo das variáveis (`SECRET`, `CORS_ORIGIN`).
- `estacionamento-frontend/.env`: endereço da API (variável `REACT_APP_ENDERECO_API`). Veja o `.env.example`.

## Rodando na minha máquina

1. Crie o banco `estacionamento` no PostgreSQL e execute o `schema.sql` nele.
2. Backend (porta 3001): crie `estacionamento-backend/.env` com `SECRET` e `CORS_ORIGIN`.
   ```bash
   cd estacionamento-backend
   npm install
   npm start
   ```
3. Frontend: crie o arquivo `estacionamento-frontend/.env` com
   `REACT_APP_ENDERECO_API=http://localhost:3001` e rode:
   ```bash
   cd estacionamento-frontend
   npm install
   npm start
   ```

## Roteiro de teste no Postman

1. Crie uma **Collection** e um **Environment** com a variável `url`:
   - produção: `https://estacionamento-api-f1zu.onrender.com`
   - local: `http://localhost:3001`
2. Autenticação: `POST {{url}}/login` com corpo `{"email":"admin@estacionamento.com","senha":"Admin@123"}`.
   - Na aba **Tests** da requisição salve o token: `pm.environment.set('token', pm.response.json().token);`
   - Na Collection, em **Authorization**, selecione `Bearer Token` e valor `{{token}}` (todas as rotas protegidas herdam).
3. Execute nesta ordem (corpo em JSON):

| # | Requisição | O que mostra |
|---|------------|--------------|
| 1 | `POST {{url}}/login` | autenticação (retorna token) |
| 2 | `POST {{url}}/vagas` | insert em vagas (protegido) |
| 3 | `POST {{url}}/veiculos` | insert em veículos (protegido) |
| 4 | `POST {{url}}/permanencias` | insert usando as duas chaves estrangeiras |
| 5 | `GET {{url}}/permanencias` | leitura com JOIN |
| 6 | `PUT {{url}}/permanencias` | update: registra a saída (o `id` vai no corpo) |
| 7 | `DELETE {{url}}/permanencias/:id` | delete (apenas administrador) |

Exemplos de corpo:

```json
POST /login          { "email": "admin@estacionamento.com", "senha": "Admin@123" }
POST /usuarios       { "nome": "Teste", "email": "teste@mail.com", "telefone": "(54)99999-1111", "senha": "123456" }
POST /vagas          { "numero": "A01", "tipo": "carro", "status": "ativa" }
POST /veiculos       { "placa": "ABC1D23", "modelo": "Gol", "cor": "Prata" }
POST /permanencias   { "vaga_id": 1, "veiculo_id": 1, "entrada": "2026-10-21T08:00" }
PUT  /permanencias   { "id": 1, "vaga_id": 1, "veiculo_id": 1, "entrada": "2026-10-21T08:00", "saida": "2026-10-21T10:00" }
GET  /usuarios/me    (retorna apenas o usuário do token)
```

`GET /vagas` sem token retorna 401. `DELETE` com usuário comum retorna 403. Os testes em produção gravam no banco publicado. Ao final, apague o que criou.

## Regras testadas pelo frontend

Placa duplicada, vaga ocupada ou inativa, saída antes da entrada e exclusão de vaga ou veículo com histórico aparecem como mensagem na interface.
