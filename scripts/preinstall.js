#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Remove lock files
const filesToRemove = ['package-lock.json', 'yarn.lock'];
filesToRemove.forEach(file => {
  try {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Removed ${file}`);
    }
  } catch (err) {
    // Ignore errors if files don't exist
  }
});

// Check if using pnpm
const userAgent = process.env.npm_config_user_agent || '';
if (userAgent && !userAgent.includes('pnpm/')) {
  console.error('Use pnpm instead');
  process.exit(1);
}

console.log('Preinstall checks passed');
