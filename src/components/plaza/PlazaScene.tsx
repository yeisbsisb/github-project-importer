import type { CSSProperties, ReactElement } from "react";
import { SCENES } from "./sceneLayers";
import type { Orientation, SceneLayer } from "./sceneLayers";
import { FLOOR_LINES, floorLinePath } from "./floorLines";

function layerStyle(l: SceneLayer): CSSProperties {
  const style: CSSProperties = {
    left: `${l.x}%`,
    top: `${l.y}%`,
    width: `${l.w}%`,
    height: `${l.h}%`,
  };
  if (l.sway !== undefined) {
    // Each curtain keeps its own pace and starts mid-swing, so they never move in step.
    style.animationDuration = `${l.sway.seconds}s`;
    style.animationDelay = `${-l.sway.seconds * 0.37}s`;
  }
  return style;
}

function Layers({ layers }: { layers: Array<SceneLayer> }): ReactElement {
  return (
    <>
      {layers.map((l) => (
        <img
          key={l.id}
          data-layer={l.id}
          src={l.src}
          alt=""
          draggable={false}
          loading="lazy"
          decoding="async"
          width={l.pw}
          height={l.ph}
          className={`plaza-layer ${l.id === "stars" ? "plaza-stars" : ""} ${
            l.sway === undefined ? "" : `plaza-sway plaza-sway-${l.sway.pin}`
          }`}
          style={layerStyle(l)}
        />
      ))}
    </>
  );
}

// Gold lines joining the two drawn sets of floor lines; sized and placed exactly like the floor layer.
function FloorLines({
  orientation,
  floor,
}: {
  orientation: Orientation;
  floor: SceneLayer;
}): ReactElement {
  const set = FLOOR_LINES[orientation];
  const edge = set.thickness / 2 - 0.75;
  return (
    <svg
      data-layer="floor-lines"
      className="plaza-layer plaza-floor-lines"
      viewBox={`0 0 ${set.width} ${set.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        left: `${floor.x}%`,
        top: `${floor.y}%`,
        width: `${floor.w}%`,
        height: `${floor.h}%`,
      }}
    >
      {set.lines.map((line) => {
        const d = floorLinePath(line, set);
        return (
          <g key={line.y0}>
            <path d={d} className="plaza-floor-line" strokeWidth={set.thickness} />
            <path d={d} className="plaza-floor-line-light" transform={`translate(0 ${-edge})`} />
            <path d={d} className="plaza-floor-line-shade" transform={`translate(0 ${edge})`} />
          </g>
        );
      })}
    </svg>
  );
}

// One stage per orientation, built from separate layers. The stage is the centre bay of the plaza;
// a mirrored bay on each side (structure and fixtures only) widens it into the full world.
// `front` picks the layers drawn in front of the characters instead of the ones behind them.
function Stage({
  orientation,
  front,
}: {
  orientation: Orientation;
  front: boolean;
}): ReactElement {
  const layers = SCENES[orientation].layers.filter((l) => (l.front === true) === front);
  const wings = layers.filter((l) => l.wings === true);
  const floor = layers.find((l) => l.id === "floor");
  const lines = floor === undefined ? null : <FloorLines orientation={orientation} floor={floor} />;
  const show = orientation === "portrait" ? "hidden portrait:block" : "block portrait:hidden";
  return (
    <div className={`plaza-stage ${show}`} data-orientation={orientation}>
      <div className="plaza-bay plaza-bay-left" data-bay="left">
        <Layers layers={wings.filter((l) => l.only !== "right")} />
        {lines}
      </div>
      <div className="plaza-bay plaza-bay-right" data-bay="right">
        <Layers layers={wings.filter((l) => l.only !== "left")} />
        {lines}
      </div>
      <div className="plaza-bay" data-bay="centre">
        <Layers layers={layers.filter((l) => l.only === undefined)} />
      </div>
    </div>
  );
}

export function PlazaScene(): ReactElement {
  return (
    <div id="scene-layer" role="img" aria-label="Fan plaza" className="absolute inset-0">
      <Stage orientation="landscape" front={false} />
      <Stage orientation="portrait" front={false} />
    </div>
  );
}

// Foreground props (layers flagged `front`) drawn over the characters so the plaza has depth.
export function PlazaForeground(): ReactElement {
  return (
    <div id="foreground-layer" aria-hidden="true" className="plaza-foreground absolute inset-0">
      <Stage orientation="landscape" front />
      <Stage orientation="portrait" front />
    </div>
  );
}
