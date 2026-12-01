import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

const rootDir = process.cwd();
const zip = new JSZip();

const excludeDirs = new Set(['node_modules', '.git', '.aistudio', 'dist', 'public']);
const excludeFiles = new Set(['bun.lock', '.DS_Store']);

function addDirectoryToZip(currentDir, relativePath = '') {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    const relFilePath = relativePath ? path.join(relativePath, entry.name) : entry.name;

    if (entry.isDirectory()) {
      if (excludeDirs.has(entry.name)) continue;
      addDirectoryToZip(fullPath, relFilePath);
    } else if (entry.isFile()) {
      if (excludeFiles.has(entry.name)) continue;
      if (entry.name.endsWith('.zip')) continue;

      const fileData = fs.readFileSync(fullPath);
      zip.file(relFilePath, fileData);
    }
  }
}

async function buildZip() {
  console.log('Packaging project files into zip...');
  addDirectoryToZip(rootDir);

  const content = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 }
  });

  if (!fs.existsSync(path.join(rootDir, 'public'))) {
    fs.mkdirSync(path.join(rootDir, 'public'), { recursive: true });
  }

  const publicDest = path.join(rootDir, 'public', 'sabzapply-project.zip');
  fs.writeFileSync(publicDest, content);

  console.log(`Successfully created ZIP archive: ${publicDest} (${(content.length / 1024).toFixed(1)} KB)`);
}

buildZip().catch(err => {
  console.error('Error creating zip:', err);
  process.exit(1);
});
