const fs = require('fs');
const path = require('path');
const https = require('https');

const binDir = path.join(__dirname, 'bin');
const exePath = path.join(binDir, 'hyperexecute.exe');

const HYPEREXECUTE_URL = 'https://downloads.lambdatest.com/hyperexecute/windows/hyperexecute.exe';

if (!fs.existsSync(binDir)) {
  fs.mkdirSync(binDir, { recursive: true });
  console.log('✓ Pasta bin/ criada');
}

if (fs.existsSync(exePath)) {
  console.log('✓ hyperexecute.exe já existe');
  process.exit(0);
}

console.log('⏳ Baixando hyperexecute.exe...');

function download(url, dest, redirectCount) {
  if (redirectCount > 5) {
    console.error('✗ Muitos redirecionamentos');
    process.exit(1);
  }

  https.get(url, (response) => {
    if (response.statusCode === 301 || response.statusCode === 302) {
      const location = response.headers.location;
      console.log(`↪ Redirecionando para: ${location}`);
      response.resume();
      download(location, dest, redirectCount + 1);
      return;
    }

    if (response.statusCode !== 200) {
      console.error(`✗ Erro ao baixar: HTTP ${response.statusCode}`);
      process.exit(1);
    }

    const fileStream = fs.createWriteStream(dest);
    response.pipe(fileStream);

    fileStream.on('finish', () => {
      fileStream.close();
      console.log('✓ hyperexecute.exe baixado com sucesso!');
      console.log('✓ Execute: npm run hyperexecute');
    });

    fileStream.on('error', (err) => {
      fs.unlink(dest, () => {});
      console.error(`✗ Erro ao salvar arquivo: ${err.message}`);
      process.exit(1);
    });
  }).on('error', (err) => {
    console.error(`✗ Erro na conexão: ${err.message}`);
    process.exit(1);
  });
}

download(HYPEREXECUTE_URL, exePath, 0);
