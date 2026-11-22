/**
 * Client-side search and filtering for server-rendered lists (destinations, journeys, journal).
 *
 * Markup contract inside [data-filter-root]:
 *  - <form data-filter-form> with fields named after facets: radio groups, <select>s, and an input named "q"
 *  - items marked [data-filter-item], each carrying data-f-<facet>="token token" and data-search="lowercase text"
 *  - [data-filter-count] receives the result sentence (an aria-live region)
 *  - [data-filter-empty] is shown when nothing matches; [data-filter-reset] buttons clear everything
 *  - [data-filter-clear] links inside the empty state reset as well
 *  - [data-filter-mirror] elements carry the same tokens as items but are never hidden: they get
 *    [data-filtered-out] when they do not match (the overview map dims its pins this way)
 * The value "all" (or an empty string) means a facet is not filtering. State mirrors to the URL query string,
 * so filtered views can be linked to, and links such as /destinations?region=papua open pre-filtered.
 */

type State = Record<string, string>;

export function initFilters(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-filter-form]');
  const items = [...root.querySelectorAll<HTMLElement>('[data-filter-item]')];
  const mirrors = [...root.querySelectorAll<HTMLElement>('[data-filter-mirror]')];
  const count = root.querySelector<HTMLElement>('[data-filter-count]');
  const empty = root.querySelector<HTMLElement>('[data-filter-empty]');
  const noun = root.dataset.noun ?? 'result';
  const nounPlural = root.dataset.nounPlural ?? `${noun}s`;
  if (!form || items.length === 0) return;

  const facetNames = [...new Set([...form.elements].map((el) => (el as HTMLInputElement).name).filter((n) => n && n !== 'q'))];

  const read = (): State => {
    const data = new FormData(form);
    const state: State = {};
    for (const name of facetNames) state[name] = String(data.get(name) ?? 'all');
    state.q = String(data.get('q') ?? '').trim();
    return state;
  };

  const write = (state: State) => {
    for (const name of facetNames) {
      const value = state[name] || 'all';
      const fields = form.querySelectorAll<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`);
      fields.forEach((field) => {
        if (field instanceof HTMLInputElement && field.type === 'radio') field.checked = field.value === value;
        else field.value = [...(field as HTMLSelectElement).options].some((o) => o.value === value) ? value : 'all';
      });
    }
    const q = form.querySelector<HTMLInputElement>('[name="q"]');
    if (q) q.value = state.q ?? '';
  };

  const matches = (item: HTMLElement, state: State) => {
    for (const name of facetNames) {
      const want = state[name];
      if (!want || want === 'all') continue;
      const tokens = (item.dataset[`f${name[0].toUpperCase()}${name.slice(1)}`] ?? '').split(' ');
      if (!tokens.includes(want)) return false;
    }
    if (state.q) {
      const haystack = item.dataset.search ?? item.textContent?.toLowerCase() ?? '';
      return state.q
        .toLowerCase()
        .split(/\s+/)
        .every((term) => haystack.includes(term));
    }
    return true;
  };

  const apply = (state: State, { updateUrl = true } = {}) => {
    let visible = 0;
    for (const item of items) {
      const show = matches(item, state);
      item.hidden = !show;
      // Visible order drives the layout pattern, so the grid stays composed after filtering.
      if (show) item.dataset.slot = String(visible++);
      else delete item.dataset.slot;
    }
    for (const mirror of mirrors) mirror.toggleAttribute('data-filtered-out', !matches(mirror, state));
    root.dataset.results = String(visible);
    if (count) {
      const active = facetNames.some((n) => state[n] && state[n] !== 'all') || !!state.q;
      count.textContent = active
        ? `${visible} ${visible === 1 ? `${noun} matches` : `${nounPlural} match`} your filters`
        : `Showing all ${visible} ${visible === 1 ? noun : nounPlural}`;
    }
    if (empty) empty.hidden = visible !== 0;
    root.querySelectorAll<HTMLButtonElement>('[data-filter-reset]').forEach((b) => {
      b.disabled = !facetNames.some((n) => state[n] && state[n] !== 'all') && !state.q;
    });

    if (updateUrl) {
      const url = new URL(window.location.href);
      for (const name of [...facetNames, 'q']) {
        const v = state[name];
        if (v && v !== 'all') url.searchParams.set(name, v);
        else url.searchParams.delete(name);
      }
      history.replaceState(history.state, '', url);
    }
  };

  // Start from the query string.
  const params = new URLSearchParams(window.location.search);
  const initial: State = { q: params.get('q') ?? '' };
  for (const name of facetNames) initial[name] = params.get(name) ?? 'all';
  write(initial);
  apply(read(), { updateUrl: false });

  form.addEventListener('change', () => apply(read()));
  let typing: number | undefined;
  form.addEventListener('input', (e) => {
    if ((e.target as HTMLInputElement).name !== 'q') return;
    window.clearTimeout(typing);
    typing = window.setTimeout(() => apply(read()), 120);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    apply(read());
  });

  const reset = () => {
    const cleared: State = { q: '' };
    for (const name of facetNames) cleared[name] = 'all';
    write(cleared);
    apply(read());
  };
  root.querySelectorAll('[data-filter-reset], [data-filter-clear]').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.preventDefault();
      reset();
      form.querySelector<HTMLInputElement>('[name="q"]')?.focus();
    }),
  );

  // External controls (e.g. "Show in the grid" buttons) can set one facet and scroll to the list.
  document.querySelectorAll<HTMLElement>(`[data-filter-target="${root.id}"]`).forEach((el) =>
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const next = read();
      const { facet, value } = el.dataset;
      if (facet && value) next[facet] = value;
      write(next);
      apply(read());
      root.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      root.querySelector<HTMLElement>('[data-filter-count]')?.focus({ preventScroll: true });
    }),
  );
}
