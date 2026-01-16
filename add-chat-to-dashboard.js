const fs = require('fs');
const path = require('path');

const dashboardFile = path.join(__dirname, 'views/dashboard.ejs');
let dashboardContent = fs.readFileSync(dashboardFile, 'utf8');

// Find where to insert AI Chat (after document processing card)
const aiChatSection = `
                <!-- AI Chat Assistant -->
                <div class="card">
                    <h2 class="card-title">🤖 AI Chat Assistant</h2>
                    <div class="feature-box">
                        <h3>Ask Me Anything About PRISM</h3>
                        <p>Get instant answers about features, pricing, API, and more. 
                        <strong>Your <%= user.subscription.plan.toUpperCase() %> Plan:</strong> ${ 
                          user.subscription.plan === 'free' ? 'Basic AI' : 
                          user.subscription.plan === 'starter' ? 'Advanced AI' : 
                          user.subscription.plan === 'pro' ? 'Professional AI' : 
                          'Enterprise AI'
                        }</p>
                        
                        <div style="margin: 1rem 0;">
                            <textarea id="chatQuestion" rows="3" placeholder="Ask a question about PRISM features, pricing, API, etc..." style="width: 100%; padding: 1rem; border: 2px solid #e2e8f0; border-radius: 10px; font-family: inherit;"></textarea>
                        </div>
                        
                        <div style="display: flex; gap: 0.75rem;">
                            <button onclick="askAIChat()" class="btn btn-primary">
                                💬 Ask AI
                            </button>
                            <button onclick="testAICapabilities()" class="btn btn-secondary">
                                🧠 Test AI Level
                            </button>
                        </div>
                        
                        <div class="results" id="chatResults" style="margin-top: 1.5rem;"></div>
                        
                        <div style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
                            <p><strong>Try asking:</strong></p>
                            <ul style="margin-left: 1.5rem;">
                                <li>"What features does PRISM offer?"</li>
                                <li>"How much does the Pro plan cost?"</li>
                                <li>"How do I use the API?"</li>
                                <li>"What can your AI do?"</li>
                            </ul>
                        </div>
                    </div>
                </div>
`;

// Also add the JavaScript functions for AI Chat
const aiChatScript = `
        // AI Chat Functions
        async function askAIChat() {
            const question = document.getElementById('chatQuestion').value.trim();
            if (!question) {
                alert('Please enter a question');
                return;
            }
            
            showResult('chatResults', '🤔 AI is thinking...', 'info');
            
            try {
                const response = await fetch('/api/ai/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        question: question,
                        plan: '<%= user.subscription.plan %>'
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    const html = \`
                        <h4>🤖 PRISM AI Assistant (<span style="color: var(--primary);">\${data.intelligence} Level</span>):</h4>
                        <div style="background: #f8fafc; padding: 1.5rem; border-radius: 10px; margin: 1rem 0;">
                            <p style="white-space: pre-line;">\${data.response}</p>
                        </div>
                        <p style="color: #666; font-size: 0.9rem;">
                            <strong>Plan:</strong> \${data.plan.toUpperCase()} | 
                            <strong>Intelligence:</strong> \${data.intelligence}
                        </p>
                    \`;
                    showResult('chatResults', html, 'success');
                } else {
                    showResult('chatResults', \`❌ AI error: \${data.error}\`, 'error');
                }
            } catch (error) {
                showResult('chatResults', '❌ Network error. Please try again.', 'error');
            }
        }
        
        async function testAICapabilities() {
            showResult('chatResults', '🔍 Testing AI capabilities...', 'info');
            
            try {
                const response = await fetch('/api/ai/test-capabilities', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        plan: '<%= user.subscription.plan %>'
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    const html = \`
                        <h4>🧠 Your AI Capabilities (Level \${data.intelligenceLevel}):</h4>
                        <ul style="margin-left: 1.5rem; margin-top: 1rem;">
                            \${data.capabilities.map(cap => \`<li>\${cap}</li>\`).join('')}
                        </ul>
                        <p style="margin-top: 1rem; color: #666;">
                            <strong>Upgrade for smarter AI!</strong> Higher plans unlock more advanced capabilities.
                        </p>
                    \`;
                    showResult('chatResults', html, 'success');
                }
            } catch (error) {
                showResult('chatResults', '❌ Failed to test capabilities.', 'error');
            }
        }
        
        // Example questions
        function askExample(question) {
            document.getElementById('chatQuestion').value = question;
            askAIChat();
        }
`;

// Insert AI Chat section after the Document Processing card
const insertPoint = dashboardContent.indexOf('<!-- Document Processing -->');
if (insertPoint !== -1) {
  // Find the closing div for the dashboard-grid section
  const gridEnd = dashboardContent.indexOf('</div>', dashboardContent.indexOf('<div class="dashboard-grid"'));
  if (gridEnd !== -1) {
    // Insert after the dashboard-grid but before subscription section
    dashboardContent = dashboardContent.slice(0, gridEnd + 6) + '\n' + aiChatSection + dashboardContent.slice(gridEnd + 6);
    
    // Add JavaScript functions at the end of the script section
    const scriptEnd = dashboardContent.indexOf('</script>');
    if (scriptEnd !== -1) {
      dashboardContent = dashboardContent.slice(0, scriptEnd) + aiChatScript + dashboardContent.slice(scriptEnd);
    }
    
    fs.writeFileSync(dashboardFile, dashboardContent, 'utf8');
    console.log('✅ Added AI Chat Assistant to dashboard');
  }
}
