(() => {
  const timers = new WeakMap<HTMLButtonElement, number>();

  async function writeClipboard(text: string) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch {
        // Fall back to a hidden textarea for older or restricted contexts.
      }
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    try {
      document.execCommand('copy');
    } finally {
      area.remove();
    }
  }

  function setCopyState(button: HTMLButtonElement, copied: boolean) {
    const label = button.querySelector<HTMLElement>('.copy-text');
    if (!label) return;
    if (!button.dataset.label) button.dataset.label = label.textContent ?? '';
    label.textContent = copied ? (button.dataset.copiedLabel ?? button.dataset.label) : button.dataset.label;
    button.classList.toggle('is-copied', copied);
  }

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('button');
    if (!button) return;

    let text: string | null = null;
    let kind = 'page';
    if (button.matches('[data-copy-output]')) {
      const id = button.dataset.copyOutput;
      text = id ? document.getElementById(id)?.textContent ?? null : null;
      kind = 'builder';
    } else if (button.matches('[data-copy-code]')) {
      const block = button.closest('.codeblock, .mini-code, .builder-output');
      text = block?.querySelector('code')?.textContent ?? null;
      kind = block?.closest('section[id]')?.id ?? 'page';
    }
    if (text === null) return;
    event.preventDefault();
    void writeClipboard(text).then(() => {
      setCopyState(button, true);
      const previous = timers.get(button);
      if (previous) window.clearTimeout(previous);
      timers.set(
        button,
        window.setTimeout(() => setCopyState(button, false), 1600),
      );
      window.dispatchEvent(new CustomEvent('skill:copy', { detail: { kind } }));
    });
  });

  // Interactive command builder on skill pages.
  const builder = document.querySelector<HTMLElement>('[data-builder]');
  if (builder) {
    const field = <T extends HTMLInputElement | HTMLSelectElement>(id: string) =>
      document.getElementById(id) as T | null;
    const target = field<HTMLInputElement>('b-target');
    const name = field<HTMLInputElement>('b-name');
    const group = field<HTMLInputElement>('b-group');
    const pkg = field<HTMLInputElement>('b-package');
    const java = field<HTMLSelectElement>('b-java');
    const modules = field<HTMLInputElement>('b-modules');
    const dryRun = field<HTMLInputElement>('b-dry');
    const output = document.getElementById('b-output');

    const update = () => {
      if (!output) return;
      const targetValue = target?.value.trim() || './order-hub';
      const nameValue = name?.value.trim() ?? '';
      const groupValue = group?.value.trim() || 'com.example';
      const pkgValue = pkg?.value.trim() ?? '';
      if (pkg) {
        const base = pkg.dataset.placeholder || '';
        const derived = groupValue + '.' + nameValue.toLowerCase().replaceAll('-', '');
        pkg.placeholder = nameValue ? `${base}: ${derived}` : base;
      }
      const quote = (value: string) => '"' + value.replaceAll('"', '\\"') + '"';
      let command = `python "springboot-monolith/scripts/create_project.py" ${quote(targetValue)}`;
      if (nameValue) command += ` --name ${quote(nameValue)}`;
      if (groupValue) command += ` --group ${quote(groupValue)}`;
      if (pkgValue) command += ` --package ${quote(pkgValue)}`;
      command += ` --java ${java?.value || '17'}`;
      const modulesValue = modules?.value.trim();
      if (modulesValue) command += ` --modules ${quote(modulesValue)}`;
      if (dryRun?.checked) command += ' --dry-run';
      output.textContent = command;
    };
    builder.addEventListener('input', update);
    builder.addEventListener('change', update);
    update();
  }

  // Lesson contents, scroll spy and language hash preservation.
  const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.contents a[href^="#"]'));
  if (tocLinks.length) {
    const contents = tocLinks[0].closest<HTMLDetailsElement>('details.contents');
    contents?.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('a')) contents.open = false;
    });
    const sections = tocLinks
      .map(link => document.getElementById(link.hash.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const language = document.querySelector<HTMLAnchorElement>('.language');
    const sync = () => {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 110) current = section;
      }
      tocLinks.forEach(link => link.classList.toggle('is-active', current !== undefined && link.hash === '#' + current.id));
      if (language && current) language.hash = current.id;
    };
    language?.addEventListener('click', sync);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }
})();
