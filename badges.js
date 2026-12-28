'use strict';
(() => {
  const { levels, roles, badgeKey, badgeMap, nameLanguages, matches, node, labels, lowFlags, hasEffects, image, palette } = window.StellaBadges;
  const $ = id => document.getElementById(id);
  const translations = {
    ja: { clearLinkedFilter: "絞り込みを解除", mainRole: "主力", supportRole: "支援", mainLink: "主力編成", supportLink: "支援編成", legacyRole: "役割未設定（旧データ）", rosterMatch: "編成メンバー指定", aboutLabel: "サイトのご案内", aboutHeading: "概要と注意事項", socialLabel: "SNSリンク", collapseIntro: "折りたたむ", expandIntro: "展開する", creatorCredit: "生産者表示", defaultIntro: "キャラクターごとの徽章を、70・80・90別にまとめています。", teams: '編成・プリセット一覧', teamLink: '編成一覧', badges: '徽章一覧', search: 'キャラクター名で検索', filter: '属性で絞り込み', unit: '件', noMatches: '該当する徽章がありません', error: '徽章データを読み込めませんでした', unset: '未登録', title: '徽章一覧 | ステラソラ' },
    en: { clearLinkedFilter: "Clear filter", mainRole: "Main", supportRole: "Support", mainLink: "Main teams", supportLink: "Support teams", legacyRole: "Unassigned (legacy)", rosterMatch: "Selected team members", aboutLabel: "About this site", aboutHeading: "Overview & Notes", socialLabel: "Social media links", collapseIntro: "Collapse", expandIntro: "Expand", creatorCredit: "Creator credit", defaultIntro: "Emblems are listed for each character at levels 70, 80 and 90.", teams: 'Teams & Presets', teamLink: 'Teams', badges: 'Emblems', search: 'Search character names', filter: 'Filter by element', unit: 'entries', noMatches: 'No matching Emblems', error: 'Unable to load emblem data', unset: 'Not registered', title: 'Emblems | Stella Sora' },
    'zh-Hans': { clearLinkedFilter: "解除筛选", mainRole: "主力", supportRole: "支援", mainLink: "主力队伍", supportLink: "支援队伍", legacyRole: "未设置角色（旧数据）", rosterMatch: "指定队伍成员", aboutLabel: "关于本站", aboutHeading: "概述与注意事项", socialLabel: "社交媒体", collapseIntro: "收起", expandIntro: "展开", creatorCredit: "制作者展示", defaultIntro: "这里按70、80、90分别整理各角色的纹章。", teams: '队伍与预设代码', teamLink: '队伍列表', badges: '纹章列表', search: '搜索角色名', filter: '按属性筛选', unit: '件', noMatches: '没有符合条件的纹章', error: '无法加载纹章数据', unset: '未登记', title: '纹章列表 | 星塔旅人' },
    'zh-Hant': { clearLinkedFilter: "解除篩選", mainRole: "主力", supportRole: "支援", mainLink: "主力隊伍", supportLink: "支援隊伍", legacyRole: "未設定角色（舊資料）", rosterMatch: "指定隊伍成員", aboutLabel: "關於本站", aboutHeading: "概要與注意事項", socialLabel: "社群連結", collapseIntro: "收合", expandIntro: "展開", creatorCredit: "製作者展示", defaultIntro: "這裡按70、80、90分別整理各角色的紋章。", teams: '隊伍與預設代碼', teamLink: '隊伍列表', badges: '紋章列表', search: '搜尋角色名', filter: '依屬性篩選', unit: '件', noMatches: '沒有符合條件的紋章', error: '無法載入紋章資料', unset: '未登記', title: '紋章列表 | 星塔旅人' },
    ko: { clearLinkedFilter: "필터 해제", mainRole: "주력", supportRole: "지원", mainLink: "주력 파티", supportLink: "지원 파티", legacyRole: "역할 미설정 (이전 데이터)", rosterMatch: "편성 멤버 지정", aboutLabel: "사이트 안내", aboutHeading: "개요 및 주의사항", socialLabel: "소셜 미디어", collapseIntro: "접기", expandIntro: "펼치기", creatorCredit: "제작자 표시", defaultIntro: "캐릭터별 배지를 70, 80, 90으로 나누어 정리했습니다.", teams: '파티 및 프리셋 목록', teamLink: '파티 목록', badges: '배지 목록', search: '캐릭터 이름 검색', filter: '속성별 필터', unit: '건', noMatches: '검색 결과가 없습니다', error: '배지 데이터를 불러오지 못했습니다', unset: '미등록', title: '배지 목록 | 스텔라 소라' },
  };
  const defaultNotices = {
    "ja": {
      "intro": "個人的に目指す徽章の完成形を蓄積してるサイトです。\nあくまでも1ユーザが組んだだけのものなので、最適解という保証はありません。\nまぁそれなりに戦えるものにはなっていると思います。\n参考程度にお使いください。",
      "notice": "徽章の内容は予告なく変更する可能性があります。\n\n指名手配想定です。\n左から優先度が高い効果。\nグレーアウト効果は優先度低め。\n\n編成によってはそのままじゃ適用できないものもあるので\nプリセと合わせて使う場合には採用されている素質を確認しながらどうぞ。",
      "disclaimer": "※日本語以外はAI翻訳なので、間違ってるかもです。",
      "contact": "何かご意見・ご要望あればXまで。",
      "youtubeNotice": "Youtubeでは、指名手配のプレイ映像や\n巡遊者性能の簡単なまとめ動画などを投稿しています。\n具体的な記録や徽章についてはそっちで見れます。"
    },
    "en": {
      "intro": "This site is a collection of the ideal Emblem setups I'm personally aiming for.\nThey're setups I've put together as just one player, so I can't promise they're the best possible ones.\nStill, I think they hold up reasonably well in actual play.\nFeel free to use them as a reference.",
      "notice": "Emblem recommendations may change without prior notice.\n\nThese setups are intended for Wanted missions.\nEffects are listed in descending priority from left to right.\nGrayed-out effects are lower priority.\n\nSome recommendations may not work as-is with every team.\nWhen using them with presets, please check which talents are included in the build.",
      "disclaimer": "※ Everything other than the Japanese text is AI-translated, so there may be mistakes.",
      "contact": "If you have any feedback or requests, feel free to reach out on X.",
      "youtubeNotice": "On YouTube, I share Wanted Bounty gameplay\nand short videos summarizing Trekker performance.\nYou can see the specific Records and Emblems I use there."
    },
    "zh-Hans": {
      "intro": "这个网站主要用来整理我个人想要达成的纹章最终配置。\n这些搭配都只是我个人研究的，不一定是最优解。\n不过我觉得实战表现还算不错。\n大家可以拿来参考一下。",
      "notice": "纹章配置可能随时调整，恕不另行通知。\n\n这些配置以通缉任务为前提。\n效果从左到右按优先级由高到低排列。\n灰显的效果优先级较低。\n\n有些配置可能无法直接套用到所有编队。\n与预设搭配使用时，请注意确认编队中实际采用的天赋。",
      "disclaimer": "※ 除日语外，其他语言的内容均由 AI 翻译，可能会有不准确的地方。",
      "contact": "如果有任何意见或需求，欢迎来 X 上找我。",
      "youtubeNotice": "我会在 YouTube 上发布通缉任务的实战录像\n以及旅人性能的简要介绍等视频。\n具体的记录和纹章可以在那里查看。"
    },
    "zh-Hant": {
      "intro": "這個網站主要用來整理我個人想要達成的紋章最終配置。\n這些搭配都只是我個人研究的，不一定是最佳配置。\n不過我覺得實戰表現還算不錯。\n歡迎大家作為參考。",
      "notice": "紋章配置可能隨時調整，恕不另行通知。\n\n這些配置以通緝任務為前提。\n效果從左到右按優先級由高到低排列。\n灰顯的效果優先級較低。\n\n有些配置可能無法直接套用到所有編隊。\n與預設搭配使用時，請注意確認編隊中實際採用的天賦。",
      "disclaimer": "※ 除日文外，其他語言的內容均由 AI 翻譯，可能會有不準確的地方。",
      "contact": "如果有任何意見或需求，歡迎到 X 上找我。",
      "youtubeNotice": "我會在 YouTube 上發布通緝任務的實戰影片\n以及旅人性能的簡要介紹等影片。\n具體的紀錄和紋章可以在那裡查看。"
    },
    "ko": {
      "intro": "제가 개인적으로 목표로 하는 배지의 최종 구성을 모아 둔 사이트입니다.\n어디까지나 한 명의 유저가 직접 짠 구성이라 최적의 구성이라고 장담할 수는 없습니다.\n그래도 실전에서 어느 정도는 충분히 쓸 만하다고 생각합니다.\n가볍게 참고해 주세요.",
      "notice": "배지 구성은 사전 안내 없이 변경될 수 있습니다.\n\n지명수배 콘텐츠를 기준으로 한 구성입니다.\n왼쪽부터 우선순위가 높은 효과입니다.\n회색으로 표시된 효과는 우선순위가 낮습니다.\n\n편성에 따라 그대로 적용하기 어려운 구성도 있습니다.\n프리셋과 함께 사용할 때는 편성에 채용된 소질을 확인해 주세요.",
      "disclaimer": "※ 일본어를 제외한 내용은 AI로 번역했기 때문에 잘못된 부분이 있을 수 있습니다.",
      "contact": "의견이나 요청 사항이 있으시면 X로 편하게 연락해 주세요.",
      "youtubeNotice": "YouTube에는 지명수배 플레이 영상이나\n여행가 성능을 간단히 정리한 영상 등을 올리고 있습니다.\n구체적인 기록과 배지는 그쪽에서 확인하실 수 있습니다."
    }
  };
  const state = { characters: [], elements: [], badges: new Map(), notices: null, linkedRoster: null, element: '', lang: 'ja', ready: false, introCollapsed: false };
  const INTRO_STORAGE_KEY = 'stella-intro-collapsed';
  try { state.introCollapsed = localStorage.getItem(INTRO_STORAGE_KEY) === 'true'; } catch {}
  const lowPriorityLabel = {ja:'優先度低め',en:'Lower priority','zh-Hans':'优先级较低','zh-Hant':'優先級較低',ko:'낮은 우선순위'};
  const t = key => translations[state.lang][key];
  const displayName = character => character[nameLanguages[state.lang]] || character.name;
  function roleSection(record, role) {
    const section = node('section', 'badge-role-section');
    section.dataset.role = role;
    section.append(node('h3','badge-role-title', t(role === 'main' ? 'mainRole' : 'supportRole')));
    for (const level of levels) {
      const row = node('div', 'badge-level-row');
      const options = node('div', 'badge-options');
      const flags = lowFlags(record,level);
      const values = labels(record,level).map((value,index) => ({value,low:flags[index]})).filter(entry => entry.value.trim());
      options.append(...(values.length ? values.map(entry => {
        const option = node('span', 'badge-option' + (entry.low ? ' is-low-priority' : ''), entry.value);
        if (entry.low) {
          const status = lowPriorityLabel[state.lang];
          option.title = status;
          option.setAttribute('aria-label', entry.value + '（' + status + '）');
        }
        return option;
      }) : [node('span', 'badge-unset', '—')]));
      row.append(node('strong', 'badge-level', level + '：'), options);
      section.append(row);
    }
    if (record.note?.trim()) section.append(node('div', 'badge-note', record.note));
    return section;
  }
  function card(character, role, record) {
    const title = displayName(character);
    const article = node('article', 'badge-card');
    article.dataset.element = character.element || '';
    article.dataset.character = character.name;
    article.dataset.role = role;
    const portrait = node('div', 'badge-portrait');
    const photo = node('div', 'badge-photo');
    photo.dataset.singleRole = 'true';
    photo.append(image(character));
    const label = t(role === 'main' ? 'mainLink' : 'supportLink');
    const teamLink = node('a', 'badge-team-link', label);
    teamLink.href = './index.html?character=' + encodeURIComponent(character.name) + '&role=' + role;
    teamLink.dataset.analyticsCharacter = character.name;
    teamLink.dataset.analyticsElement = character.element || '';
    teamLink.dataset.role = role;
    teamLink.setAttribute('aria-label', title + '：' + label);
    photo.append(teamLink);
    portrait.append(photo, node('h2', '', title));
    const content = node('div', 'badge-content');
    content.append(roleSection(record, role));
    article.append(portrait, content);
    return article;
  }
  function render() {
    if (!state.ready) return;
    // A card represents exactly one registered character/role combination.
    // Linked rosters continue to use the original exact name and role constraints.
    const candidates = state.linkedRoster
      ? state.linkedRoster.filter(entry => !state.element || entry.character.element === state.element)
      : state.characters.filter(character => matches(character, $('search-input').value, state.element))
          .flatMap(character => roles.map(role => ({character,role})));
    const results = candidates.map(entry => ({
      ...entry, record: state.badges.get(badgeKey(entry.character.name,entry.role))
    })).filter(entry => hasEffects(entry.record));
    $('badge-list').replaceChildren(...results.map(entry => card(entry.character,entry.role,entry.record)));
    $('count').textContent = results.length;
    $('empty-state').hidden = results.length !== 0;
    $('linked-roster').hidden = !state.linkedRoster;
    $('linked-roster').textContent = state.linkedRoster ? t('rosterMatch') : '';
    $('linked-filter-controls').hidden = !state.linkedRoster;
    $('clear-linked-filter').textContent = t('clearLinkedFilter');
  }
  function syncRosterSearch() {
    if (state.linkedRoster) $('search-input').value = state.linkedRoster.map(entry => displayName(entry.character)).join(' ');
  }
  function readRoster() {
    if (!window.location?.search) return;
    const params = new URLSearchParams(window.location.search);
    const main = params.get('main'), support = params.getAll('support');
    const names = [main, ...support];
    if (!main || support.length !== 2 || new Set(names).size !== 3) return;
    const characters = names.map(name => state.characters.find(character => character.name === name));
    if (characters.some(character => !character)) return;
    state.linkedRoster = characters.map((character,index) => ({character,role:index === 0 ? 'main' : 'support'}));
    syncRosterSearch();
  }
  function filters() {
    $('element-filter').setAttribute('aria-label', t('filter'));
    palette($('element-filter'), state.elements, state.element, state.lang, 'element-filter-button', id => {
      const previous = state.element;
      state.element = id;
      window.StellaAnalytics?.track('filter_select', { element: id || previous, filter_action: id ? 'select' : 'clear', language: state.lang });
      filters(); render();
    });
  }
  function syncIntro() {
    $('intro-body').hidden = state.introCollapsed;
    $('creator-space').hidden = state.introCollapsed;
    $('intro-toggle').setAttribute('aria-expanded', String(!state.introCollapsed));
    $('intro-toggle-label').textContent = t(state.introCollapsed ? 'expandIntro' : 'collapseIntro');
    document.querySelectorAll('[data-badge-notice]').forEach(value => {
      const field = value.dataset.badgeNotice;
      const custom = state.notices?.[state.lang]?.[field];
      const text = typeof custom === 'string' ? custom : (defaultNotices[state.lang]?.[field] || '');
      // Match the preset page: separate paragraphs use the shared intro-text
      // spacing, while single newlines within each paragraph remain intact.
      if (field === 'notice') {
        value.replaceChildren(...text.split(/\r?\n\s*\r?\n/).filter(part => part.trim())
          .map(part => node('p', 'intro-code-notice', part)));
      } else value.textContent = text;
      value.hidden = !text.trim();
    });
  }
  $('intro-toggle').addEventListener('click', () => {
    state.introCollapsed = !state.introCollapsed;
    try { localStorage.setItem(INTRO_STORAGE_KEY, String(state.introCollapsed)); } catch {}
    syncIntro();
  });
  window.addEventListener?.('storage', event => {
    if (event.key === INTRO_STORAGE_KEY) {
      state.introCollapsed = event.newValue === 'true';
      syncIntro();
    }
  });
  function setLanguage(lang) {
    state.lang = Object.hasOwn(translations, lang) ? lang : 'ja';
    document.documentElement.lang = state.lang;
    document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(value => { value.textContent = t(value.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(value => value.setAttribute('aria-label', t(value.dataset.i18nAria)));
    syncIntro();
    $('badge-list').setAttribute('aria-label', t('badges'));
    $('search-input').placeholder = t('search');
    syncRosterSearch();
    document.querySelectorAll('[data-lang]').forEach(button => {
      const active = button.dataset.lang === state.lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('stella-language', state.lang); } catch {}
    filters(); render();
  }
  async function load(path) {
    const response = await fetch('./data/' + path, { cache: 'no-store' });
    if (!response.ok) throw new Error(path);
    const value = await response.json();
    if (!Array.isArray(value)) throw new Error(path);
    return value;
  }
  function clearLinkedFilter() {
    if (!state.linkedRoster) return;
    state.linkedRoster = null;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('main');
      url.searchParams.delete('support');
      window.history.replaceState(window.history.state, '', url);
    } catch {}
  }
  $('search-input').addEventListener('input', () => {
    clearLinkedFilter();
    render();
  });
  $('clear-linked-filter').addEventListener('click', () => {
    if (!state.linkedRoster) return;
    clearLinkedFilter();
    $('search-input').value = '';
    render();
    $('search-input').focus?.({ preventScroll: true });
  });
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  let preferred = 'ja';
  try { preferred = localStorage.getItem('stella-language') || 'ja'; } catch {}
  setLanguage(preferred);
  fetch('./data/badge-notices.json', { cache: 'no-store' })
    .then(response => { if (!response.ok) throw new Error('badge-notices.json'); return response.json(); })
    .then(value => { if (value && typeof value === 'object' && !Array.isArray(value)) state.notices = value; syncIntro(); })
    .catch(error => console.warn('Using built-in badge notices:', error));
  Promise.all([load('characters.json'), load('elements.json'), load('badges.json')]).then(([characters, elements, badges]) => {
    state.characters = characters; state.elements = elements;
    state.badges = badgeMap(badges);
    readRoster();
    state.ready = true; filters(); render();
  }).catch(error => { console.error(error); $('error-state').hidden = false; });
})();
