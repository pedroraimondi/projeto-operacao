const fs = require('node:fs');
const path = require('node:path');

const rootDir = process.cwd();
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

function log(message) {
  console.log(`[build] ${message}`);
}

function fail(message) {
  console.error(`[build] ${message}`);
  process.exit(1);
}

function copyRecursive(source, destination) {
  if (!fs.existsSync(source)) {
    return;
  }

  const entries = fs.readdirSync(source, { withFileTypes: true });
  fs.mkdirSync(destination, { recursive: true });

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(destination, entry.name);

    if (entry.isDirectory()) {
      copyRecursive(sourcePath, targetPath);
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

log('Iniciando build do projeto');

if (fs.existsSync(distDir)) {
  log('Removendo pasta dist anterior');
  fs.rmSync(distDir, { recursive: true, force: true });
}

log('Criando nova pasta dist');
fs.mkdirSync(distDir, { recursive: true });

log('Copiando conteúdo de public para dist');
copyRecursive(publicDir, distDir);

log('Criando arquivo .nojekyll');
fs.writeFileSync(path.join(distDir, '.nojekyll'), '');

const indexPath = path.join(distDir, 'index.html');
if (!fs.existsSync(indexPath)) {
  fail('O arquivo dist/index.html não foi criado.');
}

log('Build concluído com sucesso');
