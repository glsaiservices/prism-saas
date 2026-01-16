const fs = require('fs');
const path = require('path');

const dashboardFile = path.join(__dirname, 'views/dashboard.ejs');
let dashboardContent = fs.readFileSync(dashboardFile, 'utf8');

// Add new feature boxes to the AI Tools grid
const newFeaturesHTML = `
                <!-- Business Intelligence Dashboard Generator -->
                <div class="card">
                    <h2 class="card-title">📊 Dashboard Generator</h2>
                    <div class="feature-box">
                        <h3>Create Custom Business Dashboards</h3>
                        <p>Generate intelligent dashboards with metrics, insights, and recommendations.</p>
                        <button onclick="generateDashboard()" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                            🚀 Generate Dashboard
                        </button>
                        <div class="results" id="dashboardResults"></div>
                    </div>
                </div>
                
                <!-- Predictive Analytics Engine -->
                <div class="card">
                    <h2 class="card-title">🔮 Predictive Analytics</h2>
                    <div class="feature-box">
                        <h3>Forecast Future Trends</h3>
                        <p>Use AI to predict business metrics and get actionable insights.</p>
                        <button onclick="runPredictiveAnalytics()" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                            🔮 Run Predictions
                        </button>
                        <div class="results" id="predictionResults"></div>
                    </div>
                </div>
`;

// Add JavaScript functions for new features
const newFeaturesJS = `
        // Dashboard Generator
        async function generateDashboard() {
            showResult('dashboardResults', '🔄 Generating business dashboard...', 'info');
            
            try {
                const response = await fetch('/api/ai/generate-dashboard', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        metrics: ['Revenue', 'Growth Rate', 'Customer Satisfaction', 'Operational Efficiency', 'Market Share'],
                        timeframe: 'monthly',
                        businessType: 'SaaS'
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    const html = \`
                        <h4>📊 Generated Business Dashboard:</h4>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1rem 0;">
                            \${data.dashboard.widgets.map(widget => \`
                                <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; text-align: center;">
                                    <div style="font-size: 0.9rem; color: #666;">\${widget.title}</div>
                                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">
                                        \${widget.value}\${widget.unit}
                                    </div>
                                    <div style="color: \${widget.trend === 'up' ? 'var(--accent)' : '#ff6b6b'};">
                                        \${widget.icon} \${widget.change}
                                    </div>
                                </div>
                            \`).join('')}
                        </div>
                        <p><strong>Insights:</strong> \${data.dashboard.insights[0]}</p>
                        <p><strong>Export as:</strong> \${data.exportFormats.join(', ')}</p>
                    \`;
                    showResult('dashboardResults', html, 'success');
                }
            } catch (error) {
                showResult('dashboardResults', '❌ Failed to generate dashboard.', 'error');
            }
        }
        
        // Predictive Analytics
        async function runPredictiveAnalytics() {
            showResult('predictionResults', '🔮 Running predictive analytics...', 'info');
            
            try {
                // Generate sample time series data
                const sampleData = [];
                let value = 100;
                for (let i = 0; i < 30; i++) {
                    value = value * (1 + (Math.random() * 0.1 - 0.03));
                    sampleData.push(parseFloat(value.toFixed(2)));
                }
                
                const response = await fetch('/api/ai/predictive-analytics', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        data: sampleData,
                        forecastPeriod: 30,
                        confidenceLevel: 0.95
                    })
                });
                
                const data = await response.json();
                
                if (data.success) {
                    const firstPred = data.predictions[0];
                    const lastPred = data.predictions[data.predictions.length - 1];
                    const html = \`
                        <h4>🔮 Predictive Analytics Results:</h4>
                        <p><strong>Algorithm:</strong> \${data.summary.algorithm}</p>
                        <p><strong>Accuracy:</strong> \${data.summary.accuracy}</p>
                        <p><strong>Current Value:</strong> \${data.summary.currentValue}</p>
                        <p><strong>30-Day Forecast:</strong> \${lastPred.value} (expected growth: \${data.summary.expectedGrowth}%)</p>
                        <p><strong>Confidence:</strong> \${(data.summary.confidenceLevel * 100).toFixed(1)}%</p>
                        <p><strong>Recommended:</strong> \${data.visualization.recommendedAction}</p>
                    \`;
                    showResult('predictionResults', html, 'success');
                }
            } catch (error) {
                showResult('predictionResults', '❌ Predictive analytics failed.', 'error');
            }
        }
`;

// Insert new features into the dashboard grid
const gridStart = dashboardContent.indexOf('<div class="dashboard-grid"');
if (gridStart !== -1) {
  const gridContentStart = dashboardContent.indexOf('>', gridStart) + 1;
  const gridContentEnd = dashboardContent.indexOf('</div>', gridContentStart);
  
  // Insert new features at the beginning of the grid
  dashboardContent = dashboardContent.slice(0, gridContentEnd) + newFeaturesHTML + dashboardContent.slice(gridContentEnd);
  
  // Add JavaScript functions
  const scriptEnd = dashboardContent.lastIndexOf('</script>');
  if (scriptEnd !== -1) {
    dashboardContent = dashboardContent.slice(0, scriptEnd) + newFeaturesJS + dashboardContent.slice(scriptEnd);
  }
  
  fs.writeFileSync(dashboardFile, dashboardContent, 'utf8');
  console.log('✅ Added new features to dashboard UI');
}
