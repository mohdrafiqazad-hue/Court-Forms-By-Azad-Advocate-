# i Court Forms — Setup guide (Firebase + approval)

App ka flow: **Google se login → user aapki Requests list mein aata hai → aap Admin panel se Approve karte hain → uski app apne aap khul jaati hai.** Malik (`mohdrafiqazad@gmail.com`) ke liye app hamesha khuli hai.

Ye sab Firebase ke **free plan (Spark)** par chalta hai. Credit card ki zaroorat nahi.

---

## Step 1: Firebase project banayein
1. https://console.firebase.google.com kholein aur apne Google account se login karein.
2. **Create a project** → naam: `i Court Forms` → Google Analytics **off** → Create.

## Step 2: Web app jodein aur config copy karein
1. Project ke andar **⚙ Project settings → General** → neeche "Your apps" mein **`</>` (Web)** dabayein.
2. Nickname: `i Court Forms web` → **Register app**.
3. Jo `firebaseConfig` dikhega, usme se 4 cheezein `js/config.js` mein bharein:
   ```js
   firebase: {
     apiKey: '...',
     authDomain: '....firebaseapp.com',
     projectId: '...',
     appId: '...',
   },
   ```
   Ye values secret nahi hain. Har web app inhe browser mein bhejti hai. Suraksha `firestore.rules` se hoti hai.

## Step 3: Google login chalu karein
1. **Build → Authentication → Get started**.
2. **Sign-in method → Google → Enable** → support email chunein → **Save**.
3. **Settings → Authorized domains**: Firebase Hosting ka domain apne aap juda hota hai. Agar GitHub Pages ya apna domain use karein toh woh yahan **Add domain** karein (jaise `mohdrafiqazad-hue.github.io`).

## Step 4: Database (Firestore) banayein
1. **Build → Firestore Database → Create database**.
2. Location: **`asia-south1 (Mumbai)`**. Ye baad mein badal nahi sakti.
3. **Production mode** chunein → Create.
4. **Rules** tab kholein → wahan ka sab mita kar is repo ki `firestore.rules` file ka poora text paste karein → **Publish**.

## Step 5: WhatsApp number (zaroori nahi)
`js/config.js` mein `supportWhatsApp`: aapka number country code ke saath, sirf ankde (jaise `919876543210`). Intezaar wali screen par "Message the owner on WhatsApp" ka button dikhega. Khaali chhodne par button nahi dikhega.

## Step 6: Website online karein → https://i-court-forms.web.app (free)
GitHub khud deploy karta hai (`.github/workflows/deploy.yml`). Har push par website aur database rules dono update hote hain, aur `sw.js` ka `VERSION` bhi apne aap badal jata hai. Bas ek baar **deploy key** deni hai:

**A. Hosting chalu karein:** Firebase console → **Build → Hosting → Get started** → Next, Next → **Continue to console**. (Commands wale steps chhod dein.)

**B. Deploy key (service account) banayein:**
1. Kholein: `https://console.cloud.google.com/iam-admin/serviceaccounts?project=i-court-forms`
2. **+ Create service account** → naam: `github-deploy` → **Create and continue**.
3. **Roles** (teeno jodein, "+ Add another role" se): `Firebase Admin`, `Service Usage Consumer`, `Firebase Rules Admin` → **Continue → Done**. Nayi permission lagne mein 2–5 minute lag sakte hain.
4. List mein `github-deploy` par dabayein → **Keys** tab → **Add key → Create new key → JSON → Create**. Ek `.json` file download hogi.

**C. Key GitHub mein daalein:**
1. GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**.
2. Name: `FIREBASE_SERVICE_ACCOUNT`
3. Secret: downloaded `.json` file ka **poora text** paste karein (file kisi text viewer mein kholein, Select all, Copy).
4. **Add secret**. Phir phone se woh `.json` file delete kar dein.

⚠ Ye key asli chaabi hai: kisi ko na bhejein, chat mein na daalein, repo mein file ki tarah upload na karein. Sirf GitHub Secret mein.

