// AI Chat Service - Gets smarter with higher subscription plans
class PrismAIChat {
  constructor() {
    this.context = {
      app: "PRISM AI Platform",
      features: ["Content Analysis", "Relationship Mapping", "Document Processing", "Predictive Analytics"],
      pricing: {
        free: "Free plan includes basic AI analysis",
        starter: "Starter ($29/mo): Advanced analysis",
        pro: "Professional ($99/mo): Predictive workflows",
        enterprise: "Enterprise ($299/mo): Custom AI models"
      },
      contact: "glsaiservices@gmail.com"
    };
  }

  // Get AI response based on user plan
  getResponse(question, userPlan = 'free') {
    const planIntelligence = {
      'free': 1,
      'starter': 2,
      'pro': 3,
      'enterprise': 4
    };
    
    const intelligenceLevel = planIntelligence[userPlan] || 1;
    
    // Process question
    const lowerQuestion = question.toLowerCase();
    
    // Check for common questions
    if (lowerQuestion.includes('what is') && lowerQuestion.includes('prism')) {
      return this.getAppDescription(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('feature') || lowerQuestion.includes('can do')) {
      return this.getFeatures(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('price') || lowerQuestion.includes('cost') || lowerQuestion.includes('plan')) {
      return this.getPricingInfo(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('api') || lowerQuestion.includes('key')) {
      return this.getAPIInfo(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('contact') || lowerQuestion.includes('support') || lowerQuestion.includes('help')) {
      return this.getSupportInfo(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('start') || lowerQuestion.includes('begin') || lowerQuestion.includes('trial')) {
      return this.getGettingStarted(intelligenceLevel);
    }
    
    if (lowerQuestion.includes('ai') || lowerQuestion.includes('intelligence')) {
      return this.getAICapabilities(intelligenceLevel);
    }
    
    // Default: Provide smart response based on plan
    return this.getSmartResponse(question, intelligenceLevel);
  }

  getAppDescription(level) {
    const responses = [
      "PRISM is an AI-powered SaaS platform for business intelligence.",
      "PRISM transforms business data into actionable insights using AI.",
      "PRISM combines advanced AI algorithms with intuitive design for powerful business analytics.",
      "PRISM is a next-generation AI platform that offers predictive analytics, relationship mapping, and intelligent document processing for enterprises."
    ];
    return responses[Math.min(level - 1, responses.length - 1)];
  }

  getFeatures(level) {
    const baseFeatures = "• AI Content Analysis\n• Data Relationship Mapping\n• Document Processing";
    
    const additionalFeatures = [
      "",
      "\n• Advanced Analytics\n• Priority Support",
      "\n• Predictive Workflows\n• Custom Integrations\n• Unlimited API Keys",
      "\n• Dedicated AI Models\n• White-label Solution\n• 24/7 Phone Support\n• SLA 99.9%"
    ];
    
    return `PRISM features include:\n${baseFeatures}${additionalFeatures[level - 1]}`;
  }

  getPricingInfo(level) {
    const responses = [
      "PRISM offers a free plan with basic features. Paid plans start at $29/month.",
      "Plans: Free (basic), Starter ($29/mo), Professional ($99/mo), Enterprise ($299/mo).",
      "Free: Basic AI\nStarter ($29): Advanced features\nPro ($99): Predictive workflows\nEnterprise ($299): Custom solutions",
      "Free plan for starters. Starter: $29/mo (1K requests). Pro: $99/mo (10K requests). Enterprise: $299/mo (unlimited). All include 14-day free trial."
    ];
    return responses[Math.min(level - 1, responses.length - 1)];
  }

  getAPIInfo(level) {
    const responses = [
      "You can access PRISM features via API. Get your API key from the dashboard.",
      "API available on all plans. Free: 1 key, Starter: 3 keys, Pro: 10 keys, Enterprise: unlimited.",
      "REST API with endpoints for all AI features. Full documentation at /api/docs",
      "Enterprise-grade API with webhooks, real-time streaming, and dedicated endpoints for high-volume usage."
    ];
    return responses[Math.min(level - 1, responses.length - 1)];
  }

  getSupportInfo(level) {
    const responses = [
      "Contact support at glsaiservices@gmail.com",
      "Email support: glsaiservices@gmail.com. Response within 24 hours.",
      "Priority email support for Pro plans. Contact: glsaiservices@gmail.com",
      "24/7 phone and email support for Enterprise. Contact: glsaiservices@gmail.com or dedicated account manager."
    ];
    return responses[Math.min(level - 1, responses.length - 1)];
  }

  getGettingStarted(level) {
    const responses = [
      "Go to /dashboard to start your free trial.",
      "Visit /pricing to choose a plan, then /dashboard to begin.",
      "1. Choose plan at /pricing\n2. Start trial\n3. Access dashboard\n4. Generate API key",
      "Enterprise onboarding includes dedicated setup, custom integration, and training sessions."
    ];
    return responses[Math.min(level - 1, responses.length - 1)];
  }

  getAICapabilities(level) {
    const capabilities = [
      "Basic sentiment analysis and keyword extraction.",
      "Advanced content analysis and relationship mapping.",
      "Predictive analytics, workflow automation, and intelligent processing.",
      "Custom AI models, real-time prediction, and enterprise-grade machine learning."
    ];
    return `PRISM AI capabilities: ${capabilities[level - 1]}`;
  }

  getSmartResponse(question, level) {
    const smartResponses = [
      `I understand you're asking about "${question}". PRISM can help analyze this type of query.`,
      `Based on your question "${question}", PRISM's AI can provide insights and analysis.`,
      `That's an interesting question about "${question}". PRISM's advanced AI can analyze this and provide predictive insights.`,
      `Your query "${question}" involves complex analysis. PRISM's enterprise AI can process this with custom models and provide actionable intelligence.`
    ];
    
    const suggestions = [
      "\n\nTry asking about features, pricing, or how to get started.",
      "\n\nYou might want to know about our AI features or pricing plans.",
      "\n\nConsider asking about predictive analytics or API integration.",
      "\n\nFor detailed analysis, you might want to use our document processing or relationship mapping features."
    ];
    
    return smartResponses[level - 1] + suggestions[level - 1];
  }

  // Get chat history context
  getContextSummary(history = []) {
    if (history.length === 0) return "New conversation about PRISM AI platform.";
    
    const lastQuestions = history.slice(-3).map(h => h.question).join(', ');
    return `Previous topics: ${lastQuestions}`;
  }
}

module.exports = new PrismAIChat();
