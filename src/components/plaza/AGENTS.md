- Emotes: list in emotes.ts; each is a `plaza-emote-<id>` rig class (keyframes in src/styles.css) plus a floating icon, played on "me" from the HUD bar, ended by walking or its duration (useCrowd.ts). Why: one place to add an emote, same rig for every skin.
- Faces: each skin ships face-<emote>.webp (same canvas as head.webp) listed under `faces` in characterParts.ts; Character swaps the head for it while the emote plays. Why: the user wants real facial expressions per emote; a new emote needs a face for every skin.

- Foreground: layers flagged `front` in sceneLayers.ts are drawn by PlazaForeground (#foreground-layer, inside #camera, above every character). Why: props in front of the crowd give the world depth and must still move with the camera.
- World art: sky, sea and wall are cut from src/assets/plaza/source/world-album-<orientation>.jpg; decorations are cutouts with clean alpha (no baked wall pixels). Why: the wall can be repainted again without halos around the decorations.