**D. Deploy chalayein:** repo → **Actions** tab → **Deploy to Firebase** → **Run workflow**. 2–3 minute mein hara ✓ aayega, aur app `https://i-court-forms.web.app` par live hogi.

Ab repo chahein toh wapas **private** kar sakte hain. Firebase Hosting ke liye public hona zaroori nahi.

(Computer se bhi ho sakta hai: Node.js install karke `npm install -g firebase-tools`, `firebase login`, repo folder mein `firebase deploy`.)

## Step 6b: GitHub Pages (github.io link)
App ka main link: **https://mohdrafiqazad-hue.github.io/Court-Forms-By-Azad-Advocate-/**. Ek baar ye do kaam:
1. GitHub repo → **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
2. Firebase console → **Authentication → Settings → Authorized domains → Add domain** → `mohdrafiqazad-hue.github.io` (iske bina github.io par Google login nahi chalega).

Uske baad har update par `.github/workflows/pages.yml` app ko github.io par apne aap daal deta hai. Database aur login Firebase par hi rehte hain (Madhur Ganga jaisa).

## Step 6c: Android app (APK)
- Kuch karna nahi padta: GitHub khud APK banata hai (Actions → **Build Android app**) aur yahan rakhta hai:
  **https://github.com/mohdrafiqazad-hue/Court-Forms-By-Azad-Advocate-/releases/latest/download/i-Court-Forms.apk**
- Yeh link WhatsApp par bhej sakte hain. Phone par file kholein → "Install unknown apps" ek baar Allow → Install.
- App hamesha live website (i-court-forms.web.app) kholti hai, isliye form ya app mein jo bhi badlav ho, woh **apne aap** app mein aa jata hai — naya APK dobara install nahi karna.
- Naya APK sirf naam / logo badalne par banta hai (ya Actions → Build Android app → Run workflow).
- Phone mein Google Chrome hona chahiye (app Chrome ke andar full screen chalti hai, Google login bhi wahi se).

## Step 7: Admin (malik)
Kuch karne ki zaroorat nahi. **`mohdrafiqazad@gmail.com` hamesha admin hai** (ye `firestore.rules` mein likha hai). Is account se:
- app **bina approval** ke khulti hai, aur home par "Owner · Admin panel" dikhta hai;
- home par **"Owner · Team"** dikhta hai; Team screen app ke andar hi hai.

Koi aur admin jodna ho: us account ka UID Firebase console → Authentication → Users mein dikhega → Firestore → collection `admins` → Document ID = woh UID → field `name` → Save.

## Roz ka kaam (approve karna)
1. App kholein → home par **Owner · Team** → **Requests** tab.
2. Jisko app deni hai uske saamne **Approve** dabayein. Uski app turant khul jayegi.
3. Kisi ki app band karni ho: **Approved** tab → **Remove**. Dobara deni ho: **Removed** tab → **Approve**.

## Test kaise karein
1. Kisi doosre Google account se `https://i-court-forms.web.app` kholein → login → "Waiting for approval" dikhega.
2. Apne account se app → Team → Requests → Approve → doosre account ki app khul jaani chahiye.

## Free plan ki seemayein (lagbhag)
| Cheez | Free seema | Aapke liye matlab |
|---|---|---|
| Google login | ~50,000 users / mahina | Kaafi |
| Database | 50,000 reads + 20,000 writes / din | Hazaron users ke liye kaafi |
| Hosting | 10 GB storage, ~360 MB download / din | App ~1.6 MB hai, toh roz ~200 naye install. Purane users offline cache se chalate hain. |

Seema paar hone par Firebase service rok deta hai, apne aap paisa nahi kaatta (Spark plan par).

## Local testing (developers ke liye)
```
firebase emulators:start --only auth,firestore --project demo-icf
python3 -m http.server 8002
node tests/gate-e2e.js http://localhost:8002/     # login → waiting → owner approves/removes → unlock
node tests/smoke.js http://localhost:8002/        # form export format
```
`?emulator` aur `?nogate` sirf `localhost` par kaam karte hain, live site par nahi.
