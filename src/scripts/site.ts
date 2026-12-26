const revealSelector = '.hero-copy, .hero-art, .intro-band, .campaign-feature, .section-block, .page-hero, .content-grid, .skill-group, .skills-index-feature, .capability-item, .project-row, .article-card, .profile-row, .tool-group, .category-strip > a, .directory-group, .faq-list details, .contact-method, .contact-panel, .contact-panel-intro, .contact-form';
const revealItems = [...document.querySelectorAll<HTMLElement>(revealSelector)];
revealItems.forEach((item, index) => {
  item.setAttribute('data-reveal', '');
  item.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 75}ms`);
});
document.documentElement.classList.add('motion-ready');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const mobileNav = document.querySelector<HTMLElement>('#mobile-nav');
const menuButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]')];

function closeMenu() {
  if (!mobileNav) return;
  mobileNav.hidden = true;
  menuButtons.forEach((button) => {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation');
  });
}

menuButtons.forEach((button) => button.addEventListener('click', () => {
  if (!mobileNav) return;
  const open = button.getAttribute('aria-expanded') === 'true';
  mobileNav.hidden = open;
  button.setAttribute('aria-expanded', String(!open));
  button.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
}));
mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
window.matchMedia('(min-width: 980px)').addEventListener('change', closeMenu);

const dialog = document.querySelector<HTMLDialogElement>('[data-search-dialog]');
const searchInput = document.querySelector<HTMLInputElement>('[data-search-input]');
const searchResults = document.querySelector<HTMLUListElement>('[data-search-results]');
const searchHint = document.querySelector<HTMLElement>('[data-search-hint]');
const openSearch = () => {
  if (!dialog) return;
  dialog.showModal();
  window.setTimeout(() => searchInput?.focus(), 30);
};
document.querySelectorAll<HTMLButtonElement>('[data-search-open]').forEach((button) => button.addEventListener('click', openSearch));
document.querySelector<HTMLButtonElement>('[data-search-close]')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

if (searchInput && searchResults) {
  const items = [...searchResults.querySelectorAll<HTMLLIElement>('li')].map((li) => {
    const link = li.querySelector<HTMLAnchorElement>('a')!;
    const spans = link.querySelectorAll('span');
    return { href: link.href, category: spans[0]?.textContent ?? '', title: link.querySelector('strong')?.textContent ?? '', description: spans[1]?.textContent ?? '' };
  });
  const allItemsElement = document.querySelector<HTMLScriptElement>('#site-search-index');
  const allItems = allItemsElement ? JSON.parse(allItemsElement.textContent || '[]') as typeof items : items;
  const render = (query: string) => {
    const q = query.trim().toLowerCase();
    const matched = allItems.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q)).slice(0, 10);
    searchResults.replaceChildren();
    for (const item of matched) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      const category = document.createElement('span'); category.className = 'search-category'; category.textContent = item.category;
      const title = document.createElement('strong'); title.textContent = item.title;
      const desc = document.createElement('span'); desc.textContent = item.description;
      a.append(category, title, desc); li.append(a); searchResults.append(li);
    }
    if (searchHint) searchHint.textContent = matched.length ? `${matched.length} result${matched.length === 1 ? '' : 's'}${q ? ` for “${query.trim()}”` : ''}.` : 'No pages match that search.';
  };
  searchInput.addEventListener('input', () => render(searchInput.value));
  render('');
}

const profileCards = [...document.querySelectorAll<HTMLElement>('[data-profile-card]')];
if (profileCards.length) {
  const requestedCategory = new URLSearchParams(window.location.search).get('category') ?? 'all';
  let category = document.querySelector<HTMLButtonElement>(`[data-profile-filter="${CSS.escape(requestedCategory)}"]`) ? requestedCategory : 'all';
  const input = document.querySelector<HTMLInputElement>('[data-profile-search]');
  const empty = document.querySelector<HTMLElement>('[data-profile-empty]');
  const update = () => {
    const q = input?.value.trim().toLowerCase() ?? '';
    let shown = 0;
    profileCards.forEach((card) => {
      const visible = (category === 'all' || card.dataset.category === category) && (card.dataset.searchText ?? '').includes(q);
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  };
  input?.addEventListener('input', update);
  document.querySelectorAll<HTMLButtonElement>('[data-profile-filter]').forEach((button) => {
    const active = button.dataset.profileFilter === category; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active));
  });
  update();
  document.querySelectorAll<HTMLButtonElement>('[data-profile-filter]').forEach((button) => button.addEventListener('click', () => {
    category = button.dataset.profileFilter ?? 'all';
    document.querySelectorAll<HTMLButtonElement>('[data-profile-filter]').forEach((other) => {
      const active = other === button; other.classList.toggle('is-active', active); other.setAttribute('aria-pressed', String(active));
    });
    update();
  }));
}

const projectCards = [...document.querySelectorAll<HTMLElement>('[data-project-card]')];
document.querySelector<HTMLInputElement>('[data-project-search]')?.addEventListener('input', (event) => {
  const query = (event.currentTarget as HTMLInputElement).value.trim().toLowerCase();
  const empty = document.querySelector<HTMLElement>('[data-project-empty]');
  let shown = 0;
  projectCards.forEach((card) => { const visible = (card.dataset.searchText ?? '').includes(query); card.hidden = !visible; if (visible) shown++; });
  if (empty) empty.hidden = shown !== 0;
});

document.querySelector<HTMLButtonElement>('[data-copy-email]')?.addEventListener('click', async (event) => {
  const button = event.currentTarget as HTMLButtonElement;
  const email = button.dataset.copyEmail ?? '';
  const status = document.querySelector<HTMLElement>('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(email);
    if (status) status.textContent = 'Email address copied.';
  } catch {
    if (status) status.textContent = `Email address: ${email}`;
  }
});

document.querySelector<HTMLButtonElement>('[data-print-resume]')?.addEventListener('click', () => window.print());

document.querySelector<HTMLFormElement>('[data-contact-form]')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget as HTMLFormElement;
  const values = new FormData(form);
  const recipient = form.dataset.recipient ?? '';
  const name = String(values.get('name') ?? '').trim();
  const email = String(values.get('email') ?? '').trim();
  const subject = String(values.get('subject') ?? '').trim();
  const message = String(values.get('message') ?? '').trim();
  const body = [`Name: ${name}`, `Email: ${email}`, '', message].join('\n');
  window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
