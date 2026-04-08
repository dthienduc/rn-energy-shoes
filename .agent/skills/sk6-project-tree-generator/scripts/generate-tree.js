const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const projectRoot = args[0] ? path.resolve(args[0]) : process.cwd();
const outputFile = args[1] ? path.resolve(args[1]) : path.join(projectRoot, '.agent', 'docs', 'tree.txt');

let srcDepth = 4;
let otherDepth = 1;
let showFiles = false;
let includeAll = false;
const extraExcludes = [];

for (let i = 2; i < args.length; i++) {
  if (args[i] === '--src-depth') {
    srcDepth = parseInt(args[++i], 10);
  } else if (args[i] === '--other-depth') {
    otherDepth = parseInt(args[++i], 10);
  } else if (args[i] === '--show-files') {
    showFiles = true;
  } else if (args[i] === '--include-all') {
    includeAll = true;
  } else if (args[i] === '--exclude') {
    extraExcludes.push(args[++i]);
  }
}

const DEFAULT_EXCLUDES = [
  '.git', 'node_modules', '.cache', '.tmp', 'dist', 'build', 'coverage',
  '.parcel-cache', '.next', '.nuxt', 'Pods', 'DerivedData', 'xcuserdata',
  '.gradle', '.cxx', '.idea', '.vscode', '.DS_Store', '__pycache__',
  '.mypy_cache', '.pytest_cache', '.dart_tool', '.flutter-plugins',
  '.flutter-plugins-dependencies', '.venv', 'venv', 'vendor', '.agent'
];

const DEEP_SCAN_DIRS = ['src', 'lib', 'app', 'packages', 'modules'];
const SHALLOW_FOLDERS = ['node_modules', 'android', 'ios', '.circleci', '.git', '.github'];

function shouldExclude(name) {
  if (includeAll) return false;
  if (DEFAULT_EXCLUDES.includes(name)) return true;
  if (extraExcludes.includes(name)) return true;
  return false;
}

function isDeepScanDir(name) {
  return DEEP_SCAN_DIRS.includes(name);
}

function isShallowFolder(name) {
  return SHALLOW_FOLDERS.includes(name);
}

function getTree(dir, prefix, currentDepth, maxDepth) {
  let output = '';
  let items;
  try {
    items = fs.readdirSync(dir);
  } catch (e) {
    return '';
  }

  const dirs = [];
  const files = [];

  for (const item of items) {
    if (shouldExclude(item)) continue;
    const fullPath = path.join(dir, item);
    let stat;
    try {
      stat = fs.statSync(fullPath);
    } catch (e) {
      continue;
    }
    if (stat.isDirectory()) {
      dirs.push(item);
    } else if (stat.isFile()) {
      files.push(item);
    }
  }

  dirs.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
  files.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

  const allItems = [...dirs.map(d => ({ name: d, type: 'dir' }))];
  if (showFiles) {
    allItems.push(...files.map(f => ({ name: f, type: 'file' })));
  }

  allItems.forEach((item, index) => {
    const isLast = index === allItems.length - 1;
    const connector = isLast ? '└── ' : '├── ';
    const childPrefix = isLast ? '    ' : '│   ';

    if (item.type === 'dir') {
      output += `${prefix}${connector}${item.name}/\n`;
      let shouldRecurse = true;
      if (isShallowFolder(item.name)) shouldRecurse = false;
      if (currentDepth >= maxDepth) shouldRecurse = false;

      if (shouldRecurse) {
        output += getTree(path.join(dir, item.name), prefix + childPrefix, currentDepth + 1, maxDepth);
      }
    } else {
      output += `${prefix}${connector}${item.name}\n`;
    }
  });

  return output;
}

let finalOutput = '.\n';
const rootItems = fs.readdirSync(projectRoot);
const rootDirs = [];
const rootFiles = [];

for (const item of rootItems) {
  if (shouldExclude(item)) continue;
  const fullPath = path.join(projectRoot, item);
  let stat;
  try {
    stat = fs.statSync(fullPath);
  } catch (e) {
    continue;
  }
  if (stat.isDirectory()) {
    rootDirs.push(item);
  } else if (stat.isFile()) {
    rootFiles.push(item);
  }
}

rootDirs.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
rootFiles.sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));

const finalRootItems = [...rootDirs.map(d => ({ name: d, type: 'dir' })), ...rootFiles.map(f => ({ name: f, type: 'file' }))];

finalRootItems.forEach((item, index) => {
  const isLast = index === finalRootItems.length - 1;
  const connector = isLast ? '└── ' : '├── ';
  const childPrefix = isLast ? '    ' : '│   ';

  if (item.type === 'dir') {
    finalOutput += `${connector}${item.name}/\n`;
    let shouldRecurse = true;
    if (isShallowFolder(item.name)) shouldRecurse = false;
    const maxD = isDeepScanDir(item.name) ? srcDepth : otherDepth;
    if (shouldRecurse) {
      finalOutput += getTree(path.join(projectRoot, item.name), childPrefix, 1, maxD);
    }
  } else {
    finalOutput += `${connector}${item.name}\n`;
  }
});

fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, finalOutput);
console.log('✅ Tree generated successfully!');
console.log('📄 Output: ' + outputFile);
