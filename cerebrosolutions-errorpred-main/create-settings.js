const fs = require('fs');
const path = require('path');

const settingsDir = path.join(__dirname, 'app', 'dashboard', 'settings');
fs.mkdirSync(settingsDir, { recursive: true });
console.log('Settings directory created successfully!');
