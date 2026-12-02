// The Android signing key of i Court Forms, kept in Firestore (`_ci/android-signing`), which only the
// service account can read: the security rules give the app no access to `_ci`. The first build makes
// the key; every later build uses the same one, so a new APK installs over the old one, and the site's
// /.well-known/assetlinks.json (written by deploy.yml) keeps matching it — that link opens the app full screen.
//   node signing.mjs <dir>  → <dir>/icf.p12, <dir>/pass, <dir>/assetlinks.json; prints the SHA-256 fingerprint
// Needs GOOGLE_APPLICATION_CREDENTIALS and PROJECT (Firebase project id).
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import admin from 'firebase-admin';

const dir = process.argv[2] || '.';
fs.mkdirSync(dir, { recursive: true });
const store = path.join(dir, 'icf.p12');
const PACKAGE = 'com.icourtforms.app';

admin.initializeApp({ credential: admin.credential.applicationDefault(), projectId: process.env.PROJECT });
const ref = admin.firestore().doc('_ci/android-signing');

let snap = await ref.get();
if (!snap.exists) {
  const pass = randomBytes(18).toString('base64url');
  const tmp = path.join(dir, 'new.p12');
  execFileSync('keytool', ['-genkeypair', '-noprompt', '-keystore', tmp, '-storetype', 'PKCS12', '-storepass', pass, '-keypass', pass,
    '-alias', 'icf', '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000', '-dname', 'CN=i Court Forms, O=i Court Forms, L=Jalandhar, ST=Punjab, C=IN'], { stdio: 'ignore' });
  try {
    await ref.create({ keystore: fs.readFileSync(tmp).toString('base64'), pass, created: new Date().toISOString() });
    console.log('Made a new signing key (first build).');
  } catch (e) {
    console.log('Another build made the key first: using that one.');
  }
  fs.rmSync(tmp, { force: true });
  snap = await ref.get();
}
const { keystore, pass } = snap.data();
fs.writeFileSync(store, Buffer.from(keystore, 'base64'), { mode: 0o600 });
fs.writeFileSync(path.join(dir, 'pass'), pass, { mode: 0o600 });

const list = execFileSync('keytool', ['-list', '-v', '-keystore', store, '-storepass', pass, '-alias', 'icf']).toString();
const sha = (list.match(/SHA256:\s*([0-9A-F:]{95})/) || [])[1];
if (!sha) throw new Error('No SHA-256 fingerprint found');
fs.writeFileSync(path.join(dir, 'assetlinks.json'), JSON.stringify([{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: { namespace: 'android_app', package_name: PACKAGE, sha256_cert_fingerprints: [sha] },
}], null, 2) + '\n');
console.log('Signing key SHA-256: ' + sha);
