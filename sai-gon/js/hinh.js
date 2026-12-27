// Hình vẽ tay cho từng loại và các nút. Một kiểu nét duy nhất.
const h=(p,v="0 0 48 48")=>`<svg viewBox="${v}" aria-hidden="true">${p}</svg>`;
export const HINH={
  an:h('<path d="M5 23h38a19 17 0 0 1-12 16v3H17v-3A19 17 0 0 1 5 23Z"/><path class="n" d="M17 17c-3-4 3-6 0-11M25 17c-3-4 3-6 0-11"/><path class="n" d="m32 19 9-13"/>'),
  cafe:h('<path d="M11 15h26l-3 27H14Z"/><path d="M9 9h30v5H9z"/><path class="n" d="m26 9 4-7"/><path class="k" d="M15 24h18l-1 9H16Z"/>'),
  phim:h('<path d="M5 19h38v23H5z"/><path d="m5 17 36-9-1.600-5L4 12Z"/><path class="k" d="m20 25 10 5.500-10 5.500Z"/>'),
  choi:h('<circle class="n" cx="24" cy="21" r="16"/><path class="n" d="M24 5v32M8 21h32M12.700 9.700l22.600 22.600M35.300 9.700 12.700 32.300M24 21 14 44M24 21l10 23"/><g><circle cx="24" cy="5" r="4"/><circle cx="24" cy="37" r="4"/><circle cx="8" cy="21" r="4"/><circle cx="40" cy="21" r="4"/></g>'),
  gym:h('<rect x="10" y="11" width="8" height="26" rx="2"/><rect x="30" y="11" width="8" height="26" rx="2"/><rect x="3" y="17" width="5" height="14" rx="2"/><rect x="40" y="17" width="5" height="14" rx="2"/><path d="M18 21h12v6H18z"/>'),
  hoc:h('<path d="M4 6h27v20H17l-8 7v-7H4Z"/><path d="M34 16h10v20h-5v7l-8-7H19v-7l1-1h14Z"/><path class="k n2" d="M11 13h13M11 19h8"/>'),
};
export const NUT={
  lui:h('<path class="n" d="M15 5 8 12l7 7"/>',"0 0 24 24"),
  tim:h('<circle class="n" cx="11" cy="11" r="6.500"/><path class="n" d="m16 16 5 5"/>',"0 0 24 24"),
  den:h('<path d="M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2Z"/><path d="M9 19h6v2H9z"/>',"0 0 24 24"),
  luu:h('<path class="n" d="M6 3h12v18l-6-5-6 5Z"/>',"0 0 24 24"),
  dat:h('<path d="M6 3h12v18l-6-5-6 5Z"/>',"0 0 24 24"),
  gui:h('<path class="n" d="M12 15V3m-5 5 5-5 5 5M5 13v8h14v-8"/>',"0 0 24 24"),
  gan:h('<circle class="n" cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2.500"/><path class="n" d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',"0 0 24 24"),
  ds:h('<path class="n" d="M4 6h16M4 12h16M4 18h16"/>',"0 0 24 24"),
};
// Dấu hiệu: chữ đ (đi, đồng) nằm trong tấm vé
export const LOGO=`<svg class="dau" viewBox="0 0 100 100" aria-hidden="true"><path fill="#ffc61a" d="M18 8h64a8 8 0 0 1 8 8v26a8 8 0 0 0 0 16v26a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V58a8 8 0 0 0 0-16V16a8 8 0 0 1 8-8Z"/><path fill="#0d1340" d="M68.3 25.3V30.6Q68.3 31.1 68 31.4Q67.6 31.7 67.2 31.7H65.1Q64.7 31.7 64.7 32.1V79.2Q64.7 79.7 64.4 80Q64.1 80.3 63.6 80.3H53.4Q52.9 80.3 52.6 80Q52.3 79.7 52.3 79.2V77.8Q52.3 77.6 52.1 77.5Q52 77.5 51.8 77.7Q48.8 81 43.9 81Q37.9 81 34.8 77.1Q31.7 73.2 31.7 66.3V49.3Q31.7 42.2 34.9 38.4Q38 34.6 43.9 34.6Q45.8 34.6 47.9 35.3Q50 36.1 51.8 38Q52 38.2 52.1 38.1Q52.3 38.1 52.3 37.8V32.1Q52.3 31.7 51.9 31.7H44.3Q43.8 31.7 43.5 31.4Q43.2 31.1 43.2 30.6V25.3Q43.2 24.9 43.5 24.6Q43.8 24.3 44.3 24.3H51.9Q52.3 24.3 52.3 23.8V20.1Q52.3 19.6 52.6 19.3Q52.9 19 53.4 19H63.6Q64.1 19 64.4 19.3Q64.7 19.6 64.7 20.1V23.8Q64.7 24.3 65.1 24.3H67.2Q67.6 24.3 68 24.6Q68.3 24.9 68.3 25.3ZM52.3 66.6V49Q52.1 47.3 50.9 46.2Q49.8 45.2 48.2 45.2Q46.4 45.2 45.2 46.6Q44.1 48 44.1 50.2V65.4Q44.1 67.6 45.2 69Q46.4 70.4 48.2 70.4Q49.8 70.4 50.9 69.4Q52.1 68.3 52.3 66.6Z"/></svg>`;
export const TAB={
  nha:h('<path d="M12 3 3 11v10h6v-6h6v6h6V11Z"/>',"0 0 24 24"),
  so:h('<path class="n" d="M9 4H4v16h5zM20 4h-5v16h5zM12 2v20"/>',"0 0 24 24"),
  chon:h('<path d="M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4Z"/>',"0 0 24 24"),
};
