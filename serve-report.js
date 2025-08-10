#!/usr/bin/env node
/**
 * Simple HTTP server to serve Allure reports
 * Usage: node serve-report.js [port] [directory]
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

// MIME types for different file extensions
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

function serveReport(port = 8080, directory = 'allure-report') {
    // Check if directory exists
    if (!fs.existsSync(directory)) {
        console.error(`Error: Directory '${directory}' does not exist!`);
        console.log("Please run 'npm run allure:generate' first to create the report.");
        process.exit(1);
    }

    const server = http.createServer((req, res) => {
        // Parse URL and remove query parameters
        let filePath = req.url.split('?')[0];
        
        // Default to index.html for root requests
        if (filePath === '/') {
            filePath = '/index.html';
        }

        // Construct full file path
        const fullPath = path.join(directory, filePath);

        // Check if file exists
        fs.access(fullPath, fs.constants.F_OK, (err) => {
            if (err) {
                // File not found
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found');
                return;
            }

            // Get file extension and MIME type
            const ext = path.extname(fullPath).toLowerCase();
            const mimeType = mimeTypes[ext] || 'application/octet-stream';

            // Read and serve the file
            fs.readFile(fullPath, (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('500 Internal Server Error');
                    return;
                }

                res.writeHead(200, { 
                    'Content-Type': mimeType,
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
                });
                res.end(data);
            });
        });
    });

    server.listen(port, '0.0.0.0', () => {
        console.log(`🚀 Serving Allure report at http://localhost:${port}`);
        console.log(`📁 Report directory: ${path.resolve(directory)}`);
        console.log(`⏹️  Press Ctrl+C to stop the server`);
        console.log('-'.repeat(50));
        
        // Try to open browser (will work if you have a GUI environment)
        const url = `http://localhost:${port}`;
        console.log(`🌐 Open this URL in your browser: ${url}`);
        
        // Attempt to open browser (optional)
        const platform = process.platform;
        let command;
        
        if (platform === 'darwin') {
            command = `open ${url}`;
        } else if (platform === 'win32') {
            command = `start ${url}`;
        } else {
            command = `xdg-open ${url}`;
        }
        
        exec(command, (error) => {
            if (error) {
                // Browser opening failed, but that's okay
                console.log('💡 Could not auto-open browser. Please open the URL manually.');
            }
        });
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`❌ Error: Port ${port} is already in use. Try a different port.`);
            console.log(`💡 Usage: node serve-report.js ${port + 1}`);
        } else {
            console.error(`❌ Server error: ${err.message}`);
        }
        process.exit(1);
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
        console.log('\n👋 Server stopped.');
        process.exit(0);
    });
}

// Parse command line arguments
const args = process.argv.slice(2);
const port = args[0] ? parseInt(args[0]) : 8080;
const directory = args[1] || 'allure-report';

if (isNaN(port)) {
    console.error('❌ Error: Port must be a number');
    process.exit(1);
}

serveReport(port, directory);
