const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const assetsDir = path.join(__dirname, 'assets');
const pagesDir = path.join(__dirname, 'pages');

// Create dist directory
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// Function to copy directory recursively
function copyDir(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest);
    }
    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (let entry of entries) {
        let srcPath = path.join(src, entry.name);
        let destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

// Copy assets
console.log('Copying assets...');
copyDir(assetsDir, path.join(distDir, 'assets'));

// Copy index.html and update paths
console.log('Copying and updating index.html...');
const indexPath = path.join(__dirname, 'index.html');
let htmlContent = fs.readFileSync(indexPath, 'utf8');

// The original paths are now already updated in the root index.html
// However, to keep it robust, we'll ensure they are correct in dist/
// No further replace needed if root index.html is already updated.

fs.writeFileSync(path.join(distDir, 'index.html'), htmlContent);

console.log('Build complete!');
