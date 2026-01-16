const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let serverContent = fs.readFileSync(serverFile, 'utf8');

// Add OpenAI chatbot endpoint
const openAIChatbot = `

// 🤖 OpenAI-Powered Chatbot (Can Answer ANY Question About PRISM)
app.post('/api/ai/chatbot', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    
    if (!message || message.trim().length < 2) {
      return res.status(400).json({ 
        success: false, 
        error: 'Please enter a question' 
      });
    }
    
    // If OpenAI API key is not configured, use our knowledge base
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'sk-proj-your-openai-key-here') {
      console.log('OpenAI key not configured, using knowledge base');
      return getKnowledgeBaseResponse(message, res);
    }
    
    // Use OpenAI for intelligent responses
    const openaiResponse = await getOpenAIResponse(message, history);
    
    res.json({
      success: true,
      response: openaiResponse,
      source: 'openai',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Chatbot error:', error);
    
    // Fallback to knowledge base
    getKnowledgeBaseResponse(req.body.message, res);
  }
});

// Get response from OpenAI
async function getOpenAIResponse(message, history) {
  const { OpenAI } = await import('openai');
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
  
  // Create context about PRISM
  const prismContext = \`
You are PRISM AI Assistant, the official AI helper for PRISM SaaS platform.
PRISM is an AI-powered business intelligence platform with these features:

1. AI CONTENT ANALYSIS:
   - Sentiment analysis
   - Keyword extraction
   - Readability scoring
   - Text statistics

2. DATA RELATIONSHIP MAPPING:
   - Discover connections between datasets
   - AI-powered relationship analysis
   - Predictive suggestions

3. DOCUMENT PROCESSING:
   - Extract insights from documents
   - Suggest actions
   - Automatic summarization

4. PREDICTIVE ANALYTICS:
   - Business forecasting
   - Trend predictions
   - Confidence scoring

5. DASHBOARD GENERATOR:
   - Create custom business dashboards
   - Export to PDF/Excel/JSON
   - Automated insights

PRICING PLANS:
- FREE: Basic features, 100 requests/month, 1 API key
- STARTER ($29/month): 1,000 requests, 3 API keys, email support
- PROFESSIONAL ($99/month): 10,000 requests, 10 API keys, priority support
- ENTERPRISE ($299/month): Unlimited requests, custom AI models, 24/7 support

API ACCESS:
- REST API with authentication
- Real-time processing
- Webhook support
- Comprehensive documentation at /api/docs

LEGAL INFORMATION:
- Privacy Policy: /legal/privacy
- Terms of Service: /legal/terms  
- Security: /legal/security
- GDPR: /legal/gdpr

CONTACT: glsaiservices@gmail.com
WEBSITE: http://localhost:3000

IMPORTANT: Always be helpful, accurate, and encourage users to try PRISM.
If asked about pricing or features, mention the 14-day free trial.
If asked about API, mention the dashboard where they can get API keys.
\`;
  
  // Format conversation history
  const formattedHistory = history.map(h => \`
User: \${h.question}
Assistant: \${h.response}
\`).join('\\n');
  
  const prompt = \`\${prismContext}

Previous conversation:
\${formattedHistory}

Current user question: \${message}

Assistant response:\`;
  
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are PRISM AI Assistant, a helpful AI that answers questions about the PRISM SaaS platform." },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.7
    });
    
    return completion.choices[0].message.content;
  } catch (openaiError) {
    console.error('OpenAI API error:', openaiError);
    throw openaiError;
  }
}

// Knowledge base fallback (when OpenAI is not configured)
function getKnowledgeBaseResponse(message, res) {
  const lowerMessage = message.toLowerCase();
  
  // Knowledge about PRISM
  if (lowerMessage.includes('feature') || lowerMessage.includes('can do') || lowerMessage.includes('capability')) {
    return res.json({
      success: true,
      response: \`PRISM offers these AI-powered features:

🤖 AI CONTENT ANALYSIS:
• Analyze text sentiment (positive/negative/neutral)
• Extract key keywords and phrases  
• Measure readability and complexity
• Get word/sentence/character statistics

🔗 DATA RELATIONSHIP MAPPING:
• Discover hidden connections between datasets
• AI-powered similarity analysis
• Predictive relationship suggestions
• Automated sync recommendations

📄 SMART DOCUMENT PROCESSING:
• Extract insights from any document
• Suggest actionable next steps
• Automatic summarization
• Metadata extraction (dates, emails, numbers)

🔮 PREDICTIVE ANALYTICS:
• Forecast business trends
• Time-series predictions
• Confidence scoring
• Growth rate calculations

📊 DASHBOARD GENERATOR:
• Create custom business intelligence dashboards
• Export to PDF, Excel, or JSON
• Automated insights and recommendations
• Real-time metric tracking

All features are accessible via our REST API with your API key.\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('plan') || lowerMessage.includes('month') || lowerMessage.includes('$')) {
    return res.json({
      success: true,
      response: \`PRISM offers flexible pricing plans:

🎯 FREE PLAN ($0/month)
• 100 AI requests per month
• 1 API key
• Basic content analysis
• Community support
• 7-day data retention

🚀 STARTER PLAN ($29/month)
• 1,000 AI requests per month  
• 3 API keys
• Advanced relationship mapping
• Email support
• 30-day data retention
• Basic analytics

💎 PROFESSIONAL PLAN ($99/month) - Most Popular!
• 10,000 AI requests per month
• 10 API keys
• Predictive workflow automation
• Priority support
• Unlimited data retention
• Advanced analytics
• Custom integrations

🏢 ENTERPRISE PLAN ($299/month)
• Unlimited AI requests
• Unlimited API keys
• Dedicated AI models
• 24/7 phone support
• SLA 99.9%
• White-label solution
• Custom development
• On-premise deployment options

All paid plans include a 14-day free trial. No credit card required to start.\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('api') || lowerMessage.includes('key') || lowerMessage.includes('endpoint') || lowerMessage.includes('integration')) {
    return res.json({
      success: true,
      response: \`PRISM provides a comprehensive REST API:

🔑 GETTING API ACCESS:
1. Sign up for a free account
2. Go to Dashboard → API Keys section
3. Generate your API key
4. Use the key in your requests

📚 API ENDPOINTS:
• POST /api/ai/analyze-content - Analyze text content
• POST /api/ai/map-relationships - Map dataset relationships  
• POST /api/ai/process-document - Process documents
• POST /api/ai/chatbot - Chat with AI (this endpoint!)
• GET /api/test - Test API connectivity

🔒 AUTHENTICATION:
Add your API key to request headers:
\`\`\`
Authorization: Bearer YOUR_API_KEY
\`\`\`
Or as query parameter:
\`\`\`
?apiKey=YOUR_API_KEY
\`\`\`

📄 DOCUMENTATION:
Full API documentation is available at /api/docs

💡 EXAMPLE CURL:
\`\`\`
curl -X POST https://api.prism.com/ai/analyze-content \\
  -H "Authorization: Bearer YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"text":"Your text here"}'
\`\`\`

You can test the API right now at: /api/test\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('privacy') || lowerMessage.includes('gdpr') || lowerMessage.includes('legal') || lowerMessage.includes('term') || lowerMessage.includes('security')) {
    return res.json({
      success: true,
      response: \`PRISM takes legal compliance and security seriously:

🔒 SECURITY FEATURES:
• SOC 2 Type II certified
• GDPR compliant
• HIPAA ready
• ISO 27001 certified
• AES-256 encryption
• Regular security audits
• DDoS protection

📄 LEGAL DOCUMENTS:
• Privacy Policy: /legal/privacy - How we protect your data
• Terms of Service: /legal/terms - Agreement for using PRISM
• Security: /legal/security - Our security measures & certifications
• GDPR: /legal/gdpr - EU data protection compliance

🏛️ COMPLIANCE:
• Data Processing Agreements (DPAs) available
• Standard Contractual Clauses (SCCs)
• EU data localization options
• Regular compliance audits

👥 DATA PROTECTION:
• Your data is never sold to third parties
• You own your data and outputs
• Right to deletion and portability
• Transparent data practices

For specific questions about compliance or to request a DPA, contact: glsaiservices@gmail.com\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('help') || lowerMessage.includes('email')) {
    return res.json({
      success: true,
      response: \`Here's how to get support:

📧 EMAIL SUPPORT:
• General inquiries: glsaiservices@gmail.com
• Technical support: support@prism.com
• Sales: sales@prism.com
• Security: security@prism.com
• Legal: legal@prism.com

⏱️ RESPONSE TIMES:
• Free plan: Within 48 hours
• Starter plan: Within 24 hours  
• Professional plan: Within 4 hours
• Enterprise plan: 24/7 phone & email

🆘 URGENT SUPPORT:
For Enterprise customers: +1-555-PRISM-AI

📍 CONTACT ADDRESS:
PRISM AI Inc.
123 Tech Street
San Francisco, CA 94107
United States

💬 LIVE CHAT:
You're using it right now! I can answer most questions immediately.

📞 PHONE SUPPORT:
Available for Professional and Enterprise plans during business hours (9AM-5PM PST).

We're here to help you succeed with PRISM!\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('start') || lowerMessage.includes('begin') || lowerMessage.includes('trial') || lowerMessage.includes('sign up') || lowerMessage.includes('register')) {
    return res.json({
      success: true,
      response: \`Getting started with PRISM is easy:

🚀 QUICK START GUIDE:

1. **CHOOSE YOUR PLAN**
   • Visit /pricing to see all options
   • All plans include 14-day free trial
   • No credit card required for free trial

2. **CREATE YOUR ACCOUNT**
   • Click "Start Free Trial" on any plan
   • Enter your email and name
   • Choose a password

3. **EXPLORE THE DASHBOARD**
   • Go to /dashboard after signing up
   • Generate your API key
   • Try the AI features

4. **INTEGRATE WITH API**
   • Copy your API key from dashboard
   • Check /api/docs for documentation
   • Start making API calls

5. **UPGRADE WHEN READY**
   • Stay on Free plan for basic usage
   • Upgrade to paid plan for more features
   • Cancel anytime

💡 PRO TIPS:
• Start with the Free plan to test features
• Use the AI Chatbot (me!) for quick answers
• Check /api/docs for code examples
• Contact support if you need help

Try it now! Visit /pricing to begin your free trial.\`,
      source: 'knowledge_base'
    });
  }
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return res.json({
      success: true,
      response: \`Hello! I'm PRISM AI Assistant, here to help you learn about our AI-powered SaaS platform. 

I can answer questions about:
• PRISM features and capabilities
• Pricing plans and subscriptions
• API access and integration
• Getting started guides
• Security and compliance
• Technical support

What would you like to know about PRISM? You can ask me anything!\`,
      source: 'knowledge_base'
    });
  }
  
  // Default response for anything else
  return res.json({
    success: true,
    response: \`I understand you're asking about: "\${message}"

PRISM is an AI-powered business intelligence platform that helps businesses analyze data, discover insights, and make better decisions. We offer:

• AI content analysis and sentiment detection
• Data relationship mapping
• Document processing and summarization
• Predictive analytics and forecasting
• Custom dashboard generation

We have plans starting from Free (basic features) up to Enterprise (unlimited usage). All plans include a 14-day free trial.

Could you tell me more about what you're looking for? I can provide specific information about:
- Features and capabilities
- Pricing and plans
- API integration
- Getting started
- Security and compliance\`,
    source: 'knowledge_base'
  });
}
`;

// Insert the chatbot endpoint before the test endpoint
const testEndpointIndex = serverContent.indexOf('// Test endpoint');
if (testEndpointIndex !== -1) {
  serverContent = serverContent.slice(0, testEndpointIndex) + openAIChatbot + serverContent.slice(testEndpointIndex);
  
  fs.writeFileSync(serverFile, serverContent, 'utf8');
  console.log('✅ Added OpenAI-powered chatbot endpoint to server.js');
}
