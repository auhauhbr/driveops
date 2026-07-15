<a id="readme-top"></a>

<div align="center">
  <img src="frontend/public/capa.png" alt="Capa do DriveOps" width="100%">

  <h1>DriveOps</h1>

  <p>
    Inteligência operacional para motoristas autônomos.
  </p>

  <p>
    <img src="https://img.shields.io/badge/status-em_desenvolvimento-2563EB?style=for-the-badge" alt="Status: em desenvolvimento">
    <img src="https://img.shields.io/badge/etapa-dashboard_demonstrativo-1D4ED8?style=for-the-badge" alt="Etapa: dashboard demonstrativo">
    <img src="https://img.shields.io/badge/dados-simulados-F59E0B?style=for-the-badge" alt="Dados simulados">
  </p>

  <p>
    <a href="https://jeffersontadeu.vercel.app">
      <img src="https://img.shields.io/badge/Portfólio-online-0EA5E9?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfólio">
    </a>
    <a href="https://github.com/auhauhbr">
      <img src="https://img.shields.io/badge/GitHub-auhauhbr-181717?style=for-the-badge&logo=github" alt="GitHub">
    </a>
    <a href="https://www.linkedin.com/in/jefferson-tadeu-dos-santos-0ab133380">
      <img src="https://img.shields.io/badge/LinkedIn-Jefferson_Tadeu-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16">
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 19">
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5">
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
    <img src="https://img.shields.io/badge/TanStack_Query-5-FF4154?style=flat-square&logo=reactquery&logoColor=white" alt="TanStack Query 5">
    <img src="https://img.shields.io/badge/Recharts-3-22B5BF?style=flat-square" alt="Recharts 3">
    <img src="https://img.shields.io/badge/.NET-8-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt=".NET 8">
    <img src="https://img.shields.io/badge/ASP.NET_Core-Web_API-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt="ASP.NET Core Web API">
    <img src="https://img.shields.io/badge/xUnit-2-5E2B97?style=flat-square" alt="xUnit 2">
  </p>
</div>

## Sobre o projeto

O DriveOps é uma plataforma web em desenvolvimento para transformar dados da rotina de motoristas autônomos em uma visão operacional clara. A proposta é reunir faturamento, custos, tempo de trabalho, distância e produtividade para que o motorista compreenda não apenas quanto recebeu, mas como sua operação está se comportando.

O projeto está sendo construído em etapas. A fundação técnica, o shell responsivo e o dashboard demonstrativo já estão disponíveis. Os indicadores exibidos atualmente são simulados e servem para validar a experiência, a organização das informações e a identidade visual antes da implementação das regras de negócio e da persistência.

> [!IMPORTANT]
> O DriveOps ainda não está pronto para produção. Não existem autenticação, banco de dados, persistência de jornadas ou APIs de negócio nesta fase. Os dados do dashboard são exclusivamente demonstrativos.

## Estado atual

Já estão implementados:

- frontend desacoplado com Next.js, React e TypeScript;
- API ASP.NET Core organizada em projetos de domínio, aplicação, infraestrutura e apresentação;
- comunicação entre frontend e backend por uma camada HTTP centralizada;
- endpoint `GET /api/health` e indicador discreto de disponibilidade da API;
- CORS configurável para o ambiente de desenvolvimento;
- TanStack Query configurado para estado de servidor;
- shell responsivo com sidebar, topbar, menu mobile e navegação inferior;
- navegação com identificação da rota ativa;
- temas claro e escuro com identidade visual corporativa;
- componentes reutilizáveis de botão, card, badge, skeleton e estados de interface;
- rotas iniciais para os principais módulos do produto;
- dashboard demonstrativo com dados simulados e tipados;
- jornada ativa simulada e indicadores operacionais;
- gráfico responsivo de faturamento acumulado com comparação histórica;
- acompanhamento de meta diária;
- insights operacionais demonstrativos;
- atividade recente adaptada para desktop e mobile;
- lint, verificação TypeScript, build de produção e testes .NET configurados.

## Dashboard demonstrativo

A rota `/dashboard` apresenta uma visão simulada da operação diária e procura responder perguntas úteis ao motorista:

- quanto foi faturado no dia;
- qual é o lucro estimado;
- quanto está sendo ganho por hora;
- qual é o custo operacional;
- como o desempenho atual se compara ao histórico;
- quanto falta para atingir a meta diária;
- quais foram os eventos mais recentes da jornada.

Os mocks ficam separados da apresentação em `frontend/data/dashboard-mock.ts`. Essa organização permite substituir os dados demonstrativos por respostas da API em uma etapa futura sem reescrever toda a interface.

## Como funciona atualmente

```mermaid
flowchart LR
    U["Usuário"] --> F["Frontend Next.js"]
    F --> Q["TanStack Query"]
    Q --> H["GET /api/health"]
    H --> A["DriveOps.Api"]
    A --> AP["DriveOps.Application"]
    AP --> D["DriveOps.Domain"]
    A --> I["DriveOps.Infrastructure"]
    M["Dados simulados tipados"] --> DB["Dashboard demonstrativo"]
    DB --> F
```

O frontend consulta somente o health check neste estágio. Os dados operacionais do dashboard são carregados localmente e não representam registros persistidos.

## Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| [Next.js](https://nextjs.org/) | App Router, rotas, layouts e build do frontend |
| [React](https://react.dev/) | Composição da interface e componentes interativos |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem dos componentes, dados simulados e serviços |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos, tokens visuais e responsividade |
| [TanStack Query](https://tanstack.com/query/latest) | Consulta e estado do health check da API |
| [Recharts](https://recharts.org/) | Gráfico responsivo do dashboard |
| [Lucide React](https://lucide.dev/) | Ícones funcionais da interface |
| [.NET 8](https://dotnet.microsoft.com/) | Plataforma do backend |
| [ASP.NET Core](https://learn.microsoft.com/aspnet/core/) | Web API, controllers, CORS e Swagger |
| [xUnit](https://xunit.net/) | Estrutura de testes do backend |

Outras dependências já instaladas no frontend estão reservadas para etapas futuras e ainda não representam funcionalidades concluídas.

## Estrutura principal

```text
DriveOps/
├── backend/
│   ├── src/
│   │   ├── DriveOps.Api/              # API HTTP, health check, CORS e Swagger
│   │   ├── DriveOps.Application/      # casos de uso e contratos da aplicação
│   │   ├── DriveOps.Domain/           # entidades e regras de domínio
│   │   └── DriveOps.Infrastructure/   # integrações e persistência futuras
│   ├── tests/
│   │   └── DriveOps.Tests/
│   └── DriveOps.sln
├── frontend/
│   ├── app/                            # rotas e layouts do App Router
│   ├── components/                     # shell, dashboard e componentes base
│   ├── data/                           # dados demonstrativos tipados
│   ├── lib/                            # utilitários compartilhados
│   ├── public/                         # assets públicos
│   └── services/api/                   # cliente HTTP e serviços da API
└── README.md
```

### Rotas disponíveis

| Rota | Estado atual |
|---|---|
| `/` | redirecionamento para a visão geral |
| `/dashboard` | dashboard demonstrativo com dados simulados |
| `/journey` | estrutura visual do módulo de jornada |
| `/map` | estrutura visual do módulo de mapa |
| `/rides` | estrutura visual do módulo de corridas |
| `/analytics` | estrutura visual do módulo de analytics |
| `/costs` | estrutura visual do módulo de custos |
| `/goals` | estrutura visual do módulo de metas |
| `/settings` | estrutura visual das configurações |

## Requisitos

- Node.js 20.9 ou superior;
- npm;
- .NET SDK 8.

Banco de dados, Docker e serviços externos não são necessários no estágio atual.

## Instalação local

Após clonar o repositório, instale as dependências do frontend e restaure o backend:

```bash
cd frontend
npm install
cp .env.example .env.local

cd ../backend
dotnet restore DriveOps.sln
```

O arquivo de exemplo configura o frontend para acessar a API em `http://localhost:5013`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5013
```

Não inclua variáveis locais ou segredos em commits.

## Executar localmente

Inicie o backend:

```bash
cd backend
dotnet run --project src/DriveOps.Api --launch-profile http
```

A API estará disponível em:

```text
http://localhost:5013
```

O health check pode ser consultado em:

```text
http://localhost:5013/api/health
```

Em outro terminal, inicie o frontend:

```bash
cd frontend
npm run dev
```

Acesse:

```text
http://localhost:3000/dashboard
```

## Testes e validações

Frontend:

```bash
cd frontend
npm run lint
npx tsc --noEmit
npm run build
```

Backend:

```bash
cd backend
dotnet restore DriveOps.sln
dotnet build DriveOps.sln --no-restore
dotnet test DriveOps.sln --no-build --no-restore
```

## Roadmap

- [x] fundação técnica do frontend e backend;
- [x] comunicação básica por health check;
- [x] shell responsivo e identidade visual;
- [x] temas claro e escuro;
- [x] rotas iniciais dos módulos;
- [x] dashboard demonstrativo com dados simulados;
- [ ] autenticação e gestão de sessão;
- [ ] persistência e banco de dados;
- [ ] cadastro de motorista e veículo;
- [ ] jornadas e corridas funcionais;
- [ ] controle real de custos e combustível;
- [ ] metas persistidas;
- [ ] mapa operacional e geolocalização;
- [ ] analytics baseados em dados reais;
- [ ] insights calculados pela aplicação;
- [ ] notificações e atualizações em tempo real;
- [ ] testes de domínio e integração completos;
- [ ] preparação para deploy e produção.

## Limitações atuais

- os números exibidos no dashboard são simulados;
- o seletor de período ainda não altera os dados;
- apenas o health check é consumido do backend;
- as páginas além do dashboard são placeholders estruturais;
- não existe autenticação, persistência ou banco de dados;
- não existem APIs de jornadas, corridas, custos ou metas;
- os testes do backend ainda são apenas a estrutura inicial do projeto.

## Como contribuir

O projeto ainda está em evolução. Antes de enviar uma contribuição:

1. abra uma issue descrevendo a proposta ou o problema;
2. mantenha a mudança pequena e compatível com a etapa atual do projeto;
3. não inclua credenciais, arquivos de ambiente ou dados pessoais;
4. execute lint, TypeScript, build e testes antes do pull request.

## Autor e contato

- Autor: Jefferson Tadeu dos Santos
- Portfólio: [jeffersontadeu.vercel.app](https://jeffersontadeu.vercel.app)
- GitHub: [github.com/auhauhbr](https://github.com/auhauhbr)
- LinkedIn: [Jefferson Tadeu dos Santos](https://www.linkedin.com/in/jefferson-tadeu-dos-santos-0ab133380)
- E-mail: [tadeu.santos7148@gmail.com](mailto:tadeu.santos7148@gmail.com)

<p align="right">(<a href="#readme-top">voltar ao topo</a>)</p>
