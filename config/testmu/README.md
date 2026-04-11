# TestMu AI Configuration

Configurações adaptadas para executar testes no **TestMu AI**.

## Setup

### 1. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
TESTMU_USERNAME=seu_username
TESTMU_API_KEY=sua_api_key
TESTMU_APP_URL=https://url-do-seu-app.apk
```

### 2. Scripts NPM

Execute os testes com:

```bash
# Android
npm run test:testmu:android

# iOS
npm run test:testmu:ios
```

## Configurações

- **Hostname**: `mobile-hub.testmu.io`
- **Port**: `80`
- **Path**: `/wd/hub`
- **Framework**: Mocha
- **Timeout**: 20 segundos

## Arquivos

- `android/wdio.conf.ts` - Configuração para Android
- `ios/wdio.conf.ts` - Configuração para iOS

## Notas

- As credenciais devem estar configuradas no arquivo `.env`
- Os testes usam dispositivos reais (isRealMobile: true)
- Screenshots de erro são salvos em `./errorShots/`
