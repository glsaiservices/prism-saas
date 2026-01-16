const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'views/index.ejs');
let indexContent = fs.readFileSync(indexFile, 'utf8');

// Fix the Start Free Trial button to go to /pricing instead of /dashboard
indexContent = indexContent.replace(
  /<a href="\/dashboard" class="btn btn-primary btn-lg">Start Free Trial<\/a>/g,
  '<a href="/pricing" class="btn btn-primary btn-lg">Start Free Trial</a>'
);

// Also add a small AI Chat preview on homepage
const aiPreview = `
            <div class="feature-card fade-in">
                <div class="feature-icon">💬</div>
                <h3>Intelligent AI Assistant</h3>
                <p>Ask questions about PRISM and get instant, smart responses that get better with your plan level.</p>
            </div>
`;

// Add to features grid
if (indexContent.includes('Real-time Collaboration')) {
  const collaborationCard = '<div class="feature-card">\n                <div class="feature-icon">\n                    <i class="fas fa-users"></i>\n                </div>\n                <h3>Real-time Collaboration</h3>';
  indexContent = indexContent.replace(collaborationCard, aiPreview + '\n' + collaborationCard);
}

fs.writeFileSync(indexFile, indexContent, 'utf8');
console.log('✅ Fixed Start Free Trial button and added AI preview');
