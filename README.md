🚀 PRISM SaaS Platform

The next generation SaaS platform with AI-powered features and never-seen-before capabilities.

Features
🔍 AI Relationship Mapper - Automatically discovers data patterns
⚡ Predictive Syncing - Anticipates your data needs
👥 Real-time Collaboration - Work together seamlessly
💳 Stripe Integration - Secure payment processing
🔐 Enterprise-grade Security - Multiple authentication layers
📊 Professional Dashboard - Beautiful, intuitive interface

Quick Start

1. Install Dependencies
npm install
npm audit fix --force

2. Set Up Environment
cp .env.example .env

3. Start MongoDB & Redis
npm run docker:up

4. Seed Database
npm run seed

5. Start Development Server
npm run dev

6. Access the App
Website: http://localhost:3000
Dashboard: http://localhost:3000/dashboard

Default Users
Admin: admin@prism.com / Admin123!
Test User: user@test.com / Test123!

Stripe Setup
1. Sign up at https://stripe.com
2. Get your API keys from Dashboard
3. Update .env file:
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLISHABLE_KEY=pk_test_...

Deployment

Heroku
heroku create prism-saas
heroku addons:create mongodb
heroku addons:create redis
heroku config:set NODE_ENV=production
git push heroku main

Docker
docker-compose up -d
