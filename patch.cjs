const fs = require('fs');
let app = fs.readFileSync('app.js', 'utf8');

const emersonLoadStr = `if (data.emerson && Array.isArray(data.emerson.items) && data.emerson.items.length > 0) {
          const local = this.getEmersonAccounts();
          const combined = Array.from(new Set([...local, ...data.emerson.items].map(a => a.toLowerCase().trim()))).filter(Boolean);
          localStorage.setItem('thumbsync_emerson_accounts', JSON.stringify(combined));
          loadedAny = true;
        }`;

const adminLoadStr = `if (data.admin_accs && Array.isArray(data.admin_accs.items) && data.admin_accs.items.length > 0) {
          const local = this.getAdminAccounts();
          const combined = Array.from(new Set([...local, ...data.admin_accs.items].map(a => a.toLowerCase().trim()))).filter(Boolean);
          localStorage.setItem('thumbsync_admin_accounts', JSON.stringify(combined));
          loadedAny = true;
        }`;

app = app.replace(emersonLoadStr, adminLoadStr + '\n        ' + emersonLoadStr);
fs.writeFileSync('app.js', app);
