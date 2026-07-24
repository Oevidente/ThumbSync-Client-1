const fs = require('fs');
let app = fs.readFileSync('app.js', 'utf8');

const targetStr = `if (data.emerson && Array.isArray(data.emerson.items) && data.emerson.items.length > 0) {`;

const adminLoadStr = `if (data.admin_accs && Array.isArray(data.admin_accs.items) && data.admin_accs.items.length > 0) {
          const local = this.getAdminAccounts();
          const combined = Array.from(new Set([...local, ...data.admin_accs.items].map(a => a.toLowerCase().trim()))).filter(Boolean);
          localStorage.setItem('thumbsync_admin_accounts', JSON.stringify(combined));
          loadedAny = true;
        }\n        `;

app = app.replace(targetStr, adminLoadStr + targetStr);
fs.writeFileSync('app.js', app);
