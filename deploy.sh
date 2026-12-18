#!/bin/bash
# Run ON the Ubuntu VM, from the repo folder:  bash deploy.sh
set -e
sudo apt update
sudo apt install -y apache2
sudo systemctl enable --now apache2
sudo mkdir -p /var/www/html/portfolio
sudo cp -r portfolio/* /var/www/html/portfolio/
sudo chown -R www-data:www-data /var/www/html/portfolio
sudo find /var/www/html/portfolio -type d -exec chmod 755 {} \;
sudo find /var/www/html/portfolio -type f -exec chmod 644 {} \;
ls -l /var/www/html/portfolio
curl -I http://localhost/portfolio/
