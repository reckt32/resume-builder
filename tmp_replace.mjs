import fs from 'fs';

const dir = './src/components/preview/';
const files = fs.readdirSync(dir);

for (const file of files) {
  if (file.endsWith('.tsx')) {
    const path = dir + file;
    let content = fs.readFileSync(path, 'utf-8');
    content = content.replace(/slate/g, 'zinc');
    fs.writeFileSync(path, content);
    console.log(`Updated ${file}`);
  }
}
