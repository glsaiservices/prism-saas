const fs = require('fs');
const path = require('path');

// List all EJS files to update
const pages = ['index', 'dashboard', 'pricing', 'contact', 'docs', 
               'legal/privacy', 'legal/terms', 'legal/security', 'legal/gdpr'];

pages.forEach(page => {
  const filePath = path.join(__dirname, 'views', \`\${page}.ejs\`);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if chatbot is already included
    if (!content.includes('id="prismChatbot"')) {
      // Add chatbot before closing body tag
      if (content.includes('</body>')) {
        content = content.replace('</body>', '    <%- include(\'partials/chatbot\') %>\\n</body>');
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(\`✅ Added chatbot to \${page}.ejs\`);
      }
    } else {
      console.log(\`✅ Chatbot already in \${page}.ejs\`);
    }
  }
});
