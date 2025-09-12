# Sistema de Agendamentos para Clínica (Vue + Node/Express + MongoDB)

Uma aplicação completa para clínicas médicas com autenticação JWT, agendamento de consultas, busca de endereço por CEP (ViaCEP) e alerta de chuva (OpenWeatherMap). Projeto pronto para desenvolvimento local e execução com Docker Compose.

- Frontend: Vue 3 + Vite + Vue Router + TailwindCSS
- Backend: Node.js + Express + Mongoose (MongoDB)
- Integrações: ViaCEP (endereços) e OpenWeatherMap (previsão de chuva)


## Sumário
- Visão Geral
- Funcionalidades
- Arquitetura & Pastas
- Como Rodar (Docker Compose)
- Como Rodar Localmente (sem Docker)
- Variáveis de Ambiente
- Fluxo de Autenticação e Perfis
- Endpoints Principais da API
- Telas do Frontend
- Troubleshooting (erros comuns)


## Visão Geral
O objetivo é informatizar o processo de agendamento da clínica:
- Usuários podem se cadastrar e fazer login (pacientes, secretários e admin).
- Pacientes criam agendamentos em horários disponíveis; o sistema informa se há previsão de chuva na data.
- Endereço é preenchido via CEP, com possibilidade de o usuário complementar logradouro/bairro.
- Funcionários (SECRETARIO/ADMIN) acessam um painel com todos agendamentos e lista de usuários.


## Funcionalidades
- Autenticação JWT (token simples, enviado no header Authorization, sem prefixo Bearer)
- Cadastro de usuários com enriquecimento de endereço via ViaCEP
- Agendamento de consultas com verificação de horário duplicado
- Integração com OpenWeatherMap para indicar "previsão de chuva" na data do agendamento
- Painel administrativo (staff) com listagem de agendamentos e usuários
- Separação de acessos por perfil (Paciente vs Funcionário)


## Arquitetura & Pastas
- backend/
  - src/
    - app.ts (servidor Express, rotas e middlewares)
    - routes/ (users, schedule)
    - controllers/ (lógica de entrada e saída HTTP)
    - service/ (regras de negócio)
    - client/ (ViaCEP, OpenWeatherMap)
    - database/ (conexão e schemas do Mongoose)
    - utils/ (parse de datas)
- frontend/
  - src/
    - main.js (router + guards)
    - views/ (Login, Register, Schedule, MyAppointments, AdminDashboard)
    - components/ (NavBar)
    - store/auth.js (token, usuário atual)
    - lib/api.js (axios com baseURL e injeção do token)
    - utils/ (jwt.js, date.js)


## Como Rodar (Docker Compose)
Pré-requisitos: Docker e Docker Compose.

1) Opcional: defina a chave do OpenWeatherMap (para previsões mais confiáveis):
- Linux/macOS: export OPENWEATHER_KEY="sua_chave_aqui"
- Windows (PowerShell): $Env:OPENWEATHER_KEY="sua_chave_aqui"

2) Na raiz do repositório, execute:

```
docker compose up --build
```

Serviços iniciados:
- MongoDB: mongodb:27017 (exposto em localhost:27017)
- Backend: http://localhost:3000
- Frontend: http://localhost:5173

O frontend consome a API via VITE_API_BASE_URL=http://localhost:3000 (definido no Compose).

Para parar:
```
docker compose down
```


## Como Rodar Localmente (sem Docker)
1) Backend
- Requisitos: Node 18+ e MongoDB disponível
- Configurar variável MONGO_URI (ou usar a padrão local)
- Instalar deps e iniciar em modo dev:
```
cd backend
npm install
npm start
```
O backend sobe em http://localhost:3000.

2) Frontend
- Requisitos: Node 18+
- Configure VITE_API_BASE_URL se o backend estiver em outra URL (default http://localhost:3000)
- Instale deps e inicie Vite:
```
cd frontend
npm install
npm run dev
```
Vite abre em http://localhost:5173.


## Variáveis de Ambiente
Backend:
- MONGO_URI: URI do MongoDB. Padrão no Compose: mongodb://admin:admin123@mongodb:27017/minha_clinica?authSource=admin
- OPENWEATHER_KEY: chave da API do OpenWeatherMap (há um valor de desenvolvimento no código)

Frontend:
- VITE_API_BASE_URL: URL base do backend (default http://localhost:3000)


## Fluxo de Autenticação e Perfis
- O backend retorna um JWT em /users/login.
- O frontend guarda o token no localStorage e injeta o valor diretamente no header Authorization (sem Bearer).
- Guards de rota:
  - Paciente: acesso a /schedule e /my-appointments
  - Funcionários (ADMIN, SECRETARIO): acesso a /admin; não veem a tela de agendar
- Redirecionamento inicial:
  - Logado e paciente: /schedule
  - Logado e staff: /admin
  - Não logado: /login


## Endpoints Principais da API
- Users
  - POST /users/register: cria usuário. Body segue a interface IUser; endereço é enriquecido via CEP.
  - POST /users/login: retorna { token }.
  - GET  /users/list: lista usuários (uso do painel admin).
  - GET  /users/list/:id: busca usuário por id.

- Schedule (requer header Authorization com token JWT)
  - GET  /schedule/pacient?email=...: agendamentos do paciente
  - POST /schedule/pacient: cria agendamento do paciente autenticado
    - Body: { date: "dd/MM/yyyy hh:mm:ss" }
  - GET  /schedule: todos os agendamentos (exibido no painel admin)

Formato de data aceito no backend: dd/MM/yyyy hh:mm:ss (ex.: 12/09/2025 15:00:00).


## Telas do Frontend
- Login: autenticação e redirecionamento conforme perfil.
- Cadastro: inclui CEP e campos extras para rua/bairro caso o CEP não retorne esses dados.
- Agendar (Paciente): cria agendamento e informa se há chuva prevista.
- Meus Agendamentos (Paciente): lista do próprio usuário.
- Painel Administrativo (Staff): tabela de agendamentos e lista de usuários.


## Troubleshooting
- Aviso do Compose sobre "version" obsoleta: informativo; pode ser removido sem impacto.
- Não conecta no MongoDB ao usar Docker: verifique variáveis MONGO_URI e se o serviço mongodb está saudável.
- Token inválido/expirado: o frontend limpa o token e redireciona ao login.
- CORS: habilitado no backend por padrão.
- Porta 5173/3000 ocupada: altere mapeamentos no docker-compose.yml ou ajuste a config do Vite/Express.