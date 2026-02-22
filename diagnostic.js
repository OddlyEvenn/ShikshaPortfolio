console.log('Diagnostic script running');
const fs = require('fs');
const path = require('path');

const checkDir = (dir) => {
    console.log(`Checking ${dir}...`);
    if (fs.existsSync(dir)) {
        console.log(`${dir} exists`);
        const files = fs.readdirSync(dir);
        console.log(`Files in ${dir}: ${files.length}`);
    } else {
        console.log(`${dir} does not exist`);
    }
};

checkDir(path.join(__dirname, 'backend', 'node_modules'));
checkDir(path.join(__dirname, 'frontend', 'node_modules'));
