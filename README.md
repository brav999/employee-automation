# Automação de Testes E2E Mobile
WebdriverIO + Appium + TypeScript — execução local, BrowserStack e LambdaTest HyperExecute

> Estrutura escalável para automação de apps móveis (Android e iOS). Suporta execução local com Appium, dispositivos reais via BrowserStack e execução paralela em nuvem via LambdaTest HyperExecute.

---

## Sumário
- [Sobre](#sobre)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Scripts disponíveis](#scripts-disponíveis)
- [Executando os testes](#executando-os-testes)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Boas práticas](#boas-práticas)
- [Troubleshooting](#troubleshooting)
- [Contribuição](#contribuição)

---

## Sobre
Este repositório fornece a base para automação E2E mobile com TypeScript, WebdriverIO e Appium. Suporta três modos de execução:

- **Local** — Appium + emulador/dispositivo físico
- **BrowserStack** — dispositivos reais em nuvem
- **LambdaTest HyperExecute** — execução paralela com autosplit em nuvem

## Tecnologias
- Node.js v20+
- TypeScript
- WebdriverIO v9
- Appium v3
- BrowserStack (opcional)
- LambdaTest HyperExecute (opcional)
- Mocha (runner de testes)

## Pré-requisitos
- Node.js v20+
- npm
- Appium Server (apenas para execução local)
- Conta no BrowserStack e/ou LambdaTest (para execução em nuvem)
- Emulador/simulador ou dispositivo físico (apenas para execução local)

## Instalação
1. Clone o repositório:
```bash
git clone https://github.com/brav999/wdio_appium_bs-automation.git
cd wdio_appium_bs-automation
```

2. Instale as dependências:
```bash
npm install
```

---

## Configuração

### Variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto. Nunca comite credenciais reais.

```env
# LambdaTest / HyperExecute
# Obtenha em: https://accounts.lambdatest.com/security
LT_USERNAME=seu_username
LT_ACCESS_KEY=sua_access_key

# ID do app enviado via LambdaTest App Automation
# Exemplo: lt://APP1234567890abcdef
LT_APP_ID=lt://seu_app_id

# Grid URL (padrão, normalmente não precisa alterar)
LT_GRID_URL=mobile-hub.lambdatest.com
```

> O arquivo `.env` já está no `.gitignore`.

### Upload do app na LambdaTest
Para obter o `LT_APP_ID`, faça upload do `.apk`/`.ipa` em **App Automation → Upload** no painel da LambdaTest.

---

## Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run test:android` | Executa testes Android localmente via Appium |
| `npm run test:ios` | Executa testes iOS localmente via Appium |
| `npm run test:testmu:android` | Executa testes Android na LambdaTest |
| `npm run test:testmu:ios` | Executa testes iOS na LambdaTest |
| `npm run hyperexecute` | Executa testes via LambdaTest HyperExecute (paralelo) |

---

## Executando os testes

### Local (Appium)
1. Inicie o Appium:
   ```bash
   npx appium
   ```
2. Certifique-se de que o emulador/simulador está rodando ou um dispositivo está conectado.
3. Execute:
   ```bash
   npm run test:android
   # ou
   npm run test:ios
   ```

### LambdaTest (dispositivos reais)
1. Configure o `.env` com `LT_USERNAME`, `LT_ACCESS_KEY` e `LT_APP_ID`.
2. Execute:
   ```bash
   npm run test:testmu:android
   # ou
   npm run test:testmu:ios
   ```

### LambdaTest HyperExecute (execução paralela)
1. Configure o `.env` com `LT_USERNAME` e `LT_ACCESS_KEY`.
2. Execute:
   ```bash
   npm run hyperexecute
   ```
   O binário `hyperexecute.exe` é baixado automaticamente na primeira execução.

> O HyperExecute distribui os specs automaticamente entre workers paralelos (autosplit). A configuração completa está em [`.hyperexecute.yml`](.hyperexecute.yml).

---

## Estrutura do projeto
```
├── config/
│   ├── android/          # wdio.conf.ts para Android local
│   ├── ios/              # wdio.conf.ts para iOS local
│   └── testmu/           # wdio.conf.ts para LambdaTest (Android e iOS)
├── test/
│   ├── page/             # Page Objects
│   ├── specs/            # Arquivos de spec (.spec.ts)
│   └── steps/            # Step helpers
├── .hyperexecute.yml     # Configuração do HyperExecute
├── list-specs.js         # Descoberta de specs para o HyperExecute
├── run-hyperexecute.js   # Executor cross-platform do CLI HyperExecute
├── setup-hyperexecute.js # Download automático do binário HyperExecute
└── .env                  # Credenciais locais (não commitado)
```

---

## Boas práticas
- Use Page Object Model (POM) para separar seleção de elementos da lógica de teste.
- Prefira esperas explícitas (`waitForDisplayed()`) em vez de `browser.pause()`.
- Mantenha testes isolados e independentes entre si.
- Nunca comite o arquivo `.env` com credenciais reais.

---

## Troubleshooting

| Problema | Solução |
|---|---|
| Erro de conexão com Appium | Verifique se o Appium está rodando e as configurações de host/porta |
| `Unauthorized` na LambdaTest | Confirme `LT_USERNAME` e `LT_ACCESS_KEY` no `.env` |
| App não reconhecido | Verifique se o `LT_APP_ID` corresponde a um app uploaded na sua conta |
| `SyntaxError: addAbortListener` | Certifique-se de usar Node.js v20+ |
| Falha no `test_discovery` do HyperExecute | Verifique se `list-specs.js` existe e se há arquivos `.spec.ts` em `test/specs/` |

---

## Contribuição
1. Faça um fork do repositório.
2. Crie uma branch: `git checkout -b feature/nova-feature`.
3. Faça commits claros e descritivos.
4. Abra um Pull Request descrevendo as mudanças.

Inclua testes e atualize a documentação quando necessário.
