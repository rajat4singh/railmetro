#!/bin/bash

# Fix permissions for npm install on live server
# Run this script on your live server to resolve EACCES permission errors

echo "Fixing file permissions for npm operations..."

# Set proper ownership for the project directory
# Replace 'your_username' with your actual username on the server
sudo chown -R $USER:$USER /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/

# Set proper permissions for files and directories
find /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/ -type d -exec chmod 755 {} \;
find /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/ -type f -exec chmod 644 {} \;

# Make sure package.json and package-lock.json are writable
chmod 664 /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/package.json
chmod 664 /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/package-lock.json 2>/dev/null || true

# Create node_modules directory with proper permissions if it doesn't exist
mkdir -p /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/node_modules
chmod 755 /home/1514321.cloudwaysapps.com/rdersxxpmt/public_html/node_modules

echo "Permissions fixed! You can now run 'npm install' safely."
echo ""
echo "Alternative commands to try if you still have issues:"
echo "1. npm install --no-package-lock"
echo "2. npm cache clean --force && npm install"
echo "3. rm -rf node_modules package-lock.json && npm install"