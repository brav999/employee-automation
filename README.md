# 📱 Automação de Testes E2E Mobile
WebdriverIO + Appium + TypeScript — execução local e via BrowserStack

> Estrutura escalável para automação de apps móveis (Android e iOS). Suporta execução local com Appium e emuladores/simuladores, além de execução em dispositivos reais via BrowserStack.

---

Sumário
- Sobre
- Tecnologias
- Pré-requisitos
- Instalação
- Configuração (variáveis de ambiente e capabilities)
- Scripts úteis
- Executando os testes (local / BrowserStack)
- Estrutura do projeto
- Boas práticas
- Troubleshooting rápido
- Contribuição
- Licença
- Contato

---

## 📌 Sobre
Este repositório fornece a base para automação E2E mobile usando TypeScript, WebdriverIO e Appium. O objetivo é oferecer uma estrutura reutilizável, com suporte a execuções locais e em nuvem (BrowserStack), organizada seguindo boas práticas como Page Object Model (POM).

## 🧰 Tecnologias
- Node.js (v16+)
- TypeScript
- WebdriverIO (WDIO)
- Appium
- BrowserStack (opcional)
- Mocha ou Jasmine (runner de testes)
- Allure (opcional para relatórios)

## ⚙️ Pré-requisitos
Antes de começar, instale/tenha:
- Node.js v16+
- npm, yarn ou pnpm
- Appium Server (para execução local)
- Conta no BrowserStack (se for usar execução em nuvem)
- Emulator/Simulator ou dispositivo físico (para execução local)

## 📦 Instalação
1. Clone o repositório:
```bash
git clone https://github.com/brav999/wdio_appium_bs-automation.git
cd wdio_appium_bs-automation
```

2. Instale as dependências:
```bash
npm install
# ou yarn install / pnpm install
```

3. Garanta suporte ao TypeScript (se ainda não estiver instalado como dev dependency):
```bash
npm install --save-dev ts-node typescript
```

---

## 🔧 Configuração

### Variáveis de ambiente
Crie um arquivo `.env` na raiz (use `.env.example` como base). Nunca comite credenciais reais.

Exemplo (.env):
```
BROWSERSTACK_USERNAME=seu_usuario
BROWSERSTACK_ACCESS_KEY=sua_chave
BROWSERSTACK_APP_ID=bs://<app-id>

APPIUM_HOST=127.0.0.1
APPIUM_PORT=4723

DEVICE_NAME=emulator-5554
PLATFORM_NAME=Android
PLATFORM_VERSION=11.0
```

> Atenção: adicione `.env` ao `.gitignore`.

### Capabilities de exemplo

- Local (Appium)
```ts
const localCaps = {
  platformName: process.env.PLATFORM_NAME || 'Android',
  deviceName: process.env.DEVICE_NAME || 'emulator-5554',
  platformVersion: process.env.PLATFORM_VERSION || '11.0',
  app: '/caminho/para/app.apk',
  automationName: 'UiAutomator2',
  appWaitActivity: '*'
};
```

- BrowserStack
```ts
const bsCaps = {
  'bstack:options': {
    projectName: 'Meu Projeto',
    buildName: 'Build-1',
    sessionName: 'Teste E2E Mobile',
    userName: process.env.BROWSERSTACK_USERNAME,
    accessKey: process.env.BROWSERSTACK_ACCESS_KEY
  },
  platformName: 'Android',
  device: 'Google Pixel 6',
  os_version: '13.0',
  app: process.env.BROWSERSTACK_APP_ID
};
```

---

## 📜 Scripts sugeridos (package.json)
Exemplo de scripts para facilitar execuções:
```json
"scripts": {
  "test": "npx wdio run ./wdio.conf.ts",
  "test:local": "APPIUM_HOST=127.0.0.1 APPIUM_PORT=4723 npx wdio run ./wdio.conf.ts",
  "test:bs": "npx wdio run ./wdio.bs.conf.ts",
  "lint": "eslint . --ext .ts",
  "build": "tsc -p tsconfig.json"
}
```

---

## ▶️ Executando os testes

- Localmente
  1. Inicie o Appium:
     ```bash
     npx appium --log-level error
     ```
  2. Certifique-se de que o emulador/simulador está rodando ou um dispositivo conectado.
  3. Execute:
     ```bash
     npm run test:local
     ```

- No BrowserStack
  1. Faça upload do seu app (.apk / .ipa) no BrowserStack e obtenha o app_id.
  2. Defina `BROWSERSTACK_APP_ID` no `.env`.
  3. Execute:
     ```bash
     npm run test:bs
     ```

---

## 🗂 Estrutura sugerida do projeto
```
/src
  /tests          -> Arquivos de especificação (.spec.ts)
  /pageobjects    -> Page Objects (mapeamento de elementos e ações)
  /services       -> Helpers, integrações externas, mocks
  /helpers        -> Utilitários (gestos, waits, etc.)

/config
  wdio.conf.ts    -> Configuração base/local
  wdio.bs.conf.ts -> Configuração para BrowserStack

/reports          -> Relatórios de execução
.env              -> Variáveis sensíveis (NÃO comitar)
```

---

## ✅ Boas práticas e dicas
- Use Page Object Model (POM) para separar lógica de seleção/ação da lógica de teste.
- Prefira esperas explícitas (e.g., waitForDisplayed()) em vez de browser.pause().
- Mantenha testes isolados e independentes.
- Adote um reporter (Allure, Spec Reporter) para melhor visibilidade dos resultados.
- Adicione linting e CI (ex.: GitHub Actions) para manter qualidade.

---

## 🚑 Troubleshooting rápido
- Erro de conexão com Appium: verifique APPIUM_HOST e APPIUM_PORT e se o Appium está rodando.
- App não instala: verifique o caminho do arquivo .apk/.ipa e permissões.
- Timeout no BrowserStack: confirme que o upload do app foi concluído e o app_id está correto.
- Falhas intermitentes: verifique esperas, estabilidade do emulador/dispositivo e logs do Appium/BrowserStack.

---

## 🤝 Contribuição
1. Faça um fork do repositório.
2. Crie uma branch: `git checkout -b feature/nova-feature`.
3. Faça commits claros: `git commit -m "Adiciona nova feature"`.
4. Push para sua branch: `git push origin feature/nova-feature`.
5. Abra um Pull Request.

Inclua testes e atualize a documentação quando necessário.

---

## 📄 Licença
Distribuído sob a licença MIT. Veja o arquivo LICENSE para detalhes.

---

## 📬 Contato
Desenvolvido por brav999. Para dúvidas ou sugestões, abra uma issue no repositório.
