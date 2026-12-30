#!/bin/bash

# Alternative npm install fix for live server
# This script tries multiple approaches to resolve npm install issues

echo "Attempting to fix npm install issues..."

# Navigate to the project directory
cd /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/

# Method 1: Clean install without package-lock
echo "Method 1: Trying clean install without package-lock..."
rm -f package-lock.json
npm cache clean --force
npm install --no-package-lock

# If that fails, try Method 2
if [ $? -ne 0 ]; then
    echo "Method 1 failed. Trying Method 2: Install with different cache..."
    npm install --cache /tmp/.npm-cache --no-package-lock
fi

# If that fails, try Method 3
if [ $? -ne 0 ]; then
    echo "Method 2 failed. Trying Method 3: Install with legacy peer deps..."
    npm install --legacy-peer-deps --no-package-lock
fi

# If that fails, try Method 4
if [ $? -ne 0 ]; then
    echo "Method 3 failed. Trying Method 4: Install with force..."
    npm install --force --no-package-lock
fi

echo "Installation attempt completed. Check the output above for any remaining errors."