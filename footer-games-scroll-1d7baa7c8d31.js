
(() => {
  'use strict';
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://blackheadgames.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Blackhead Games</a><a href=\"https://puzzletorture.org/\" target=\"_blank\" rel=\"noopener noreferrer\">Block Puzzle Torture</a><a href=\"https://colormatching.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Color Matching</a><a href=\"https://doomsdayquiz.games/\" target=\"_blank\" rel=\"noopener noreferrer\">Doomsday Quiz</a>";
  const recommendation = document.createElement('a');
  recommendation.href = 'https://problematicsubjectsgame.com/';
  recommendation.target = '_blank';
  recommendation.rel = 'noopener noreferrer';
  recommendation.textContent = 'Problematic Subjects (18+)';

  const sites = new Set(["aetheriaonline.online", "aion2tierlist.org", "animepixellegends.codes", "anomalouscoffeemachine3.com", "basketballduels.codes", "bestfriendsfordinner.online", "bloodmoney2.app", "choicervoicer.site", "cobb-can-move.net", "daggerfall.online", "digoutthevillage.xyz", "dressmakergamewiki.com", "dubround.com", "everylastgraingame.online", "extremedemongacha.games", "farflungnoillirk.com", "fortillion.app", "frankiesfunhouse.org", "gdkrillion.online", "grandcityautovigame.com", "homeiswhereheis.net", "huedle.xyz", "kabloom.cc", "kegillion.games", "killdemocracy.com", "minimusetools.com", "mp4togif.site", "noillirk.co", "odioelchocolate.games", "paintswirlgame.xyz", "penfight.org", "pokemonsurvivor.wiki", "sbtimbti.com", "screw.games", "survive-min.com", "suzysays.space", "tadc-dating-sim.com", "templeofthejackal.com", "the-false-sun.org", "toonstream.wiki", "wikirng.org", "wowforeverrotation.com", "xmasillion.com"]);
  const owner = 'data-footer-scroll-live';
  const hidden = 'data-footer-scroll-source';
  const selector = 'footer';
  const work = new WeakMap();
  const marvel = document.createElement('a');
  marvel.href = 'https://marvelillion.com/';
  marvel.target = '_blank';
  marvel.rel = 'noopener noreferrer';
  marvel.textContent = 'Marvel Krillion';
  const namePattern = /^(?:(?:more|other|related|recommended)\s+)?(?:games|juegos)\b|^play more\b|^más juegos\b/i;

  function hostname(anchor) {
    return anchor.hostname.toLowerCase().replace(/^www\./, '');
  }

  function isProjectLink(anchor) {
    return /^https?:$/.test(anchor.protocol) && hostname(anchor) !== location.hostname.replace(/^www\./, '') &&
      sites.has(hostname(anchor));
  }

  function label(menu) {
    return (menu.querySelector(':scope > summary')?.textContent || '').replace(/^[\s▸▾▶▼►]+/u, '').trim();
  }

  function originalLinks(footer, menus) {
    const links = [...footer.querySelectorAll('a[href]')].filter(anchor =>
      !anchor.closest('[' + owner + ']') &&
      (menus.some(menu => menu.contains(anchor)) || isProjectLink(anchor))
    );
    if (!links.some(anchor => anchor.origin === marvel.origin && anchor.pathname === '/')) links.push(marvel);
    if (!links.some(a => a.href === recommendation.href)) links.push(recommendation);
    for (const item of additions.content.children) {
      if (!links.some(a => a.href === item.href)) links.push(item);
    }
    return links.filter(anchor => !anchor.getAttribute('href').startsWith('javascript:'));
  }

  function tagCopy(previous, fallback) {
    const node = document.createElement(previous?.localName || fallback);
    if (previous?.className) node.className = previous.className;
    if (previous?.getAttribute('style')) node.setAttribute('style', previous.getAttribute('style'));
    return node;
  }

  function makeMenu(previous, links, expanded) {
    const menu = tagCopy(previous, 'details');
    menu.setAttribute(owner, '');
    menu.classList.add('footer-games-scroll-menu');
    menu.open = expanded;
    const originalSummary = previous?.querySelector(':scope > summary');
    const summary = originalSummary?.cloneNode(true) || document.createElement('summary');
    summary.removeAttribute('id');
    const texts = document.createTreeWalker(summary, NodeFilter.SHOW_TEXT);
    let text = texts.nextNode();
    while (text && !/\b(?:More Games|Games|Juegos)\b/i.test(text.data)) text = texts.nextNode();
    if (text) {
      text.data = text.data.replace(/\b(?:More Games|Games|Juegos)\b/i, 'More Games').replace(/\s+(?:v|▾|▸)\s*$/, '');
    } else {
      summary.prepend(document.createTextNode('More Games'));
    }
    if (!summary.querySelector('svg, [aria-hidden="true"]')) {
      const icon = document.createElement('span');
      icon.className = 'footer-games-scroll-chevron';
      icon.setAttribute('aria-hidden', 'true');
      summary.append(icon);
    }
    const previousList = previous?.querySelector(':scope > ul, :scope > ol, :scope > nav, :scope > div');
    const list = tagCopy(previousList, 'div');
    list.classList.add('footer-games-scroll-list');
    if (list.localName === 'div') list.setAttribute('role', 'region');
    list.tabIndex = 0;
    list.setAttribute('aria-label', 'More Games links');
    const seen = new Set();
    for (const source of links) {
      const key = source.href;
      if (seen.has(key)) continue;
      seen.add(key);
      const link = source.cloneNode(true);
      for (const element of [link, ...link.querySelectorAll('*')]) {
        for (const name of element.getAttributeNames()) {
          if (name === 'id' || name.startsWith('on') || name === hidden) element.removeAttribute(name);
        }
      }
      if (list.matches('ul, ol')) {
        const item = document.createElement('li');
        item.append(link);
        list.append(item);
      } else {
        list.append(link);
      }
    }
    menu.append(summary, list);
    return menu;
  }

  function refresh(footer) {
    const previous = work.get(footer);
    const menus = [...footer.querySelectorAll('details')].filter(node =>
      !node.closest('[' + owner + ']') && namePattern.test(label(node))
    );
    const links = originalLinks(footer, menus);
    if (previous && previous.wrapper.isConnected && links.length === previous.links.length &&
        links.every((anchor, index) => anchor === previous.links[index] && anchor.href === previous.urls[index])) return;
    if (previous) {
      previous.wrapper.remove();
      for (const node of previous.hidden) node.removeAttribute(hidden);
      work.delete(footer);
    }
    if (!links.length) return;
    const anchor = menus[0] || links.find(node => node.isConnected) || footer.querySelector('nav a[href], .footer-grid > div:nth-child(2) a[href], a[href]');
    if (!anchor) return;
    const at = anchor.parentElement?.matches('li') && !menus.length ? anchor.parentElement : anchor;
    const menu = makeMenu(menus[0], links, previous?.menu.open || false);
    let wrapper = menu;
    if (at.parentElement?.matches('ul, ol')) {
      wrapper = document.createElement('li');
      wrapper.setAttribute(owner, '');
      wrapper.append(menu);
    }
    at.before(wrapper);
    const hiddenNodes = new Set(menus);
    for (const link of links) {
      if (!link.isConnected || menus.some(item => item.contains(link))) continue;
      const item = link.parentElement?.matches('li') && link.parentElement.children.length === 1 ? link.parentElement : link;
      hiddenNodes.add(item);
    }
    for (const element of hiddenNodes) element.setAttribute(hidden, '');
    work.set(footer, {wrapper, menu, links, urls: links.map(anchor => anchor.href), hidden: hiddenNodes});
  }

  function refreshAll() {
    queued = false;
    document.querySelectorAll(selector).forEach(refresh);
  }

  let queued = false;
  function schedule() {
    if (!queued) queued = true, requestAnimationFrame(refreshAll);
  }

  function start() {
    schedule();
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.target.closest?.(selector) || [...record.addedNodes, ...record.removedNodes].some(node =>
          node.nodeType === Node.ELEMENT_NODE && (node.matches(selector) || node.querySelector(selector))
        )) {
          schedule();
          break;
        }
      }
    });
    observer.observe(document.body, {childList: true, subtree: true});
  }

  start();
})();

;(() => {
  const additions = document.createElement('template');
  additions.innerHTML = "<a href=\"https://swingversegame.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Swingverse</a><a href=\"https://gymkrillion.online/\" target=\"_blank\" rel=\"noopener noreferrer\">Gym Krillion</a>";

  const apply = () => {
    for (const list of document.querySelectorAll('footer details.footer-games-scroll-menu .footer-games-scroll-list')) {
      for (const item of additions.content.children) {
        if (![...list.querySelectorAll('a')].some(a => a.href === item.href)) list.append(item.cloneNode(true));
      }
    }
  };
  apply();
  new MutationObserver(records => {
    if (records.some(r => r.target.closest?.('footer') || [...r.addedNodes].some(n => n.nodeType===1 && (n.matches('footer') || n.querySelector('footer'))))) apply();
  }).observe(document.body, {childList:true,subtree:true});
})();
