/* KMBA CLUB 2026 V1222c — 活動設定唯一來源 */
(function (global) {
  'use strict';

  const TIMEZONE = 'Asia/Taipei';

  const MESSAGES = {
    noCurrentCampaign: '目前沒有可確認的最新活動資訊。如需協助，請聯繫您所屬區域的業務窗口。',
    needHuman: '如需協助，請聯繫您所屬區域的業務窗口。',
    historyNotFound: '目前查不到該月份已核准的活動資訊。如需協助，請聯繫您所屬區域的業務窗口。',
    pendingDetail: '如需協助，請聯繫您所屬區域的業務窗口。',
    storeLookupUnavailable: '如需查詢您的活動積分，請聯繫您所屬區域的業務窗口。',
    cyclePoints: '如需查詢您的活動積分，請聯繫您所屬區域的業務窗口。',
    cycleDraw: '11–12 月活動積分將統一彙整。下一次抽獎預計於 2027 年 1 月中旬舉行，確切日期以正式公告為準。',
    giftPickup: '商品卡由您所屬區域的業務窗口發放。',
    ticketHow: '抽獎券為虛擬券，依每月積分排名自動分配，不需另外領取。',
    ticketCount: '如需確認您的抽獎券張數，請聯繫您所屬區域的業務窗口。',
  };

  /**
   * 每期至少包含：活動月份、生效日、截止日、核准狀態、公告連結。
   * 只有 approvalStatus === 'approved' 且台灣時間落在有效期間內，才算當期。
   * 未核准的月份不得補寫新品、任務、分數、日期或獎項。
   */
  const PERIODS = [
    {
      id: '2026-08',
      year: 2026,
      month: 8,
      monthLabel: '8月',
      effectiveFrom: '2026-08-01T00:00:00+08:00',
      effectiveTo: '2026-08-31T23:59:59+08:00',
      approvalStatus: 'unapproved',
      announcementUrl: '',
      announcementLabel: '',
      product: null,
      tasks: null,
    },
    {
      id: '2026-09',
      year: 2026,
      month: 9,
      monthLabel: '9月',
      effectiveFrom: '2026-09-01T00:00:00+08:00',
      effectiveTo: '2026-09-30T23:59:59+08:00',
      approvalStatus: 'approved',
      announcementUrl: '',
      announcementLabel: '',
      product: {
        name: '德尼露・藍寶堅尼 8號',
        brand: 'Tonino Lamborghini',
        tagline: '義式超跑精神 × 頂級菸草工藝',
        specs: {
          price: 'NT$ 130',
          tar: '8mg',
          nicotine: '0.8mg',
          filter: '不沾唇濾嘴',
        },
        features: [
          '不沾唇濾嘴 — 乾淨品味・舒適體驗',
          '飽滿滑順口感 — 扎實擊喉感，入口滑順純淨，毫無辛辣刺激',
          '義式超跑美學 — 來自藍寶堅尼家族，品味生活的極致象徵',
          '嚴選頂級菸草 — 精選調配工藝，香氣飽滿純淨',
        ],
        images: [
          { src: 'assets/sept-product-features.png', alt: '9月新品特色介紹 — 德尼露・藍寶堅尼 8號' },
          { src: 'assets/sept-product-specs.png', alt: '9月新品規格 — 建議零售價 NT$130' },
        ],
      },
      tasks: {
        summary: '品牌隨堂測驗、新品陳列、客人推薦',
        items: [
          { name: '品牌隨堂測驗', detail: '完成即可獲得 100 分。' },
          { name: '新品陳列任務', detail: '完成德尼露・藍寶堅尼 8號新品陳列並上傳照片，審核通過 +100 分。' },
          { name: '客人推薦任務', detail: '向客人推薦本月活動新品並依規定上傳照片，審核通過 +100 分。' },
        ],
      },
    },
    {
      id: '2026-10',
      year: 2026,
      month: 10,
      monthLabel: '10月',
      effectiveFrom: '2026-10-01T00:00:00+08:00',
      effectiveTo: '2026-10-31T23:59:59+08:00',
      approvalStatus: 'unapproved',
      announcementUrl: './lucky/oct-results/',
      announcementLabel: '歷史公告｜10/15 中獎結果',
      product: null,
      tasks: null,
    },
    {
      id: '2026-11',
      year: 2026,
      month: 11,
      monthLabel: '11月',
      effectiveFrom: '2026-11-01T00:00:00+08:00',
      effectiveTo: '2026-11-30T23:59:59+08:00',
      approvalStatus: 'unapproved',
      announcementUrl: '',
      announcementLabel: '',
      product: null,
      tasks: null,
    },
    {
      id: '2026-12',
      year: 2026,
      month: 12,
      monthLabel: '12月',
      effectiveFrom: '2026-12-01T00:00:00+08:00',
      effectiveTo: '2026-12-31T23:59:59+08:00',
      approvalStatus: 'unapproved',
      announcementUrl: '',
      announcementLabel: '',
      product: null,
      tasks: null,
    },
  ];

  /**
   * 11–12 月積分累計與下一期抽獎。
   * 只把已確認欄位標成 approved；其餘保留欄位，對外不顯示、不沿用上一場資料。
   */
  const CURRENT_CYCLE = {
    id: '2026-11-12',
    approvalStatus: 'approved',
    theme: '11–12 月活動積分累計',
    scoringYear: 2026,
    scoringMonths: [11, 12],
    scoringMonthLabel: '11–12 月',
    scoringFrom: '2026-11-01T00:00:00+08:00',
    scoringTo: '2026-12-31T23:59:59+08:00',
    displayFrom: '2026-11-01T00:00:00+08:00',
    displayTo: '2027-01-31T23:59:59+08:00',
    raffleExpectedLabel: '2027 年 1 月中旬',
    officialCopy: '請點選快捷按鈕查看商品卡、抽獎券、積分、下次抽獎或人工協助。',
    raffleResultStatus: 'unapproved',
    storeLookup: {
      approvalStatus: 'unapproved',
      available: false,
    },
    fields: {
      monthlyScoringRules: { approvalStatus: 'unapproved', value: null, label: '各月計分規則' },
      scoringCutoff: { approvalStatus: 'unapproved', value: null, label: '計分截止時間' },
      crossMonthMerge: { approvalStatus: 'unapproved', value: null, label: '跨月合併方式' },
      ticketIssuance: { approvalStatus: 'unapproved', value: null, label: '核券方式' },
      raffleEligibility: { approvalStatus: 'unapproved', value: null, label: '抽獎資格' },
      prizes: { approvalStatus: 'unapproved', value: null, label: '獎項' },
      quotas: { approvalStatus: 'unapproved', value: null, label: '名額' },
      officialRaffleAt: { approvalStatus: 'unapproved', value: null, label: '正式抽獎時間' },
      announcementUrl: { approvalStatus: 'unapproved', value: null, label: '公告連結' },
    },
    shortcuts: [
      { id: 'cycle-gift', question: '商品卡怎麼領？', label: '商品卡怎麼領？', sub: '由所屬區域業務窗口發放', kind: 'cycle' },
      { id: 'cycle-tickets', question: '抽獎券怎麼拿？', label: '抽獎券怎麼拿？', sub: '虛擬券，不需另外領取', kind: 'cycle' },
      { id: 'cycle-ticket-count', question: '怎麼查我的抽獎券張數？', label: '怎麼查我的抽獎券張數？', sub: '請聯繫所屬區域業務窗口', kind: 'cycle' },
      { id: 'cycle-points', question: '我的積分怎麼查？', label: '我的積分怎麼查？', sub: '請聯繫所屬區域業務窗口', kind: 'cycle' },
      { id: 'cycle-draw', question: '下次什麼時候抽獎？', label: '下次什麼時候抽獎？', sub: '預計 2027 年 1 月中旬', kind: 'cycle' },
      { id: 'cycle-human', question: '需要人工協助', label: '需要人工協助', sub: '請聯繫所屬區域業務窗口', kind: 'cycle' },
    ],
  };

  const HISTORICAL_ANNOUNCEMENTS = [
    {
      id: '2026-10-15-draw',
      approvalStatus: 'approved',
      kind: 'historical',
      label: '歷史公告｜10/15 中獎結果',
      title: '10/15 中獎結果',
      url: './lucky/oct-results/',
      publishedAt: '2026-10-15T00:00:00+08:00',
    },
  ];

  const STANDING_RULES = {
    approvalStatus: 'approved',
    points: {
      quizComplete: 100,
      displayApproved: 100,
      customerApproved: 100,
      monthlyCap: 300,
    },
    raffleTickets: [
      { points: 100, tickets: 1 },
      { points: 200, tickets: 2 },
      { points: 300, tickets: 3 },
    ],
    giftCardTiers: [
      '第 1～20 名：500 元商品卡',
      '第 21～40 名：200 元商品卡',
      '第 41～100 名：100 元商品卡',
      '需當月完成至少 1 項任務才有排行資格。',
    ],
  };

  const MONTH_ALIASES = {
    1: ['1月', '一月'],
    2: ['2月', '二月'],
    3: ['3月', '三月'],
    4: ['4月', '四月'],
    5: ['5月', '五月'],
    6: ['6月', '六月'],
    7: ['7月', '七月'],
    8: ['8月', '八月'],
    9: ['9月', '九月'],
    10: ['10月', '十月'],
    11: ['11月', '十一月'],
    12: ['12月', '十二月'],
  };

  let nowOverride = null;
  let answerPeriod = null;

  function taipeiNow(date) {
    const source = date || nowOverride || new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(source);
    const map = {};
    parts.forEach(function (part) { map[part.type] = part.value; });
    return new Date(map.year + '-' + map.month + '-' + map.day + 'T' + map.hour + ':' + map.minute + ':' + map.second + '+08:00');
  }

  function setNowOverride(value) {
    nowOverride = value ? new Date(value) : null;
  }

  function isApproved(period) {
    return !!(period && period.approvalStatus === 'approved');
  }

  function isFieldApproved(field) {
    return !!(field && field.approvalStatus === 'approved' && field.value != null && field.value !== '');
  }

  function isInEffect(period, now) {
    if (!period) return false;
    const t = taipeiNow(now).getTime();
    return t >= new Date(period.effectiveFrom).getTime() && t <= new Date(period.effectiveTo).getTime();
  }

  function isCurrentlyValid(period, now) {
    return isApproved(period) && isInEffect(period, now);
  }

  function getPeriodByMonth(month, year) {
    const y = year || 2026;
    return PERIODS.find(function (period) {
      return period.month === Number(month) && period.year === y;
    }) || null;
  }

  function getCurrentPeriod(now) {
    return PERIODS.find(function (period) {
      return isCurrentlyValid(period, now);
    }) || null;
  }

  function getCurrentCycle(now) {
    if (!isApproved(CURRENT_CYCLE)) return null;
    if (CURRENT_CYCLE.raffleResultStatus === 'approved') return null;
    const t = taipeiNow(now).getTime();
    if (t < new Date(CURRENT_CYCLE.displayFrom).getTime()) return null;
    if (t > new Date(CURRENT_CYCLE.displayTo).getTime()) return null;
    return CURRENT_CYCLE;
  }

  function isCycleScoringActive(now) {
    const cycle = getCurrentCycle(now);
    if (!cycle) return false;
    const t = taipeiNow(now).getTime();
    return t >= new Date(cycle.scoringFrom).getTime() && t <= new Date(cycle.scoringTo).getTime();
  }

  function isCycleMonth(month) {
    return CURRENT_CYCLE.scoringMonths.indexOf(Number(month)) !== -1;
  }

  function isCycleQuery(query) {
    return /11\s*[–\-—至到~]\s*12\s*月|11月.{0,6}12月|12月.{0,6}11月|本期積分|活動積分累計/.test(String(query || ''));
  }

  function getApprovedHistoricalPeriod(month, year) {
    const period = getPeriodByMonth(month, year);
    if (!isApproved(period)) return null;
    if (isCurrentlyValid(period)) return null;
    return period;
  }

  function detectExplicitMonth(query) {
    const text = String(query || '');
    if (isCycleQuery(text)) return null;
    for (let month = 12; month >= 1; month--) {
      const aliases = MONTH_ALIASES[month];
      for (let i = 0; i < aliases.length; i++) {
        if (text.indexOf(aliases[i]) !== -1) return month;
      }
    }
    return null;
  }

  function isCurrentLanguage(query) {
    return /這個月|这个月|本月|目前|最新|現在|现在|當月|当月/.test(String(query || ''));
  }

  function isCurrentCampaignQuestion(query) {
    const text = String(query || '');
    if (detectExplicitMonth(text) && !isCurrentLanguage(text)) return false;
    return /新品|任務|奖項|獎項|抽獎怎麼玩|雙月抽獎|本月活動|最新活動|目前活動/.test(text)
      && (/這個月|这个月|本月|目前|最新|現在|现在|當月|当月|新品是什麼|新品是什么|有哪些任務|有哪些任务/.test(text)
        || /新品是什麼|新品介紹|新品介绍|雙月抽獎怎麼玩|抽獎怎麼玩/.test(text));
  }

  function isStoreLookupQuestion(query) {
    return /如何確認店家積分|怎麼確認店家積分|店家積分怎麼查|如何查詢店家積分|怎麼查店家積分|如何確認積分|怎麼確認積分|我的積分怎麼查|積分怎麼查|怎麼查.*積分|查詢.*積分/.test(String(query || ''));
  }

  function isHumanAssistQuestion(query) {
    return /需要人工協助|人工協助|找真人|轉接客服|聯繫業務|聯絡業務/.test(String(query || ''));
  }

  function isStoreSpecificQuestion(query) {
    const text = String(query || '');
    if (isStoreLookupQuestion(text)) return false;
    if (/怎麼算|如何計算|怎麼拿|如何拿|怎麼取得|如何取得|怎麼領|怎麼查|怎麼確認/.test(text)) return false;
    return /我的積分|我有幾分|我幾分|我有幾張|我有幾張券|我的抽獎券|我幾張券|我排第|我們店|我的店|店家積分|審核過了|審核結果|有沒有通過|獎勵發了|商品卡發了|何時發放給我|我中獎了嗎|我們有沒有中|抽獎資格|有沒有資格/.test(text);
  }

  function isHistoricalAnnouncementQuery(query) {
    const text = String(query || '');
    const explicitDate = /10\s*[\/\-月]\s*15|10月15/.test(text);
    const explicitHistory = /歷史公告|歷史結果|歷史抽獎/.test(text);
    return explicitDate || explicitHistory;
  }

  function setAnswerPeriod(period) {
    answerPeriod = period || null;
  }

  function getAnswerPeriod() {
    return answerPeriod || getCurrentPeriod();
  }

  function getAnswerProductName() {
    const period = getAnswerPeriod();
    return (period && period.product && period.product.name) || '當月新品';
  }

  function historicalPrefix(period) {
    return '【歷史資訊｜' + period.monthLabel + '】';
  }

  function isCampaignShortcutQuestion(query) {
    return /新品是什麼|新品介紹|這個月有哪些任務|本月任務|雙月抽獎獎項|什麼時候抽獎|抽獎獎項/.test(String(query || ''));
  }

  function filterVisibleQuestions(questions, now) {
    const cycle = getCurrentCycle(now);
    if (cycle) {
      const allowed = cycle.shortcuts.map(function (item) { return item.question; });
      return (questions || []).filter(function (question) {
        return allowed.indexOf(question) !== -1;
      });
    }
    const current = getCurrentPeriod(now);
    return (questions || []).filter(function (question) {
      if (!isCampaignShortcutQuestion(question)) return true;
      if (/雙月抽獎獎項|什麼時候抽獎|抽獎獎項/.test(question)) return false;
      if (/新品/.test(question)) return !!(current && current.product);
      if (/任務/.test(question)) return !!(current && current.tasks);
      return !!current;
    });
  }

  function pendingFieldLabels() {
    return Object.keys(CURRENT_CYCLE.fields).filter(function (key) {
      return !isFieldApproved(CURRENT_CYCLE.fields[key]);
    }).map(function (key) {
      return CURRENT_CYCLE.fields[key].label;
    });
  }

  function cycleShortcutQuestions() {
    return CURRENT_CYCLE.shortcuts.map(function (item) { return item.question; });
  }

  function cycleStatusLine(now) {
    if (isCycleScoringActive(now)) return '目前仍在 2026 年 11–12 月積分計算期間。';
    return '2026 年 11–12 月任務已結束，積分將統一彙整；下次抽獎預告仍有效。';
  }

  function getCycleAnswer(kind, now) {
    const cycle = getCurrentCycle(now);
    if (!cycle) return null;
    const suggestions = cycleShortcutQuestions();
    if (kind === 'overview' || kind === 'tasks' || kind === 'january') {
      return {
        conclusion: cycle.officialCopy,
        details: [],
        suggestions: suggestions,
      };
    }
    if (kind === 'gift') {
      return {
        conclusion: MESSAGES.giftPickup,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '商品卡怎麼領？'; }),
      };
    }
    if (kind === 'tickets') {
      return {
        conclusion: MESSAGES.ticketHow,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '抽獎券怎麼拿？'; }),
      };
    }
    if (kind === 'ticketCount') {
      return {
        conclusion: MESSAGES.ticketCount,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '怎麼查我的抽獎券張數？'; }),
      };
    }
    if (kind === 'points' || kind === 'store') {
      return {
        conclusion: MESSAGES.cyclePoints,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '我的積分怎麼查？'; }),
      };
    }
    if (kind === 'draw') {
      return {
        conclusion: MESSAGES.cycleDraw,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '下次什麼時候抽獎？'; }),
      };
    }
    if (kind === 'human' || kind === 'pending') {
      return {
        conclusion: MESSAGES.needHuman,
        details: [],
        suggestions: suggestions.filter(function (item) { return item !== '需要人工協助'; }),
      };
    }
    return null;
  }

  function classifyCycleQuestion(query) {
    const text = String(query || '');
    if (isHumanAssistQuestion(text)) return 'human';
    if (/抽獎券張數|怎麼查.*抽獎券|查.*抽獎券張數|幾張抽獎券|我有幾張券|我的抽獎券|我幾張券|100\s*分.*張|200\s*分.*張|300\s*分.*張/.test(text)) return 'ticketCount';
    if (/抽獎券怎麼拿|抽獎券如何|怎麼拿抽獎券|怎麼取得抽獎券|抽獎券怎麼取得|抽獎券規則|虛擬券|核券/.test(text)) return 'tickets';
    if (/商品卡怎麼領|商品卡怎麼拿|怎麼領商品卡|怎麼拿商品卡|商品卡.*發放|商品卡.*領取|禮券怎麼/.test(text)) return 'gift';
    if (isStoreLookupQuestion(text)) return 'points';
    if (/(^|[^0-9])1\s*月|一月/.test(text) && /任務|新品|進行中|積分怎麼|有哪些活動/.test(text) && !/抽獎|開獎|中旬/.test(text)) {
      return 'january';
    }
    if (/下次什麼時候抽獎|下一次什麼時候抽獎|什麼時候抽獎|何時抽獎|抽獎時間|開獎時間|下一期抽獎|最新抽獎|抽獎是哪天|哪天抽獎|1\s*月中旬|一月中旬/.test(text)) {
      return 'draw';
    }
    if (/獎項|獎品|名額|抽獎資格|商品卡級距|第\s*\d+|500\s*元|200\s*元商品卡|100\s*元商品卡/.test(text)) return 'pending';
    if (isCycleQuery(text) || /積分進度|積分怎麼算|積分如何|怎麼算積分|積分計算|我的積分/.test(text)) return 'points';
    if (/這個月有哪些任務|本月任務|這個月任務/.test(text)) return 'tasks';
    if (/最新活動|目前活動|本月活動|當月活動|新品是什麼|9\s*月新品|九月新品/.test(text)) return 'overview';
    return null;
  }

  function getHomepageModel(now) {
    const cycle = getCurrentCycle(now);
    const current = getCurrentPeriod(now);
    const historicalAnnouncements = HISTORICAL_ANNOUNCEMENTS.filter(function (item) {
      return item.approvalStatus === 'approved' && item.kind === 'historical';
    });

    if (cycle) {
      return {
        themeTitle: cycle.theme,
        versionLabel: cycle.theme,
        welcomeLines: [
          '請點選快捷按鈕查看商品卡、抽獎券、積分、下次抽獎或人工協助。',
          '歷史中獎結果請見頁面下方「歷史公告」。',
        ],
        shortcuts: cycle.shortcuts.slice(),
        welcomeShortcuts: cycle.shortcuts.map(function (item) { return item.question; }),
        historicalAnnouncements: historicalAnnouncements,
        currentPeriod: current,
        currentCycle: cycle,
      };
    }

    const shortcuts = [
      { id: 'points', question: '我的積分怎麼算？', label: '我的積分怎麼算？', sub: '各任務 100 分 · 月上限 300 分', kind: 'standing' },
      { id: 'gift', question: '商品卡怎麼拿？', label: '商品卡怎麼拿？', sub: '依每月總積分排行 · 100～500 元', kind: 'standing' },
      { id: 'tickets', question: '抽獎券怎麼拿？', label: '抽獎券怎麼拿？', sub: '100／200／300 分', kind: 'standing' },
    ];
    const welcomeShortcuts = ['我的積分怎麼算？', '商品卡怎麼拿？', '抽獎券怎麼拿？'];
    if (current && current.product) {
      welcomeShortcuts.push('新品是什麼？');
      shortcuts.push({
        id: 'product',
        question: '新品是什麼？',
        label: current.monthLabel + '新品',
        sub: current.product.name,
        kind: 'campaign',
      });
    }
    if (current && current.tasks) {
      welcomeShortcuts.push('這個月有哪些任務？');
      shortcuts.push({
        id: 'tasks',
        question: '這個月有哪些任務？',
        label: current.monthLabel + '主要任務',
        sub: current.tasks.summary,
        kind: 'campaign',
      });
    }
    return {
      themeTitle: 'KMBA CLUB 活動小助手',
      versionLabel: current ? ('當期 ' + current.monthLabel) : '目前無已核准當期活動',
      welcomeLines: current
        ? [
            '歡迎使用 KMBA CLUB 活動小助手',
            '',
            '你可以直接提問，或點下方快捷按鈕：',
            '「我的積分怎麼算？」',
            '「商品卡怎麼拿？」',
            '「抽獎券怎麼拿？」',
            '',
            '若問題較模糊，我會再詢問你想了解的項目。',
          ]
        : [
            '歡迎使用 KMBA CLUB 活動小助手',
            '',
            '你可以直接提問，或點下方快捷按鈕。',
            '目前沒有可確認的最新活動資訊；一般規則仍可詢問積分、商品卡與抽獎券。',
            '如需協助，請聯繫您所屬區域的業務窗口。',
          ],
      shortcuts: shortcuts,
      welcomeShortcuts: welcomeShortcuts,
      historicalAnnouncements: historicalAnnouncements,
      currentPeriod: current,
      currentCycle: null,
    };
  }

  function missingApprovals() {
    const pending = pendingFieldLabels().map(function (label) {
      return '11–12 月活動「' + label + '」尚未核准';
    });
    return PERIODS.filter(function (period) {
      return period.approvalStatus !== 'approved';
    }).map(function (period) {
      return period.monthLabel + '單月新品／任務資料尚未核准';
    }).concat(pending).concat([
      '店家積分查詢功能尚未核准，目前不顯示個別店家分數',
      '北、中、南區域業務聯絡方式尚未核准，目前只顯示文字指引',
    ]);
  }

  global.KMBA_CAMPAIGN = {
    TIMEZONE: TIMEZONE,
    MESSAGES: MESSAGES,
    PERIODS: PERIODS,
    CURRENT_CYCLE: CURRENT_CYCLE,
    STANDING_RULES: STANDING_RULES,
    HISTORICAL_ANNOUNCEMENTS: HISTORICAL_ANNOUNCEMENTS,
    taipeiNow: taipeiNow,
    setNowOverride: setNowOverride,
    isApproved: isApproved,
    isFieldApproved: isFieldApproved,
    isInEffect: isInEffect,
    isCurrentlyValid: isCurrentlyValid,
    getPeriodByMonth: getPeriodByMonth,
    getCurrentPeriod: getCurrentPeriod,
    getCurrentCycle: getCurrentCycle,
    isCycleScoringActive: isCycleScoringActive,
    isCycleMonth: isCycleMonth,
    isCycleQuery: isCycleQuery,
    getApprovedHistoricalPeriod: getApprovedHistoricalPeriod,
    detectExplicitMonth: detectExplicitMonth,
    isCurrentLanguage: isCurrentLanguage,
    isCurrentCampaignQuestion: isCurrentCampaignQuestion,
    isStoreLookupQuestion: isStoreLookupQuestion,
    isHumanAssistQuestion: isHumanAssistQuestion,
    isStoreSpecificQuestion: isStoreSpecificQuestion,
    isHistoricalAnnouncementQuery: isHistoricalAnnouncementQuery,
    setAnswerPeriod: setAnswerPeriod,
    getAnswerPeriod: getAnswerPeriod,
    getAnswerProductName: getAnswerProductName,
    historicalPrefix: historicalPrefix,
    isCampaignShortcutQuestion: isCampaignShortcutQuestion,
    filterVisibleQuestions: filterVisibleQuestions,
    pendingFieldLabels: pendingFieldLabels,
    getCycleAnswer: getCycleAnswer,
    classifyCycleQuestion: classifyCycleQuestion,
    getHomepageModel: getHomepageModel,
    missingApprovals: missingApprovals,
  };
})(window);
