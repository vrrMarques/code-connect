# Página De Login Code Connect

## Summary

Criar a página de login como primeira tela do app web, fiel ao layout anexado, usando Atomic Design, Tailwind CSS e componentes preparados para reutilização futura na página de cadastro. A entrega será uma UI funcional com estado local, validação básica e sem integração real com API nesta etapa.

## Key Changes

- Configurar Tailwind no Vite: adicionar `tailwindcss` e `@tailwindcss/vite`, atualizar `vite.config.ts` e importar Tailwind em `src/index.css`, seguindo o fluxo oficial para Vite.
- Adicionar testes frontend com Vitest, Testing Library, `jsdom` e `@testing-library/jest-dom`, com script `test` no package do web.
- Substituir o starter Vite em `App.tsx` por `LoginPage`.
- Usar os assets públicos existentes:
  - `/banner.png` para o banner principal.
  - `/Github.png` e `/Google.png` para login social.
  - Fundo escuro com marcas d'água decorativas recriadas via CSS/Tailwind, já que não há asset separado do símbolo do layout.

## Component Design

- `atoms`: `Button`, `TextField`, `Checkbox`, `SocialButton`, `BrandWatermark`.
- `molecules`: `AuthDivider`, `RememberForgotRow`, `SocialLoginGroup`, `AuthSwitchPrompt`.
- `organisms`: `LoginForm`, com campos de email/usuário e senha, “lembrar-me”, link “Esqueci a senha”, botão principal e login social.
- `templates`: `AuthLayout`, recebendo `bannerSrc`, `bannerAlt`, `children` e slots/textos para permitir reaproveitamento na futura página de cadastro com outro banner e outro formulário.
- `pages`: `LoginPage`, compondo `AuthLayout` + `LoginForm`.

## Behavior

- Campos controlados para email/usuário, senha e lembrar-me.
- Submit local com `preventDefault`; valida campos obrigatórios e exibe mensagens acessíveis quando vazios.
- Botões sociais terão handlers locais placeholder, sem chamada externa.
- Links “Esqueci a senha” e “Crie seu cadastro!” ficam como anchors sem rota real por enquanto.
- Layout responsivo: desktop em duas colunas dentro do painel; mobile empilha formulário e banner, evitando overflow e mantendo o formulário como foco principal.

## Test Plan

- Testar renderização da `LoginPage` com título, campos, banner e botões sociais.
- Testar `TextField`, `Checkbox`, `Button` e `SocialButton` para props essenciais, estados visíveis e interações.
- Testar `LoginForm`: digitação, toggle de lembrar-me, submit válido e mensagens em submit inválido.
- Rodar `corepack pnpm web:build`, `corepack pnpm web:lint` e o novo `corepack pnpm --filter web test`.

## Assumptions

- Esta entrega não cria rotas nem integra autenticação com backend.
- A página de cadastro não será implementada agora, mas `AuthLayout` será genérico o bastante para receber outro banner e outro formulário depois.
- O texto visual seguirá o mock: “Login”, “Boas-vindas! Faça seu login.”, “Email ou usuário”, “Senha”, “Lembrar-me”, “Esqueci a senha”, “ou entre com outras contas”, “Ainda não tem conta?” e “Crie seu cadastro!”.
