import fs from 'fs';
import path from 'path';

import * as config from '../config/default.js';

const logFile = path.join(process.cwd(), 'log', 'loaded.txt');



async function writeToLogAlreadyExists(version, loader, mod) {
    const now = new Date();
    const log = `${now.toLocaleString()} - Already exists - ${version} - ${loader} - ${mod}\n`;

    fs.mkdirSync(path.dirname(logFile), { recursive: true });
    fs.appendFileSync(logFile, log);
}

async function writeToLog(version, loader, mod) {
    const now = new Date();
    const log = `${now.toLocaleString()} - Download - ${version} - ${loader} - ${mod}\n`;
    
    fs.mkdirSync(path.dirname(logFile), { recursive: true });
    fs.appendFileSync(logFile, log);
}