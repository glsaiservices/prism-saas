const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let serverContent = fs.readFileSync(serverFile, 'utf8');

// Fix the require path - change './src/ai-chat' to './ai-chat'
serverContent = serverContent.replace(
  "const PrismAIChat = require('./src/ai-chat');",
  "const PrismAIChat = require('./ai-chat');"
);

// Also make sure the AI chat service is correctly required
if (!serverContent.includes('const PrismAIChat')) {
  // Add it after the express import
  serverContent = serverContent.replace(
    "const express = require('express');",
    "const express = require('express');\nconst PrismAIChat = require('./ai-chat');"
  );
}

fs.writeFileSync(serverFile, serverContent, 'utf8');
console.log('✅ Fixed server.js require paths');
