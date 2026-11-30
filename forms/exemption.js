/* Exemption — application for exemption from personal appearance for today, District Courts Jalandhar.
   Copied from the owner's Word file: Legal page, 1" margins, Times New Roman 12 pt, 1.5 line spacing,
   the court line, parties and FIR lines, the bold title, "MOST RESPECTFULLY SHOWETH:", six numbered paras,
   PRAYER, Date / Place and "THROUGH COUNSEL:". Only the particulars are filled in; the reason for not
   coming is picked from a list (paras 3 and 4 follow it). Always ONE page: a fuller page first gets less
   line spacing and smaller top / bottom margins; the text gets smaller only a little and only at the end.
   English as in the file; Punjabi / Hindi translated by Claude — owner to check. */
(function () {
  'use strict';
  const CF = window.CF, K = CF.formKit, { R, Para } = CF.flow;
  const BLANK = '____________';

  // ------------------------------------------------------------ reasons for not coming (paras 3 and 4)
  // t(x): para 3; p: para 4 "…but solely due to the <p>". x = { AA: applicant/accused, he, his, him, g(m, f), d: details }
  const par = d => (d ? ` (${d})` : '');
  const END = {
    en: x => `Hence, ${x.he} is unable to appear personally before this Hon’ble Court today.`,
    pa: x => `ਇਸ ਲਈ ਉਹ ਅੱਜ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਨਿੱਜੀ ਤੌਰ ’ਤੇ ਹਾਜ਼ਰ ਨਹੀਂ ਹੋ ${x.g('ਸਕਦਾ', 'ਸਕਦੀ')}।`,
    hi: x => `इसलिए वह आज इस माननीय न्यायालय में व्यक्तिगत रूप से हाज़िर नहीं हो ${x.g('सकता', 'सकती')}।`,
  };
  const REASONS = [
    ['', 'Sudden illness', 'e.g. fever and severe body ache', {
      en: x => [`That today, the ${x.AA} is suffering from sudden ill-health${par(x.d)} and has been advised complete bed rest by the doctor. Due to ${x.his} sudden medical condition, ${x.he} is unable to travel and appear personally before this Hon’ble Court today.`, 'compelling medical reason stated above'],
      pa: x => [`ਇਹ ਕਿ ਅੱਜ ${x.AA} ਅਚਾਨਕ ਬਿਮਾਰ ਹੈ${par(x.d)} ਅਤੇ ਡਾਕਟਰ ਨੇ ਪੂਰਾ ਆਰਾਮ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ। ਅਚਾਨਕ ਬਿਮਾਰੀ ਕਾਰਨ ਉਹ ਸਫ਼ਰ ਕਰਕੇ ਅੱਜ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਨਿੱਜੀ ਤੌਰ ’ਤੇ ਹਾਜ਼ਰ ਹੋਣ ਤੋਂ ਅਸਮਰੱਥ ਹੈ।`, 'ਉਪਰੋਕਤ ਮਜਬੂਰੀ ਵਾਲੇ ਡਾਕਟਰੀ ਕਾਰਨ'],
      hi: x => [`यह कि आज ${x.AA} अचानक बीमार है${par(x.d)} और डॉक्टर ने पूरा आराम करने की सलाह दी है। अचानक बीमारी के कारण वह यात्रा करके आज इस माननीय न्यायालय में व्यक्तिगत रूप से हाज़िर होने में असमर्थ है।`, 'उपरोक्त विवशतापूर्ण चिकित्सीय कारण'],
    }],
    ['hospital', 'Admitted in hospital', 'name of the hospital', {
      en: x => [`That the ${x.AA} has been admitted in ${x.d || 'the hospital'} for treatment and the treating doctor has advised ${x.him} not to leave the hospital. ${END.en(x)}`, 'medical reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਇਲਾਜ ਲਈ ${x.d || 'ਹਸਪਤਾਲ'} ਵਿੱਚ ਦਾਖ਼ਲ ਹੈ ਅਤੇ ਇਲਾਜ ਕਰ ਰਹੇ ਡਾਕਟਰ ਨੇ ਹਸਪਤਾਲ ਨਾ ਛੱਡਣ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਡਾਕਟਰੀ ਕਾਰਨ'],
      hi: x => [`यह कि ${x.AA} इलाज के लिए ${x.d || 'अस्पताल'} में भर्ती है और इलाज कर रहे डॉक्टर ने अस्पताल न छोड़ने की सलाह दी है। ${END.hi(x)}`, 'उपरोक्त चिकित्सीय कारण'],
    }],
    ['death', 'Death in the family', 'who died, e.g. his father', {
      en: x => [`That there has been a sudden death in the family of the ${x.AA}${par(x.d)}, and ${x.he} has to remain present for the last rites and the related ceremonies. ${END.en(x)}`, 'death in the family stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਦੇ ਪਰਿਵਾਰ ਵਿੱਚ ਅਚਾਨਕ ਮੌਤ ਹੋ ਗਈ ਹੈ${par(x.d)}, ਅਤੇ ਅੰਤਿਮ ਸੰਸਕਾਰ ਅਤੇ ਸਬੰਧਤ ਰਸਮਾਂ ਲਈ ਉਸਦਾ ਉੱਥੇ ਹਾਜ਼ਰ ਰਹਿਣਾ ਜ਼ਰੂਰੀ ਹੈ। ${END.pa(x)}`, 'ਪਰਿਵਾਰ ਵਿੱਚ ਹੋਈ ਉਪਰੋਕਤ ਮੌਤ'],
      hi: x => [`यह कि ${x.AA} के परिवार में अचानक मृत्यु हो गई है${par(x.d)}, और अंतिम संस्कार तथा संबंधित रस्मों के लिए उसका वहाँ उपस्थित रहना आवश्यक है। ${END.hi(x)}`, 'परिवार में हुई उपरोक्त मृत्यु'],
    }],
    ['outstation', 'Out of station', 'where and why, e.g. at Delhi for urgent work', {
      en: x => [`That the ${x.AA} has gone out of station${par(x.d)} for some urgent and unavoidable work and could not return in time despite best efforts. ${END.en(x)}`, 'unavoidable reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਕਿਸੇ ਜ਼ਰੂਰੀ ਅਤੇ ਟਾਲੇ ਨਾ ਜਾ ਸਕਣ ਵਾਲੇ ਕੰਮ ਲਈ ਸ਼ਹਿਰ ਤੋਂ ਬਾਹਰ ${x.g('ਗਿਆ ਹੋਇਆ', 'ਗਈ ਹੋਈ')} ਹੈ${par(x.d)} ਅਤੇ ਪੂਰੀ ਕੋਸ਼ਿਸ਼ ਦੇ ਬਾਵਜੂਦ ਸਮੇਂ ਸਿਰ ਵਾਪਸ ਨਹੀਂ ਆ ${x.g('ਸਕਿਆ', 'ਸਕੀ')}। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਮਜਬੂਰੀ'],
      hi: x => [`यह कि ${x.AA} किसी आवश्यक और अपरिहार्य कार्य के लिए शहर से बाहर ${x.g('गया हुआ', 'गई हुई')} है${par(x.d)} और पूरी कोशिश के बावजूद समय पर वापस नहीं आ ${x.g('सका', 'सकी')}। ${END.hi(x)}`, 'उपरोक्त अपरिहार्य कारण'],
    }],
    ['familyIll', 'Family member seriously ill', 'who, e.g. his mother', {
      en: x => [`That a close family member of the ${x.AA}${par(x.d)} is seriously ill, and the ${x.AA} has to remain with the patient and arrange the treatment. ${END.en(x)}`, 'medical emergency in the family stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਦੇ ਪਰਿਵਾਰ ਦਾ ਇੱਕ ਨਜ਼ਦੀਕੀ ਮੈਂਬਰ${par(x.d)} ਗੰਭੀਰ ਬਿਮਾਰ ਹੈ ਅਤੇ ${x.AA} ਨੂੰ ਮਰੀਜ਼ ਦੇ ਨਾਲ ਰਹਿ ਕੇ ਇਲਾਜ ਦਾ ਪ੍ਰਬੰਧ ਕਰਨਾ ਪੈ ਰਿਹਾ ਹੈ। ${END.pa(x)}`, 'ਪਰਿਵਾਰ ਵਿੱਚ ਉਪਰੋਕਤ ਡਾਕਟਰੀ ਐਮਰਜੈਂਸੀ'],
      hi: x => [`यह कि ${x.AA} के परिवार का एक नज़दीकी सदस्य${par(x.d)} गंभीर रूप से बीमार है और ${x.AA} को मरीज़ के साथ रहकर इलाज की व्यवस्था करनी पड़ रही है। ${END.hi(x)}`, 'परिवार में उपरोक्त चिकित्सीय आपात स्थिति'],
    }],
    ['accident', 'Accident / injury', 'e.g. road accident on 28.11.2026', {
      en: x => [`That the ${x.AA} has met with an accident${par(x.d)} and has sustained injuries, and the doctor has advised ${x.him} complete rest. ${END.en(x)}`, 'injuries stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਦਾ ਐਕਸੀਡੈਂਟ ਹੋ ਗਿਆ ਹੈ${par(x.d)} ਅਤੇ ਸੱਟਾਂ ਲੱਗੀਆਂ ਹਨ, ਅਤੇ ਡਾਕਟਰ ਨੇ ਪੂਰਾ ਆਰਾਮ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਸੱਟਾਂ'],
      hi: x => [`यह कि ${x.AA} की दुर्घटना हो गई है${par(x.d)} और चोटें आई हैं, और डॉक्टर ने पूरा आराम करने की सलाह दी है। ${END.hi(x)}`, 'उपरोक्त चोटों'],
    }],
    ['marriage', 'Marriage in the family', 'whose, e.g. his sister', {
      en: x => [`That there is a marriage in the family of the ${x.AA}${par(x.d)}, and ${x.he} has to remain present for the ceremonies. ${END.en(x)}`, 'family function stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਦੇ ਪਰਿਵਾਰ ਵਿੱਚ ਵਿਆਹ ਹੈ${par(x.d)}, ਅਤੇ ਰਸਮਾਂ ਲਈ ਉਸਦਾ ਹਾਜ਼ਰ ਰਹਿਣਾ ਜ਼ਰੂਰੀ ਹੈ। ${END.pa(x)}`, 'ਪਰਿਵਾਰ ਦੇ ਉਪਰੋਕਤ ਸਮਾਗਮ'],
      hi: x => [`यह कि ${x.AA} के परिवार में विवाह है${par(x.d)}, और रस्मों के लिए उसका उपस्थित रहना आवश्यक है। ${END.hi(x)}`, 'परिवार के उपरोक्त समारोह'],
    }],
    ['pregnancy', 'Pregnancy (advanced stage)', 'e.g. doctor’s advice', {
      en: x => [`That the ${x.AA} is in an advanced stage of pregnancy${par(x.d)}, and the doctor has advised ${x.him} complete bed rest and not to travel. ${END.en(x)}`, 'medical reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਗਰਭ ਦੇ ਆਖ਼ਰੀ ਦਿਨਾਂ ਵਿੱਚ ਹੈ${par(x.d)}, ਅਤੇ ਡਾਕਟਰ ਨੇ ਪੂਰਾ ਆਰਾਮ ਕਰਨ ਅਤੇ ਸਫ਼ਰ ਨਾ ਕਰਨ ਦੀ ਸਲਾਹ ਦਿੱਤੀ ਹੈ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਡਾਕਟਰੀ ਕਾਰਨ'],
      hi: x => [`यह कि ${x.AA} गर्भावस्था के अंतिम दिनों में है${par(x.d)}, और डॉक्टर ने पूरा आराम करने और यात्रा न करने की सलाह दी है। ${END.hi(x)}`, 'उपरोक्त चिकित्सीय कारण'],
    }],
    ['delivery', "Wife's delivery", 'name of the hospital', {
      en: x => [`That the wife of the ${x.AA} has been admitted for delivery${par(x.d)}, and ${x.he} has to remain with her in the hospital. ${END.en(x)}`, 'reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਦੀ ਪਤਨੀ ਜਣੇਪੇ ਲਈ ਹਸਪਤਾਲ ਵਿੱਚ ਦਾਖ਼ਲ ਹੈ${par(x.d)}, ਅਤੇ ਉਸਦਾ ਪਤਨੀ ਦੇ ਨਾਲ ਹਸਪਤਾਲ ਵਿੱਚ ਰਹਿਣਾ ਜ਼ਰੂਰੀ ਹੈ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਕਾਰਨ'],
      hi: x => [`यह कि ${x.AA} की पत्नी प्रसव के लिए अस्पताल में भर्ती है${par(x.d)}, और उसका पत्नी के साथ अस्पताल में रहना आवश्यक है। ${END.hi(x)}`, 'उपरोक्त कारण'],
    }],
    ['duty', 'Official duty / job', 'job and duty, e.g. Constable, on election duty', {
      en: x => [`That the ${x.AA} is in service${par(x.d)} and has been deputed on urgent official duty today, and could not get leave despite best efforts. ${END.en(x)}`, 'official duty stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਨੌਕਰੀ ${x.g('ਕਰਦਾ', 'ਕਰਦੀ')} ਹੈ${par(x.d)} ਅਤੇ ਅੱਜ ਉਸਦੀ ਜ਼ਰੂਰੀ ਸਰਕਾਰੀ/ਦਫ਼ਤਰੀ ਡਿਊਟੀ ਲੱਗੀ ਹੋਈ ਹੈ, ਅਤੇ ਪੂਰੀ ਕੋਸ਼ਿਸ਼ ਦੇ ਬਾਵਜੂਦ ਛੁੱਟੀ ਨਹੀਂ ਮਿਲ ਸਕੀ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਡਿਊਟੀ'],
      hi: x => [`यह कि ${x.AA} नौकरी ${x.g('करता', 'करती')} है${par(x.d)} और आज उसकी आवश्यक सरकारी/कार्यालयी ड्यूटी लगी हुई है, और पूरी कोशिश के बावजूद छुट्टी नहीं मिल सकी। ${END.hi(x)}`, 'उपरोक्त ड्यूटी'],
    }],
    ['exam', 'Examination', 'name of the examination', {
      en: x => [`That the ${x.AA} is a student and has an examination today${par(x.d)}, which ${x.he} cannot miss. ${END.en(x)}`, 'examination stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਵਿਦਿਆਰਥੀ ਹੈ ਅਤੇ ਅੱਜ ਉਸਦਾ ਇਮਤਿਹਾਨ ਹੈ${par(x.d)}, ਜੋ ਛੱਡਿਆ ਨਹੀਂ ਜਾ ਸਕਦਾ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਇਮਤਿਹਾਨ'],
      hi: x => [`यह कि ${x.AA} विद्यार्थी है और आज उसकी परीक्षा है${par(x.d)}, जिसे छोड़ा नहीं जा सकता। ${END.hi(x)}`, 'उपरोक्त परीक्षा'],
    }],
    ['otherCourt', 'Appearing in another court', 'which court and case', {
      en: x => [`That the ${x.AA} is required to appear today before another Court${par(x.d)} in another matter, and it is not possible for ${x.him} to appear before both Courts on the same day. ${END.en(x)}`, 'reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਨੇ ਅੱਜ ਕਿਸੇ ਹੋਰ ਮੁਕੱਦਮੇ ਵਿੱਚ ਦੂਜੀ ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ ਹੋਣਾ ਹੈ${par(x.d)}, ਅਤੇ ਇੱਕੋ ਦਿਨ ਦੋਵਾਂ ਅਦਾਲਤਾਂ ਵਿੱਚ ਹਾਜ਼ਰ ਹੋਣਾ ਸੰਭਵ ਨਹੀਂ। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਕਾਰਨ'],
      hi: x => [`यह कि ${x.AA} को आज किसी अन्य मुक़दमे में दूसरे न्यायालय में पेश होना है${par(x.d)}, और एक ही दिन दोनों न्यायालयों में हाज़िर होना संभव नहीं है। ${END.hi(x)}`, 'उपरोक्त कारण'],
    }],
    ['abroad', 'Abroad (out of India)', 'country', {
      en: x => [`That the ${x.AA} is presently abroad${par(x.d)} and could not return to India in time for today’s hearing. ${END.en(x)}`, 'reason stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਇਸ ਵੇਲੇ ਵਿਦੇਸ਼ ਵਿੱਚ ਹੈ${par(x.d)} ਅਤੇ ਅੱਜ ਦੀ ਪੇਸ਼ੀ ਲਈ ਸਮੇਂ ਸਿਰ ਭਾਰਤ ਵਾਪਸ ਨਹੀਂ ਆ ${x.g('ਸਕਿਆ', 'ਸਕੀ')}। ${END.pa(x)}`, 'ਉਪਰੋਕਤ ਕਾਰਨ'],
      hi: x => [`यह कि ${x.AA} इस समय विदेश में है${par(x.d)} और आज की पेशी के लिए समय पर भारत वापस नहीं आ ${x.g('सका', 'सकी')}। ${END.hi(x)}`, 'उपरोक्त कारण'],
    }],
    ['oldAge', 'Old age / infirmity', 'e.g. 78 years old', {
      en: x => [`That the ${x.AA} is an aged and infirm person${par(x.d)} and, due to ${x.his} poor health, is unable to travel and appear personally before this Hon’ble Court today.`, 'old age and infirmity stated above'],
      pa: x => [`ਇਹ ਕਿ ${x.AA} ਬਜ਼ੁਰਗ ਅਤੇ ਕਮਜ਼ੋਰ ਹੈ${par(x.d)} ਅਤੇ ਖ਼ਰਾਬ ਸਿਹਤ ਕਾਰਨ ਅੱਜ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਸਫ਼ਰ ਕਰਕੇ ਹਾਜ਼ਰ ਹੋਣ ਤੋਂ ਅਸਮਰੱਥ ਹੈ।`, 'ਉਪਰੋਕਤ ਬੁਢਾਪੇ ਅਤੇ ਕਮਜ਼ੋਰੀ'],
      hi: x => [`यह कि ${x.AA} वृद्ध और अशक्त है${par(x.d)} और ख़राब स्वास्थ्य के कारण आज इस माननीय न्यायालय में यात्रा करके हाज़िर होने में असमर्थ है।`, 'उपरोक्त वृद्धावस्था और अशक्तता'],
    }],
    ['calamity', 'Bad weather / strike / road blocked', 'e.g. heavy rain and flooding', {
      en: x => [`That due to ${x.d || `circumstances beyond ${x.his} control`}, the ${x.AA} could not reach this Hon’ble Court today despite best efforts.`, `circumstances beyond ${x.his} control`],
      pa: x => [`ਇਹ ਕਿ ${x.d || 'ਵੱਸੋਂ ਬਾਹਰ ਦੇ ਹਾਲਾਤ'} ਕਾਰਨ ${x.AA} ਪੂਰੀ ਕੋਸ਼ਿਸ਼ ਦੇ ਬਾਵਜੂਦ ਅੱਜ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਨਹੀਂ ਪਹੁੰਚ ${x.g('ਸਕਿਆ', 'ਸਕੀ')}।`, 'ਵੱਸੋਂ ਬਾਹਰ ਦੇ ਹਾਲਾਤ'],
      hi: x => [`यह कि ${x.d || 'नियंत्रण से बाहर की परिस्थितियों'} के कारण ${x.AA} पूरी कोशिश के बावजूद आज इस माननीय न्यायालय में नहीं पहुँच ${x.g('सका', 'सकी')}।`, 'नियंत्रण से बाहर की परिस्थितियों'],
    }],
    ['other', 'Other — write the reason yourself', 'write the whole para, e.g. That the applicant/accused …', {
      en: x => [x.d ? (/^that\b/i.test(x.d) ? x.d : 'That ' + x.d) : BLANK, 'reason stated above'],
      pa: x => [x.d || BLANK, 'ਉਪਰੋਕਤ ਕਾਰਨ'],
      hi: x => [x.d || BLANK, 'उपरोक्त कारण'],
    }],
  ];

  // ------------------------------------------------------------ printed words
  const ROLES = { '': ['Accused', 'ਦੋਸ਼ੀ', 'अभियुक्त'], respondent: ['Respondent', 'ਰਿਸਪਾਂਡੈਂਟ', 'प्रत्यर्थी'], petitioner: ['Petitioner', 'ਪਟੀਸ਼ਨਰ', 'याचिकाकर्ता'], defendant: ['Defendant', 'ਮੁਦਾਲਾ', 'प्रतिवादी'] };
  const LI = { en: 0, pa: 1, hi: 2 };
  const TXT = {
    court: { en: 'IN THE COURT OF ', pa: 'ਅਦਾਲਤ ', hi: 'न्यायालय ' },
    state: { en: 'State of Punjab', pa: 'ਪੰਜਾਬ ਰਾਜ', hi: 'पंजाब राज्य' },
    versus: { en: 'VERSUS', pa: 'ਬਨਾਮ', hi: 'बनाम' },
    caseNo: { en: 'Case No.:', pa: 'ਕੇਸ ਨੰ.:', hi: 'केस नं.:' },
    fir: { en: 'FIR No.:', pa: 'ਐਫ.ਆਈ.ਆਰ. ਨੰ.:', hi: 'एफ.आई.आर. नं.:' },
    ps: { en: 'Police Station:', pa: 'ਥਾਣਾ:', hi: 'थाना:' },
    sec: { en: 'Under Sections:', pa: 'ਧਾਰਾਵਾਂ:', hi: 'धाराएँ:' },
    title: { en: (role, n, d) => `APPLICATION ON BEHALF OF THE ${role.toUpperCase()} ${n.toUpperCase()} FOR EXEMPTION FROM PERSONAL APPEARANCE FOR TODAY i.e., ${d}`,
      pa: (role, n, d) => `${role} ${n} ਵੱਲੋਂ ਅੱਜ ਮਿਤੀ ${d} ਲਈ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਲਈ ਦਰਖ਼ਾਸਤ`,
      hi: (role, n, d) => `${role} ${n} की ओर से आज दिनांक ${d} के लिए व्यक्तिगत हाज़िरी से छूट हेतु प्रार्थना पत्र` },
    showeth: { en: 'MOST RESPECTFULLY SHOWETH:', pa: 'ਬੇਨਤੀ ਹੈ ਕਿ:', hi: 'सविनय निवेदन है कि:' },
    p1: { en: ['That the above-noted case is pending adjudication before this Hon’ble Court and is fixed for today, i.e., ', '.'],
      pa: ['ਇਹ ਕਿ ਉਪਰੋਕਤ ਮੁਕੱਦਮਾ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਵਿਚਾਰ ਅਧੀਨ ਹੈ ਅਤੇ ਅੱਜ ਮਿਤੀ ', ' ਲਈ ਲੱਗਿਆ ਹੋਇਆ ਹੈ।'],
      hi: ['यह कि उपरोक्त मुक़दमा इस माननीय न्यायालय में विचाराधीन है और आज दिनांक ', ' के लिए नियत है।'] },
    p2: { en: (x, n, bail) => `That the ${x.AA}, ${n}, has been regularly appearing before this Hon’ble Court on each and every date of hearing and ${bail ? `has never misused the concession of bail granted to ${x.him}` : 'has never caused any delay in the proceedings'}.`,
      pa: (x, n, bail) => `ਇਹ ਕਿ ${x.AA}, ${n}, ਹਰ ਪੇਸ਼ੀ ’ਤੇ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵਿੱਚ ਬਾਕਾਇਦਾ ਹਾਜ਼ਰ ${x.g('ਹੁੰਦਾ ਰਿਹਾ', 'ਹੁੰਦੀ ਰਹੀ')} ਹੈ ਅਤੇ ${bail ? 'ਉਸ ਨੇ ਮਿਲੀ ਜ਼ਮਾਨਤ ਦੀ ਰਿਆਇਤ ਦੀ ਕਦੇ ਦੁਰਵਰਤੋਂ ਨਹੀਂ ਕੀਤੀ' : 'ਉਸ ਵੱਲੋਂ ਕਾਰਵਾਈ ਵਿੱਚ ਕਦੇ ਦੇਰੀ ਨਹੀਂ ਕੀਤੀ ਗਈ'}।`,
      hi: (x, n, bail) => `यह कि ${x.AA}, ${n}, हर पेशी पर इस माननीय न्यायालय में नियमित रूप से हाज़िर ${x.g('होता रहा', 'होती रही')} है और ${bail ? 'उसने मिली ज़मानत की रियायत का कभी दुरुपयोग नहीं किया' : 'उसकी ओर से कार्यवाही में कभी देरी नहीं की गई'}।` },
    p4: { en: (x, p) => `That the absence of the ${x.AA} is neither intentional nor willful, but solely due to the ${p}.`,
      pa: (x, p) => `ਇਹ ਕਿ ${x.AA} ਦੀ ਗ਼ੈਰਹਾਜ਼ਰੀ ਨਾ ਤਾਂ ਜਾਣ-ਬੁੱਝ ਕੇ ਹੈ ਅਤੇ ਨਾ ਹੀ ਮਰਜ਼ੀ ਨਾਲ, ਸਗੋਂ ਸਿਰਫ਼ ${p} ਕਾਰਨ ਹੈ।`,
      hi: (x, p) => `यह कि ${x.AA} की अनुपस्थिति न तो जानबूझकर है और न ही इच्छा से, बल्कि केवल ${p} के कारण है।` },
    p5: { en: x => `That the ${x.AA} has no objection if the proceedings of the case are conducted in ${x.his} absence today, and ${x.he} undertakes not to dispute ${x.his} identity during the course of the trial/proceedings in ${x.his} absence.`,
      pa: x => `ਇਹ ਕਿ ਜੇ ਅੱਜ ਮੁਕੱਦਮੇ ਦੀ ਕਾਰਵਾਈ ${x.AA} ਦੀ ਗ਼ੈਰਹਾਜ਼ਰੀ ਵਿੱਚ ਕੀਤੀ ਜਾਵੇ ਤਾਂ ਉਸ ਨੂੰ ਕੋਈ ਇਤਰਾਜ਼ ਨਹੀਂ, ਅਤੇ ਉਹ ਯਕੀਨ ${x.g('ਦਿਵਾਉਂਦਾ', 'ਦਿਵਾਉਂਦੀ')} ਹੈ ਕਿ ਉਸਦੀ ਗ਼ੈਰਹਾਜ਼ਰੀ ਵਿੱਚ ਹੋਈ ਕਾਰਵਾਈ ਦੌਰਾਨ ਆਪਣੀ ਪਛਾਣ ’ਤੇ ਕੋਈ ਵਿਵਾਦ ਨਹੀਂ ${x.g('ਕਰੇਗਾ', 'ਕਰੇਗੀ')}।`,
      hi: x => `यह कि यदि आज मुक़दमे की कार्यवाही ${x.AA} की अनुपस्थिति में की जाए तो उसे कोई आपत्ति नहीं है, और वह वचन ${x.g('देता', 'देती')} है कि उसकी अनुपस्थिति में हुई कार्यवाही के दौरान अपनी पहचान पर कोई विवाद नहीं ${x.g('करेगा', 'करेगी')}।` },
    p6: { en: x => `That the ${x.AA} further undertakes to appear in person on the next date of hearing as fixed by this Hon’ble Court.`,
      pa: x => `ਇਹ ਕਿ ${x.AA} ਅੱਗੇ ਯਕੀਨ ${x.g('ਦਿਵਾਉਂਦਾ', 'ਦਿਵਾਉਂਦੀ')} ਹੈ ਕਿ ਇਸ ਮਾਣਯੋਗ ਅਦਾਲਤ ਵੱਲੋਂ ਨਿਸ਼ਚਿਤ ਅਗਲੀ ਪੇਸ਼ੀ ’ਤੇ ਨਿੱਜੀ ਤੌਰ ’ਤੇ ਹਾਜ਼ਰ ${x.g('ਹੋਵੇਗਾ', 'ਹੋਵੇਗੀ')}।`,
      hi: x => `यह कि ${x.AA} आगे वचन ${x.g('देता', 'देती')} है कि इस माननीय न्यायालय द्वारा नियत अगली पेशी पर व्यक्तिगत रूप से हाज़िर ${x.g('होगा', 'होगी')}।` },
    prayer: { en: 'PRAYER:', pa: 'ਪ੍ਰਾਰਥਨਾ:', hi: 'प्रार्थना:' },
    pr: { en: x => [`It is, therefore, most respectfully prayed that keeping in view the facts and circumstances explained above, the personal appearance of the ${x.AA}, `, ', may kindly be exempted for today, i.e., ', `, through ${x.his} counsel, in the interest of justice.`],
      pa: x => [`ਇਸ ਲਈ ਬੇਨਤੀ ਹੈ ਕਿ ਉਪਰੋਕਤ ਤੱਥਾਂ ਅਤੇ ਹਾਲਾਤ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖਦੇ ਹੋਏ ${x.AA}, `, ' ਦੀ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਅੱਜ ਮਿਤੀ ', ' ਲਈ ਉਸਦੇ ਵਕੀਲ ਰਾਹੀਂ ਮੁਆਫ਼ ਕੀਤੀ ਜਾਵੇ, ਇਨਸਾਫ਼ ਦੇ ਹਿੱਤ ਵਿੱਚ।'],
      hi: x => [`अतः सविनय प्रार्थना है कि उपरोक्त तथ्यों और परिस्थितियों को ध्यान में रखते हुए ${x.AA}, `, ' की व्यक्तिगत हाज़िरी आज दिनांक ', ' के लिए उसके अधिवक्ता के माध्यम से माफ़ की जाए, न्याय के हित में।'] },
    date: { en: 'Date:', pa: 'ਮਿਤੀ:', hi: 'दिनांक:' },
    place: { en: 'Place:', pa: 'ਥਾਂ:', hi: 'स्थान:' },
    through: { en: 'THROUGH COUNSEL:', pa: 'ਵਕੀਲ ਰਾਹੀਂ:', hi: 'अधिवक्ता के माध्यम से:' },
    counselFor: { en: r => `Counsel for the Applicant/${r}`, pa: r => `ਬਿਨੈਕਾਰ/${r} ਦਾ ਵਕੀਲ`, hi: r => `आवेदक/${r} के अधिवक्ता` },
    applicant: { en: r => `applicant/${r.toLowerCase()}`, pa: r => `ਬਿਨੈਕਾਰ/${r}`, hi: r => `आवेदक/${r}` },
  };

  // ------------------------------------------------------------ the boxes to fill
  const JUDGES = ['LD. ADDITIONAL SESSIONS JUDGE, JALANDHAR', 'LD. SESSIONS JUDGE, JALANDHAR', 'LD. CHIEF JUDICIAL MAGISTRATE, JALANDHAR',
    'LD. ADDITIONAL CHIEF JUDICIAL MAGISTRATE, JALANDHAR', 'LD. JUDICIAL MAGISTRATE FIRST CLASS, JALANDHAR', 'LD. CIVIL JUDGE (SENIOR DIVISION), JALANDHAR',
    'LD. CIVIL JUDGE (JUNIOR DIVISION), JALANDHAR', 'LD. PRINCIPAL JUDGE, FAMILY COURT, JALANDHAR'];
  const ADV = K.ADVOCATE.slice();
  ADV.splice(2, 0, { key: 'advName2', profile: true, label: 'Second advocate (optional)', type: 'text', placeholder: 'e.g. ADVOCATE R. SINGH' });
  const FIELDS = [
    { group: 'Court and case' },
    { key: 'judgeName', label: "Judge's name", type: 'text', placeholder: 'e.g. MS. A. B. SHARMA' },
    { key: 'judgeDesig', label: 'Court (designation)', type: 'pick', optionsAsIs: true, hint: 'Pick from the list, or choose Other and type it', options: K.opts('Select the court', JUDGES) },
    { key: 'state', label: 'Complainant', type: 'pick', optionsAsIs: true, hint: 'Pick from the list, or choose Other and type it', options: [['', 'State of Punjab']] },
    { key: 'accName', label: "Applicant's name", type: 'text' },
    { key: 'role', label: 'Applicant is the', type: 'choice', options: Object.entries(ROLES).map(([k, v]) => [k, v[0]]) },
    { key: 'gender', label: 'He / She', type: 'choice', options: [['', 'He (man)'], ['f', 'She (woman)']] },
    { key: 'caseNo', label: 'Case No. (optional)', type: 'text', hint: 'Leave it empty if there is none — then the line is not printed' },
    { key: 'firNo', label: 'FIR No.', type: 'text', placeholder: 'e.g. 38/2026' },
    { key: 'ps', label: 'Police Station', type: 'text' },
    { key: 'sections', label: 'Under Sections', type: 'text' },
    { key: 'hearDate', label: 'Date of hearing (today)', type: 'text', placeholder: 'DD.MM.YYYY', today: true },

    { group: 'Reason for not coming' },
    { key: 'reason', label: 'Reason', type: 'choice', options: REASONS.map(r => [r[0], r[1]]) },
    { key: 'reasonDetail', label: 'Details of the reason (optional)', type: 'area', rows: 2,
      hint: 'Printed in brackets after the reason — e.g. fever and severe body ache · his father · at Delhi. For "Other", write the whole para.' },

    { group: 'Signature' },
    { key: 'place', label: 'Place', type: 'text', placeholder: 'e.g. Jalandhar', city: 'town' },
  ].concat(ADV);

  const TR = K.withTR({
    hi: {
      'Exemption': 'हाज़िरी माफ़ी', 'Application for exemption from personal appearance for today': 'आज के लिए व्यक्तिगत हाज़िरी से छूट की अर्ज़ी',
      "Judge's name": 'जज का नाम', 'Court (designation)': 'अदालत (पद)', 'Complainant': 'शिकायतकर्ता', 'State of Punjab': 'पंजाब राज्य',
      "Applicant's name": 'आवेदक का नाम', 'Applicant is the': 'आवेदक कौन है', 'Accused': 'अभियुक्त', 'Respondent': 'प्रत्यर्थी', 'Petitioner': 'याचिकाकर्ता', 'Defendant': 'प्रतिवादी',
      'He / She': 'पुरुष / महिला', 'He (man)': 'पुरुष (he)', 'She (woman)': 'महिला (she)', 'Case No. (optional)': 'केस नं. (ज़रूरी नहीं)', 'Leave it empty if there is none — then the line is not printed': 'न हो तो ख़ाली छोड़ दें — तब यह लाइन नहीं छपेगी', 'FIR No.': 'एफ.आई.आर. नं.', 'Police Station': 'थाना',
      'Under Sections': 'धाराएँ', 'Date of hearing (today)': 'पेशी की तारीख़ (आज)', 'Reason for not coming': 'न आने की वजह', 'Reason': 'वजह',
      'Sudden illness': 'अचानक बीमारी', 'Admitted in hospital': 'अस्पताल में भर्ती', 'Death in the family': 'परिवार में मृत्यु', 'Out of station': 'शहर से बाहर',
      'Family member seriously ill': 'परिवार में कोई गंभीर बीमार', 'Accident / injury': 'दुर्घटना / चोट', 'Marriage in the family': 'परिवार में शादी',
      'Pregnancy (advanced stage)': 'गर्भावस्था (आख़िरी दिन)', "Wife's delivery": 'पत्नी की डिलीवरी', 'Official duty / job': 'सरकारी ड्यूटी / नौकरी', 'Examination': 'परीक्षा',
      'Appearing in another court': 'दूसरी अदालत में पेशी', 'Abroad (out of India)': 'विदेश में', 'Old age / infirmity': 'बुढ़ापा / कमज़ोरी',
      'Bad weather / strike / road blocked': 'ख़राब मौसम / हड़ताल / रास्ता बंद', 'Other — write the reason yourself': 'दूसरी — वजह ख़ुद लिखें',
      'Details of the reason (optional)': 'वजह का विवरण (ज़रूरी नहीं)',
      'Printed in brackets after the reason — e.g. fever and severe body ache · his father · at Delhi. For "Other", write the whole para.': 'वजह के बाद ब्रैकेट में छपता है — जैसे fever and severe body ache · his father · at Delhi। "दूसरी" चुनने पर पूरा पैरा लिखें।',
      'Place': 'जगह', 'Second advocate (optional)': 'दूसरा वकील (ज़रूरी नहीं)',
    },
    pa: {
      'Exemption': 'ਹਾਜ਼ਰੀ ਮੁਆਫ਼ੀ', 'Application for exemption from personal appearance for today': 'ਅੱਜ ਲਈ ਨਿੱਜੀ ਹਾਜ਼ਰੀ ਤੋਂ ਛੋਟ ਦੀ ਅਰਜ਼ੀ',
      "Judge's name": 'ਜੱਜ ਦਾ ਨਾਮ', 'Court (designation)': 'ਅਦਾਲਤ (ਅਹੁਦਾ)', 'Complainant': 'ਸ਼ਿਕਾਇਤਕਰਤਾ', 'State of Punjab': 'ਪੰਜਾਬ ਰਾਜ',
      "Applicant's name": 'ਬਿਨੈਕਾਰ ਦਾ ਨਾਮ', 'Applicant is the': 'ਬਿਨੈਕਾਰ ਕੌਣ ਹੈ', 'Accused': 'ਦੋਸ਼ੀ', 'Respondent': 'ਰਿਸਪਾਂਡੈਂਟ', 'Petitioner': 'ਪਟੀਸ਼ਨਰ', 'Defendant': 'ਮੁਦਾਲਾ',
      'He / She': 'ਮਰਦ / ਔਰਤ', 'He (man)': 'ਮਰਦ (he)', 'She (woman)': 'ਔਰਤ (she)', 'Case No. (optional)': 'ਕੇਸ ਨੰ. (ਜ਼ਰੂਰੀ ਨਹੀਂ)', 'Leave it empty if there is none — then the line is not printed': 'ਨਾ ਹੋਵੇ ਤਾਂ ਖ਼ਾਲੀ ਛੱਡ ਦਿਓ — ਫਿਰ ਇਹ ਲਾਈਨ ਨਹੀਂ ਛਪੇਗੀ', 'FIR No.': 'ਐਫ.ਆਈ.ਆਰ. ਨੰ.', 'Police Station': 'ਥਾਣਾ',
      'Under Sections': 'ਧਾਰਾਵਾਂ', 'Date of hearing (today)': 'ਪੇਸ਼ੀ ਦੀ ਤਰੀਕ (ਅੱਜ)', 'Reason for not coming': 'ਨਾ ਆਉਣ ਦੀ ਵਜ੍ਹਾ', 'Reason': 'ਵਜ੍ਹਾ',
      'Sudden illness': 'ਅਚਾਨਕ ਬਿਮਾਰੀ', 'Admitted in hospital': 'ਹਸਪਤਾਲ ਵਿੱਚ ਦਾਖ਼ਲ', 'Death in the family': 'ਪਰਿਵਾਰ ਵਿੱਚ ਮੌਤ', 'Out of station': 'ਸ਼ਹਿਰ ਤੋਂ ਬਾਹਰ',
      'Family member seriously ill': 'ਪਰਿਵਾਰ ਵਿੱਚ ਕੋਈ ਗੰਭੀਰ ਬਿਮਾਰ', 'Accident / injury': 'ਐਕਸੀਡੈਂਟ / ਸੱਟ', 'Marriage in the family': 'ਪਰਿਵਾਰ ਵਿੱਚ ਵਿਆਹ',
      'Pregnancy (advanced stage)': 'ਗਰਭ (ਆਖ਼ਰੀ ਦਿਨ)', "Wife's delivery": 'ਪਤਨੀ ਦਾ ਜਣੇਪਾ', 'Official duty / job': 'ਸਰਕਾਰੀ ਡਿਊਟੀ / ਨੌਕਰੀ', 'Examination': 'ਇਮਤਿਹਾਨ',
      'Appearing in another court': 'ਦੂਜੀ ਅਦਾਲਤ ਵਿੱਚ ਪੇਸ਼ੀ', 'Abroad (out of India)': 'ਵਿਦੇਸ਼ ਵਿੱਚ', 'Old age / infirmity': 'ਬੁਢਾਪਾ / ਕਮਜ਼ੋਰੀ',
      'Bad weather / strike / road blocked': 'ਖ਼ਰਾਬ ਮੌਸਮ / ਹੜਤਾਲ / ਰਾਹ ਬੰਦ', 'Other — write the reason yourself': 'ਹੋਰ — ਵਜ੍ਹਾ ਆਪ ਲਿਖੋ',
      'Details of the reason (optional)': 'ਵਜ੍ਹਾ ਦਾ ਵੇਰਵਾ (ਜ਼ਰੂਰੀ ਨਹੀਂ)',
      'Printed in brackets after the reason — e.g. fever and severe body ache · his father · at Delhi. For "Other", write the whole para.': 'ਵਜ੍ਹਾ ਤੋਂ ਬਾਅਦ ਬਰੈਕਟ ਵਿੱਚ ਛਪਦਾ ਹੈ — ਜਿਵੇਂ fever and severe body ache · his father · at Delhi। "ਹੋਰ" ਚੁਣਨ ’ਤੇ ਪੂਰਾ ਪੈਰਾ ਲਿਖੋ।',
      'Place': 'ਥਾਂ', 'Second advocate (optional)': 'ਦੂਜਾ ਵਕੀਲ (ਜ਼ਰੂਰੀ ਨਹੀਂ)',
    },
  });

  // ------------------------------------------------------------ the page
  // A fuller page: less line spacing, then smaller top / bottom margins; the text only a little smaller at the very end
  const STEPS = [[1.5, 72, 12], [1.42, 72, 12], [1.34, 72, 12], [1.3, 60, 12], [1.24, 54, 12], [1.18, 48, 12], [1.15, 44, 11.5], [1.1, 40, 11], [1.05, 36, 10.5]];
  function doc(d, lang = 'en', step = 0) {
    const v = k => K.clean(d[k]).replace(/\s*\n\s*/g, ' ').trim();
    const b = k => v(k) || BLANK;
    const W = k => (lang in TXT[k] ? TXT[k][lang] : TXT[k].en);
    const [mult, mTB, S] = STEPS[Math.min(step, STEPS.length - 1)];
    const role = (ROLES[v('role')] || ROLES[''])[LI[lang]];
    const she = v('gender') === 'f';
    const x = {
      AA: W('applicant')(role), he: she ? 'she' : 'he', his: she ? 'her' : 'his', him: she ? 'her' : 'him',
      g: (m, f) => (she ? f : m), d: K.clean(d.reasonDetail).replace(/\s*\n\s*/g, ' ').trim().replace(/[.\s]+$/, ''),
    };
    const reason = REASONS.find(r => r[0] === v('reason')) || REASONS[0];
    const [p3, phrase] = (reason[3][lang] || reason[3].en)(x);
    const name = b('accName'), date = b('hearDate');
    const T = (text, o = {}) => R(text, S, o);
    const P = (runs, o = {}) => Para([].concat(runs), Object.assign({ line: S * 1.15 * mult }, o));
    const blank = () => P([T('')]);
    const item = (no, runs) => P([T(no + '.\t')].concat(runs), { align: 'both', indL: 36, hang: 18 });
    const lab = (k, val) => P([T(W(k), { b: 1 }), T(' ' + val)], { align: 'right' });
    const [pa, pb, pc] = W('pr')(x);
    const advs = [v('advName') || BLANK, v('advName2')].filter(Boolean);
    return {
      page: { w: 612, h: 1008 }, margin: { top: mTB, left: 72, right: 72, bottom: mTB },
      blocks: [
        P([T(W('court') + [v('judgeName'), v('judgeDesig')].filter(Boolean).join(', ').toUpperCase(), { b: 1 })], { align: 'center' }),
        blank(),
        P([T(v('state') || W('state'))]),
        P([T(W('versus'), { b: 1 })], { align: 'center' }),
        P([T(name)]),
        P([T('...' + role)], { align: 'right' }),
        // Case No. is optional: no number → no line at all
        ...(v('caseNo') ? [lab('caseNo', v('caseNo'))] : []), lab('fir', b('firNo')), lab('ps', b('ps')), lab('sec', b('sections')),
        blank(),
        P([T(W('title')(role, name, date), { b: 1 })], { align: 'both' }),
        P([T(W('showeth'), { b: 1 })], { align: 'both', first: 36 }),
        item(1, [T(W('p1')[0]), T(date, { b: 1 }), T(W('p1')[1])]),
        item(2, [T(W('p2')(x, name, !v('role')))]),
        item(3, [T(p3)]),
        item(4, [T(W('p4')(x, phrase))]),
        item(5, [T(W('p5')(x))]),
        item(6, [T(W('p6')(x))]),
        P([T(W('prayer'), { b: 1 })], { align: 'both' }),
        P([T(pa), T(name, { b: 1 }), T(pb), T(date, { b: 1 }), T(pc)], { align: 'both' }),
        P([T(W('date'), { b: 1 }), T(' ' + date)]),
        P([T(W('place'), { b: 1 }), T(' ' + b('place'))]),
        P([T(W('through'), { b: 1 })], { align: 'right' }),
      ].concat(advs.map(a => P([T('(' + a.toUpperCase() + ')', { b: 1 })], { align: 'right' })), [
        P([T(W('counselFor')(role))], { align: 'right' }),
      ], v('advChamber') ? [P([T(v('advChamber'))], { align: 'right' })] : [], v('advMobile') ? [P([T('M. ' + v('advMobile'))], { align: 'right' })] : []),
    };
  }

  const first = s => K.first(s);
  CF.register({
    id: 'exemption',
    name: 'Exemption',
    desc: 'Application for exemption from personal appearance for today',
    court: 'District Courts, Jalandhar',
    docTitle: 'Exemption Application',
    flow: true, fitSteps: STEPS.length - 1,
    page: { w: 612, h: 1008 },
    orientations: ['portrait'], defaultOrient: 'portrait',
    defaultLang: 'en',
    fields: FIELDS,
    tr: TR,
    clientCaseMap: {},
    clientTargets: [{ label: "Applicant's name", map: { accName: 'name' } }],
    doc,
    caseTitle: d => [first(d.accName) && 'Exemption · ' + first(d.accName), K.clean(d.firNo).trim() && 'FIR No. ' + K.clean(d.firNo).trim(), K.clean(d.hearDate).trim()].filter(Boolean).join(' · ').slice(0, 120),
    fileBase: d => { const part = s => first(s).replace(/[^A-Za-z0-9 ]+/g, ' ').trim().replace(/ +/g, '_'); const a = part(d.accName), dt = part(d.hearDate);
      return ['Exemption'].concat(a ? [a] : [], dt ? [dt] : []).join('_').slice(0, 120); },
  });
})();
