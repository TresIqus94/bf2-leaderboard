# bf2-leaderboard

A modernized, mobile-friendly Battlefield 2 ranked soldier leaderboard and live server telemetry web application built with Next.js, Tailwind CSS, MySQL, and GameDig.

> **Project Background:** This leaderboard is a modern Next.js rewrite of the legacy PHP `bf2sclone` frontend from [startersclan/bf2stats (v2.9.4)](https://github.com/startersclan/bf2stats), redesigned with a responsive interface for both mobile and desktop users.

## Prerequisites

- [Node.js](https://nodejs.org) (v20.9 or later recommended for Next.js 16)
- [MySQL](https://mysql.com) or MariaDB database (shared with your `bf2stats` 2.9.4 database)
- A running instance of `bf2-asp-service` (for unlock status integration)
- [PM2](https://keymetrics.io) (Recommended for production process management)

---

## Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/TresIqus94/bf2-leaderboard.git
cd bf2-leaderboard
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` (or `.env`) and enter your database credentials and ASP service API endpoint:
```bash
cp .env.example .env.local
```

**`.env.local` Reference:**
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=bf2stats
DB_PASSWORD=yourpassword
DB_NAME=bf2stats

# Checks whether unlocks are set to All Unlocked, Earned, or Disabled via bf2-asp-service
ASP_API_URL=http://127.0.0.1:3001/api/config/unlocks
```
*(Note: If you changed `bf2-asp-service` to run on a different port or host, update `ASP_API_URL` to match.)*

### 4. Configure Your Game Servers (`src/lib/servers-config.js`)
Open `src/lib/servers-config.js` to register the Battlefield 2 servers you want displayed on the leaderboard and queried for live player counts. The `id` field defines the URL slug for each individual server page (e.g., `/servers/US`).

```javascript
export const BF2_SERVERS = [
  {
    id: 'US', // Sets the URL path for this server's page
    name: 'My BF2 US Server',
    host: '127.0.0.1',
    queryPort: 29900,
    gamePort: 16567,
  },
  {
    id: 'EU',
    name: 'My BF2 EU Server',
    host: '127.0.0.2',
    queryPort: 29900,
    gamePort: 16567,
  },
];
```

### 5. Customize Site Branding (`src/lib/site-config.js`)
Open `src/lib/site-config.js` to adjust the site title, metadata, and leaderboard pagination:

```javascript
export const SITE_CONFIG = {
  title: 'BF2Sclone Modernized',
  subtitle: 'Ranked Soldier Statistics',
  metaTitle: 'BF2 Leaderboard & Live Server Stats',
  metaDescription: 'Battlefield 2 Ranked Soldier Statistics and Live Server Telemetry',
  playersPerPage: 25,
};
```

### 6. Build the Application
Build the Next.js production bundle before starting the site:
```bash
npm run build
```

---

## Running the Application

### Option A: Standard Node.js Start (Default Port 3000)
By default, `bf2-leaderboard` runs on **port 3000** (allowing `bf2-asp-service` to run alongside it on port 3001):
```bash
npm start
```
*(For local development with hot-reloading, run `npm run dev` instead.)*

To run on a custom port (such as **3001** or **3002**):
```bash
npm start -- -p 3002
```

### Option B: Production with PM2
To keep `bf2-leaderboard` running continuously in the background with PM2 on **port 3000**:
```bash
pm2 start npm --name "bf2-leaderboard" -- start
```

To run with PM2 on a **custom port** (e.g., `3002`):
```bash
pm2 start npm --name "bf2-leaderboard" -- start -- -p 3002
```

---

## Reverse Proxy Configuration

To serve `bf2-leaderboard` on standard HTTP/HTTPS ports (`80`/`443`) with a custom domain, configure one of the reverse proxies below.

> **Note:** The examples below route traffic to **port 3000**. If you configured the app to run on a different port, update `3000` accordingly.

### Caddy (Automatic HTTPS)
Add the following block to your `Caddyfile`:

```caddyfile
yourdomain.com {
    reverse_proxy localhost:3000
}
```
Reload Caddy to apply the changes:
```bash
sudo systemctl reload caddy
```

### Nginx
Create a site configuration file at `/etc/nginx/sites-available/bf2-leaderboard`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
```
Enable the configuration and restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/bf2-leaderboard /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Apache
Enable the required proxy modules:
```bash
sudo a2enmod proxy proxy_http proxy_wstunnel rewrite
```

Create a VirtualHost file at `/etc/apache2/sites-available/bf2-leaderboard.conf`:

```apache
<VirtualHost *:80>
    ServerName yourdomain.com

    ProxyPreserveHost On
    ProxyRequests Off

    RewriteEngine On
    RewriteCond %{HTTP:Upgrade} =websocket [NC]
    RewriteRule /(.*)           ws://localhost:3000/\$1 [P,L]

    ProxyPass / http://localhost:3000/
    ProxyPassReverse / http://localhost:3000/
</VirtualHost>
```
Enable the site and restart Apache:
```bash
sudo a2ensite bf2-leaderboard.conf
sudo systemctl restart apache2
```
