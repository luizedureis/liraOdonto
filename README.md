# Lira Odonto

## Como rodar o front

Pré-requisito: **Node.js 20.19+ ou 22.12+** (o Vite 8 não roda em versões mais antigas). Confira com `node -v`.

Na raiz do projeto (onde está o `package.json`):

```bash
npm install
```

```bash
npm run dev
```

O Vite sobe o servidor de desenvolvimento em http://localhost:5173.

### Se o `npm install` não funcionar

**1. PowerShell bloqueando o npm** (erro tipo *"a execução de scripts foi desabilitada neste sistema"* / *"running scripts is disabled"*):

Rode uma vez, no PowerShell:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Ou use `npm.cmd` no lugar de `npm` (ex.: `npm.cmd install`, `npm.cmd run dev`), ou rode pelo Prompt de Comando (cmd) / Git Bash.

**2. Node desatualizado** (erros de `engine`, `Unsupported engine`, ou o Vite não sobe): instale a versão LTS em https://nodejs.org e abra um terminal novo.

**3. `node_modules` quebrado ou erro de permissão (`EPERM`, `EBUSY`)**: feche o VS Code/servidor que esteja rodando e reinstale do zero:

```powershell
Remove-Item -Recurse -Force node_modules
npm cache clean --force
npm ci
```

(`npm ci` instala exatamente as versões do `package-lock.json`.)

**4. Erro de conflito de dependências (`ERESOLVE`)**:

```bash
npm install --legacy-peer-deps
```

### Outros scripts

- `npm run build`: gera o build de produção em `dist/`
- `npm run preview`: serve o build de produção localmente
- `npm run lint`: roda o ESLint

---

## Sobre o template (React + Vite)

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
