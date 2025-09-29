# Weather Forecast

Aplicação web para previsão do tempo nas principais capitais do Brasil, exibindo informações detalhadas como temperatura, condição climática, índice UV, destaques do dia e condições marítimas (ondas). Desenvolvida com React, TypeScript, Zustand, TailwindCSS e Vite.

## Funcionalidades

- Visualização da previsão do tempo para várias capitais brasileiras
- Destaques do dia (temperatura, UV, condições)
- **Previsão de ondas:** altura e direção das ondas para o período da manhã
- Interface responsiva e moderna
- Atualização automática dos dados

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

## Contribuição

1. Faça um fork do projeto
2. Crie uma branch (`git checkout -b feature/sua-feature`)
3. Commit suas alterações (`git commit -m 'feat: minha feature'`)
4. Push na branch (`git push origin feature/sua-feature`)
5. Abra um Pull Request

---

Projeto para fins de estudo e demonstração. Dados meteorológicos e marítimos fornecidos pelo INPE (proxy configurado em `vite.config.ts`).
