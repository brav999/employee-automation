const { execFileSync } = require('child_process');
const path = require('path');

// Carrega .env da raiz se existir
try { require('dotenv').config(); } catch (_) {}

const exe = path.join(__dirname, 'bin', 'hyperexecute.exe');
const user = process.env.LT_USERNAME;
const key  = process.env.LT_ACCESS_KEY;
const appId = process.env.LT_APP_ID;

if (!user || !key) {
  console.error('✗ Variáveis de ambiente LT_USERNAME e LT_ACCESS_KEY são obrigatórias.');
  console.error('  Crie um arquivo .env na raiz com essas variáveis ou defina-as no ambiente.');
  process.exit(1);
}

// --vars repassa cada variável para o contexto do job HyperExecute,
// tornando-as acessíveis via ${{ .Env.VAR }} no yml e como env vars nos workers.
const args = [
  '--user', user,
  '--key',  key,
  '--vars', `LT_USERNAME=${user}`,
  '--vars', `LT_ACCESS_KEY=${key}`,
  '--config', '.hyperexecute.yml',
];

if (appId) {
  args.push('--vars', `LT_APP_ID=${appId}`);
}

console.log(`▶ Executando HyperExecute como usuário: ${user}`);

try {
  execFileSync(exe, args, { stdio: 'inherit' });
} catch (err) {
  process.exit(err.status || 1);
}
