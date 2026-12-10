// Characters, taken apart: every skin is six stacked parts on the same canvas (legs, body, arms, head).
// `faces` holds one head per emote (same canvas as head), swapped in while the emote plays.
// Stacked untouched they redraw the original drawing exactly; each part can be animated or swapped alone.

import boyBlack_legL from "@/assets/plaza/characters/boy-black/leg-l.webp";
import boyBlack_legR from "@/assets/plaza/characters/boy-black/leg-r.webp";
import boyBlack_body from "@/assets/plaza/characters/boy-black/body.webp";
import boyBlack_armL from "@/assets/plaza/characters/boy-black/arm-l.webp";
import boyBlack_armR from "@/assets/plaza/characters/boy-black/arm-r.webp";
import boyBlack_head from "@/assets/plaza/characters/boy-black/head.webp";
import girlBlack_legL from "@/assets/plaza/characters/girl-black/leg-l.webp";
import girlBlack_legR from "@/assets/plaza/characters/girl-black/leg-r.webp";
import girlBlack_body from "@/assets/plaza/characters/girl-black/body.webp";
import girlBlack_armL from "@/assets/plaza/characters/girl-black/arm-l.webp";
import girlBlack_armR from "@/assets/plaza/characters/girl-black/arm-r.webp";
import girlBlack_head from "@/assets/plaza/characters/girl-black/head.webp";
import boyWhite_legL from "@/assets/plaza/characters/boy-white/leg-l.webp";
import boyWhite_legR from "@/assets/plaza/characters/boy-white/leg-r.webp";
import boyWhite_body from "@/assets/plaza/characters/boy-white/body.webp";
import boyWhite_armL from "@/assets/plaza/characters/boy-white/arm-l.webp";
import boyWhite_armR from "@/assets/plaza/characters/boy-white/arm-r.webp";
import boyWhite_head from "@/assets/plaza/characters/boy-white/head.webp";
import girlPink_legL from "@/assets/plaza/characters/girl-pink/leg-l.webp";
import girlPink_legR from "@/assets/plaza/characters/girl-pink/leg-r.webp";
import girlPink_body from "@/assets/plaza/characters/girl-pink/body.webp";
import girlPink_armL from "@/assets/plaza/characters/girl-pink/arm-l.webp";
import girlPink_armR from "@/assets/plaza/characters/girl-pink/arm-r.webp";
import girlPink_head from "@/assets/plaza/characters/girl-pink/head.webp";

import boyBlack_face_wave from "@/assets/plaza/characters/boy-black/face-wave.webp";
import boyBlack_face_heart from "@/assets/plaza/characters/boy-black/face-heart.webp";
import boyBlack_face_laugh from "@/assets/plaza/characters/boy-black/face-laugh.webp";
import boyBlack_face_shock from "@/assets/plaza/characters/boy-black/face-shock.webp";
import boyBlack_face_yawn from "@/assets/plaza/characters/boy-black/face-yawn.webp";
import boyBlack_face_collapse from "@/assets/plaza/characters/boy-black/face-collapse.webp";
import girlBlack_face_wave from "@/assets/plaza/characters/girl-black/face-wave.webp";
import girlBlack_face_heart from "@/assets/plaza/characters/girl-black/face-heart.webp";
import girlBlack_face_laugh from "@/assets/plaza/characters/girl-black/face-laugh.webp";
import girlBlack_face_shock from "@/assets/plaza/characters/girl-black/face-shock.webp";
import girlBlack_face_yawn from "@/assets/plaza/characters/girl-black/face-yawn.webp";
import girlBlack_face_collapse from "@/assets/plaza/characters/girl-black/face-collapse.webp";
import boyWhite_face_wave from "@/assets/plaza/characters/boy-white/face-wave.webp";
import boyWhite_face_heart from "@/assets/plaza/characters/boy-white/face-heart.webp";
import boyWhite_face_laugh from "@/assets/plaza/characters/boy-white/face-laugh.webp";
import boyWhite_face_shock from "@/assets/plaza/characters/boy-white/face-shock.webp";
import boyWhite_face_yawn from "@/assets/plaza/characters/boy-white/face-yawn.webp";
import boyWhite_face_collapse from "@/assets/plaza/characters/boy-white/face-collapse.webp";
import girlPink_face_wave from "@/assets/plaza/characters/girl-pink/face-wave.webp";
import girlPink_face_heart from "@/assets/plaza/characters/girl-pink/face-heart.webp";
import girlPink_face_laugh from "@/assets/plaza/characters/girl-pink/face-laugh.webp";
import girlPink_face_shock from "@/assets/plaza/characters/girl-pink/face-shock.webp";
import girlPink_face_yawn from "@/assets/plaza/characters/girl-pink/face-yawn.webp";
import girlPink_face_collapse from "@/assets/plaza/characters/girl-pink/face-collapse.webp";

export const SKINS = {
  boyBlack: {
    width: 367,
    height: 1070,
    parts: {
      legL: boyBlack_legL,
      legR: boyBlack_legR,
      body: boyBlack_body,
      armL: boyBlack_armL,
      armR: boyBlack_armR,
      head: boyBlack_head,
    },
    faces: {
      wave: boyBlack_face_wave,
      heart: boyBlack_face_heart,
      laugh: boyBlack_face_laugh,
      shock: boyBlack_face_shock,
      yawn: boyBlack_face_yawn,
      collapse: boyBlack_face_collapse,
    },
  },
  girlBlack: {
    width: 470,
    height: 1051,
    parts: {
      legL: girlBlack_legL,
      legR: girlBlack_legR,
      body: girlBlack_body,
      armL: girlBlack_armL,
      armR: girlBlack_armR,
      head: girlBlack_head,
    },
    faces: {
      wave: girlBlack_face_wave,
      heart: girlBlack_face_heart,
      laugh: girlBlack_face_laugh,
      shock: girlBlack_face_shock,
      yawn: girlBlack_face_yawn,
      collapse: girlBlack_face_collapse,
    },
  },
  boyWhite: {
    width: 374,
    height: 1075,
    parts: {
      legL: boyWhite_legL,
      legR: boyWhite_legR,
      body: boyWhite_body,
      armL: boyWhite_armL,
      armR: boyWhite_armR,
      head: boyWhite_head,
    },
    faces: {
      wave: boyWhite_face_wave,
      heart: boyWhite_face_heart,
      laugh: boyWhite_face_laugh,
      shock: boyWhite_face_shock,
      yawn: boyWhite_face_yawn,
      collapse: boyWhite_face_collapse,
    },
  },
  girlPink: {
    width: 454,
    height: 1004,
    parts: {
      legL: girlPink_legL,
      legR: girlPink_legR,
      body: girlPink_body,
      armL: girlPink_armL,
      armR: girlPink_armR,
      head: girlPink_head,
    },
    faces: {
      wave: girlPink_face_wave,
      heart: girlPink_face_heart,
      laugh: girlPink_face_laugh,
      shock: girlPink_face_shock,
      yawn: girlPink_face_yawn,
      collapse: girlPink_face_collapse,
    },
  },
} as const;
export type Skin = keyof typeof SKINS;
