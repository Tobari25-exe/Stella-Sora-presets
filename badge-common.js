'use strict';

// Same NFKC, case and kana normalization as the formation search.
window.StellaBadges = (() => {
  const levels = ['70', '80', '90'];
  const roles = ['main', 'support'];
  const badgeKey = (name, role) => JSON.stringify([name, role || '']);
  const badgeMap = records => new Map(records.map(record => [badgeKey(record.character, record.role), record]));
  const nameFields = ['enName', 'zhHansName', 'zhHantName', 'koName'];
  const nameLanguages = { en: 'enName', 'zh-Hans': 'zhHansName', 'zh-Hant': 'zhHantName', ko: 'koName' };
  const elementLanguages = { ja: 'ja', en: 'en', 'zh-Hans': 'zhHans', 'zh-Hant': 'zhHant', ko: 'ko' };
  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[ァ-ヶ]/g, char => String.fromCharCode(char.charCodeAt(0) - 0x60));
  const matches = (character, query, attribute) => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    const values = [character.name, ...nameFields.map(field => character[field]), ...(character.jaSearchAliases || [])].map(normalize);
    return (!attribute || character.element === attribute) && terms.every(term => values.some(value => value.includes(term)));
  };
  const node = (tag, className, text) => {
    const value = document.createElement(tag);
    if (className) value.className = className;
    if (text !== undefined) value.textContent = text;
    return value;
  };
  const emptyRecord = () => ({ '70': ['', '', '', ''], '80': ['', '', '', ''], '90': ['', '', '', ''], note: '' });
  const labels = (record, level) => Array.isArray(record?.[level]) ? record[level].slice(0, 4).map(value => typeof value === 'string' ? value : '') : [];
  // Optional backwards-compatible per-slot flags: missing = normal priority.
  const lowFlags = (record, level) => Array.from({length:4}, (_, index) => record?.lowPriority?.[level]?.[index] === true);
  const hasEffects = record => levels.some(level => labels(record, level).some(value => value.trim()));
  const hasData = record => hasEffects(record) || Boolean(record?.note?.trim());
  const image = character => {
    const img = node('img');
    img.src = './images/' + encodeURIComponent(character.name) + '.webp';
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    return img;
  };
  const palette = (target, elements, selected, language, className, onSelect) => {
    target.replaceChildren(...elements.map(entry => {
      const active = entry.id === selected;
      const button = node('button', className, entry[elementLanguages[language]] || entry.ja);
      button.type = 'button';
      button.dataset.element = entry.id;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-selected', active);
      button.classList.toggle('is-muted', Boolean(selected) && !active);
      button.addEventListener('click', () => onSelect(active ? '' : entry.id));
      return button;
    }));
  };
  return { levels, roles, badgeKey, badgeMap, nameLanguages, elementLanguages, matches, node, emptyRecord, labels, lowFlags, hasEffects, hasData, image, palette };
})();
