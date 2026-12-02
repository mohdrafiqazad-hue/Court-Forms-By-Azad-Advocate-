/* Memo of Appearance — District Courts Jalandhar. Copied from the owner's Word file: Legal page, margins 1"
   left / right and 0.9" top / bottom, Times New Roman, 1.5 line spacing, the court line (16 pt bold), the
   "Affix ₹10 Court Fee Stamp Here." box on the left of the parties, the underlined title, RESPECTFULLY
   SHOWETH, three paras, the prayer, Date / Place and the advocate's lines on the right.
   Particulars change from case to case: on whose behalf (all the Respondents, one Respondent, some named
   ones; Respondent / Accused / Defendant / Petitioner …), and optional lines (case number, FIR, police
   station, sections) that are printed only when filled — so are the advocate's name, chamber and mobile.
   Always ONE page: a fuller page first gets less line spacing and smaller top / bottom margins, the text
   only a little smaller at the very end. English as in the file; Punjabi / Hindi translated by Claude. */
(function () {
  'use strict';
  const CF = window.CF, K = CF.formKit, CT = CF.caseTypes, { R, Para } = CF.flow;
  const BLANK = '____________';

  // [English one, English many, ਪੰਜਾਬੀ, हिंदी]
  const ROLES = {
    '': ['Respondent', 'Respondents', 'ਰਿਸਪਾਂਡੈਂਟ', 'प्रत्यर्थी'], accused: ['Accused', 'Accused', 'ਦੋਸ਼ੀ', 'अभियुक्त'],
    defendant: ['Defendant', 'Defendants', 'ਮੁਦਾਲਾ', 'प्रतिवादी'], petitioner: ['Petitioner', 'Petitioners', 'ਪਟੀਸ਼ਨਰ', 'याचिकाकर्ता'],
    complainant: ['Complainant', 'Complainants', 'ਸ਼ਿਕਾਇਤਕਰਤਾ', 'शिकायतकर्ता'], plaintiff: ['Plaintiff', 'Plaintiffs', 'ਮੁੱਦਈ', 'वादी'],
    applicant: ['Applicant', 'Applicants', 'ਬਿਨੈਕਾਰ', 'आवेदक'], appellant: ['Appellant', 'Appellants', 'ਅਪੀਲਕਰਤਾ', 'अपीलकर्ता'],
  };
  const COURTS = ['JUDICIAL MAGISTRATE FIRST CLASS, JALANDHAR', 'CHIEF JUDICIAL MAGISTRATE, JALANDHAR', 'ADDITIONAL CHIEF JUDICIAL MAGISTRATE, JALANDHAR',
    'CIVIL JUDGE (JUNIOR DIVISION), JALANDHAR', 'CIVIL JUDGE (SENIOR DIVISION), JALANDHAR', 'ADDITIONAL CIVIL JUDGE (SENIOR DIVISION), JALANDHAR',
    'ADDITIONAL SESSIONS JUDGE, JALANDHAR', 'SESSIONS JUDGE, JALANDHAR', 'ADDITIONAL DISTRICT JUDGE, JALANDHAR', 'DISTRICT JUDGE, JALANDHAR',
    'PRINCIPAL JUDGE, FAMILY COURT, JALANDHAR'];

  const FIELDS = [
    { group: 'Court and case' },
    { key: 'judgeName', label: "Judge's name", type: 'text', placeholder: 'e.g. MS. A. B. SHARMA' },
    { key: 'judgeDesig', label: 'Court (designation)', type: 'pick', optionsAsIs: true, hint: 'Pick from the list, or choose Other and type it', options: K.opts('Select the court', COURTS) },
    { key: 'party1', label: 'First party (Petitioner / Complainant / Plaintiff)', type: 'text' },
    { key: 'party2', label: 'Second party (Respondent / Accused / Defendant)', type: 'text', placeholder: 'e.g. Ram Kumar & Others' },
    { key: 'caseType', label: 'Case type (optional)', type: 'choice', optionsAsIs: true, options: [['', 'Select the type of case']].concat(CT.list.map(x => [x, x])) },
    { key: 'caseNo', label: 'Case No. (optional)', type: 'text', placeholder: 'e.g. 1899/2026', hint: 'Printed only when filled, e.g. Case No.: COMA/1899/2026' },
    { key: 'firNo', label: 'FIR No. (optional)', type: 'text', hint: 'Printed only when filled' },
    { key: 'ps', label: 'Police Station (optional)', type: 'text', hint: 'Printed only when filled' },
    { key: 'sections', label: 'Under Sections (optional)', type: 'text', hint: 'Printed only when filled' },

    { group: 'Appearance on behalf of' },
    { key: 'role', label: 'Appearing for the', type: 'choice', options: Object.entries(ROLES).map(([k, v]) => [k, v[0]]) },
    { key: 'who', label: 'For whom', type: 'choice', options: [['', 'All of them (as in the file)'], ['one', 'One person'], ['named', 'Some of them — type which']] },
    { key: 'whoText', label: 'Which ones (for "Some of them")', type: 'text', placeholder: 'e.g. Respondents No. 1 and 2' },
    { key: 'gender', label: 'He / She (for one person)', type: 'choice', options: [['', 'He (man)'], ['f', 'She (woman)']] },

    { group: 'Date and place' },
    { key: 'date', label: 'Date (today)', type: 'text', placeholder: 'DD-MM-YYYY', today: true },
    { key: 'place', label: 'Place', type: 'text', placeholder: 'e.g. Jalandhar', city: 'town' },
    { key: 'stampFee', label: 'Court fee stamp box', type: 'text', placeholder: '10', hint: 'Rupees printed in the box (₹10 as in the file). Type 0 to leave the box out.' },
  ].concat(K.ADVOCATE);

  const TR = K.withTR({
    hi: {
      'Memo of Appearance': 'हाज़िरी का मेमो', 'Appearance of the advocate before the Vakalatnama is filed': 'वकालतनामा दाख़िल होने से पहले वकील की हाज़िरी',
      "Judge's name": 'जज का नाम', 'Court (designation)': 'अदालत (पद)', 'First party (Petitioner / Complainant / Plaintiff)': 'पहला पक्ष (याचिकाकर्ता / शिकायतकर्ता / वादी)',
      'Second party (Respondent / Accused / Defendant)': 'दूसरा पक्ष (प्रत्यर्थी / अभियुक्त / प्रतिवादी)', 'Case type (optional)': 'केस की किस्म (ज़रूरी नहीं)',
      'Select the type of case': 'केस की किस्म चुनें', 'Case No. (optional)': 'केस नं. (ज़रूरी नहीं)', 'Printed only when filled, e.g. Case No.: COMA/1899/2026': 'भरने पर ही छपता है, जैसे Case No.: COMA/1899/2026',
      'FIR No. (optional)': 'एफ.आई.आर. नं. (ज़रूरी नहीं)', 'Police Station (optional)': 'थाना (ज़रूरी नहीं)', 'Under Sections (optional)': 'धाराएँ (ज़रूरी नहीं)', 'Printed only when filled': 'भरने पर ही छपता है',
      'Appearance on behalf of': 'किसकी ओर से हाज़िरी', 'Appearing for the': 'किसकी ओर से', 'Respondent': 'प्रत्यर्थी', 'Accused': 'अभियुक्त', 'Defendant': 'प्रतिवादी', 'Petitioner': 'याचिकाकर्ता',
      'Complainant': 'शिकायतकर्ता', 'Plaintiff': 'वादी', 'Applicant': 'आवेदक', 'Appellant': 'अपीलकर्ता',
      'For whom': 'किन के लिए', 'All of them (as in the file)': 'सभी (जैसे फ़ाइल में है)', 'One person': 'एक व्यक्ति', 'Some of them — type which': 'कुछ — कौन से, लिखें',
      'Which ones (for "Some of them")': 'कौन से ("कुछ" के लिए)', 'He / She (for one person)': 'पुरुष / महिला (एक व्यक्ति के लिए)', 'He (man)': 'पुरुष (he)', 'She (woman)': 'महिला (she)',
      'Date and place': 'तारीख़ और जगह', 'Date (today)': 'तारीख़ (आज)', 'Place': 'जगह', 'Court fee stamp box': 'कोर्ट फ़ीस टिकट का खाना',
      'Rupees printed in the box (₹10 as in the file). Type 0 to leave the box out.': 'खाने में छपने वाले रुपये (फ़ाइल में ₹10)। खाना न चाहिए तो 0 लिखें।',
    },
    pa: {
      'Memo of Appearance': 'ਹਾਜ਼ਰੀ ਦਾ ਮੀਮੋ', 'Appearance of the advocate before the Vakalatnama is filed': 'ਵਕਾਲਤਨਾਮਾ ਦਾਖ਼ਲ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਵਕੀਲ ਦੀ ਹਾਜ਼ਰੀ',
      "Judge's name": 'ਜੱਜ ਦਾ ਨਾਮ', 'Court (designation)': 'ਅਦਾਲਤ (ਅਹੁਦਾ)', 'First party (Petitioner / Complainant / Plaintiff)': 'ਪਹਿਲੀ ਧਿਰ (ਪਟੀਸ਼ਨਰ / ਸ਼ਿਕਾਇਤਕਰਤਾ / ਮੁੱਦਈ)',
      'Second party (Respondent / Accused / Defendant)': 'ਦੂਜੀ ਧਿਰ (ਰਿਸਪਾਂਡੈਂਟ / ਦੋਸ਼ੀ / ਮੁਦਾਲਾ)', 'Case type (optional)': 'ਕੇਸ ਦੀ ਕਿਸਮ (ਜ਼ਰੂਰੀ ਨਹੀਂ)',
      'Select the type of case': 'ਕੇਸ ਦੀ ਕਿਸਮ ਚੁਣੋ', 'Case No. (optional)': 'ਕੇਸ ਨੰ. (ਜ਼ਰੂਰੀ ਨਹੀਂ)', 'Printed only when filled, e.g. Case No.: COMA/1899/2026': 'ਭਰਨ ’ਤੇ ਹੀ ਛਪਦਾ ਹੈ, ਜਿਵੇਂ Case No.: COMA/1899/2026',
      'FIR No. (optional)': 'ਐਫ.ਆਈ.ਆਰ. ਨੰ. (ਜ਼ਰੂਰੀ ਨਹੀਂ)', 'Police Station (optional)': 'ਥਾਣਾ (ਜ਼ਰੂਰੀ ਨਹੀਂ)', 'Under Sections (optional)': 'ਧਾਰਾਵਾਂ (ਜ਼ਰੂਰੀ ਨਹੀਂ)', 'Printed only when filled': 'ਭਰਨ ’ਤੇ ਹੀ ਛਪਦਾ ਹੈ',
      'Appearance on behalf of': 'ਕਿਸ ਵੱਲੋਂ ਹਾਜ਼ਰੀ', 'Appearing for the': 'ਕਿਸ ਵੱਲੋਂ', 'Respondent': 'ਰਿਸਪਾਂਡੈਂਟ', 'Accused': 'ਦੋਸ਼ੀ', 'Defendant': 'ਮੁਦਾਲਾ', 'Petitioner': 'ਪਟੀਸ਼ਨਰ',
      'Complainant': 'ਸ਼ਿਕਾਇਤਕਰਤਾ', 'Plaintiff': 'ਮੁੱਦਈ', 'Applicant': 'ਬਿਨੈਕਾਰ', 'Appellant': 'ਅਪੀਲਕਰਤਾ',
      'For whom': 'ਕਿਨ੍ਹਾਂ ਲਈ', 'All of them (as in the file)': 'ਸਾਰੇ (ਜਿਵੇਂ ਫ਼ਾਈਲ ਵਿੱਚ ਹੈ)', 'One person': 'ਇੱਕ ਵਿਅਕਤੀ', 'Some of them — type which': 'ਕੁਝ — ਕਿਹੜੇ, ਲਿਖੋ',
      'Which ones (for "Some of them")': 'ਕਿਹੜੇ ("ਕੁਝ" ਲਈ)', 'He / She (for one person)': 'ਮਰਦ / ਔਰਤ (ਇੱਕ ਵਿਅਕਤੀ ਲਈ)', 'He (man)': 'ਮਰਦ (he)', 'She (woman)': 'ਔਰਤ (she)',
      'Date and place': 'ਤਰੀਕ ਅਤੇ ਥਾਂ', 'Date (today)': 'ਤਰੀਕ (ਅੱਜ)', 'Place': 'ਥਾਂ', 'Court fee stamp box': 'ਕੋਰਟ ਫੀਸ ਟਿਕਟ ਦਾ ਖ਼ਾਨਾ',
      'Rupees printed in the box (₹10 as in the file). Type 0 to leave the box out.': 'ਖ਼ਾਨੇ ਵਿੱਚ ਛਪਣ ਵਾਲੇ ਰੁਪਏ (ਫ਼ਾਈਲ ਵਿੱਚ ₹10)। ਖ਼ਾਨਾ ਨਹੀਂ ਚਾਹੀਦਾ ਤਾਂ 0 ਲਿਖੋ।',
    },
  });

  // ------------------------------------------------------------ printed words
  // x = { all: "all the Respondents" (whole phrase), the: "the Respondents", has: has / have, their: their / his / her }
  const TXT = {
    court: { en: 'IN THE COURT OF ', pa: 'ਅਦਾਲਤ ', hi: 'न्यायालय ' },
    versus: { en: 'Versus', pa: 'ਬਨਾਮ', hi: 'बनाम' },
    stamp: { en: f => `Affix ₹${f} Court Fee Stamp Here.`, pa: f => `ਇੱਥੇ ₹${f} ਦੀ ਕੋਰਟ ਫੀਸ ਟਿਕਟ ਲਗਾਓ।`, hi: f => `यहाँ ₹${f} का कोर्ट फ़ीस टिकट लगाएँ।` },
    caseNo: { en: 'Case No.:', pa: 'ਕੇਸ ਨੰ.:', hi: 'केस नं.:' }, fir: { en: 'FIR No.:', pa: 'ਐਫ.ਆਈ.ਆਰ. ਨੰ.:', hi: 'एफ.आई.आर. नं.:' },
    ps: { en: 'Police Station:', pa: 'ਥਾਣਾ:', hi: 'थाना:' }, sec: { en: 'Under Sections:', pa: 'ਧਾਰਾਵਾਂ:', hi: 'धाराएँ:' },
    title: { en: x => `MEMO OF APPEARANCE ON BEHALF OF ${x.all.toUpperCase()}`, pa: x => `${x.all} ਵੱਲੋਂ ਹਾਜ਼ਰੀ ਦਾ ਮੀਮੋ`, hi: x => `${x.all} की ओर से हाज़िरी का मेमो` },
    showeth: { en: 'RESPECTFULLY SHOWETH:', pa: 'ਸਤਿਕਾਰ ਸਹਿਤ ਬੇਨਤੀ ਹੈ:', hi: 'सविनय निवेदन है:' },
    p1: { en: (x, d) => [`That the above-noted case is fixed for today, i.e. ${d}, for appearance of ${x.the}, and ${x.the} ${x.has} received the notice issued by this Hon'ble Court.`],
      pa: (x, d) => [`ਇਹ ਕਿ ਉਪਰੋਕਤ ਮੁਕੱਦਮਾ ਅੱਜ ਮਿਤੀ ${d} ਨੂੰ ${x.the} ਦੀ ਹਾਜ਼ਰੀ ਲਈ ਲੱਗਿਆ ਹੋਇਆ ਹੈ, ਅਤੇ ${x.the} ਨੂੰ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵੱਲੋਂ ਜਾਰੀ ਨੋਟਿਸ ਮਿਲ ਗਿਆ ਹੈ।`],
      hi: (x, d) => [`यह कि उपरोक्त मुक़दमा आज दिनांक ${d} को ${x.the} की हाज़िरी के लिए नियत है, और ${x.the} को इस माननीय न्यायालय द्वारा जारी नोटिस मिल गया है।`] },
    p2: { en: x => `That the undersigned has been engaged by ${x.all} to appear and act on ${x.their} behalf, and in compliance with the notice the undersigned is appearing before this Hon'ble Court on ${x.their} behalf.`,
      pa: x => `ਇਹ ਕਿ ਹੇਠ ਦਸਤਖ਼ਤੀ ਨੂੰ ${x.all} ਨੇ ਆਪਣੇ ਵੱਲੋਂ ਪੇਸ਼ ਹੋਣ ਅਤੇ ਕਾਰਵਾਈ ਕਰਨ ਲਈ ਨਿਯੁਕਤ ਕੀਤਾ ਹੈ, ਅਤੇ ਨੋਟਿਸ ਦੀ ਪਾਲਣਾ ਵਿੱਚ ਹੇਠ ਦਸਤਖ਼ਤੀ ਉਨ੍ਹਾਂ ਵੱਲੋਂ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ ਹੋ ਰਿਹਾ ਹੈ।`,
      hi: x => `यह कि अधोहस्ताक्षरी को ${x.all} ने अपनी ओर से पेश होने और कार्यवाही करने के लिए नियुक्त किया है, और नोटिस के पालन में अधोहस्ताक्षरी उनकी ओर से इस माननीय न्यायालय में पेश हो रहा है।` },
    p3: { en: x => `That the Vakalatnama on behalf of ${x.the} could not be got executed today. The undersigned undertakes to file the duly executed Vakalatnama on behalf of ${x.all} on the next date of hearing.`,
      pa: x => `ਇਹ ਕਿ ਅੱਜ ${x.the} ਵੱਲੋਂ ਵਕਾਲਤਨਾਮਾ ਤਿਆਰ ਨਹੀਂ ਕਰਵਾਇਆ ਜਾ ਸਕਿਆ। ਹੇਠ ਦਸਤਖ਼ਤੀ ਯਕੀਨ ਦਿਵਾਉਂਦਾ ਹੈ ਕਿ ${x.all} ਵੱਲੋਂ ਦਸਤਖ਼ਤ ਕੀਤਾ ਵਕਾਲਤਨਾਮਾ ਅਗਲੀ ਪੇਸ਼ੀ ’ਤੇ ਦਾਖ਼ਲ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।`,
      hi: x => `यह कि आज ${x.the} की ओर से वकालतनामा निष्पादित नहीं कराया जा सका। अधोहस्ताक्षरी वचन देता है कि ${x.all} की ओर से विधिवत निष्पादित वकालतनामा अगली पेशी पर दाख़िल कर दिया जाएगा।` },
    pr: { en: x => `It is, therefore, respectfully prayed that the appearance of the undersigned on behalf of ${x.all} may kindly be noted and the undersigned may kindly be permitted to file the Vakalatnama on the next date of hearing, in the interest of justice.`,
      pa: x => `ਇਸ ਲਈ ਬੇਨਤੀ ਹੈ ਕਿ ${x.all} ਵੱਲੋਂ ਹੇਠ ਦਸਤਖ਼ਤੀ ਦੀ ਹਾਜ਼ਰੀ ਨੋਟ ਕੀਤੀ ਜਾਵੇ ਅਤੇ ਹੇਠ ਦਸਤਖ਼ਤੀ ਨੂੰ ਅਗਲੀ ਪੇਸ਼ੀ ’ਤੇ ਵਕਾਲਤਨਾਮਾ ਦਾਖ਼ਲ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਜਾਵੇ, ਇਨਸਾਫ਼ ਦੇ ਹਿੱਤ ਵਿੱਚ।`,
      hi: x => `अतः सविनय प्रार्थना है कि ${x.all} की ओर से अधोहस्ताक्षरी की हाज़िरी नोट की जाए और अधोहस्ताक्षरी को अगली पेशी पर वकालतनामा दाख़िल करने की अनुमति दी जाए, न्याय के हित में।` },
    date: { en: 'Date:', pa: 'ਮਿਤੀ:', hi: 'दिनांक:' }, place: { en: 'Place:', pa: 'ਥਾਂ:', hi: 'स्थान:' },
    advocate: { en: 'Advocate', pa: 'ਐਡਵੋਕੇਟ', hi: 'एडवोकेट' },
    counselFor: { en: x => `Counsel for ${x.all}`, pa: x => `${x.all} ਦਾ ਵਕੀਲ`, hi: x => `${x.all} के अधिवक्ता` },
    mob: { en: 'Mob.:', pa: 'ਮੋ.:', hi: 'मो.:' },
  };

  // ------------------------------------------------------------ the page
  const STEPS = [[1.5, 65, 14], [1.42, 65, 14], [1.34, 60, 14], [1.26, 54, 14], [1.2, 50, 13.5], [1.15, 46, 13], [1.1, 42, 12.5], [1.05, 40, 12]];
  function doc(d, lang = 'en', step = 0) {
    const v = k => K.clean(d[k]).replace(/\s*\n\s*/g, ' ').trim();
    const W = k => (lang in TXT[k] ? TXT[k][lang] : TXT[k].en);
    const [mult, mTB, S] = STEPS[Math.min(step, STEPS.length - 1)];
    const r = ROLES[v('role')] || ROLES[''];
    const who = v('who'), she = v('gender') === 'f';
    const many = who !== 'one';
    const name = lang === 'en' ? (many ? r[1] : r[0]) : r[lang === 'pa' ? 2 : 3];
    const x = who === 'named' ? { all: v('whoText') || BLANK, the: v('whoText') || BLANK }
      : lang === 'en' ? { all: many ? `all the ${name}` : `the ${name}`, the: `the ${name}` }
      : { all: many ? (lang === 'pa' ? `ਸਾਰੇ ${name}` : `सभी ${name}`) : name, the: name };
    const plural = who === 'named' ? true : many;
    x.has = plural ? 'have' : 'has';
    x.their = plural ? 'their' : she ? 'her' : 'his';

    const T = (text, o = {}) => R(text, S, o);
    const lh = S * 1.15 * mult, k = mult / 1.5;            // gaps shrink with the line spacing
    const P = (runs, o = {}) => Para([].concat(runs), Object.assign({ line: lh }, o));
    const gap = h => Para([R('', 2)], { line: Math.max(2, h * k) });
    const item = (no, text) => P([T(no + '.\t' + text)], { align: 'both', indL: 28.35, hang: 28.35 });
    const right = (label, val) => (val ? [P([T(W(label), { b: 1 }), T(' ' + val)], { align: 'right' })] : []);
    const NB = { t: 'none', r: 'none', b: 'none', l: 'none' }, pad0 = { l: 0, r: 0, t: 0, b: 0 };
    const fee = v('stampFee') || '10', box = fee !== '0';
    const caseNo = v('caseNo') ? (CT.number(v('caseType'), v('caseNo')) || v('caseNo')) : '';
    const partyCell = text => ({ paras: [P([T(text, { b: 1 })], { align: 'center' })], sides: NB, pad: pad0, valign: 'center' });
    const empty = { paras: [], sides: NB, pad: pad0 };
    const adv = v('advName');
    return {
      page: { w: 612, h: 1008 }, margin: { top: mTB, left: 72, right: 72, bottom: mTB },
      blocks: [
        P([T(W('court') + [v('judgeName'), v('judgeDesig')].filter(Boolean).join(', ').toUpperCase(), { b: 1, size: S + 2 })].map(rn => Object.assign(rn, { size: S + 2 })), { align: 'center', line: (S + 2) * 1.15 * mult }),
        gap(24),
        // the parties on the right, the court fee stamp box on the left beside "Versus"
        { table: true, indent: 0, border: 1, cols: [25.6, 157.25, 69.15, 216], rows: [
          { h: lh, cells: [empty, empty, empty, partyCell(v('party1') || BLANK)] },
          { h: 63.6, cells: [empty, box ? { paras: [Para([R(W('stamp')(fee), 9, { b: 1, i: 1 })], { align: 'center', line: 11 })], valign: 'center', pad: { l: 4, r: 4, t: 0, b: 0 } } : empty, empty, partyCell(W('versus'))] },
          { h: lh, cells: [empty, empty, empty, partyCell(v('party2') || BLANK)] },
        ] },
      ].concat(
        // optional lines: only what is filled
        right('caseNo', caseNo), right('fir', v('firNo')), right('ps', v('ps')), right('sec', v('sections')),
        [
          gap(caseNo || v('firNo') || v('ps') || v('sections') ? 30 : 70),
          P([T(W('title')(x), { b: 1, u: 'single', size: S + 2 })].map(rn => Object.assign(rn, { size: S + 2 })), { align: 'both', line: (S + 2) * 1.15 * mult }),
          gap(24),
          P([T(W('showeth'), { b: 1 })], { first: 28.35 }),
          item(1, W('p1')(x, v('date') || BLANK)[0]),
          item(2, W('p2')(x)),
          item(3, W('p3')(x)),
          P([T(W('pr')(x))], { align: 'both' }),
          P([T(W('date') + ' ' + (v('date') || BLANK))]),
        ],
        v('place') ? [P([T(W('place') + ' ' + v('place'))])] : [],
        adv ? [P([T(adv.toUpperCase(), { b: 1 })], { align: 'right' })] : [gap(24)],
        [P([T(W('advocate'))], { align: 'right' }), P([T(W('counselFor')(x))], { align: 'right' })],
        v('advChamber') ? [P([T(v('advChamber'))], { align: 'right' })] : [],
        v('advMobile') ? [P([T(W('mob') + ' ' + v('advMobile'))], { align: 'right' })] : [],
      ),
    };
  }

  const first = s => K.first(s);
  CF.register({
    id: 'memo',
    name: 'Memo of Appearance',
    desc: 'Appearance of the advocate before the Vakalatnama is filed',
    court: 'District Courts, Jalandhar',
    docTitle: 'Memo of Appearance',
    flow: true, fitSteps: STEPS.length - 1,
    page: { w: 612, h: 1008 },
    orientations: ['portrait'], defaultOrient: 'portrait',
    defaultLang: 'en',
    fields: FIELDS,
    tr: TR,
    clientCaseMap: { party1: 'plaintiff', party2: 'defendant', caseType: 'nature', caseNo: 'caseNo' },
    clientTargets: [{ label: 'First party (Petitioner / Complainant / Plaintiff)', map: { party1: 'name' } }, { label: 'Second party (Respondent / Accused / Defendant)', map: { party2: 'name' } }],
    doc,
    caseTitle: d => { const a = first(d.party1), b = first(d.party2), n = CT.number(d.caseType, d.caseNo);
      return ['Memo', a && b ? a + ' vs ' + b : (a || b), n].filter(Boolean).join(' · ').slice(0, 120); },
    fileBase: d => { const part = s => first(s).replace(/[^A-Za-z0-9 ]+/g, ' ').trim().replace(/ +/g, '_'); const a = part(d.party1), b = part(d.party2);
      const n = (CT.number(d.caseType, d.caseNo) || '').replace(/[^A-Za-z0-9]+/g, '_');
      return ['Memo_Of_Appearance'].concat(n ? [n] : [], a && b ? [a + '_vs_' + b] : (a || b) ? [a || b] : []).join('_').slice(0, 120); },
  });
})();
