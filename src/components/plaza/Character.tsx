import type { ReactElement } from "react";
import { SKINS } from "./characterParts";
import type { Skin } from "./characterParts";
import { emoteIcon } from "./emotes";
import type { Emote } from "./emotes";

export { SKINS };
export type { Skin };
export type Action = "idle" | "walk" | "wave";

const HIP = 0.63;
const PART = "absolute inset-0 h-full w-auto max-w-none select-none";

export type CharacterProps = {
  skin: Skin;
  /** Position in % of the scene (feet point). */
  x: number;
  y: number;
  action?: Action;
  facing?: "left" | "right";
  selected?: boolean;
  name?: string;
  bubble?: string | undefined;
  emote?: Emote | undefined;
  /** Changes when the emote restarts, so the animation replays. */
  emoteAt?: number | undefined;
};

// 2D sprite character animated with CSS (no 3D). Size scales with depth (y).
export function Character({
  skin,
  x,
  y,
  action = "idle",
  facing = "right",
  selected,
  name,
  bubble,
  emote,
  emoteAt,
}: CharacterProps): ReactElement {
  const scale = 0.55 + (y / 100) * 0.6;
  const { parts, faces, width, height } = SKINS[skin];
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-full"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        zIndex: Math.round(y * 10),
        height: `calc(24vmin * ${scale})`,
      }}
    >
      {bubble !== undefined && bubble !== "" && (
        <div className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-card px-3 py-1 text-sm font-semibold text-card-foreground shadow-md">
          {bubble}
        </div>
      )}
      {selected === true && (
        <div className="plaza-ring absolute left-1/2 top-full h-[22%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-[50%]" />
      )}
      {emote !== undefined && (
        <span key={emoteAt} className="plaza-emote-float" aria-hidden>
          {emoteIcon(emote)}
        </span>
      )}
      <div className="absolute left-1/2 top-full h-[8%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-foreground/30 blur-[2px]" />
      <div className="h-full" style={{ transform: facing === "left" ? "scaleX(-1)" : undefined }}>
        <div
          className={`${emote === undefined ? `plaza-${action}` : `plaza-emote-${emote}`} relative h-full origin-bottom`}
          style={
            emote === undefined ? { animationDelay: `${-((x * 7 + y * 3) % 10) / 4}s` } : undefined
          }
        >
          {/* Layered rig: six separate parts stacked on one canvas (legs under, then body, arms, head) */}
          <img
            src={parts.legL}
            alt=""
            aria-hidden
            draggable={false}
            data-part="leg-l"
            width={width}
            height={height}
            className={`plaza-leg-l ${PART}`}
            style={{ transformOrigin: `38% ${HIP * 100}%` }}
          />
          <img
            src={parts.legR}
            alt=""
            aria-hidden
            draggable={false}
            data-part="leg-r"
            width={width}
            height={height}
            className={`plaza-leg-r ${PART}`}
            style={{ transformOrigin: `62% ${HIP * 100}%` }}
          />
          <div
            className="plaza-torso relative h-full"
            style={{ transformOrigin: `50% ${HIP * 100}%` }}
          >
            <img
              src={parts.body}
              alt={name ?? skin}
              draggable={false}
              data-part="body"
              width={width}
              height={height}
              className="plaza-body relative h-full w-auto max-w-none select-none"
            />
            <img
              src={parts.armL}
              alt=""
              aria-hidden
              draggable={false}
              data-part="arm-l"
              width={width}
              height={height}
              className={`plaza-arm-l ${PART}`}
            />
            <img
              src={parts.armR}
              alt=""
              aria-hidden
              draggable={false}
              data-part="arm-r"
              width={width}
              height={height}
              className={`plaza-arm-r ${PART}`}
            />
            <img
              src={emote === undefined ? parts.head : faces[emote]}
              alt=""
              aria-hidden
              draggable={false}
              data-part="head"
              width={width}
              height={height}
              className={`plaza-head ${PART}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
