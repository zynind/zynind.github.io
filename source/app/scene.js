import { W, H, defs, sky, cloudsFar, cloudsNear, land, tree, boxes, person, grass } from "../lib/scene.mjs";
import SceneControls from "./scene-controls";

const box = { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "xMaxYMax slice", "aria-hidden": true, focusable: "false" };
// The moon and sun are moved out from behind the headline and the header; the artwork file stays as approved.
const skyArt = sky().replace('d="M812 118', 'transform="translate(228 -22)" d="M812 118').replace('cx="1130" cy="110"', 'cx="1150" cy="250"');
const stars = (sky().match(/<circle cx="[^"]+" cy="[^"]+" r="[^"]+" opacity="[^"]+"\/>/g) || []).join("");

function Layer({ html, className }) {
  return <svg {...box} className={`layer ${className || ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function Scene() {
  return (
    <div className="scene" id="scene">
      <p className="sr-only">
        Illustration: a person photographs an oil palm with a phone. Four fruit bunches on the tree are boxed and graded B1 to B4.
      </p>
      {/* Mirrored stars so the night sky does not end where the artwork does. */}
      <svg {...box} className="stars-above"
        dangerouslySetInnerHTML={{ __html: `<g transform="translate(0 ${H}) scale(1 -1)" fill="#fff" style="opacity:var(--star)">${stars}</g>` }} />
      <Layer html={defs() + skyArt} />
      <div className="scrim" />
      <Layer html={cloudsFar()} className="drift far" />
      <Layer html={cloudsNear()} className="drift near" />
      <Layer html={land()} />
      <Layer html={tree() + boxes() + person() + grass()} />
      <SceneControls />
    </div>
  );
}
