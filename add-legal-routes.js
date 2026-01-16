const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let serverContent = fs.readFileSync(serverFile, 'utf8');

// Add legal routes after the API routes but before 404 handler
const legalRoutes = `

// Legal Pages
app.get('/legal/privacy', (req, res) => {
  res.render('legal/privacy', {
    title: 'Privacy Policy - PRISM',
    contactEmail: process.env.CONTACT_EMAIL || 'glsaiservices@gmail.com'
  });
});

app.get('/legal/terms', (req, res) => {
  res.render('legal/terms', {
    title: 'Terms of Service - PRISM',
    contactEmail: process.env.CONTACT_EMAIL || 'glsaiservices@gmail.com'
  });
});

app.get('/legal/security', (req, res) => {
  res.render('legal/security', {
    title: 'Security - PRISM',
    contactEmail: process.env.CONTACT_EMAIL || 'glsaiservices@gmail.com'
  });
});

app.get('/legal/gdpr', (req, res) => {
  res.render('legal/gdpr', {
    title: 'GDPR Compliance - PRISM',
    contactEmail: process.env.CONTACT_EMAIL || 'glsaiservices@gmail.com'
  });
});
`;

// Insert legal routes before 404 handler
const insertPoint = serverContent.indexOf('// 404 handler');
if (insertPoint !== -1) {
  serverContent = serverContent.slice(0, insertPoint) + legalRoutes + serverContent.slice(insertPoint);
  fs.writeFileSync(serverFile, serverContent, 'utf8');
  console.log('✅ Added legal routes to server.js');
}
