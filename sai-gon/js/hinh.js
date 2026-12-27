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
