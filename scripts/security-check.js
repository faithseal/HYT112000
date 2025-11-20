const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const requiredMeta = [
  'Content-Security-Policy',
  'Referrer-Policy',
  'X-Content-Type-Options',
  'Permissions-Policy',
];

let hasErrors = false;

const htmlFiles = fs
  .readdirSync(projectRoot)
  .filter((file) => file.toLowerCase().endsWith('.html'));

if (htmlFiles.length === 0) {
  console.warn('No HTML files found to scan.');
}

for (const file of htmlFiles) {
  const fullPath = path.join(projectRoot, file);
  const contents = fs.readFileSync(fullPath, 'utf8');

  for (const meta of requiredMeta) {
    if (!contents.includes(meta)) {
      console.error(`Missing meta "${meta}" in ${file}`);
      hasErrors = true;
    }
  }

  const insecureForms = contents.match(/action=["']#["']/gi);
  if (insecureForms) {
    console.error(`Insecure form action (#) found in ${file}`);
    hasErrors = true;
  }
}

const gitignorePath = path.join(projectRoot, '.gitignore');
if (fs.existsSync(gitignorePath)) {
  const gitignore = fs.readFileSync(gitignorePath, 'utf8');
  if (!gitignore.split(/\r?\n/).some((line) => line.trim() === '.env')) {
    console.error(''.concat('Add ".env" to .gitignore to protect secrets.'));
    hasErrors = true;
  }
} else {
  console.error('Missing .gitignore');
  hasErrors = true;
}

if (!fs.existsSync(path.join(projectRoot, '.env.example'))) {
  console.error('Missing .env.example for safe configuration scaffolding.');
  hasErrors = true;
}

if (hasErrors) {
  process.exitCode = 1;
} else {
  console.log('Security check passed: headers present, forms hardened, env hygiene in place.');
}
