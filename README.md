# Weather Forecast

Aplicação web que fornece previsões do tempo para as capitais da região Sudeste do Brasil (São Paulo, Rio de Janeiro, Belo Horizonte e Vitória). Apresenta informações detalhadas, como temperatura máxima e mínima, previsão de ondas (altura e direção durante o período da manhã), índice UV (IUV) e destaques do dia. Desenvolvida com React, TypeScript, Zustand, TailwindCSS e Vite, com foco em performance, usabilidade e design responsivo.

## Funcionalidades

- Visualização da previsão do tempo para várias capitais brasileiras
- Destaques do dia (temperatura, UV, condições)
- **Previsão de ondas:** altura e direção das ondas para o período da manhã
- Interface responsiva e moderna

## Tecnologias Utilizadas

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) (build e dev server)
- [TailwindCSS](https://tailwindcss.com/) (estilização)
- [Zustand](https://zustand-demo.pmnd.rs/) (gerenciamento de estado)
- [Axios](https://axios-http.com/) (requisições HTTP)
- [Lucide React](https://lucide.dev/) (ícones)

## Como rodar o projeto localmente

1. **Clone o repositório:**
   ```bash
   git clone <url-do-repo>
   cd Weather-forecast
   ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
4. Acesse `http://localhost:5173` no navegador.

## Estrutura de Pastas

```
src/
  assets/         # Imagens e logos
  components/     # Componentes reutilizáveis (Card, Header, Footer, etc)
  config/         # Configurações (ex: ícones do clima)
  lib/            # Funções utilitárias
  mocks/          # Dados mockados para testes
  pages/          # Páginas principais (ex: Home)
  routes/         # Definição de rotas
  services/       # Serviços de API
  store/          # Gerenciamento de estado (Zustand)
  types/          # Tipagens TypeScript
```

Projeto para fins de estudo e demonstração. Dados meteorológicos e marítimos fornecidos pelo INPE (proxy configurado em `vite.config.ts`).
