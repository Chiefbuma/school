#!/bin/bash

# Medical College Management System - Quick Start Guide

echo "🚀 Setting up Medical College Management System..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create environment file
echo "⚙️  Creating environment configuration..."
cp .env.example .env.local

# Display next steps
echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Update .env.local with your database credentials"
echo "2. Run: npm run dev"
echo "3. Open http://localhost:3000"
echo ""
echo "🗄️  Database Setup:"
echo "   MySQL database schema is available in config/database.sql"
echo "   Import it with: mysql -u root -p medical_college < config/database.sql"
echo ""
echo "📚 Documentation:"
echo "   - See README.md for project overview"
echo "   - See blueprint.md for business requirements"
echo ""
