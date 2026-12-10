import type { ReactElement } from "react";
import { SCENES } from "./sceneLayers";
import type { Orientation, SceneLayer } from "./sceneLayers";
import { FLOOR_LINES, floorLinePath } from "./floorLines";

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
          className={`plaza-layer ${l.id === "stars" ? "plaza-stars" : ""} ${l.bay === undefined ? "" : "plaza-unmirror"}`}
          style={{
            // A side bay is mirrored, so a layer made for it is placed from the other edge and flipped back.
            left: `${l.bay === undefined ? l.x : 100 - l.x - l.w}%`,
            top: `${l.y}%`,
            width: `${l.w}%`,
            height: `${l.h}%`,
          }}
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
function Stage({ orientation }: { orientation: Orientation }): ReactElement {
  const scene = SCENES[orientation];
  const inBay = (bay: SceneLayer["bay"]): Array<SceneLayer> =>
    scene.layers.filter((l) => (bay === undefined ? l.bay === undefined : l.wings === true || l.bay === bay));
  const floor = scene.layers.find((l) => l.id === "floor");
  const lines = floor === undefined ? null : <FloorLines orientation={orientation} floor={floor} />;
  const show = orientation === "portrait" ? "hidden portrait:block" : "block portrait:hidden";
  return (
    <div className={`plaza-stage ${show}`} data-orientation={orientation}>
      <div className="plaza-bay plaza-bay-left" data-bay="left">
        <Layers layers={inBay("left")} />
        {lines}
      </div>
      <div className="plaza-bay plaza-bay-right" data-bay="right">
        <Layers layers={inBay("right")} />
        {lines}
      </div>
      <div className="plaza-bay" data-bay="centre">
        <Layers layers={inBay(undefined)} />
      </div>
    </div>
  );
}

export function PlazaScene(): ReactElement {
  return (
    <div id="scene-layer" role="img" aria-label="Fan plaza" className="absolute inset-0">
      <Stage orientation="landscape" />
      <Stage orientation="portrait" />
    </div>
  );
}
