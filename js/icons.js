/**
 * Единый набор монохромных линейных inline-SVG иконок для Kitch Guest Menu.
 * Унифицированный контур: 1.5px, stroke="currentColor", aria-hidden="true".
 */

export const ICONS = {
  // Категории (8)
  cocktails:
    '<path d="M5 4h14l-7 8.5L5 4Z"/><path d="M12 12.5V20"/><path d="M8.5 20h7"/><path d="M7.8 7.5h8.4"/><path d="M15.5 2.5 13 6"/>',
  tinctures:
    '<path d="M7 4h10l-1.3 15.2a1.5 1.5 0 0 1-1.5 1.3H9.8a1.5 1.5 0 0 1-1.5-1.3L7 4Z"/><path d="M7.8 11.5h8.4"/>',
  beer:
    '<path d="M6 9.5V19a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9.5"/><path d="M17 11h2a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-2"/><path d="M5.5 9.5A2.5 2.5 0 0 1 7.2 5a3.2 3.2 0 0 1 6.1-.4A2.6 2.6 0 0 1 17.5 7a2.3 2.3 0 0 1 0 2.5Z"/><path d="M9.5 12.5v5"/><path d="M13.5 12.5v5"/>',
  wine:
    '<path d="M8 3h8l.6 5.2a4.6 4.6 0 1 1-9.2 0L8 3Z"/><path d="M12 13v7"/><path d="M8.5 20h7"/><path d="M7.6 8.5h8.8"/>',
  spirits:
    '<path d="M6.5 8h11l-1 11.5a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5L6.5 8Z"/><path d="M7.2 13h9.6"/><rect x="9" y="14.5" width="3.2" height="3.2" rx="0.6" transform="rotate(-12 10.6 16.1)"/><path d="M14 8 16.5 3.5l2 .5"/>',
  non_alc:
    '<path d="M7.5 7h9l-1.2 12.6a1.5 1.5 0 0 1-1.5 1.4h-3.6a1.5 1.5 0 0 1-1.5-1.4L7.5 7Z"/><path d="M12.5 7 14 2.5h3"/><path d="M8.2 12h7.6"/><path d="M5.5 7a2.5 2.5 0 1 1 3.5-2.3"/>',
  hot:
    '<path d="M5 10h11v4.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5V10Z"/><path d="M16 11h1.8a2.2 2.2 0 0 1 0 4.4H16"/><path d="M4 21h13"/><path d="M8 6.5c0-1.1.8-1.4.8-2.5"/><path d="M11 6.5c0-1.1.8-1.4.8-2.5"/><path d="M14 6.5c0-1.1.8-1.4.8-2.5"/>',
  all:
    '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',

  // UI и фильтры
  search:
    '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.2 4.2"/>',
  close:
    '<path d="M6 6 18 18"/><path d="M18 6 6 18"/>',
  flame:
    '<path d="M12.2 3.2c.4 2.8-1.3 4.4-2.4 5.7-1.2 1.4-2.3 2.7-2.3 5.1a4.5 4.5 0 0 0 9 0c0-3.2-1.8-5.7-4.3-10.8Z"/><path d="M12 18.5a2 2 0 0 1-2-2c0-1.3 1-2.2 2-3.5 1 1.3 2 2.2 2 3.5a2 2 0 0 1-2 2Z"/>',
  star:
    '<path d="m12 3.5 2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.6-5 2.6 1-5.6-4.1-4 5.6-.8L12 3.5Z"/>',
  spark:
    '<path d="m12 3 1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3Z"/><path d="M18.5 16v3"/><path d="M17 17.5h3"/>',
  award:
    '<circle cx="12" cy="9" r="5.5"/><path d="m8.8 13.7-1.3 6.8L12 18l4.5 2.5-1.3-6.8"/>',
  bolt:
    '<path d="M13.2 2.8 5.8 13h5.4l-.8 8.2L18.2 11h-5.4l.4-8.2Z"/>',
  heart:
    '<path d="M12 19.6s-6.8-4.3-8.4-8.2a4.8 4.8 0 0 1 8.4-4.2 4.8 4.8 0 0 1 8.4 4.2c-1.6 3.9-8.4 8.2-8.4 8.2Z"/>',
  droplet:
    '<path d="M12 3.5C9.2 7.2 6.5 10.7 6.5 14a5.5 5.5 0 1 0 11 0c0-3.3-2.7-6.8-5.5-10.5Z"/><path d="M9.8 14.5a2.3 2.3 0 0 0 2.2 2.3"/>',
  users:
    '<circle cx="9.2" cy="8.5" r="3.2"/><path d="M3.8 19a5.4 5.4 0 0 1 10.8 0"/><circle cx="16.8" cy="9.5" r="2.4"/><path d="M16.2 13.6a4.2 4.2 0 0 1 4 5.4"/>',
  leaf:
    '<path d="M19.5 4.5C12.5 4.5 6.5 8 5.5 16.5c4.5 1.5 11 .5 13-5.5 1-3 1-5 1-6.5Z"/><path d="M5.5 19.5c2-3.5 5.2-6.4 9.5-8.5"/>',
  cart:
    '<path d="M3.5 5h2.2l2.1 10.2a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L20.5 8H6.6"/><circle cx="10" cy="19.5" r="1.2"/><circle cx="17.2" cy="19.5" r="1.2"/>',
  chevronRight:
    '<path d="m9 6 6 6-6 6"/>',
  plus:
    '<path d="M12 5v14"/><path d="M5 12h14"/>',
  minus:
    '<path d="M5 12h14"/>',
  rotate:
    '<path d="M20 12a8 8 0 1 1-2.3-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/>',
  trash:
    '<path d="M4.5 7h15"/><path d="M9.5 4h5"/><path d="M6.5 7l1 12.2a1.5 1.5 0 0 0 1.5 1.3h6a1.5 1.5 0 0 0 1.5-1.3L17.5 7"/><path d="M10 11v5.5"/><path d="M14 11v5.5"/>',
  check:
    '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrowLeft:
    '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>'
};

export function icon(name, size = 20, className = "") {
  const body = ICONS[name] || ICONS.all;
  const cls = className ? `icon ${className}` : "icon";
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}
