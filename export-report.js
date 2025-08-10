#!/usr/bin/env node
/**
 * Export Allure report as a shareable zip file with portable server
 * Usage: node export-report.js [output-name]
 */

const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// Portable server script content
const serverScript = `#!/usr/bin/env node
/**
 * Portable Allure Report Server
 * Double-click this file or run: node start-server.js
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject'
};

const port = 8080;
const reportDir = '.';

const server = http.createServer((req, res) => {
    let filePath = req.url.split('?')[0];
    if (filePath === '/') filePath = '/index.html';

    const fullPath = path.join(reportDir, filePath);

    fs.access(fullPath, fs.constants.F_OK, (err) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
            return;
        }

        const ext = path.extname(fullPath).toLowerCase();
        const mimeType = mimeTypes[ext] || 'application/octet-stream';

        fs.readFile(fullPath, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 Internal Server Error');
                return;
            }

            res.writeHead(200, {
                'Content-Type': mimeType,
                'Access-Control-Allow-Origin': '*'
            });
            res.end(data);
        });
    });
});

server.listen(port, '0.0.0.0', () => {
    console.log('🚀 Allure Report Server Started!');
    console.log('📊 View your report at: http://localhost:' + port);
    console.log('🌐 Or use your computer IP: http://YOUR-IP:' + port);
    console.log('⏹️  Press Ctrl+C to stop');
    console.log('-'.repeat(50));

    // Try to open browser
    const url = 'http://localhost:' + port;
    const platform = process.platform;
    let command;

    if (platform === 'darwin') command = 'open ' + url;
    else if (platform === 'win32') command = 'start ' + url;
    else command = 'xdg-open ' + url;

    exec(command, () => {});
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error('❌ Port 8080 is busy. Try: node start-server.js 8081');
    } else {
        console.error('❌ Server error:', err.message);
    }
});
`;

function exportReport(outputName) {
    const reportDir = 'allure-report';
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const defaultName = `allure-report-${timestamp}`;
    const folderName = outputName || defaultName;
    const zipName = folderName + '.zip';

    console.log('📦 Exporting Allure report with portable server...');
    console.log('-'.repeat(50));

    // Check if report directory exists
    if (!fs.existsSync(reportDir)) {
        console.error('❌ Error: allure-report directory does not exist!');
        console.log('💡 Please run "npm run allure:generate" first.');
        process.exit(1);
    }

    // Create temporary export directory
    const tempDir = `temp-${folderName}`;

    console.log(`📁 Creating export folder: ${folderName}`);

    // Clean up any existing temp directory
    if (fs.existsSync(tempDir)) {
        exec(`rm -rf ${tempDir}`, (error) => {
            if (error) console.warn('Warning: Could not clean temp directory');
        });
    }

    // Copy report files to temp directory
    exec(`cp -r ${reportDir} ${tempDir}`, (error) => {
        if (error) {
            console.error(`❌ Error copying files: ${error.message}`);
            process.exit(1);
        }

        // Create the portable server file
        const serverPath = path.join(tempDir, 'start-server.js');
        fs.writeFileSync(serverPath, serverScript);

        // Create README file
        const readmeContent = `# Allure Test Report

## 🚀 How to View This Report

### Option 1: Double-click to start server
1. Double-click "start-server.js"
2. Open http://localhost:8080 in your browser

### Option 2: Command line
1. Open terminal/command prompt in this folder
2. Run: node start-server.js
3. Open http://localhost:8080 in your browser

### Option 3: Alternative port
If port 8080 is busy, the server will show an error message.

## 📊 What's Included
- Complete test execution report
- Pass/fail status for all tests
- Execution times and details
- Screenshots (if any)
- Test history and trends

## 💡 Requirements
- Node.js installed on your computer
- Any modern web browser

## 🔧 Troubleshooting
- If the server won't start, try a different port
- Make sure Node.js is installed
- Check that no other application is using port 8080

Generated on: ${new Date().toLocaleString()}
`;

        const readmePath = path.join(tempDir, 'README.md');
        fs.writeFileSync(readmePath, readmeContent);

        // Create batch file for Windows users
        const batContent = `@echo off
echo Starting Allure Report Server...
node start-server.js
pause`;

        const batPath = path.join(tempDir, 'start-server.bat');
        fs.writeFileSync(batPath, batContent);

        // Check if zip command is available
        exec('zip --version', (error) => {
            if (error) {
                console.log('📁 Export folder created successfully!');
                console.log(`📂 Folder: ${tempDir}`);
                console.log('⚠️  Zip not available - folder ready for manual sharing');
                console.log('-'.repeat(50));
                console.log('📤 How to share:');
                console.log(`1. Copy the entire "${tempDir}" folder`);
                console.log('2. Send it to others (via email, cloud storage, etc.)');
                console.log('3. Recipients should run "start-server.js"');
                return;
            }

            // Create zip file
            const zipCommand = `zip -r ${zipName} ${tempDir}`;

            console.log(`🗜️  Creating zip file: ${zipName}`);

            exec(zipCommand, (error, stdout, stderr) => {
                if (error) {
                    console.error(`❌ Error creating zip: ${error.message}`);
                    process.exit(1);
                }

                // Clean up temp directory
                exec(`rm -rf ${tempDir}`, () => {});

                // Check if file was created
                if (fs.existsSync(zipName)) {
                    const stats = fs.statSync(zipName);
                    const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);

                    console.log('✅ Report exported successfully!');
                    console.log(`📁 File: ${zipName}`);
                    console.log(`📏 Size: ${fileSizeInMB} MB`);
                    console.log('-'.repeat(50));
                    console.log('📤 How to share:');
                    console.log('1. Send the zip file to others');
                    console.log('2. Recipients should extract the zip');
                    console.log('3. Double-click "start-server.js" or run "node start-server.js"');
                    console.log('4. Open http://localhost:8080 in browser');
                    console.log('💡 Note: Includes portable server - works offline!');
                } else {
                    console.error('❌ Error: Zip file was not created');
                    process.exit(1);
                }
            });
        });
    });
}

// Parse command line arguments
const args = process.argv.slice(2);
const outputName = args[0];

exportReport(outputName);
