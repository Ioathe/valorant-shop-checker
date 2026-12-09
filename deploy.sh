#!/bin/bash
# Deployment script for DigitalOcean App Platform

# Exit on error
set -e

echo "Installing dependencies..."
pip install -r requirements.txt

echo "Deployment setup complete!"
