'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const html=read('src-web/index.template.html'),welcome=read('src-web/js/140-native-sync-effects-welcome.js'),boot=read('src-web/js/180-monthly-summary-and-boot.js');
for(const id of ['qlIntro','qlIntroNext','qlIntroSkip','qlIntroRestore','wlName','wlBudget','wlPt','wlRestore','wlDone']) assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
assert.match(welcome,/qlIntroGo\(0\)/);assert.match(welcome,/qlIntroIndex===3\?wlGo\(1\)/);assert.match(welcome,/S\.onboarded=true/);assert.match(boot,/},4000\)/);assert.ok(fs.existsSync(path.join(root,'app/src/main/assets/www/img/qirsh-emblem.svg')));
console.log('Qirsh onboarding static checks passed');

assert.equal((html.match(/data-ql-action="/g)||[]).length,8);
const quick=read('src-web/js/040-navigation-and-sheets.js');
for(const f of ['openSheet','openInSheet','openTrSheet','meGo']) assert.ok(quick.includes(f+'('));
console.log('Dashboard action wiring static checks passed');

assert.match(html,/id="spCreate" disabled/);assert.match(html,/id="spJoin" disabled/);assert.match(html,/disabled id="driveLink"/);assert.match(html,/id="restoreBtn"/);assert.match(html,/id="backupBtn"/);
const css=read('src-web/css/130-feedback.css');assert.match(css,/html\.fab-awake #fab\{left:max\(18px,calc\(50% - 462px\)\)/);assert.match(css,/#v-expenses\.active\{display:grid/);
console.log('Offline controls and tablet layout static checks passed');

const vm=require('node:vm'),stateSrc=read('src-web/js/010-state-and-storage.js');
const currencyBlock=stateSrc.slice(stateSrc.indexOf('const CURRENCIES='),stateSrc.indexOf('const CS='));
const ctx=vm.createContext({});vm.runInContext(currencyBlock+';globalThis.choices=qlCurrencyChoices;globalThis.catalog=CURRENCIES;',ctx);
assert.deepEqual(Array.from(ctx.choices().map(c=>c.id)),['SYP','USD','EUR']);
assert.deepEqual(Array.from(ctx.choices('EGP').map(c=>c.id)),['SYP','USD','EUR','EGP']);
assert.ok(ctx.catalog.some(c=>c.id==='TRY'));assert.ok(ctx.catalog.some(c=>c.id==='EGP'));
assert.match(read('src-web/js/110-profile-currency-income-payments.js'),/if\(!QL_OTHER_CURRENCIES_ENABLED\)return \[\]/);
console.log('Three active currencies and historical currency preservation checks passed');
