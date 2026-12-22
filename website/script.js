(() => {
  const store = 'https://apps.apple.com/us/app/id6791524162?pt=128758406&ct=wl_web&mt=8';
  const root = document.documentElement;
  const toggle = document.querySelector('#lang');
  const items = [...document.querySelectorAll('[data-en]')];
  const images = [...document.querySelectorAll('#screenshots img')];
  const legal = document.querySelector('#legal');
  const time = document.querySelector('time');
  const next = document.querySelector('#another');
  const prompt = document.querySelector('#prompt');
  const prompts = [
    ['未来一年，你最想实现什么愿望？', 'What’s your biggest wish for the year ahead?'],
    ['现在的生活里，你最想记住哪个瞬间？', 'What moment from today do you want to remember?'],
    ['新的一年，你想和谁多见几面？', 'Who would you like to see more often next year?'],
    ['一年后，你希望自己养成什么习惯？', 'What habit do you hope to have a year from now?']
  ];
  let index = 0;
  let language;
  for (const el of items) el.dataset.zh ??= el.textContent;
  for (const img of images) img.dataset.zhAlt ??= img.alt;
  for (const link of document.querySelectorAll('.button')) {
    if (!link.hasAttribute('href')) link.href = store;
    if (link.hostname === 'apps.apple.com') link.href = window.nonoorStore('6791524162') + link.search;
  }

  function display(lang) {
    language = lang;
    const english = lang === 'en';
    root.lang = english ? 'en' : 'zh-Hans';
    toggle.textContent = english ? '中文' : 'English';
    toggle.lang = english ? 'zh-Hans' : 'en';
    toggle.hidden = false;
    for (const el of items) el.textContent = el.dataset[lang];
    for (const img of images) {
      img.src = '/assets/' + lang + '-' + img.id + '.jpg';
      img.alt = english ? img.dataset.alt : img.dataset.zhAlt;
    }
    if (legal && window.WHENLY_LEGAL) {
      const doc = window.WHENLY_LEGAL[lang][legal.dataset.doc];
      legal.replaceChildren();
      for (const block of doc.split('\n\n')) {
        const lines = block.split('\n');
        if (lines.length > 1) {
          const heading = document.createElement('h2');
          heading.textContent = lines.shift();
          legal.append(heading);
        }
        const p = document.createElement('p');
        p.textContent = lines.join('\n');
        legal.append(p);
      }
    }
    if (time) {
      const today = new Date();
      const date = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
      if (date.getMonth() !== today.getMonth()) date.setDate(0);
      time.textContent = [date.getFullYear(), date.getMonth()+1, date.getDate()]
        .map(v => String(v).padStart(2, '0')).join(' . ');
    }
    if (next) {
      next.hidden = false;
      prompt.textContent = prompts[index][Number(english)];
    }
  }

  let preferred = root.dataset.locale || new URLSearchParams(location.search).get('lang');
  try { preferred ||= localStorage.getItem('whenly_lang'); } catch {}
  display((preferred || navigator.language).startsWith('zh') ? 'zh' : 'en');
  toggle.onclick = () => {
    display(language === 'zh' ? 'en' : 'zh');
    try { localStorage.setItem('whenly_lang', language); } catch {}
    if (location.search) {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
  };
  if (next) next.onclick = () => {
    index = (index + 1) % prompts.length;
    prompt.textContent = prompts[index][Number(language === 'en')];
  };

  const choices = document.querySelectorAll('[data-view]');
  for (const button of choices) {
    button.onclick = () => {
      for (const item of choices) item.setAttribute('aria-pressed', String(item === button));
      for (const img of images) img.hidden = img.id !== button.dataset.view;
    };
  }
})();
