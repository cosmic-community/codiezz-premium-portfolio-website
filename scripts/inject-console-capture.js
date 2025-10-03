const fs = require('fs');
const path = require('path');

const SCRIPT_TAG = '<script src="/dashboard-console-capture.js"></script>';
const BUILD_DIR = path.join(process.cwd(), '.next', 'server', 'pages');

function injectScript(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (content.includes('dashboard-console-capture.js')) {
      return;
    }
    
    if (content.includes('</head>')) {
      content = content.replace('</head>', `${SCRIPT_TAG}\n</head>`);
    } else if (content.includes('<body>')) {
      content = content.replace('<body>', `<body>\n${SCRIPT_TAG}`);
    } else {
      return;
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ Injected console capture script into: ${filePath}`);
  } catch (error) {
    console.error(`✗ Error processing file ${filePath}:`, error.message);
  }
}

function processDirectory(dir) {
  try {
    const files = fs.readdirSync(dir);
    
    files.forEach(file => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        processDirectory(filePath);
      } else if (file.endsWith('.html')) {
        injectScript(filePath);
      }
    });
  } catch (error) {
    console.error(`✗ Error processing directory ${dir}:`, error.message);
  }
}

if (fs.existsSync(BUILD_DIR)) {
  console.log('Injecting console capture script into build files...');
  processDirectory(BUILD_DIR);
  console.log('✓ Console capture script injection complete');
} else {
  console.log('Build directory not found. Skipping script injection.');
}