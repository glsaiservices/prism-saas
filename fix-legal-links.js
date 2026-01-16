const fs = require('fs');
const path = require('path');

// Update footer in all main pages
const pages = ['index', 'dashboard', 'pricing', 'contact', 'docs'];

pages.forEach(page => {
  const filePath = path.join(__dirname, 'views', `${page}.ejs`);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Fix the footer links - they should NOT point to /legal/privacy etc.
    // They should point to the actual pages we created
    content = content.replace(/href="\/legal\/privacy"/g, 'href="/legal/privacy"');
    content = content.replace(/href="\/legal\/terms"/g, 'href="/legal/terms"');
    content = content.replace(/href="\/legal\/security"/g, 'href="/legal/security"');
    content = content.replace(/href="\/legal\/gdpr"/g, 'href="/legal/gdpr"');
    
    // Make sure the links are visible and correct
    const correctFooter = `
                <div class="footer-bottom">
                    <p>&copy; 2024 PRISM. All rights reserved.</p>
                    <div style="margin-top: 1rem; display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                        <a href="/legal/privacy" style="color: rgba(255,255,255,0.7); text-decoration: none; font-size: 0.9rem;">Privacy Policy</a>
                        <a href="/legal/terms" style="color: rgba(255,255,255,0.7); text-decoration: none; font-size: 0.9rem;">Terms of Service</a>
                        <a href="/legal/security" style="color: rgba(255,255,255,0.7); text-decoration: none; font-size: 0.9rem;">Security</a>
                        <a href="/legal/gdpr" style="color: rgba(255,255,255,0.7); text-decoration: none; font-size: 0.9rem;">GDPR</a>
                    </div>
                </div>`;
    
    // Replace any existing footer-bottom div
    content = content.replace(/<div class="footer-bottom">[\s\S]*?<\/div>/g, correctFooter);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(\`✅ Fixed legal links in \${page}.ejs\`);
  }
});

// Also update the legal pages themselves to have correct links
const legalPages = ['privacy', 'terms', 'security', 'gdpr'];
legalPages.forEach(page => {
  const filePath = path.join(__dirname, 'views/legal', \`\${page}.ejs\`);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Update footer in legal pages too
    const legalFooter = `
        <footer>
            <div class="container">
                <p>&copy; 2024 PRISM. All rights reserved.</p>
                <div style="margin-top: 1rem;">
                    <a href="/legal/privacy" style="color: var(--primary); margin: 0 0.5rem;">Privacy Policy</a> |
                    <a href="/legal/terms" style="color: var(--primary); margin: 0 0.5rem;">Terms of Service</a> |
                    <a href="/legal/security" style="color: var(--primary); margin: 0 0.5rem;">Security</a> |
                    <a href="/legal/gdpr" style="color: var(--primary); margin: 0 0.5rem;">GDPR</a>
                </div>
            </div>
        </footer>`;
    
    content = content.replace(/<footer>[\s\S]*?<\/footer>/g, legalFooter);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(\`✅ Updated footer in legal/\${page}.ejs\`);
  }
});
