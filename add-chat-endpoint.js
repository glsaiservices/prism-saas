const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let serverContent = fs.readFileSync(serverFile, 'utf8');

// Import AI Chat at the top
const importStatement = `const PrismAIChat = require('./src/ai-chat');\n`;
if (!serverContent.includes('PrismAIChat')) {
  serverContent = serverContent.replace(
    'const express = require(\'express\');',
    `const express = require('express');\nconst PrismAIChat = require('./src/ai-chat');`
  );
}

// Add AI Chat endpoint after the document processing endpoint
const chatEndpoint = `

// AI Chat - Gets smarter with higher plans
app.post('/api/ai/chat', (req, res) => {
  try {
    const { question, plan = 'free', history = [] } = req.body;
    
    if (!question || question.trim().length < 2) {
      return res.status(400).json({ 
        success: false, 
        error: 'Please enter a question' 
      });
    }
    
    // Get AI response based on user's plan
    const response = PrismAIChat.getResponse(question, plan);
    
    // Add context if there's history
    const context = PrismAIChat.getContextSummary(history);
    
    res.json({
      success: true,
      response: response,
      context: context,
      plan: plan,
      intelligence: plan === 'free' ? 'Basic' : 
                  plan === 'starter' ? 'Advanced' : 
                  plan === 'pro' ? 'Professional' : 'Enterprise',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// AI Capabilities Test
app.post('/api/ai/test-capabilities', (req, res) => {
  const { plan = 'free' } = req.body;
  
  const capabilities = {
    free: [
      'Basic content analysis',
      'Sentiment detection',
      'Keyword extraction',
      'Simple Q&A about PRISM'
    ],
    starter: [
      'Everything in Free',
      'Advanced relationship mapping',
      'Document insights',
      'Multi-language support',
      'Extended context memory'
    ],
    pro: [
      'Everything in Starter',
      'Predictive analytics',
      'Workflow suggestions',
      'Custom prompt engineering',
      'Real-time processing'
    ],
    enterprise: [
      'Everything in Pro',
      'Custom AI model training',
      'Dedicated neural networks',
      'Real-time learning',
      'White-label AI',
      'API fine-tuning'
    ]
  };
  
  res.json({
    success: true,
    plan: plan,
    capabilities: capabilities[plan] || capabilities.free,
    intelligenceLevel: plan === 'free' ? 1 : 
                     plan === 'starter' ? 2 : 
                     plan === 'pro' ? 3 : 4
  });
});
`;

// Insert chat endpoint before the 404 handler
if (!serverContent.includes('/api/ai/chat')) {
  const insertPoint = serverContent.indexOf('// Test endpoint');
  if (insertPoint !== -1) {
    serverContent = serverContent.slice(0, insertPoint) + chatEndpoint + serverContent.slice(insertPoint);
  } else {
    // Fallback: add before the 404 handler
    const fallbackPoint = serverContent.indexOf('// 404 handler');
    serverContent = serverContent.slice(0, fallbackPoint) + chatEndpoint + serverContent.slice(fallbackPoint);
  }
}

// Fix the Start Free Trial button on homepage
// Update the homepage route to use correct button link
if (serverContent.includes('Start Free Trial')) {
  serverContent = serverContent.replace(
    /<a href="\/dashboard" class="btn btn-primary btn-lg">Start Free Trial<\/a>/g,
    '<a href="/pricing" class="btn btn-primary btn-lg">Start Free Trial</a>'
  );
}

fs.writeFileSync(serverFile, serverContent, 'utf8');
console.log('✅ Added AI Chat feature and fixed Start Free Trial button');
