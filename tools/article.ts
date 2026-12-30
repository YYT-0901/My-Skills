export function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');
}

export function inline(value: string) {
  return value
    .split(/(`[^`]+`)/g)
    .map(part => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      return escapeHtml(part)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    })
    .join('');
}

const svg = (body: string, size = 18) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const icons = {
  download: svg('<path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 19h16"/>'),
  copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', 15),
  globe: svg('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>', 17),
};

export function codeBlock(code: string, label: string, copyLabel: string, copiedLabel: string) {
  return `<div class="codeblock">
  <div class="codebar">
    <span class="code-label">${escapeHtml(label)}</span>
    <button class="copy-btn" type="button" data-copy-code data-copied-label="${escapeHtml(copiedLabel)}">${icons.copy}<span class="copy-text">${escapeHtml(copyLabel)}</span></button>
  </div>
  <pre><code>${escapeHtml(code)}</code></pre>
</div>`;
}

export function table(head: string[], rows: string[][]) {
  return `<div class="skill-table">
  <table>
    <thead><tr>${head.map(cell => `<th scope="col">${escapeHtml(cell)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>
</div>`;
}
