/* i Court Forms — the user's city (location). Asked once when the app first opens; changed with the
   📍 button on the home screen. Kept on this phone (localStorage icf-city-v1).
   The forms are written for Jalandhar: CF.loc.swap() puts the chosen city wherever a form says Jalandhar
   (court lists, "District Courts, …", examples), in English, ਪੰਜਾਬੀ and हिंदी. A sub-division town
   (e.g. Phillaur) uses its own name for the courts and its district for "District …" (fields with
   cityDistrict: true, the police district). Fields with `city: 'town' | 'district'` start with it filled in.
   Police commissionerates exist only in Amritsar, Jalandhar and Ludhiana (other cities: that option is left out). */
(function () {
  'use strict';
  const CF = window.CF = window.CF || {};
  const KEY = 'icf-city-v1';
  const t = (k, v) => CF.i18n.t(k, v);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // [English, ਪੰਜਾਬੀ, हिंदी, has a police commissionerate]
  const DISTRICTS = [
    ['Amritsar', 'ਅੰਮ੍ਰਿਤਸਰ', 'अमृतसर', 1], ['Barnala', 'ਬਰਨਾਲਾ', 'बरनाला'], ['Bathinda', 'ਬਠਿੰਡਾ', 'बठिंडा'], ['Faridkot', 'ਫ਼ਰੀਦਕੋਟ', 'फ़रीदकोट'],
    ['Fatehgarh Sahib', 'ਫ਼ਤਿਹਗੜ੍ਹ ਸਾਹਿਬ', 'फ़तेहगढ़ साहिब'], ['Fazilka', 'ਫ਼ਾਜ਼ਿਲਕਾ', 'फ़ाज़िल्का'], ['Ferozepur', 'ਫ਼ਿਰੋਜ਼ਪੁਰ', 'फ़िरोज़पुर'],
    ['Gurdaspur', 'ਗੁਰਦਾਸਪੁਰ', 'गुरदासपुर'], ['Hoshiarpur', 'ਹੁਸ਼ਿਆਰਪੁਰ', 'होशियारपुर'], ['Jalandhar', 'ਜਲੰਧਰ', 'जालंधर', 1],
    ['Kapurthala', 'ਕਪੂਰਥਲਾ', 'कपूरथला'], ['Ludhiana', 'ਲੁਧਿਆਣਾ', 'लुधियाना', 1], ['Malerkotla', 'ਮਲੇਰਕੋਟਲਾ', 'मलेरकोटला'],
    ['Mansa', 'ਮਾਨਸਾ', 'मानसा'], ['Moga', 'ਮੋਗਾ', 'मोगा'], ['Pathankot', 'ਪਠਾਨਕੋਟ', 'पठानकोट'], ['Patiala', 'ਪਟਿਆਲਾ', 'पटियाला'],
    ['Rupnagar (Ropar)', 'ਰੂਪਨਗਰ (ਰੋਪੜ)', 'रूपनगर (रोपड़)'], ['Sangrur', 'ਸੰਗਰੂਰ', 'संगरूर'],
    ['S.A.S. Nagar (Mohali)', 'ਐਸ.ਏ.ਐਸ. ਨਗਰ (ਮੋਹਾਲੀ)', 'एस.ए.एस. नगर (मोहाली)'],
    ['S.B.S. Nagar (Nawanshahr)', 'ਸ਼.ਭ.ਸ. ਨਗਰ (ਨਵਾਂਸ਼ਹਿਰ)', 'श.भ.स. नगर (नवांशहर)'],
    ['Sri Muktsar Sahib', 'ਸ੍ਰੀ ਮੁਕਤਸਰ ਸਾਹਿਬ', 'श्री मुक्तसर साहिब'], ['Tarn Taran', 'ਤਰਨ ਤਾਰਨ', 'तरन तारन'],
  ];
  // Sub-division court towns: [town, district]
  const TOWNS = [
    ['Ajnala', 'Amritsar'], ['Baba Bakala', 'Amritsar'], ['Tapa', 'Barnala'], ['Rampura Phul', 'Bathinda'], ['Talwandi Sabo', 'Bathinda'], ['Maur', 'Bathinda'],
    ['Jaitu', 'Faridkot'], ['Kotkapura', 'Faridkot'], ['Amloh', 'Fatehgarh Sahib'], ['Bassi Pathana', 'Fatehgarh Sahib'], ['Khamano', 'Fatehgarh Sahib'],
    ['Abohar', 'Fazilka'], ['Jalalabad', 'Fazilka'], ['Zira', 'Ferozepur'], ['Guru Har Sahai', 'Ferozepur'], ['Batala', 'Gurdaspur'], ['Dera Baba Nanak', 'Gurdaspur'],
    ['Dasuya', 'Hoshiarpur'], ['Mukerian', 'Hoshiarpur'], ['Garhshankar', 'Hoshiarpur'], ['Phillaur', 'Jalandhar'], ['Nakodar', 'Jalandhar'], ['Shahkot', 'Jalandhar'],
    ['Phagwara', 'Kapurthala'], ['Sultanpur Lodhi', 'Kapurthala'], ['Bholath', 'Kapurthala'], ['Khanna', 'Ludhiana'], ['Jagraon', 'Ludhiana'], ['Samrala', 'Ludhiana'],
    ['Payal', 'Ludhiana'], ['Raikot', 'Ludhiana'], ['Ahmedgarh', 'Malerkotla'], ['Budhlada', 'Mansa'], ['Sardulgarh', 'Mansa'], ['Baghapurana', 'Moga'],
    ['Nihal Singh Wala', 'Moga'], ['Rajpura', 'Patiala'], ['Nabha', 'Patiala'], ['Samana', 'Patiala'], ['Anandpur Sahib', 'Rupnagar (Ropar)'], ['Nangal', 'Rupnagar (Ropar)'],
    ['Sunam', 'Sangrur'], ['Dhuri', 'Sangrur'], ['Moonak', 'Sangrur'], ['Lehragaga', 'Sangrur'], ['Kharar', 'S.A.S. Nagar (Mohali)'], ['Dera Bassi', 'S.A.S. Nagar (Mohali)'],
    ['Balachaur', 'S.B.S. Nagar (Nawanshahr)'], ['Banga', 'S.B.S. Nagar (Nawanshahr)'], ['Malout', 'Sri Muktsar Sahib'], ['Gidderbaha', 'Sri Muktsar Sahib'],
    ['Patti', 'Tarn Taran'], ['Khadoor Sahib', 'Tarn Taran'],
  ];
  const distOf = en => DISTRICTS.find(d => d[0] === en);
  // a city: { en, pa, hi, district: { en, pa, hi }, cp: has a commissionerate }
  function make(en, districtEn) {
    const d = distOf(districtEn || en);
    const dist = d ? { en: d[0], pa: d[1], hi: d[2] } : { en, pa: en, hi: en };
    const own = distOf(en);
    return { en, pa: own ? own[1] : en, hi: own ? own[2] : en, district: dist, cp: !!(d && d[3] && (!districtEn || districtEn === en)) };
  }

  let city = (() => { try { const c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && c.en ? make(c.en, c.district) : null; } catch (e) { return null; } })();
  const listeners = [];
  function set(en, district) {
    city = make(en, district);
    try { localStorage.setItem(KEY, JSON.stringify({ en, district: district || '' })); } catch (e) { /* ignore */ }
    listeners.forEach(fn => { try { fn(city); } catch (e) { console.error(e); } });
  }
  const chosen = () => city || make('Jalandhar');

  // Jalandhar → the chosen city (or its district), in all three scripts
  function swap(s, useDistrict) {
    if (typeof s !== 'string' || !city || city.en === 'Jalandhar') return s;
    const c = useDistrict ? city.district : city;
    return s.replace(/JALANDHAR/g, c.en.toUpperCase()).replace(/Jalandhar/g, c.en).replace(/ਜਲੰਧਰ/g, c.pa).replace(/जालंधर/g, c.hi);
  }
  // a field's options with the city (no commissionerate where there is none)
  const opts = (options, useDistrict) => options.filter(o => chosen().cp || !/Commissionerate/i.test(o[1])).map(o => [swap(o[0], useDistrict), swap(o[1], useDistrict)]);

  // ------------------------------------------------------------ the picker
  const nameIn = (row, i) => (CF.i18n.lang === 'pa' ? row[1] : CF.i18n.lang === 'hi' ? row[2] : row[0]) || row[0];
  function open(first) {
    const cur = chosen();
    const btn = (en, district, label, sub) => `<button type="button" class="citybtn${cur.en === en ? ' on' : ''}" data-city="${esc(en)}" data-district="${esc(district || '')}" data-s="${esc((en + ' ' + label + ' ' + (sub || '')).toLowerCase())}"><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</button>`;
    CF.openSheet(t('cityTitle'), `<div class="citypick">
      <p class="small muted">${esc(t(first ? 'cityFirst' : 'cityHelp'))}</p>
      <input type="search" class="citysearch" placeholder="${esc(t('citySearch'))}" autocomplete="off">
      <h3 class="sheet-h">${esc(t('cityDistricts'))}</h3>
      <div class="citygrid">${DISTRICTS.map(d => btn(d[0], '', nameIn(d), CF.i18n.lang === 'en' ? '' : d[0])).join('')}</div>
      <h3 class="sheet-h">${esc(t('cityTowns'))}</h3>
      <div class="citygrid">${TOWNS.map(([tn, d]) => btn(tn, d, tn, nameIn(distOf(d)))).join('')}</div>
      <h3 class="sheet-h">${esc(t('cityOther'))}</h3>
      <div class="sheet-row"><input type="text" class="cityown" placeholder="${esc(t('cityOtherPh'))}" autocapitalize="words"><button type="button" class="btn primary" data-city-own>${esc(t('citySave'))}</button></div>
      <p class="small muted">${esc(t('cityNote'))}</p></div>`);
    const box = document.querySelector('#sheetBody .citypick');
    box.querySelector('.citysearch').addEventListener('input', e => {
      const q = e.target.value.trim().toLowerCase();
      box.querySelectorAll('[data-city]').forEach(b => { b.hidden = !!q && !b.dataset.s.includes(q); });
    });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-city]');
    if (b) { e.preventDefault(); set(b.dataset.city, b.dataset.district); CF.closeSheet(); if (CF.toast) CF.toast(t('citySet', { c: b.querySelector('b').textContent })); return; }
    if (e.target.closest('[data-city-own]')) {
      const v = (document.querySelector('#sheetBody .cityown') || {}).value || '';
      const en = v.trim().replace(/\s+/g, ' ').replace(/\b[a-z]/g, c => c.toUpperCase());
      if (en) { set(en, ''); CF.closeSheet(); if (CF.toast) CF.toast(t('citySet', { c: en })); }
      return;
    }
    if (e.target.closest('[data-city-open]')) { e.preventDefault(); open(false); }
  });

  CF.loc = { get: chosen, chosen: () => !!city, set, swap, opts, open, onChange: fn => listeners.push(fn), DISTRICTS, TOWNS };
})();
