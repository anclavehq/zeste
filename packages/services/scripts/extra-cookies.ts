/**
 * Cookies set by a service but missing from its tarteaucitron list, so that they are purged when
 * consent is withdrawn. Found in a real browser or in the vendor script (December 2026).
 */
export const EXTRA_COOKIES: Record<string, string[]> = {
  clickdimensions: ['cusid'],
  collectchat: ['collect_chat_page_load'],
  etracker: ['_et_coid'],
  piximedia: ['pmsi', 'pmpam', 'pmpi'],
  purechat: ['purechatAuthv5', 'prodvtftwPID'],
  quantcast: ['__qca'],
  reddit: ['_rdt_uuid'],
  snapchat: ['_scid', '_scid_r'],
  tiktok: ['_ttp', '_tt_enable_cookie', 'ttcsid'],
  twitteruwt: ['_twclid', '_twsid', '_twpid'],
};
