/**
 * Screenshots and logos for each portfolio project (generated; see public/work and public/clients).
 * shot: full-page desktop screenshot (1200px wide). mobile: phone screenshot.
 * concept: true when the live site was offline at capture time and the image is a designed preview;
 * replace it with a real screenshot (same file name) when the site is back.
 * tone: "dark" when the logo is light-coloured and needs a dark tile.
 */
export type WorkMedia = {
  shot: string; w: number; h: number;
  mobile?: string; mw?: number; mh?: number;
  logo?: string; lw?: number; lh?: number; tone?: "light" | "dark";
  concept?: boolean;
};

export const workMedia: Record<string, WorkMedia> = {
  "digisigns": {"shot": "/work/digisigns.webp", "w": 1200, "h": 3750, "mobile": "/work/digisigns-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/digisigns-v2.webp", "lw": 399, "lh": 82, "tone": "light"},
  "digiqueue": {"shot": "/work/digiqueue.webp", "w": 1200, "h": 3750, "mobile": "/work/digiqueue-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/digiqueue-v2.webp", "lw": 400, "lh": 80, "tone": "light"},
  "black-kite": {"shot": "/work/black-kite.webp", "w": 1200, "h": 3750, "mobile": "/work/black-kite-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/black-kite-v2.webp", "lw": 338, "lh": 120, "tone": "light"},
  "techsnitch": {"shot": "/work/techsnitch.webp", "w": 1200, "h": 3750, "mobile": "/work/techsnitch-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/techsnitch-v2.webp", "lw": 119, "lh": 55, "tone": "light"},
  "intra-it": {"shot": "/work/intra-it.webp", "w": 1200, "h": 3750, "mobile": "/work/intra-it-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/intra-it-v2.webp", "lw": 171, "lh": 120, "tone": "light"},
  "sarayuweaves": {"shot": "/work/sarayuweaves.webp", "w": 1200, "h": 3750, "mobile": "/work/sarayuweaves-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/sarayuweaves-v2.webp", "lw": 158, "lh": 117, "tone": "light"},
  "dharaa-by-smriti": {"shot": "/work/dharaa-by-smriti.webp", "w": 1200, "h": 3750, "mobile": "/work/dharaa-by-smriti-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/dharaa-by-smriti-v2.webp", "lw": 129, "lh": 56, "tone": "light"},
  "kalamkari": {"shot": "/work/kalamkari.webp", "w": 1200, "h": 2948, "mobile": "/work/kalamkari-mobile.webp", "mw": 585, "mh": 1266},
  "aadvik-crystals": {"shot": "/work/aadvik-crystals.webp", "w": 1200, "h": 3750, "mobile": "/work/aadvik-crystals-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/aadvik-crystals-v2.webp", "lw": 165, "lh": 110, "tone": "light"},
  "tripod-global": {"shot": "/work/tripod-global.webp", "w": 1200, "h": 3750, "mobile": "/work/tripod-global-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/tripod-global-v2.webp", "lw": 400, "lh": 86, "tone": "light"},
  "toqri": {"shot": "/work/toqri.webp", "w": 1200, "h": 3750, "mobile": "/work/toqri-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/toqri-v2.webp", "lw": 400, "lh": 109, "tone": "light"},
  "sanctuaire-exotique": {"shot": "/work/sanctuaire-exotique.webp", "w": 1200, "h": 3750, "mobile": "/work/sanctuaire-exotique-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/sanctuaire-exotique-v2.webp", "lw": 241, "lh": 114, "tone": "light"},
  "meed-metals": {"shot": "/work/meed-metals.webp", "w": 1200, "h": 3750, "mobile": "/work/meed-metals-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/meed-metals-v2.webp", "lw": 285, "lh": 119, "tone": "light"},
  "thehomes": {"shot": "/work/thehomes.webp", "w": 1200, "h": 3670, "mobile": "/work/thehomes-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/thehomes-v2.webp", "lw": 301, "lh": 63, "tone": "light"},
  "epitome-realtors": {"shot": "/work/epitome-realtors.webp", "w": 1200, "h": 3750, "mobile": "/work/epitome-realtors-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/epitome-realtors-v2.webp", "lw": 388, "lh": 118, "tone": "light"},
  "birla-fertility": {"shot": "/work/birla-fertility.webp", "w": 1200, "h": 3750, "mobile": "/work/birla-fertility-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/birla-fertility-v2.webp", "lw": 302, "lh": 120, "tone": "light"},
  "bee9": {"shot": "/work/bee9.webp", "w": 1200, "h": 3750, "mobile": "/work/bee9-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/bee9-v2.webp", "lw": 119, "lh": 120, "tone": "light"},
  "welcoming-mindfulness": {"shot": "/work/welcoming-mindfulness.webp", "w": 1200, "h": 3750, "mobile": "/work/welcoming-mindfulness-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/welcoming-mindfulness-v2.webp", "lw": 277, "lh": 120, "tone": "light"},
  "kefilwe-tsela": {"shot": "/work/kefilwe-tsela.webp", "w": 1200, "h": 3750, "mobile": "/work/kefilwe-tsela-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/kefilwe-tsela-v2.webp", "lw": 357, "lh": 120, "tone": "light"},
  "collegio-nosa": {"shot": "/work/collegio-nosa.webp", "w": 1200, "h": 1660, "mobile": "/work/collegio-nosa-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/collegio-nosa-v2.webp", "lw": 396, "lh": 107, "tone": "light"},
  "nebula-agency": {"shot": "/work/nebula-agency.webp", "w": 1200, "h": 3750, "mobile": "/work/nebula-agency-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/nebula-agency-v2.webp", "lw": 92, "lh": 73, "tone": "light"},
  "pioneer-events": {"shot": "/work/pioneer-events.webp", "w": 1200, "h": 3750, "mobile": "/work/pioneer-events-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/pioneer-events-v2.webp", "lw": 332, "lh": 95, "tone": "light"},
  "replay-tattoo": {"shot": "/work/replay-tattoo.webp", "w": 1200, "h": 3750, "logo": "/clients/replay-tattoo-v2.webp", "lw": 148, "lh": 120, "tone": "light"},
  "nyk-clothing": {"shot": "/work/nyk-clothing.webp", "w": 1200, "h": 2134, "mobile": "/work/nyk-clothing-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "kidopazl": {"shot": "/work/kidopazl.webp", "w": 1200, "h": 1415, "mobile": "/work/kidopazl-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "rana-canada": {"shot": "/work/rana-canada.webp", "w": 1200, "h": 1418, "mobile": "/work/rana-canada-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "vote-for-bihar": {"shot": "/work/vote-for-bihar.webp", "w": 1200, "h": 1266, "mobile": "/work/vote-for-bihar-mobile.webp", "mw": 585, "mh": 1265, "concept": true},
  "paula-frassinetti": {"shot": "/work/paula-frassinetti.webp", "w": 1200, "h": 1359, "mobile": "/work/paula-frassinetti-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "mass-for-awareness": {"shot": "/work/mass-for-awareness.webp", "w": 1200, "h": 1390, "mobile": "/work/mass-for-awareness-mobile.webp", "mw": 585, "mh": 1265, "concept": true, "logo": "/clients/mass-for-awareness-v2.webp", "lw": 230, "lh": 120, "tone": "light"},
};

export const mediaOf = (id: string): WorkMedia | undefined => workMedia[id];
