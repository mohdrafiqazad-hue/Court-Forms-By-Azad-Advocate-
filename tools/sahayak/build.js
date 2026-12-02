// Builds the claude.ai artifact "i Court Forms Sahayak" (tools/sahayak/page.tpl.html + the forms' fields).
// The page lists each form's fields (key, label, type, options…) so Claude can fill them and open the app
// with #/f/<id>/fill/<…>. Run after adding a form or changing fields, then republish the artifact:
//   python3 -m http.server 8002 &   node tools/sahayak/build.js http://localhost:8002/ /tmp/sahayak.html
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const APP = process.argv[2] || 'http://localhost:8002/', OUT = process.argv[3] || '/tmp/sahayak.html';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto(APP + '?nogate#/'); await p.waitForSelector('#formList .card');
  const forms = await p.evaluate(() => CF.forms.map(f => {
    let group = ''; const fields = [];
    for (const x of f.fields) {
      if (x.group) { group = x.group; continue; }
      if (!x.key || x.type === 'photo') continue;
      const o = { k: x.key, l: x.label, g: group };
      if (x.type && x.type !== 'text') o.t = x.type;
      if (x.options) o.o = x.options.map(v => Array.isArray(v) ? (v[0] === v[1] ? v[0] : [v[0], v[1]]) : v);
      if (x.hint) o.h = x.hint; if (x.placeholder) o.p = x.placeholder;
      if (x.setting) o.s = 1; if (x.profile) o.me = 1; if (x.today) o.today = 1;
      fields.push(o);
    }
    return { id: f.id, name: f.name, desc: f.desc, langs: f.printLangs || ['en', 'pa', 'hi'], lang: f.defaultLang || 'en', fields };
  }));
  await b.close();
  const tpl = fs.readFileSync(path.join(__dirname, 'page.tpl.html'), 'utf8');
  fs.writeFileSync(OUT, tpl.replace('/*SCHEMA*/[]', JSON.stringify(forms).replace(/</g, '\\u003c')));
  console.log('wrote', OUT, forms.map(f => f.id + ':' + f.fields.length).join(' '));
})();
