# Cloud-Based Student Portfolio Hosting

**Course:** Cloud Computing (M23BCS505B), VTU, V Semester, B.E. CSE (AI)
**Student:** Aashika S (4MH24CA001) | **Guide:** Dr. Raghavendra K., MIT Mysore | **Year:** 2026-27

## About
A static portfolio website (Profile, Education, Skills, Projects, Certificates, Resume download)
hosted on an **Ubuntu 22.04 VM in OpenStack DevStack** and served by **Apache2**.
All data in the site is fictional sample data.

## Cloud architecture
Browser -> HTTP :80 -> Floating IP -> Neutron router -> Ubuntu VM (m1.small: 1 vCPU, 2 GB RAM, 20 GB)
-> Apache2 -> `/var/www/html/portfolio`
Security group `portfolio-sg` allows only TCP 22 (SSH) and TCP 80 (HTTP) from the lab CIDR.

## Repository contents
| File | Purpose |
| --- | --- |
| `portfolio/index.html` | All portfolio sections and navigation bar |
| `portfolio/style.css` | Layout, colours, cards, chips, gallery |
| `portfolio/script.js` | Smooth scrolling, active menu highlight, footer year |
| `portfolio/resume.pdf` | Downloadable resume (sample) |
| `portfolio/images/cert1.png`, `cert2.png` | Sample certificates |
| `deploy.sh` | Installs Apache2 and publishes the site on the VM |

## Deploy
```bash
# on the client
scp -i aashika-key.pem -r portfolio/ ubuntu@<FLOATING_IP>:~
# on the VM
sudo apt update && sudo apt install -y apache2
sudo systemctl enable --now apache2
sudo mkdir -p /var/www/html/portfolio
sudo cp -r ~/portfolio/* /var/www/html/portfolio/
sudo chown -R www-data:www-data /var/www/html/portfolio
```
Open `http://<FLOATING_IP>/portfolio/`. Run `portfolio/index.html` locally by double-clicking it.

## Results
All sections open from the menu, the resume downloads (Apache log shows `GET /portfolio/resume.pdf 200`),
and the site returns after a soft reboot because Apache2 is enabled at boot.

## Limitations / future work
Static site, HTTP without TLS, single VM. Future: HTTPS, Flask + SQLite contact form, snapshot backup, Cinder volume.
