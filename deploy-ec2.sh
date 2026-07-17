#!/usr/bin/env bash
set -euo pipefail

APP_DIR=/home/ubuntu/taskmanagerfront
BACKEND_DIR=/home/ubuntu/taskmanager

cd "$APP_DIR"
npm install
npm run build

sudo mkdir -p /var/www/taskmanager/dist
sudo rsync -a --delete dist/ /var/www/taskmanager/dist/

sudo cp nginx-ec2.conf /etc/nginx/conf.d/taskmanager.conf
sudo nginx -t
sudo systemctl restart nginx

echo "Frontend deployed to EC2"
