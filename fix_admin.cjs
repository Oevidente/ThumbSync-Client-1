const fs = require('fs');
let app = fs.readFileSync('app.js', 'utf8');

// 1. Remove ADMIN_EMAILS
app = app.replace(/\/\/ --- CONFIGURAÇÃO DE CONTAS ADMINISTRADORAS ---\nexport const ADMIN_EMAILS = \[\n  'andreluiz1902@gmail\.com',\n  'decoalves1503@gmail\.com',\n  'twdrannokill@gmail\.com',\n  'apdesigncontactus@gmail\.com'\n\];\n/, '');

// 2. Add getAdminAccounts()
const emersonIndex = app.indexOf('  getEmersonAccounts() {');
if (emersonIndex !== -1) {
  const getAdminCode = `  getAdminAccounts() {
    try {
      return JSON.parse(localStorage.getItem('thumbsync_admin_accounts') || '[]');
    } catch (e) {
      return [];
    }
  }\n\n`;
  app = app.slice(0, emersonIndex) + getAdminCode + app.slice(emersonIndex);
}

// 3. Update loadDataFromFirebase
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

// 4. Replace usages of ADMIN_EMAILS
// Usage 1: const isAdminEmail = ADMIN_EMAILS.map(e => e.toLowerCase()).includes(lower);
app = app.replace(/ADMIN_EMAILS\.map/g, 'this.getAdminAccounts().map');

fs.writeFileSync('app.js', app);
console.log('Done replacing app.js');
