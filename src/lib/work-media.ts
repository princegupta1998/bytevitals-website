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
  "digisigns": {"shot": "/work/digisigns.webp", "w": 1200, "h": 3750, "mobile": "/work/digisigns-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/digisigns.webp", "lw": 399, "lh": 82, "tone": "light"},
  "digiqueue": {"shot": "/work/digiqueue.webp", "w": 1200, "h": 3750, "mobile": "/work/digiqueue-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/digiqueue.webp", "lw": 400, "lh": 80, "tone": "light"},
  "black-kite": {"shot": "/work/black-kite.webp", "w": 1200, "h": 3750, "mobile": "/work/black-kite-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/black-kite.webp", "lw": 338, "lh": 120, "tone": "light"},
  "techsnitch": {"shot": "/work/techsnitch.webp", "w": 1200, "h": 3750, "mobile": "/work/techsnitch-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/techsnitch.webp", "lw": 119, "lh": 120, "tone": "light"},
  "intra-it": {"shot": "/work/intra-it.webp", "w": 1200, "h": 3750, "mobile": "/work/intra-it-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/intra-it.webp", "lw": 171, "lh": 120, "tone": "light"},
  "sarayuweaves": {"shot": "/work/sarayuweaves.webp", "w": 1200, "h": 3750, "mobile": "/work/sarayuweaves-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/sarayuweaves.webp", "lw": 160, "lh": 119, "tone": "light"},
  "dharaa-by-smriti": {"shot": "/work/dharaa-by-smriti.webp", "w": 1200, "h": 3750, "mobile": "/work/dharaa-by-smriti-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/dharaa-by-smriti.webp", "lw": 130, "lh": 56, "tone": "light"},
  "kalamkari": {"shot": "/work/kalamkari.webp", "w": 1200, "h": 2948, "mobile": "/work/kalamkari-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/kalamkari.webp", "lw": 120, "lh": 120, "tone": "light"},
  "aadvik-crystals": {"shot": "/work/aadvik-crystals.webp", "w": 1200, "h": 3750, "mobile": "/work/aadvik-crystals-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/aadvik-crystals.webp", "lw": 165, "lh": 110, "tone": "light"},
  "tripod-global": {"shot": "/work/tripod-global.webp", "w": 1200, "h": 3750, "mobile": "/work/tripod-global-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/tripod-global.webp", "lw": 400, "lh": 86, "tone": "dark"},
  "toqri": {"shot": "/work/toqri.webp", "w": 1200, "h": 3750, "mobile": "/work/toqri-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/toqri.webp", "lw": 400, "lh": 109, "tone": "light"},
  "sanctuaire-exotique": {"shot": "/work/sanctuaire-exotique.webp", "w": 1200, "h": 3750, "mobile": "/work/sanctuaire-exotique-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/sanctuaire-exotique.webp", "lw": 245, "lh": 120, "tone": "dark"},
  "meed-metals": {"shot": "/work/meed-metals.webp", "w": 1200, "h": 3750, "mobile": "/work/meed-metals-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/meed-metals.webp", "lw": 285, "lh": 119, "tone": "dark"},
  "thehomes": {"shot": "/work/thehomes.webp", "w": 1200, "h": 3670, "mobile": "/work/thehomes-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/thehomes.webp", "lw": 306, "lh": 67, "tone": "dark"},
  "epitome-realtors": {"shot": "/work/epitome-realtors.webp", "w": 1200, "h": 3750, "mobile": "/work/epitome-realtors-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/epitome-realtors.webp", "lw": 390, "lh": 120, "tone": "light"},
  "birla-fertility": {"shot": "/work/birla-fertility.webp", "w": 1200, "h": 3750, "mobile": "/work/birla-fertility-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/birla-fertility.webp", "lw": 302, "lh": 120, "tone": "light"},
  "bee9": {"shot": "/work/bee9.webp", "w": 1200, "h": 3750, "mobile": "/work/bee9-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/bee9.webp", "lw": 119, "lh": 120, "tone": "light"},
  "welcoming-mindfulness": {"shot": "/work/welcoming-mindfulness.webp", "w": 1200, "h": 3750, "mobile": "/work/welcoming-mindfulness-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/welcoming-mindfulness.webp", "lw": 277, "lh": 120, "tone": "light"},
  "kefilwe-tsela": {"shot": "/work/kefilwe-tsela.webp", "w": 1200, "h": 3750, "mobile": "/work/kefilwe-tsela-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/kefilwe-tsela.webp", "lw": 358, "lh": 120, "tone": "light"},
  "collegio-nosa": {"shot": "/work/collegio-nosa.webp", "w": 1200, "h": 1660, "mobile": "/work/collegio-nosa-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/collegio-nosa.webp", "lw": 400, "lh": 111, "tone": "light"},
  "nebula-agency": {"shot": "/work/nebula-agency.webp", "w": 1200, "h": 3750, "mobile": "/work/nebula-agency-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/nebula-agency.webp", "lw": 92, "lh": 73, "tone": "light"},
  "pioneer-events": {"shot": "/work/pioneer-events.webp", "w": 1200, "h": 3750, "mobile": "/work/pioneer-events-mobile.webp", "mw": 585, "mh": 1266, "logo": "/clients/pioneer-events.webp", "lw": 332, "lh": 95, "tone": "dark"},
  "replay-tattoo": {"shot": "/work/replay-tattoo.webp", "w": 1200, "h": 3750, "logo": "/clients/replay-tattoo.webp", "lw": 148, "lh": 120, "tone": "dark"},
  "nyk-clothing": {"shot": "/work/nyk-clothing.webp", "w": 1200, "h": 2134, "mobile": "/work/nyk-clothing-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "kidopazl": {"shot": "/work/kidopazl.webp", "w": 1200, "h": 1415, "mobile": "/work/kidopazl-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "rana-canada": {"shot": "/work/rana-canada.webp", "w": 1200, "h": 1418, "mobile": "/work/rana-canada-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "vote-for-bihar": {"shot": "/work/vote-for-bihar.webp", "w": 1200, "h": 1266, "mobile": "/work/vote-for-bihar-mobile.webp", "mw": 585, "mh": 1265, "concept": true},
  "paula-frassinetti": {"shot": "/work/paula-frassinetti.webp", "w": 1200, "h": 1359, "mobile": "/work/paula-frassinetti-mobile.webp", "mw": 585, "mh": 1266, "concept": true},
  "mass-for-awareness": {"shot": "/work/mass-for-awareness.webp", "w": 1200, "h": 1390, "mobile": "/work/mass-for-awareness-mobile.webp", "mw": 585, "mh": 1265, "concept": true, "logo": "/clients/mass-for-awareness.webp", "lw": 230, "lh": 120, "tone": "light"},
};

export const mediaOf = (id: string): WorkMedia | undefined => workMedia[id];
