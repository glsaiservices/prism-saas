const fs = require('fs');
const path = require('path');

// Update footer in all EJS files
const files = ['index', 'dashboard', 'pricing', 'contact', 'docs', 'legal/privacy', 'legal/terms', 'legal/security', 'legal/gdpr'];

files.forEach(fileName => {
  const filePath = path.join(__dirname, 'views', `${fileName}.ejs`);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Update footer section
    const newFooter = `
            <div class="footer-bottom">
                <p>&copy; 2024 PRISM. All rights reserved.</p>
                <p style="margin-top: 0.5rem;">
                    <a href="/legal/privacy" style="color: rgba(255,255,255,0.7); margin: 0 0.5rem; text-decoration: none;">Privacy Policy</a> |
                    <a href="/legal/terms" style="color: rgba(255,255,255,0.7); margin: 0 0.5rem; text-decoration: none;">Terms of Service</a> |
                    <a href="/legal/security" style="color: rgba(255,255,255,0.7); margin: 0 0.5rem; text-decoration: none;">Security</a> |
                    <a href="/legal/gdpr" style="color: rgba(255,255,255,0.7); margin: 0 0.5rem; text-decoration: none;">GDPR</a>
                </p>
            </div>
`;
    
    // Replace old footer with new one
    content = content.replace(/<div class="footer-bottom">[\s\S]*?<\/div>/g, newFooter);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ Updated footer in ${fileName}.ejs`);
  }
});
