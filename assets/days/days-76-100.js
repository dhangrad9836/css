/* =========================================================================
   Days 76–100 — Data art & Tools
   ========================================================================= */
window.DAYS = (window.DAYS || []).concat([

  /* ---------------------------------------------------------------- 76 */
  {
    d: 76,
    title: "A bar chart that grows",
    cat: "Art",
    level: 1,
    blurb: "Six bars, one grid, and a scaleY animation from the baseline. Charts are just boxes with opinions about height.",
    concepts: ["transform: scaleY", "transform-origin", "staggered delays"],
    steps: [
      ["Bars are flex items", "Equal `flex: 1` inside a row, aligned to the bottom. Their height comes from a `--v` custom property per bar."],
      ["Animate from the baseline", "`transform-origin: bottom` plus `scaleY(0) → 1` grows every bar upward. Animating height would force layout on every frame."],
      ["Stagger the growth", "A delay derived from the index turns six separate bars into one chart appearing. The eye reads it as data loading."]
    ],
    html: `<div class="chart">
  <div class="plot">
    <div class="bar" style="--v: 38%; --i: 0"><b></b></div>
    <div class="bar" style="--v: 62%; --i: 1"><b></b></div>
    <div class="bar" style="--v: 48%; --i: 2"><b></b></div>
    <div class="bar bar--hot" style="--v: 92%; --i: 3"><b></b></div>
    <div class="bar" style="--v: 70%; --i: 4"><b></b></div>
    <div class="bar" style="--v: 54%; --i: 5"><b></b></div>
  </div>
  <div class="axis">
    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
  </div>
</div>`,
    css: `.chart{
  width: min(100%, 420px);
  padding: 20px 18px 14px;
  border: 1px solid #262c3e;
  border-radius: 14px;
  background: #12151d;
}

.plot{
  height: 190px;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 0 4px;
  background-image: repeating-linear-gradient(
    180deg, rgba(255,255,255,.05) 0 1px, transparent 1px 38px);
}

.bar{
  flex: 1;
  height: 100%;
  display: flex;
  align-items: flex-end;
}

.bar b{
  display: block;
  width: 100%;
  height: var(--v);
  border-radius: 6px 6px 2px 2px;
  background: linear-gradient(180deg, #9a8cff, rgba(154, 140, 255, .25));
  transform-origin: bottom;
  animation: grow .9s cubic-bezier(.2, .8, .2, 1) both;
  animation-delay: calc(var(--i) * 80ms);
}

.bar--hot b{
  background: linear-gradient(180deg, #63e0ff, rgba(99, 224, 255, .22));
  box-shadow: 0 0 24px rgba(99, 224, 255, .25);
}

@keyframes grow{
  from{ transform: scaleY(0); }
  to{ transform: scaleY(1); }
}

.axis{
  display: flex;
  gap: 10px;
  padding: 10px 4px 0;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  color: #6b7488;
}
.axis span{ flex: 1; text-align: center; }`,
    challenge: "Change `scaleY` to an animation of `height` and watch the bars grow with a much jankier feel. Then try `scaleX` and explain what a chart of widths would mean."
  },

  /* ---------------------------------------------------------------- 77 */
  {
    d: 77,
    title: "Donut chart with conic-gradient",
    cat: "Art",
    level: 1,
    blurb: "A pie chart is a conic gradient with hard stops. The hole is just a smaller circle in the middle — no SVG, no canvas.",
    concepts: ["conic-gradient", "hard stops", "layered circles"],
    steps: [
      ["Sweep the segments", "`conic-gradient(violet 0 42%, cyan 42% 68%, …)` paints wedges by angle. Each pair of stops is one segment."],
      ["Cut the hole", "A smaller circle in the same grid cell, filled with the card colour, covers the centre. That is the entire donut."],
      ["Label the middle", "The hole is the perfect place for the headline number. Keep the legend outside so the chart stays uncluttered."]
    ],
    html: `<div class="viz">
  <div class="donut">
    <div class="hole"><strong>68%</strong><span>shipped</span></div>
  </div>
  <ul class="legend">
    <li><i style="--c: #9a8cff"></i>Layouts <b>42%</b></li>
    <li><i style="--c: #63e0ff"></i>Motion <b>26%</b></li>
    <li><i style="--c: #ffc46b"></i>Colour <b>18%</b></li>
    <li><i style="--c: #2b3145"></i>Todo <b>14%</b></li>
  </ul>
</div>`,
    css: `.viz{
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
  justify-content: center;
}

.donut{
  width: 190px;
  height: 190px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: conic-gradient(
    #9a8cff 0 42%,
    #63e0ff 42% 68%,
    #ffc46b 68% 86%,
    #2b3145 86% 100%);
  box-shadow: 0 20px 50px -26px rgba(154, 140, 255, .8);
}

.hole{
  width: 124px;
  height: 124px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 2px;
  border-radius: 50%;
  background: #0f1117;
  border: 1px solid #232838;
}

.hole strong{ font-size: 1.7rem; letter-spacing: -.05em; }
.hole span{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}

.legend{
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 9px;
  font-size: .8rem;
  color: #cfd5e6;
}

.legend li{ display: flex; align-items: center; gap: 8px; }
.legend i{
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--c);
}
.legend b{ margin-left: 18px; color: #8f98ad; font-weight: 500; }`,
    challenge: "Add a fifth segment by splitting one range and adding a colour. Then rotate the whole chart with `from 90deg` inside the gradient — that is the whole API."
  },

  /* ---------------------------------------------------------------- 78 */
  {
    d: 78,
    title: "Pixel art from a grid",
    cat: "Art",
    level: 2,
    blurb: "An 8×8 heart, drawn by a loop. A grid of divs is secretly the most flexible art tool CSS has.",
    concepts: ["CSS grid", "aspect-ratio", "generated markup"],
    steps: [
      ["Start with a pattern", "Eight strings of eight characters. Each `1` becomes a filled pixel; each `0` stays empty. Data first, CSS second."],
      ["Let grid size the cells", "`repeat(8, 1fr)` with `aspect-ratio: 1` makes square cells at any width. No fixed pixel dimensions anywhere."],
      ["Add a pixel bevel", "A tiny inset shadow on the filled cells makes each one look like a physical tile. Two pixels of extrusion is plenty."]
    ],
    html: `<div class="scene">
  <div class="pixels" id="pixels" role="img" aria-label="A pixel-art heart"></div>
  <p class="caption">8 × 8 · 44 pixels</p>
</div>`,
    css: `.scene{
  display: grid;
  justify-items: center;
  gap: 16px;
}

.pixels{
  --c: #ff5d8f;
  width: 240px;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 4px;
}

.pixels i{
  aspect-ratio: 1;
  border-radius: 2px;
  background: rgba(255, 255, 255, .035);
}

.pixels i.on{
  background: var(--c);
  box-shadow: inset -2px -3px 0 rgba(0, 0, 0, .22), inset 1px 1px 0 rgba(255, 255, 255, .25);
  transition: background .3s ease;
}

.pixels:hover i.on{ background: #ffc46b; }

.caption{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var rows = [
  '01100110',
  '11111111',
  '11111111',
  '11111111',
  '01111110',
  '00111100',
  '00011000',
  '00000000'
];

var grid = document.getElementById('pixels');

rows.forEach(function(row){
  row.split('').forEach(function(bit){
    var cell = document.createElement('i');
    if (bit === '1') cell.className = 'on';
    grid.appendChild(cell);
  });
});`,
    challenge: "Draw a different 8×8 icon — a smiley, a ghost, a mushroom. Keep the same code and only change the strings. Then change `--c` and watch the whole piece re-skin."
  },

  /* ---------------------------------------------------------------- 79 */
  {
    d: 79,
    title: "A geometric logo mark",
    cat: "Art",
    level: 2,
    blurb: "A conic gradient ring with a masked hole and a rotating core. This is a real logo technique, not a decoration.",
    concepts: ["conic-gradient", "mask", "geometry"],
    steps: [
      ["Make the ring", "A conic gradient with five hard stops produces banded colour. Masking the centre turns the disc into a ring."],
      ["Cut a square core", "A rotated rounded square in the middle gives the mark something hard and still to contrast with the spinning ring."],
      ["Spin only one part", "The ring rotates slowly; the core stays put. Motion on one element keeps the mark readable at a glance."]
    ],
    html: `<div class="brand">
  <div class="mark">
    <div class="ring"></div>
    <div class="core"></div>
  </div>
  <p class="wordmark">orbit<span>studio</span></p>
</div>`,
    css: `.brand{
  display: grid;
  justify-items: center;
  gap: 18px;
}

.mark{
  position: relative;
  width: 168px;
  height: 168px;
  display: grid;
  place-items: center;
}

.ring{
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: conic-gradient(from 20deg,
    #9a8cff, #63e0ff, #b8f27c, #ffc46b, #ff8fa3, #9a8cff);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 20px), #000 calc(100% - 19px));
          mask: radial-gradient(farthest-side, transparent calc(100% - 20px), #000 calc(100% - 19px));
  animation: spin 18s linear infinite;
}

.core{
  position: relative;
  width: 62px;
  height: 62px;
  border-radius: 18px;
  background: #0f1117;
  border: 1px solid rgba(255, 255, 255, .18);
  box-shadow: 0 0 30px rgba(154, 140, 255, .55);
  transform: rotate(14deg);
}

.core::after{
  content: "";
  position: absolute;
  inset: 14px;
  border-radius: 6px;
  background: linear-gradient(140deg, #9a8cff, #63e0ff);
  transform: rotate(-14deg);
}

@keyframes spin{
  to{ transform: rotate(360deg); }
}

.wordmark{
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: -.03em;
  color: #e9ecf5;
}
.wordmark span{
  display: block;
  margin-top: 2px;
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  font-weight: 400;
  letter-spacing: .3em;
  text-transform: uppercase;
  color: #6b7488;
  text-align: center;
}`,
    challenge: "Reduce the mask thickness to 8px and the mark becomes delicate. Then remove the mask entirely — you are back to a colour wheel, which is a useful reminder of what the mask is doing."
  },

  /* ---------------------------------------------------------------- 80 */
  {
    d: 80,
    title: "An orbital system",
    cat: "Art",
    level: 2,
    blurb: "Concentric rings, planets pinned to their edges, and different rotation speeds. The whole solar system is four nested transforms.",
    concepts: ["nested rotation", "absolute centering", "animation timing"],
    steps: [
      ["Center everything", "Each orbit is absolutely centred with `inset: 0` and a border-radius. `place-items: center` on the grid does the same job for the star."],
      ["Pin a planet to the edge", "A planet is absolutely positioned at the top centre of its ring. Rotating the ring carries the planet around with it."],
      ["Vary the periods", "Inner orbits are faster. Pick durations that never sync — the motion should feel like a system, not a metronome."]
    ],
    html: `<div class="system">
  <div class="star"></div>
  <div class="orbit o1"><i class="planet p1"></i></div>
  <div class="orbit o2"><i class="planet p2"></i></div>
  <div class="orbit o3"><i class="planet p3"></i></div>
  <div class="orbit o4"><i class="planet p4"></i></div>
</div>`,
    css: `.system{
  position: relative;
  width: 300px;
  height: 300px;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 50%, #141a2a, #0a0d15 70%);
  border-radius: 18px;
  overflow: hidden;
}

.star{
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 32%, #fff6d8, #ffc46b 55%, #ff8f5e);
  box-shadow: 0 0 30px 8px rgba(255, 190, 110, .4);
}

.orbit{
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(154, 140, 255, .18);
  animation: orbit linear infinite;
}

.o1{ inset: 88px; animation-duration: 6s; }
.o2{ inset: 58px; animation-duration: 11s; animation-direction: reverse; }
.o3{ inset: 28px; animation-duration: 17s; }
.o4{ inset: 2px; animation-duration: 26s; animation-direction: reverse; }

.planet{
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  margin-left: -5px;
  border-radius: 50%;
}

.p1{ background: #9a8cff; box-shadow: 0 0 12px #9a8cff; }
.p2{ background: #63e0ff; box-shadow: 0 0 14px #63e0ff; width: 13px; height: 13px; top: -6px; margin-left: -6px; }
.p3{ background: #ffc46b; box-shadow: 0 0 16px #ffc46b; width: 16px; height: 16px; top: -8px; margin-left: -8px; }
.p4{ background: #b8f27c; box-shadow: 0 0 12px #b8f27c; width: 8px; height: 8px; top: -4px; margin-left: -4px; }

@keyframes orbit{
  to{ transform: rotate(360deg); }
}`,
    challenge: "Give one planet an elliptical path by scaling the orbit `scaleY(.6)` and rotating it 20°. Then explain why the planet no longer stays on the visible line."
  },

  /* ---------------------------------------------------------------- 81 */
  {
    d: 81,
    title: "Glassmorphism, done with restraint",
    cat: "Tools",
    level: 2,
    blurb: "Frosted glass is backdrop-filter plus a very thin border. Without colour behind it, it is just a grey box.",
    concepts: ["backdrop-filter", "translucency", "inner glow"],
    steps: [
      ["Blur what is behind", "`backdrop-filter: blur(14px)` samples the content behind the element, not the element itself. It needs something colourful underneath to show."],
      ["Tint, don't hide", "A translucent dark fill keeps text legible while the blur does the texture. Around 40–55% opacity is the usable range."],
      ["Add an edge", "A 1px white border at low opacity, plus a lighter top edge, makes the pane read as a physical sheet of glass."]
    ],
    html: `<div class="scene">
  <span class="orb a"></span>
  <span class="orb b"></span>
  <span class="orb c"></span>
  <div class="glass">
    <p class="k">Now playing</p>
    <h3>Midnight gradients</h3>
    <p class="sub">A 100-day playlist of small discoveries.</p>
    <div class="bar"><i></i></div>
  </div>
</div>`,
    css: `.scene{
  position: relative;
  width: min(100%, 460px);
  height: 300px;
  border-radius: 18px;
  overflow: hidden;
  background: #0a0d15;
  display: grid;
  place-items: center;
  isolation: isolate;
}

.orb{
  position: absolute;
  border-radius: 50%;
  filter: blur(30px);
  opacity: .9;
}

.a{ width: 210px; height: 210px; background: #7a5cff; top: -40px; left: -30px; }
.b{ width: 230px; height: 230px; background: #2fb6e0; bottom: -70px; right: -40px; }
.c{ width: 140px; height: 140px; background: #ff8fa3; bottom: 10px; left: 30px; opacity: .7; }

.glass{
  position: relative;
  z-index: 1;
  width: 260px;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, .22);
  background: rgba(14, 18, 28, .42);
  backdrop-filter: blur(14px) saturate(160%);
  -webkit-backdrop-filter: blur(14px) saturate(160%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .28),
    0 24px 50px -26px #000;
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, .6);
  margin-bottom: 8px;
}

.glass h3{
  font-size: 1.2rem;
  letter-spacing: -.03em;
  color: #fff;
  margin-bottom: 4px;
}

.sub{
  font-size: .76rem;
  color: rgba(255, 255, 255, .65);
  margin-bottom: 16px;
}

.bar{
  height: 4px;
  border-radius: 4px;
  background: rgba(255, 255, 255, .16);
  overflow: hidden;
}
.bar i{
  display: block;
  width: 62%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #fff, rgba(255, 255, 255, .5));
}`,
    challenge: "Remove the orbs. The glass turns into a flat dark card — the effect is entirely borrowed from what is behind it. Then lower the blur to 4px and compare."
  },

  /* ---------------------------------------------------------------- 82 */
  {
    d: 82,
    title: "Neumorphism and its trap",
    cat: "Tools",
    level: 2,
    blurb: "Soft extruded UI made from two shadows: one light, one dark. It looks lovely and it has a real accessibility problem.",
    concepts: ["dual shadows", "inset shadows", "tone-on-tone"],
    steps: [
      ["Match the surface", "Neumorphism needs the element and the background to be the same colour. The shape comes only from light and shadow."],
      ["Light from one direction", "Two shadows per element: a light one up-left and a dark one down-right. Consistent direction is what makes it read as 3D."],
      ["Know the cost", "Contrast between the surface and the page is near zero, so the control is hard to find. Always add a visible label and a focus ring."]
    ],
    html: `<div class="pad">
  <label class="switch">
    <input type="checkbox" checked>
    <span class="track"><span class="knob"></span></span>
    <span class="label">Soft shadows</span>
  </label>
  <button class="soft">Pressed surface</button>
</div>`,
    css: `body{
  background: #e5e8ef;
  color: #3a4152;
}

.pad{
  display: grid;
  gap: 26px;
  justify-items: start;
  padding: 34px;
  border-radius: 26px;
  background: #e5e8ef;
  box-shadow:
    -10px -10px 24px rgba(255, 255, 255, .95),
    12px 12px 26px rgba(160, 170, 195, .55);
}

.switch{
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: .85rem;
}

.switch input{ position: absolute; opacity: 0; pointer-events: none; }

.track{
  width: 62px;
  height: 34px;
  padding: 4px;
  display: flex;
  border-radius: 999px;
  background: #e5e8ef;
  box-shadow:
    inset 4px 4px 8px rgba(160, 170, 195, .6),
    inset -4px -4px 8px rgba(255, 255, 255, .9);
  transition: box-shadow .25s ease;
}

.knob{
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #e5e8ef;
  box-shadow:
    3px 3px 7px rgba(160, 170, 195, .6),
    -3px -3px 7px rgba(255, 255, 255, .9);
  transition: transform .28s cubic-bezier(.2, .8, .2, 1);
}

.switch input:checked + .track{ box-shadow: inset 4px 4px 8px rgba(160,170,195,.45), inset -4px -4px 8px rgba(255,255,255,.9); }
.switch input:checked + .track .knob{ transform: translateX(28px); }

.switch input:focus-visible + .track{
  outline: 2px solid #5b4dff;
  outline-offset: 4px;
}

.soft{
  border: 0;
  border-radius: 14px;
  padding: 14px 22px;
  background: #e5e8ef;
  color: #3a4152;
  font-size: .82rem;
  cursor: pointer;
  box-shadow:
    -6px -6px 14px rgba(255, 255, 255, .95),
    7px 7px 16px rgba(160, 170, 195, .55);
  transition: box-shadow .18s ease, transform .18s ease;
}

.soft:active{
  transform: translateY(1px);
  box-shadow:
    inset 5px 5px 10px rgba(160, 170, 195, .5),
    inset -5px -5px 10px rgba(255, 255, 255, .9);
}`,
    challenge: "Put the pad on a pure white page. The shadow loses its reference and the whole thing turns to mush — proof that this style depends entirely on one background colour."
  },

  /* ---------------------------------------------------------------- 83 */
  {
    d: 83,
    title: "Brutalist panel",
    cat: "Tools",
    level: 1,
    blurb: "Thick borders, hard offset shadows, zero blur. Brutalism is a set of constraints you either commit to or don't.",
    concepts: ["hard shadows", "thick borders", "type contrast"],
    steps: [
      ["Ban blur", "Every shadow is a solid offset. `box-shadow: 8px 8px 0 #000` has no softening — that is the whole aesthetic."],
      ["Commit to the border", "3px black, on everything, including the button. The heaviness is what makes the layout feel printed instead of rendered."],
      ["Break the grid once", "One rotated sticker or oversized label stops it from looking like a spreadsheet. Restraint makes the one loud thing louder."]
    ],
    html: `<div class="poster">
  <p class="stamp">No. 83</p>
  <h3>BUILD<br>UGLY<br>ON PURPOSE</h3>
  <p class="body">A panel is a rectangle. A border is a decision. Stop rounding everything to 12px.</p>
  <button class="btn">Take the brief</button>
</div>`,
    css: `body{ background: #f0e9d2; }

.poster{
  position: relative;
  width: min(100%, 360px);
  padding: 26px;
  background: #fffdf5;
  border: 3px solid #111;
  box-shadow: 10px 10px 0 #111;
}

.stamp{
  position: absolute;
  top: -16px;
  right: 18px;
  padding: 4px 10px;
  background: #ff4d3d;
  border: 3px solid #111;
  color: #111;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: .08em;
  transform: rotate(-4deg);
}

.poster h3{
  font-family: "Arial Black", Impact, sans-serif;
  font-size: clamp(2rem, 8vw, 2.7rem);
  line-height: .92;
  letter-spacing: -.03em;
  color: #111;
  margin-bottom: 16px;
}

.body{
  font-family: ui-monospace, monospace;
  font-size: .78rem;
  line-height: 1.6;
  color: #333;
  margin-bottom: 22px;
  max-width: 32ch;
}

.btn{
  border: 3px solid #111;
  background: #ffd84d;
  color: #111;
  padding: 10px 18px;
  font-family: ui-monospace, monospace;
  font-size: .78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: .06em;
  cursor: pointer;
  box-shadow: 5px 5px 0 #111;
  transition: transform .12s ease, box-shadow .12s ease;
}

.btn:hover{ transform: translate(2px, 2px); box-shadow: 3px 3px 0 #111; }
.btn:active{ transform: translate(5px, 5px); box-shadow: 0 0 0 #111; }`,
    challenge: "Soften one shadow to `0 12px 24px rgba(0,0,0,.2)` and the panel immediately looks like a normal card. The style lives or dies on that single choice."
  },

  /* ---------------------------------------------------------------- 84 */
  {
    d: 84,
    title: "clamp() calculator",
    cat: "Tools",
    level: 2,
    blurb: "Build a fluid type scale by feel. Three sliders generate the clamp() line — and a live sample that follows.",
    concepts: ["clamp()", "range inputs", "live CSS"],
    steps: [
      ["Three numbers", "Minimum size, preferred viewport unit, maximum size. Those are exactly the three arguments `clamp()` takes."],
      ["Write the CSS string", "The tool composes `clamp(min, vw, max)` and applies it to the sample text. The code output is the same string, shown as text."],
      ["Test the extremes", "Drag the max down until it equals the min. The text becomes fixed-size — a useful reminder that clamp is still a range."]
    ],
    html: `<div class="calc">
  <div class="row">
    <label for="min">Min <output id="minOut">1rem</output></label>
    <input id="min" type="range" min="0.6" max="2.4" step="0.1" value="1">
  </div>
  <div class="row">
    <label for="vw">Fluid <output id="vwOut">5vw</output></label>
    <input id="vw" type="range" min="1" max="12" step="0.5" value="5">
  </div>
  <div class="row">
    <label for="max">Max <output id="maxOut">3.2rem</output></label>
    <input id="max" type="range" min="1" max="6" step="0.1" value="3.2">
  </div>

  <div class="sample" id="sample">Fluid type</div>
  <code class="out" id="out">font-size: clamp(1rem, 5vw, 3.2rem);</code>
</div>`,
    css: `.calc{
  width: min(100%, 420px);
  display: grid;
  gap: 14px;
  padding: 20px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.row{ display: grid; gap: 6px; }

.row label{
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #8f98ad;
}

output{ color: #63e0ff; }

input[type="range"]{
  width: 100%;
  accent-color: #9a8cff;
  cursor: pointer;
}

.sample{
  margin-top: 6px;
  padding: 18px 14px;
  border-radius: 10px;
  border: 1px dashed #2f364b;
  background: #0d1016;
  color: #e9ecf5;
  font-weight: 650;
  letter-spacing: -.04em;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
}

.out{
  display: block;
  padding: 10px 12px;
  border-radius: 8px;
  background: #0a0c11;
  border: 1px solid #232838;
  font-size: 10.5px;
  color: #b8c0d6;
  overflow-x: auto;
  white-space: nowrap;
}`,
    js: `var min = document.getElementById('min');
var vw = document.getElementById('vw');
var max = document.getElementById('max');
var sample = document.getElementById('sample');
var out = document.getElementById('out');
var minOut = document.getElementById('minOut');
var vwOut = document.getElementById('vwOut');
var maxOut = document.getElementById('maxOut');

function update(){
  var a = min.value;
  var b = vw.value;
  var c = max.value;

  minOut.textContent = a + 'rem';
  vwOut.textContent = b + 'vw';
  maxOut.textContent = c + 'rem';

  var value = 'clamp(' + a + 'rem, ' + b + 'vw, ' + c + 'rem)';
  sample.style.fontSize = value;
  out.textContent = 'font-size: ' + value + ';';
}

[min, vw, max].forEach(function(el){
  el.addEventListener('input', update);
});

update();`,
    challenge: "Set min 1rem, fluid 2vw, max 4rem and watch the sample stop growing at the max. Then put the same clamp on a heading and a paragraph — the scale relationship is what makes a design feel composed."
  },

  /* ---------------------------------------------------------------- 85 */
  {
    d: 85,
    title: "Palette generator",
    cat: "Tools",
    level: 2,
    blurb: "One hue, five lightness steps. A palette is a scale, not a collection of favourite colours.",
    concepts: ["HSL", "colour scales", "programmatic design"],
    steps: [
      ["Pick the constants", "Hue comes from a slider. Saturation stays fixed so the colours belong to each other."],
      ["Walk the lightness", "Five fixed stops from 92% to 20% give you surfaces, borders, accent and text."],
      ["Label everything", "Show the hsl() value on each swatch. A palette you cannot reproduce is just a screenshot."]
    ],
    html: `<div class="gen">
  <div class="swatches" id="swatches">
    <div class="sw"><span></span></div>
    <div class="sw"><span></span></div>
    <div class="sw"><span></span></div>
    <div class="sw"><span></span></div>
    <div class="sw"><span></span></div>
  </div>
  <label class="slider" for="hue">
    <span>Hue <output id="hOut">265</output></span>
    <input id="hue" type="range" min="0" max="360" value="265">
  </label>
</div>`,
    css: `.gen{
  width: min(100%, 420px);
  display: grid;
  gap: 18px;
  padding: 20px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.swatches{
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.sw{
  height: 120px;
  display: flex;
  align-items: flex-end;
  padding: 7px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,.08);
  overflow: hidden;
}

.sw span{
  font-family: ui-monospace, monospace;
  font-size: 7.5px;
  letter-spacing: -.02em;
  writing-mode: vertical-rl;
  white-space: nowrap;
}

.slider{ display: grid; gap: 8px; }

.slider span{
  display: flex;
  justify-content: space-between;
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #8f98ad;
}

output{ color: #63e0ff; }

input[type="range"]{
  width: 100%;
  accent-color: #9a8cff;
  cursor: pointer;
}`,
    js: `var hue = document.getElementById('hue');
var hueOut = document.getElementById('hOut');
var swatches = document.querySelectorAll('.sw');
var steps = [92, 78, 62, 42, 22];

function update(){
  var h = hue.value;
  hueOut.textContent = h;

  swatches.forEach(function(sw, index){
    var l = steps[index];
    var color = 'hsl(' + h + ' 72% ' + l + '%)';
    sw.style.background = color;
    sw.querySelector('span').textContent = color;
    sw.querySelector('span').style.color = l > 55 ? 'hsl(' + h + ' 40% 15%)' : 'hsl(' + h + ' 60% 92%)';
  });
}

hue.addEventListener('input', update);
update();`,
    challenge: "Add a saturation slider and set it to 30%. The palette turns muted and grown-up — and you have discovered that perceived colour depends on the whole system."
  },

  /* ---------------------------------------------------------------- 86 */
  {
    d: 86,
    title: "Contrast checker",
    cat: "Tools",
    level: 2,
    blurb: "WCAG contrast is a formula, not a feeling. This tool computes the ratio and tells you which standard you pass.",
    concepts: ["relative luminance", "WCAG AA / AAA", "accessibility"],
    steps: [
      ["Linearise the channels", "sRGB values are not linear. Each channel is divided by 255 and passed through the gamma curve before weighting."],
      ["Weight for perception", "Green contributes most, blue least: 0.2126 / 0.7152 / 0.0722. That is why pure blue text on black is so hard to read."],
      ["Compare to the thresholds", "4.5:1 for normal text (AA), 3:1 for large text, 7:1 for AAA. Anything below 3:1 should not ship as body text."]
    ],
    html: `<div class="check">
  <div class="pickers">
    <label>Background <input id="bg" type="color" value="#12151d"></label>
    <label>Text <input id="fg" type="color" value="#e9ecf5"></label>
  </div>
  <div class="preview" id="preview">The quick brown fox</div>
  <div class="score">
    <strong id="ratio">—</strong>
    <span>contrast ratio</span>
  </div>
  <div class="badges" id="badges"></div>
</div>`,
    css: `.check{
  width: min(100%, 400px);
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.pickers{ display: flex; gap: 12px; }

.pickers label{
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #232838;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8f98ad;
}

input[type="color"]{
  width: 34px;
  height: 22px;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
}

.preview{
  padding: 24px 18px;
  border-radius: 10px;
  font-size: 1rem;
  text-align: center;
  transition: background .2s ease, color .2s ease;
}

.score{
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.score strong{
  font-size: 1.8rem;
  letter-spacing: -.05em;
  color: #e9ecf5;
}

.score span{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}

.badges{ display: flex; flex-wrap: wrap; gap: 6px; }

.badge{
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid #2b3145;
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: #6b7488;
}

.badge.pass{
  border-color: rgba(184, 242, 124, .4);
  background: rgba(184, 242, 124, .1);
  color: #b8f27c;
}

.badge.fail{
  border-color: rgba(255, 143, 163, .35);
  background: rgba(255, 143, 163, .08);
  color: #ff8fa3;
}`,
    js: `var bg = document.getElementById('bg');
var fg = document.getElementById('fg');
var preview = document.getElementById('preview');
var ratioEl = document.getElementById('ratio');
var badges = document.getElementById('badges');

function channels(hex){
  var value = hex.replace('#', '');
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16)
  ];
}

function luminance(hex){
  var weights = [0.2126, 0.7152, 0.0722];
  var sum = 0;

  channels(hex).forEach(function(channel, index){
    var v = channel / 255;
    var linear = v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    sum += linear * weights[index];
  });

  return sum;
}

function contrast(a, b){
  var la = luminance(a);
  var lb = luminance(b);
  var hi = Math.max(la, lb);
  var lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function badge(label, pass){
  return '<span class="badge ' + (pass ? 'pass' : 'fail') + '">' + label + '</span>';
}

function update(){
  var ratio = contrast(bg.value, fg.value);

  preview.style.background = bg.value;
  preview.style.color = fg.value;
  ratioEl.textContent = ratio.toFixed(2) + ':1';

  badges.innerHTML =
    badge('AA text 4.5', ratio >= 4.5) +
    badge('AA large 3', ratio >= 3) +
    badge('AAA text 7', ratio >= 7);
}

bg.addEventListener('input', update);
fg.addEventListener('input', update);
update();`,
    challenge: "Set the background to `#767676` and the text to white. The ratio lands near 4.5 — right at the AA line. Then try the same pair as 24px bold text and see why the large-text threshold exists."
  },

  /* ---------------------------------------------------------------- 87 */
  {
    d: 87,
    title: "Box-shadow generator",
    cat: "Tools",
    level: 2,
    blurb: "Four sliders, one colour, live CSS. Shadows are offsets and blur — being able to dial them is a genuinely useful skill.",
    concepts: ["box-shadow", "rgba()", "live output"],
    steps: [
      ["Offset before blur", "X and Y place the shadow; blur softens it. Increasing blur without changing the offset makes the shadow look like a glow."],
      ["Spread changes size", "Positive spread grows the shadow before blurring — perfect for solid rings. Negative spread tightens it under the element."],
      ["Colour with alpha", "Use a low-alpha shadow, not grey. A shadow tinted with the surface colour reads as light, not dirt."]
    ],
    html: `<div class="gen">
  <div class="preview"><div class="box" id="box"></div></div>

  <div class="controls">
    <label>X <input id="x" type="range" min="-40" max="40" value="0"></label>
    <label>Y <input id="y" type="range" min="-40" max="40" value="18"></label>
    <label>Blur <input id="blur" type="range" min="0" max="80" value="36"></label>
    <label>Spread <input id="spread" type="range" min="-20" max="40" value="-8"></label>
    <label>Alpha <input id="alpha" type="range" min="0" max="100" value="55"></label>
    <label class="color">Colour <input id="color" type="color" value="#000000"></label>
  </div>

  <code class="out" id="out"></code>
</div>`,
    css: `.gen{
  width: min(100%, 420px);
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.preview{
  display: grid;
  place-items: center;
  height: 160px;
  border-radius: 10px;
  background:
    radial-gradient(70% 90% at 50% 0%, rgba(154,140,255,.1), transparent 60%),
    #0d1016;
}

.box{
  width: 96px;
  height: 96px;
  border-radius: 16px;
  background: linear-gradient(140deg, #9a8cff, #63e0ff);
}

.controls{
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 14px;
}

.controls label{
  display: grid;
  gap: 4px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8f98ad;
}

input[type="range"]{ width: 100%; accent-color: #9a8cff; }

.color{ grid-column: 1 / -1; }
input[type="color"]{
  width: 100%;
  height: 26px;
  border: 1px solid #232838;
  border-radius: 6px;
  background: #0d1016;
  cursor: pointer;
}

.out{
  block-size: auto;
  padding: 10px 12px;
  border-radius: 8px;
  background: #0a0c11;
  border: 1px solid #232838;
  font-size: 10px;
  line-height: 1.6;
  color: #b8c0d6;
  word-break: break-word;
}`,
    js: `var x = document.getElementById('x');
var y = document.getElementById('y');
var blur = document.getElementById('blur');
var spread = document.getElementById('spread');
var alpha = document.getElementById('alpha');
var color = document.getElementById('color');
var box = document.getElementById('box');
var out = document.getElementById('out');
var inputs = [x, y, blur, spread, alpha, color];

function rgb(hex){
  var v = hex.replace('#', '');
  return [
    parseInt(v.slice(0, 2), 16),
    parseInt(v.slice(2, 4), 16),
    parseInt(v.slice(4, 6), 16)
  ];
}

function update(){
  var c = rgb(color.value);
  var a = (alpha.value / 100).toFixed(2);
  var value = x.value + 'px ' + y.value + 'px ' + blur.value + 'px ' +
    spread.value + 'px rgba(' + c[0] + ', ' + c[1] + ', ' + c[2] + ', ' + a + ')';

  box.style.boxShadow = value;
  out.textContent = 'box-shadow: ' + value + ';';
}

inputs.forEach(function(input){
  input.addEventListener('input', update);
});

update();`,
    challenge: "Set spread to 16, blur to 0, and alpha to 1. You now have a solid offset shadow — the brutalist look from day 83. One generator, two aesthetics."
  },

  /* ---------------------------------------------------------------- 88 */
  {
    d: 88,
    title: "Blob radius generator",
    cat: "Tools",
    level: 2,
    blurb: "Four sliders shape an organic blob. The slash syntax lets you set horizontal and vertical radii separately.",
    concepts: ["border-radius slash", "asymmetric values", "copyable CSS"],
    steps: [
      ["Four values, not eight", "`a b c d` applies clockwise. Adding `/ e f g h` sets the vertical radius for each corner independently."],
      ["Cross the values", "Using the same set for horizontal and vertical but rotated gives a smooth, organic asymmetry instead of a lopsided box."],
      ["Stay in percentages", "Percentage radii scale with the element, so the same CSS works at any size — and nothing can overflow its box."]
    ],
    html: `<div class="gen">
  <div class="preview"><div class="blob" id="blob"></div></div>
  <div class="controls">
    <label>A <input id="a" type="range" min="0" max="100" value="42"></label>
    <label>B <input id="b" type="range" min="0" max="100" value="58"></label>
    <label>C <input id="c" type="range" min="0" max="100" value="63"></label>
    <label>D <input id="d" type="range" min="0" max="100" value="37"></label>
  </div>
  <code class="out" id="out"></code>
</div>`,
    css: `.gen{
  width: min(100%, 400px);
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.preview{
  display: grid;
  place-items: center;
  height: 210px;
  border-radius: 10px;
  background: #0d1016;
}

.blob{
  width: 150px;
  height: 150px;
  background: linear-gradient(140deg, #9a8cff, #63e0ff 60%, #b8f27c);
  box-shadow: 0 24px 50px -26px rgba(154, 140, 255, .9);
}

.controls{
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 14px;
}

.controls label{
  display: grid;
  gap: 4px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8f98ad;
}

input[type="range"]{ width: 100%; accent-color: #9a8cff; }

.out{
  padding: 10px 12px;
  border-radius: 8px;
  background: #0a0c11;
  border: 1px solid #232838;
  font-size: 10px;
  line-height: 1.6;
  color: #b8c0d6;
  word-break: break-word;
}`,
    js: `var ids = ['a', 'b', 'c', 'd'];
var inputs = ids.map(function(id){ return document.getElementById(id); });
var blob = document.getElementById('blob');
var out = document.getElementById('out');

function update(){
  var a = inputs[0].value;
  var b = inputs[1].value;
  var c = inputs[2].value;
  var d = inputs[3].value;

  var value = a + '% ' + b + '% ' + c + '% ' + d + '% / ' +
              d + '% ' + a + '% ' + b + '% ' + c + '%';

  blob.style.borderRadius = value;
  out.textContent = 'border-radius: ' + value + ';';
}

inputs.forEach(function(input){
  input.addEventListener('input', update);
});

update();`,
    challenge: "Set every value to 50% — a circle. Then set A and C to 100 with B and D at 0. You have a leaf. Every organic shape is a variation on those four numbers."
  },

  /* ---------------------------------------------------------------- 89 */
  {
    d: 89,
    title: "Gradient generator",
    cat: "Tools",
    level: 1,
    blurb: "Two colours and an angle. Dial a gradient by eye, then copy the line it produces.",
    concepts: ["linear-gradient", "angle", "colour interpolation"],
    steps: [
      ["Angle first", "0deg is up, 90deg is right, 135deg is down-right. Most usable gradients sit between 90 and 180."],
      ["Two stops are enough", "A two-stop gradient is calm. Add a middle stop only when you need to control the transition's midpoint."],
      ["Check the text", "A beautiful gradient is useless if white text fails contrast on one end. Test the lightest and darkest corners."]
    ],
    html: `<div class="gen">
  <div class="preview" id="preview"><span>gradient</span></div>
  <div class="pickers">
    <label>From <input id="c1" type="color" value="#9a8cff"></label>
    <label>To <input id="c2" type="color" value="#63e0ff"></label>
  </div>
  <label class="angle">Angle <output id="aOut">135deg</output>
    <input id="angle" type="range" min="0" max="360" value="135">
  </label>
  <code class="out" id="out"></code>
</div>`,
    css: `.gen{
  width: min(100%, 400px);
  display: grid;
  gap: 14px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.preview{
  height: 150px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  transition: background .15s ease;
}

.preview span{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, .85);
  text-shadow: 0 1px 8px rgba(0, 0, 0, .35);
}

.pickers{ display: flex; gap: 12px; }

.pickers label{
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid #232838;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8f98ad;
}

input[type="color"]{
  width: 34px;
  height: 22px;
  border: 0;
  padding: 0;
  background: none;
  cursor: pointer;
}

.angle{
  display: grid;
  gap: 6px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8f98ad;
}

.angle output{ float: right; color: #63e0ff; }

input[type="range"]{ width: 100%; accent-color: #9a8cff; }

.out{
  padding: 10px 12px;
  border-radius: 8px;
  background: #0a0c11;
  border: 1px solid #232838;
  font-size: 10px;
  color: #b8c0d6;
  word-break: break-word;
}`,
    js: `var c1 = document.getElementById('c1');
var c2 = document.getElementById('c2');
var angle = document.getElementById('angle');
var aOut = document.getElementById('aOut');
var preview = document.getElementById('preview');
var out = document.getElementById('out');

function update(){
  var value = 'linear-gradient(' + angle.value + 'deg, ' + c1.value + ', ' + c2.value + ')';

  aOut.textContent = angle.value + 'deg';
  preview.style.background = value;
  out.textContent = 'background: ' + value + ';';
}

[c1, c2, angle].forEach(function(input){
  input.addEventListener('input', update);
});

update();`,
    challenge: "Add a third colour and a midpoint stop at 55%. Now the gradient has a direction and a moment — that is how you get those layered sunset blends."
  },

  /* ---------------------------------------------------------------- 90 */
  {
    d: 90,
    title: "Pomodoro timer",
    cat: "Tools",
    level: 2,
    blurb: "A 25-minute focus timer with a conic progress ring. Real state, real intervals, and a ring that fills by percentage.",
    concepts: ["setInterval", "conic progress", "state handling"],
    steps: [
      ["Store time in seconds", "Integers avoid floating-point drift. Minutes and seconds are only a formatting concern at render time."],
      ["Pause without resetting", "Keep `remaining` in state and clear the interval on pause. Restarting the interval must not restart the clock."],
      ["Paint the ring with a variable", "Update `--p` on each tick and let `conic-gradient` do the visual work. CSS stays declarative even while JS changes."]
    ],
    html: `<div class="pomo">
  <div class="ring" id="ring">
    <div class="face">
      <p id="mode">focus</p>
      <strong id="time">25:00</strong>
      <span id="hint">ready</span>
    </div>
  </div>

  <div class="modes">
    <button data-min="25" class="is-active">Focus</button>
    <button data-min="5">Break</button>
    <button data-min="15">Long</button>
  </div>

  <div class="actions">
    <button id="start" class="primary">Start</button>
    <button id="reset">Reset</button>
  </div>
</div>`,
    css: `.pomo{
  display: grid;
  justify-items: center;
  gap: 16px;
}

.ring{
  --p: 0%;
  width: 210px;
  height: 210px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: conic-gradient(#9a8cff var(--p), #232838 var(--p));
  transition: background .4s linear;
}

.face{
  width: 182px;
  height: 182px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
  border-radius: 50%;
  background: #0f1117;
  border: 1px solid #232838;
}

.face p{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: #9a8cff;
}

.face strong{
  font-family: ui-monospace, monospace;
  font-size: 2.4rem;
  font-weight: 600;
  letter-spacing: -.05em;
  color: #e9ecf5;
  font-variant-numeric: tabular-nums;
}

.face span{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #4d5568;
}

.modes{
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 999px;
  border: 1px solid #262c3e;
  background: #12151d;
}

.modes button{
  border: 0;
  border-radius: 999px;
  padding: 6px 13px;
  background: transparent;
  color: #7c859c;
  font-size: .72rem;
  cursor: pointer;
}

.modes button.is-active{ background: #e9ecf5; color: #0b0c10; font-weight: 650; }

.actions{ display: flex; gap: 8px; }

.actions button{
  border: 1px solid #2f364b;
  border-radius: 999px;
  padding: 9px 20px;
  background: transparent;
  color: #cfd5e6;
  font-size: .8rem;
  cursor: pointer;
}

.actions .primary{
  border: 0;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-weight: 650;
}`,
    js: `var ring = document.getElementById('ring');
var timeEl = document.getElementById('time');
var modeEl = document.getElementById('mode');
var hintEl = document.getElementById('hint');
var startBtn = document.getElementById('start');
var resetBtn = document.getElementById('reset');
var modeBtns = document.querySelectorAll('.modes button');

var total = 25 * 60;
var left = total;
var timer = null;

function render(){
  var m = Math.floor(left / 60);
  var s = left % 60;
  timeEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;

  var done = total === 0 ? 0 : (total - left) / total;
  ring.style.setProperty('--p', (done * 100) + '%');
}

function stop(){
  clearInterval(timer);
  timer = null;
  startBtn.textContent = 'Start';
  hintEl.textContent = left === total ? 'ready' : 'paused';
}

function start(){
  if (timer) { stop(); return; }

  startBtn.textContent = 'Pause';
  hintEl.textContent = 'running';

  timer = setInterval(function(){
    left -= 1;
    if (left <= 0){
      left = 0;
      render();
      stop();
      hintEl.textContent = 'done';
      return;
    }
    render();
  }, 1000);
}

startBtn.addEventListener('click', start);

resetBtn.addEventListener('click', function(){
  stop();
  left = total;
  render();
  hintEl.textContent = 'ready';
});

modeBtns.forEach(function(btn){
  btn.addEventListener('click', function(){
    stop();
    total = parseInt(btn.dataset.min, 10) * 60;
    left = total;
    modeEl.textContent = btn.textContent.toLowerCase();
    modeBtns.forEach(function(b){ b.classList.toggle('is-active', b === btn); });
    render();
    hintEl.textContent = 'ready';
  });
});

render();`,
    challenge: "Add a beep with the Web Audio API on completion, then remove it. The better upgrade is a `document.title` change — people keep the tab in the background."
  },

  /* ---------------------------------------------------------------- 91 */
  {
    d: 91,
    title: "Stopwatch",
    cat: "Tools",
    level: 2,
    blurb: "Hundredths of a second, start, stop, reset. Timing with `performance.now()` instead of counting intervals.",
    concepts: ["performance.now", "requestAnimationFrame", "elapsed time"],
    steps: [
      ["Record a start stamp", "`performance.now()` is monotonic and immune to clock changes. Store it when you start, not a count of ticks."],
      ["Compute elapsed on render", "Each frame, elapsed = now − start + accumulated. Display never drifts, even if frames are dropped."],
      ["Format only at the end", "Do the maths in milliseconds and convert to mm:ss.cs at display time. Keep the data and the presentation separate."]
    ],
    html: `<div class="watch">
  <p class="display" id="display">00:00.00</p>
  <div class="actions">
    <button id="start" class="primary">Start</button>
    <button id="reset">Reset</button>
  </div>
  <p class="hint">performance.now() · no drift</p>
</div>`,
    css: `.watch{
  display: grid;
  justify-items: center;
  gap: 22px;
}

.display{
  font-family: ui-monospace, monospace;
  font-size: clamp(2.4rem, 12vw, 3.6rem);
  letter-spacing: -.06em;
  font-variant-numeric: tabular-nums;
  color: #e9ecf5;
  text-shadow: 0 0 30px rgba(99, 224, 255, .25);
}

.actions{ display: flex; gap: 10px; }

.actions button{
  border: 1px solid #2f364b;
  border-radius: 999px;
  padding: 10px 24px;
  background: transparent;
  color: #cfd5e6;
  font-size: .82rem;
  cursor: pointer;
  transition: border-color .18s ease;
}
.actions button:hover{ border-color: #3d4463; }

.actions .primary{
  border: 0;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-weight: 650;
}

.hint{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #4d5568;
}`,
    js: `var display = document.getElementById('display');
var startBtn = document.getElementById('start');
var resetBtn = document.getElementById('reset');

var running = false;
var startStamp = 0;
var accumulated = 0;
var frame = null;

function pad(value, size){
  var s = String(value);
  while (s.length < size) s = '0' + s;
  return s;
}

function format(ms){
  var totalCs = Math.floor(ms / 10);
  var cs = totalCs % 100;
  var totalSeconds = Math.floor(totalCs / 100);
  var s = totalSeconds % 60;
  var m = Math.floor(totalSeconds / 60);
  return pad(m, 2) + ':' + pad(s, 2) + '.' + pad(cs, 2);
}

function render(ms){
  display.textContent = format(ms);
}

function loop(){
  render(accumulated + (performance.now() - startStamp));
  frame = requestAnimationFrame(loop);
}

startBtn.addEventListener('click', function(){
  if (running){
    running = false;
    accumulated += performance.now() - startStamp;
    cancelAnimationFrame(frame);
    startBtn.textContent = 'Start';
    return;
  }

  running = true;
  startStamp = performance.now();
  startBtn.textContent = 'Stop';
  loop();
});

resetBtn.addEventListener('click', function(){
  running = false;
  cancelAnimationFrame(frame);
  accumulated = 0;
  startBtn.textContent = 'Start';
  render(0);
});

render(0);`,
    challenge: "Replace `performance.now()` with `Date.now()` and change the system clock while it runs. That is the bug this API exists to prevent."
  },

  /* ---------------------------------------------------------------- 92 */
  {
    d: 92,
    title: "New-year countdown",
    cat: "Tools",
    level: 1,
    blurb: "Four numbers, one target date, updated every second. Date maths is fiddly — the structure of the display is not.",
    concepts: ["Date arithmetic", "setInterval", "tabular numbers"],
    steps: [
      ["Build the target", "`new Date(year + 1, 0, 1)` gives the next January 1st in local time. Avoid parsing date strings by hand."],
      ["Convert to units", "Compute the difference in milliseconds, then divide down to days, hours, minutes and seconds. Round down at each step."],
      ["Keep the width stable", "`font-variant-numeric: tabular-nums` stops the layout jittering as digits change. Small detail, huge difference."]
    ],
    html: `<div class="clock">
  <p class="kicker">Until the next year</p>
  <div class="units">
    <div class="unit"><strong id="d">—</strong><span>days</span></div>
    <div class="unit"><strong id="h">—</strong><span>hours</span></div>
    <div class="unit"><strong id="m">—</strong><span>min</span></div>
    <div class="unit"><strong id="s">—</strong><span>sec</span></div>
  </div>
  <p class="target" id="target"></p>
</div>`,
    css: `.clock{
  display: grid;
  justify-items: center;
  gap: 18px;
  padding: 26px 24px;
  border: 1px solid #262c3e;
  border-radius: 18px;
  background:
    radial-gradient(80% 100% at 50% 0%, rgba(154,140,255,.14), transparent 60%),
    #12151d;
}

.kicker{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: #8f98ad;
}

.units{ display: flex; gap: 10px; }

.unit{
  min-width: 66px;
  padding: 12px 8px;
  display: grid;
  justify-items: center;
  gap: 3px;
  border-radius: 10px;
  background: #0d1016;
  border: 1px solid #232838;
}

.unit strong{
  font-family: ui-monospace, monospace;
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -.05em;
  color: #e9ecf5;
  font-variant-numeric: tabular-nums;
}

.unit span{
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #4d5568;
}

.target{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .1em;
  color: #6b7488;
}`,
    js: `var dEl = document.getElementById('d');
var hEl = document.getElementById('h');
var mEl = document.getElementById('m');
var sEl = document.getElementById('s');
var targetEl = document.getElementById('target');

var now = new Date();
var target = new Date(now.getFullYear() + 1, 0, 1);
targetEl.textContent = 'target: ' + target.toDateString();

function pad(n){ return n < 10 ? '0' + n : String(n); }

function update(){
  var diff = target - new Date();

  if (diff < 0) diff = 0;

  var days = Math.floor(diff / 86400000);
  var hours = Math.floor((diff % 86400000) / 3600000);
  var mins = Math.floor((diff % 3600000) / 60000);
  var secs = Math.floor((diff % 60000) / 1000);

  dEl.textContent = pad(days);
  hEl.textContent = pad(hours);
  mEl.textContent = pad(mins);
  sEl.textContent = pad(secs);
}

update();
setInterval(update, 1000);`,
    challenge: "Make the units flip with a small scale animation when the value changes. Then remove it — a countdown that flashes every second is exhausting."
  },

  /* ---------------------------------------------------------------- 93 */
  {
    d: 93,
    title: "Tip splitter",
    cat: "Tools",
    level: 1,
    blurb: "Bill, tip, people. Three inputs, one derived total, and a reminder that rounding money is a design decision.",
    concepts: ["Number inputs", "derived state", "rounding"],
    steps: [
      ["Keep the raw inputs", "Store the bill, tip percentage and people count separately. Every output is computed from those three — never stored twice."],
      ["Compute once", "A single `update()` reads the inputs and writes both totals. One source of truth keeps the UI consistent."],
      ["Round at the edge", "Use `toFixed(2)` only when displaying. Rounding mid-calculation is how totals stop adding up."]
    ],
    html: `<div class="split">
  <label class="bill">Bill <span>$</span><input id="bill" type="number" min="0" step="0.01" value="128"></label>

  <div class="tips" id="tips">
    <button data-tip="10">10%</button>
    <button data-tip="15" class="is-active">15%</button>
    <button data-tip="20">20%</button>
  </div>

  <div class="people">
    <span>People</span>
    <button id="minus" aria-label="Fewer people">−</button>
    <strong id="count">2</strong>
    <button id="plus" aria-label="More people">+</button>
  </div>

  <div class="result">
    <p class="each"><small>each</small><strong id="each">$0.00</strong></p>
    <p class="total" id="total">total $0.00</p>
  </div>
</div>`,
    css: `.split{
  width: min(100%, 360px);
  display: grid;
  gap: 12px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.bill{
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #232838;
  background: #0d1016;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: #6b7488;
}

.bill span{ color: #9a8cff; }

.bill input{
  flex: 1;
  min-width: 0;
  border: 0;
  background: none;
  outline: none;
  color: #e9ecf5;
  font-family: ui-monospace, monospace;
  font-size: 1.1rem;
  text-align: right;
}

.tips{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }

.tips button{
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #262c3e;
  background: transparent;
  color: #8f98ad;
  font-size: .76rem;
  cursor: pointer;
  transition: background .16s ease, color .16s ease, border-color .16s ease;
}

.tips button.is-active{
  background: rgba(154, 140, 255, .14);
  border-color: rgba(154, 140, 255, .45);
  color: #c9c1ff;
}

.people{
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #232838;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: #8f98ad;
}

.people strong{
  min-width: 20px;
  text-align: center;
  color: #e9ecf5;
  font-size: .95rem;
}

.people button{
  width: 26px;
  height: 26px;
  border-radius: 7px;
  border: 1px solid #2f364b;
  background: transparent;
  color: #cfd5e6;
  cursor: pointer;
}
.people button:first-of-type{ margin-left: auto; }

.result{ text-align: right; padding-top: 4px; }

.each{
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 8px;
}
.each small{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}
.each strong{
  font-size: 1.8rem;
  letter-spacing: -.05em;
  color: #63e0ff;
}

.total{
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  color: #6b7488;
}`,
    js: `var bill = document.getElementById('bill');
var countEl = document.getElementById('count');
var eachEl = document.getElementById('each');
var totalEl = document.getElementById('total');
var tips = document.querySelectorAll('#tips button');
var minus = document.getElementById('minus');
var plus = document.getElementById('plus');

var tip = 15;
var people = 2;

function update(){
  var amount = parseFloat(bill.value) || 0;
  var total = amount * (1 + tip / 100);
  var each = people > 0 ? total / people : 0;

  countEl.textContent = people;
  eachEl.textContent = '$' + each.toFixed(2);
  totalEl.textContent = 'total $' + total.toFixed(2) + ' · ' + tip + '% tip';
}

tips.forEach(function(btn){
  btn.addEventListener('click', function(){
    tip = parseInt(btn.dataset.tip, 10);
    tips.forEach(function(b){ b.classList.toggle('is-active', b === btn); });
    update();
  });
});

minus.addEventListener('click', function(){
  people = Math.max(1, people - 1);
  update();
});

plus.addEventListener('click', function(){
  people = Math.min(20, people + 1);
  update();
});

bill.addEventListener('input', update);
update();`,
    challenge: "Change `toFixed(2)` to `Math.ceil(each * 100) / 100` so every person rounds up. Someone always pays the extra cent — decide who, and say so in the UI."
  },

  /* ---------------------------------------------------------------- 94 */
  {
    d: 94,
    title: "px ↔ rem converter",
    cat: "Tools",
    level: 1,
    blurb: "A tiny converter that makes the rem relationship obvious. Change the base and every value moves.",
    concepts: ["rem vs px", "unit maths", "live conversion"],
    steps: [
      ["Remember the base", "One rem equals the root font size, usually 16px. Everything else is a ratio against that number."],
      ["Divide for rem", "Pixels to rem is `px / base`. Rem to pixels is `rem * base`. There is no other maths involved."],
      ["Keep the base visible", "Showing the base size next to the results explains why accessibility settings can rescale an entire rem-based layout."]
    ],
    html: `<div class="conv">
  <label class="line">Value <input id="val" type="number" value="24" step="0.5"></label>
  <label class="line">Base (px) <input id="base" type="number" value="16" step="1"></label>

  <div class="results">
    <p><span>px</span><strong id="px">24px</strong></p>
    <p><span>rem</span><strong id="rem">1.5rem</strong></p>
    <p><span>em</span><strong id="em">1.5em</strong></p>
  </div>

  <p class="note">1rem = the root font size. 1em = the parent's font size.</p>
</div>`,
    css: `.conv{
  width: min(100%, 340px);
  display: grid;
  gap: 10px;
  padding: 18px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.line{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid #232838;
  background: #0d1016;
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #8f98ad;
}

.line input{
  width: 90px;
  border: 0;
  background: none;
  outline: none;
  color: #e9ecf5;
  font-family: ui-monospace, monospace;
  font-size: 1rem;
  text-align: right;
}

.results{ display: grid; gap: 6px; margin-top: 4px; }

.results p{
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, .025);
}

.results span{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}

.results strong{
  font-family: ui-monospace, monospace;
  font-size: .95rem;
  color: #63e0ff;
  font-weight: 500;
}

.note{
  font-size: .7rem;
  line-height: 1.5;
  color: #4d5568;
  margin-top: 4px;
}`,
    js: `var val = document.getElementById('val');
var base = document.getElementById('base');
var pxEl = document.getElementById('px');
var remEl = document.getElementById('rem');
var emEl = document.getElementById('em');

function update(){
  var v = parseFloat(val.value) || 0;
  var b = parseFloat(base.value) || 16;
  var rem = v / b;

  pxEl.textContent = v + 'px';
  remEl.textContent = (Math.round(rem * 1000) / 1000) + 'rem';
  emEl.textContent = (Math.round(rem * 1000) / 1000) + 'em';
}

val.addEventListener('input', update);
base.addEventListener('input', update);
update();`,
    challenge: "Set the base to 20px and the value to 24. The same pixels become 1.2rem instead of 1.5rem — that is exactly how rem-based layouts respond to a user's font-size setting."
  },

  /* ---------------------------------------------------------------- 95 */
  {
    d: 95,
    title: "Tic-tac-toe",
    cat: "Tools",
    level: 2,
    blurb: "Nine buttons, two players, eight win lines. A complete little game with no framework and no canvas.",
    concepts: ["CSS grid", "game state", "derived UI"],
    steps: [
      ["Model the board as an array", "Nine slots, `X`, `O` or empty. The DOM is a projection of that array — never the source of truth."],
      ["Check wins after every move", "Eight fixed lines. A win is any line where all three slots are equal and not empty."],
      ["Disable, don't hide", "Played cells get `disabled`. That prevents double moves and keeps the grid's layout stable."]
    ],
    html: `<div class="game">
  <p class="status" id="status">X to play</p>
  <div class="board" id="board">
    <button></button><button></button><button></button>
    <button></button><button></button><button></button>
    <button></button><button></button><button></button>
  </div>
  <button class="reset" id="reset">New game</button>
</div>`,
    css: `.game{
  display: grid;
  justify-items: center;
  gap: 14px;
}

.status{
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #8f98ad;
  min-height: 14px;
}

.board{
  display: grid;
  grid-template-columns: repeat(3, 76px);
  gap: 7px;
}

.board button{
  width: 76px;
  height: 76px;
  border-radius: 12px;
  border: 1px solid #262c3e;
  background: #12151d;
  color: #63e0ff;
  font-family: ui-monospace, monospace;
  font-size: 1.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background .16s ease, border-color .16s ease, color .16s ease;
}

.board button:hover:not(:disabled){ background: #171c28; border-color: #3a4160; }

.board button:disabled{ cursor: default; }

.board button.o{ color: #ffc46b; }

.board button.win{
  border-color: rgba(184, 242, 124, .6);
  background: rgba(184, 242, 124, .1);
  color: #b8f27c;
}

.reset{
  border: 1px solid #2f364b;
  border-radius: 999px;
  padding: 8px 18px;
  background: transparent;
  color: #cfd5e6;
  font-size: .78rem;
  cursor: pointer;
}`,
    js: `var boardEl = document.getElementById('board');
var statusEl = document.getElementById('status');
var resetEl = document.getElementById('reset');

var cells = [''];
var buttons = document.querySelectorAll('.board button');
var lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

var board = ['', '', '', '', '', '', '', '', ''];
var turn = 'X';
var over = false;

function winner(){
  for (var i = 0; i < lines.length; i++){
    var line = lines[i];
    var a = board[line[0]];
    var b = board[line[1]];
    var c = board[line[2]];
    if (a && a === b && a === c) return { mark: a, line: line };
  }
  return null;
}

function paint(){
  buttons.forEach(function(btn, index){
    btn.textContent = board[index];
    btn.disabled = Boolean(board[index]) || over;
    btn.classList.toggle('o', board[index] === 'O');
  });
}

function updateStatus(){
  var won = winner();

  buttons.forEach(function(btn){ btn.classList.remove('win'); });

  if (won){
    over = true;
    statusEl.textContent = won.mark + ' wins';
    won.line.forEach(function(index){ buttons[index].classList.add('win'); });
    paint();
    return;
  }

  if (board.indexOf('') === -1){
    over = true;
    statusEl.textContent = 'draw';
    paint();
    return;
  }

  statusEl.textContent = turn + ' to play';
}

buttons.forEach(function(btn, index){
  btn.addEventListener('click', function(){
    if (over || board[index]) return;
    board[index] = turn;
    turn = turn === 'X' ? 'O' : 'X';
    paint();
    updateStatus();
  });
});

resetEl.addEventListener('click', function(){
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X';
  over = false;
  statusEl.textContent = 'X to play';
  buttons.forEach(function(btn){ btn.classList.remove('win'); });
  paint();
});

paint();`,
    challenge: "Add a score counter for X and O that survives a reset. Then add a simple 'best of three' rule — the game logic is trivial, the state design is the real exercise."
  },

  /* ---------------------------------------------------------------- 96 */
  {
    d: 96,
    title: "Dice roller",
    cat: "Tools",
    level: 2,
    blurb: "One die, six pip layouts, a shake on roll. Pips as radial gradients keep the markup to a single element.",
    concepts: ["radial gradients", "data attributes", "animation restart"],
    steps: [
      ["One element, six states", "Each face is a `data-v` attribute. CSS draws the pips with radial gradients positioned by percentage."],
      ["Re-trigger the animation", "Removing and re-adding a class on the same frame does not replay it. Force a reflow with `element.offsetWidth` first."],
      ["Respect the roll", "Random numbers are the point. Do not 'fix' the distribution to make the demo look better."]
    ],
    html: `<div class="roll">
  <div class="die" id="die" data-v="1"></div>
  <button id="rollBtn">Roll</button>
  <p class="last" id="last">Rolled 1</p>
</div>`,
    css: `.roll{
  display: grid;
  justify-items: center;
  gap: 18px;
}

.die{
  width: 128px;
  height: 128px;
  border-radius: 24px;
  background-color: #f2eee4;
  box-shadow:
    inset -8px -8px 0 rgba(0, 0, 0, .07),
    inset 6px 6px 0 rgba(255, 255, 255, .7),
    0 24px 40px -22px #000;
  background-repeat: no-repeat;
}

.die[data-v="1"]{
  background-image: radial-gradient(circle at 50% 50%, #1c1a17 0 10px, transparent 10.5px);
}

.die[data-v="2"]{
  background-image:
    radial-gradient(circle at 30% 30%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 70%, #1c1a17 0 10px, transparent 10.5px);
}

.die[data-v="3"]{
  background-image:
    radial-gradient(circle at 28% 28%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 50% 50%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 72% 72%, #1c1a17 0 10px, transparent 10.5px);
}

.die[data-v="4"]{
  background-image:
    radial-gradient(circle at 30% 30%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 30%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 30% 70%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 70%, #1c1a17 0 10px, transparent 10.5px);
}

.die[data-v="5"]{
  background-image:
    radial-gradient(circle at 30% 30%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 30%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 50% 50%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 30% 70%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 70%, #1c1a17 0 10px, transparent 10.5px);
}

.die[data-v="6"]{
  background-image:
    radial-gradient(circle at 30% 22%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 22%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 30% 50%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 50%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 30% 78%, #1c1a17 0 10px, transparent 10.5px),
    radial-gradient(circle at 70% 78%, #1c1a17 0 10px, transparent 10.5px);
}

.die.rolling{ animation: shake .45s cubic-bezier(.36, .07, .19, .97); }

@keyframes shake{
  10%, 90%{ transform: translate(-2px, 1px) rotate(-3deg); }
  20%, 80%{ transform: translate(4px, -2px) rotate(4deg); }
  30%, 50%, 70%{ transform: translate(-7px, 2px) rotate(-6deg); }
  40%, 60%{ transform: translate(7px, -1px) rotate(6deg); }
}

#rollBtn{
  border: 0;
  border-radius: 999px;
  padding: 11px 26px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-size: .84rem;
  font-weight: 650;
  cursor: pointer;
}

.last{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var die = document.getElementById('die');
var btn = document.getElementById('rollBtn');
var last = document.getElementById('last');

btn.addEventListener('click', function(){
  var value = Math.floor(Math.random() * 6) + 1;

  die.removeAttribute('data-v');
  die.classList.remove('rolling');
  void die.offsetWidth;

  die.setAttribute('data-v', String(value));
  die.classList.add('rolling');
  last.textContent = 'Rolled ' + value;
});`,
    challenge: "Add a second die and show the total. Then use the histogram of 1000 rolls in the console to check whether your random function is fair — it is a good excuse to open devtools."
  },

  /* ---------------------------------------------------------------- 97 */
  {
    d: 97,
    title: "The keycap",
    cat: "Tools",
    level: 1,
    blurb: "A keyboard key that actually presses down. Two layered shadows and a 2px translate do all the physical work.",
    concepts: ["layered shadows", ":active", "keyboard affordance"],
    steps: [
      ["Build a base", "The button's shadow is the key's side wall. A solid, unblurred shadow below reads as thickness, not as a glow."],
      ["Stack the cap", "An inner span is the top face, with its own subtle gradient and border. Two layers give you the edge of the key."],
      ["Press it", "On `:active`, translate the cap down and reduce the shadow. A 2px movement is enough for the hand to believe it."]
    ],
    html: `<button class="key" aria-label="Search">
  <span class="cap"><kbd>⌘</kbd><kbd>K</kbd></span>
</button>
<p class="hint">Click, or press Space</p>`,
    css: `.key{
  border: 0;
  padding: 0;
  border-radius: 14px;
  background: linear-gradient(180deg, #2f374d, #232a3c);
  box-shadow:
    0 8px 0 #151a26,
    0 16px 26px -12px #000;
  cursor: pointer;
  transition: box-shadow .1s ease;
}

.cap{
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 14px 22px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, .1);
  background: linear-gradient(180deg, #3b445e, #2a3145);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .16);
  transform: translateY(-1px);
  transition: transform .08s ease;
}

kbd{
  font-family: ui-monospace, monospace;
  font-size: .95rem;
  color: #eef1fa;
  font-weight: 500;
}

.key:active{
  box-shadow:
    0 2px 0 #151a26,
    0 6px 12px -8px #000;
}

.key:active .cap{ transform: translateY(6px); }

.key:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 4px;
}

.hint{
  margin-top: 22px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Remove the solid `0 8px 0` shadow and replace it with a blurred one. The key instantly becomes a flat button — thickness is about hard edges, not darkness."
  },

  /* ---------------------------------------------------------------- 98 */
  {
    d: 98,
    title: "Themeable dashboard",
    cat: "Tools",
    level: 3,
    blurb: "A light and dark dashboard from the same markup. Every colour is a token, and the toggle swaps the set.",
    concepts: ["data-attribute themes", "design tokens", "colour roles"],
    steps: [
      ["Name roles, not colours", "`--surface`, `--ink`, `--muted`, `--accent`, `--line`. A good token set survives a full rebrand."],
      ["Swap on an attribute", "`[data-theme=\"light\"]` redefines the same variables. Components never know which theme is active."],
      ["Bake in contrast", "Choose light-mode values that keep the same contrast relationships. A theme is not an inversion."]
    ],
    html: `<div class="app" id="app" data-theme="dark">
  <header class="top">
    <div class="brand"><span class="dot"></span><strong>Pulse</strong></div>
    <button id="themeBtn">Light mode</button>
  </header>

  <div class="stats">
    <div class="stat"><span>Visitors</span><strong>8,412</strong><em>+12.4%</em></div>
    <div class="stat"><span>Signups</span><strong>1,208</strong><em>+4.1%</em></div>
    <div class="stat"><span>Churn</span><strong>0.8%</strong><em>−0.2%</em></div>
  </div>

  <div class="panel">
    <div class="panel__head"><strong>Weekly builds</strong><span>last 7 days</span></div>
    <div class="bars">
      <i style="--v: 40%"></i><i style="--v: 62%"></i><i style="--v: 48%"></i>
      <i style="--v: 80%"></i><i style="--v: 55%"></i><i style="--v: 90%"></i><i style="--v: 68%"></i>
    </div>
  </div>
</div>`,
    css: `.app{
  width: min(100%, 440px);
  display: grid;
  gap: 14px;
  padding: 18px;
  border-radius: 18px;
  background: var(--surface);
  border: 1px solid var(--line);
  color: var(--ink);
  transition: background .3s ease, color .3s ease, border-color .3s ease;
}

.app[data-theme="dark"]{
  --surface: #0f1219;
  --card: #151a26;
  --ink: #e9ecf5;
  --muted: #8f98ad;
  --line: #262c3e;
  --accent: #9a8cff;
  --good: #b8f27c;
}

.app[data-theme="light"]{
  --surface: #f4f2ec;
  --card: #fffdf8;
  --ink: #1b1a17;
  --muted: #6d6a63;
  --line: #e0dbd0;
  --accent: #5b4dff;
  --good: #3f7a2a;
}

.top{
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand{ display: flex; align-items: center; gap: 8px; font-size: .9rem; }

.dot{
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent);
}

#themeBtn{
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 12px;
  background: transparent;
  color: var(--muted);
  font-size: .7rem;
  cursor: pointer;
}
#themeBtn:hover{ color: var(--ink); }

.stats{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }

.stat{
  display: grid;
  gap: 3px;
  padding: 12px;
  border-radius: 10px;
  background: var(--card);
  border: 1px solid var(--line);
}

.stat span{
  font-family: ui-monospace, monospace;
  font-size: 7.5px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: var(--muted);
}

.stat strong{ font-size: 1.05rem; letter-spacing: -.03em; }
.stat em{ font-style: normal; font-size: .65rem; color: var(--good); }

.panel{
  padding: 14px;
  border-radius: 12px;
  background: var(--card);
  border: 1px solid var(--line);
}

.panel__head{
  display: flex;
  justify-content: space-between;
  font-size: .78rem;
  margin-bottom: 14px;
}
.panel__head span{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  color: var(--muted);
}

.bars{
  height: 86px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.bars i{
  flex: 1;
  height: var(--v);
  border-radius: 4px 4px 2px 2px;
  background: linear-gradient(180deg, var(--accent), color-mix(in srgb, var(--accent) 25%, transparent));
}`,
    js: `var app = document.getElementById('app');
var btn = document.getElementById('themeBtn');

btn.addEventListener('click', function(){
  var next = app.dataset.theme === 'dark' ? 'light' : 'dark';
  app.dataset.theme = next;
  btn.textContent = next === 'dark' ? 'Light mode' : 'Dark mode';
});`,
    challenge: "Add a third theme called `sepia` with only six lines of variables. If your components were written against roles instead of colours, nothing else needs to change — that is the test."
  },

  /* ---------------------------------------------------------------- 99 */
  {
    d: 99,
    title: "Form validation states",
    cat: "Tools",
    level: 2,
    blurb: "A login form that says exactly what is wrong, where. Error states are a design problem before they are a code problem.",
    concepts: ["form states", "aria-invalid", "inline errors"],
    steps: [
      ["Validate on submit", "Not on every keystroke. Nobody wants to be told their email is invalid while they are still typing it."],
      ["Mark the field, not just the text", "A red border alone excludes colour-blind users. Pair it with an icon, a message, and `aria-invalid`."],
      ["Keep the layout stable", "Reserve space for error messages so the form does not jump when one appears. Save the jumping for the success state."]
    ],
    html: `<form class="login" id="login" novalidate>
  <h3>Welcome back</h3>
  <p class="sub">Sign in to keep building.</p>

  <div class="field" id="emailField">
    <label for="email">Email</label>
    <input id="email" type="email" placeholder="you@studio.com" autocomplete="email">
    <p class="err">Enter a valid email address.</p>
  </div>

  <div class="field" id="passField">
    <label for="pass">Password</label>
    <input id="pass" type="password" placeholder="At least 8 characters" autocomplete="current-password">
    <p class="err">Use at least 8 characters.</p>
  </div>

  <button type="submit" class="submit">Sign in</button>
  <p class="ok" id="ok">✓ Signed in. Welcome back.</p>
</form>`,
    css: `.login{
  width: min(100%, 320px);
  display: grid;
  gap: 12px;
  padding: 22px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
}

.login h3{ font-size: 1.15rem; letter-spacing: -.03em; }
.sub{ font-size: .78rem; color: #7c859c; margin-bottom: 4px; }

.field{ display: grid; gap: 5px; }

.field label{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #8f98ad;
}

.field input{
  width: 100%;
  padding: 11px 12px;
  border-radius: 9px;
  border: 1px solid #2a3145;
  background: #0d1016;
  color: #e9ecf5;
  font: inherit;
  font-size: .85rem;
  outline: none;
  transition: border-color .18s ease, box-shadow .18s ease;
}

.field input:focus{
  border-color: #63e0ff;
  box-shadow: 0 0 0 3px rgba(99, 224, 255, .12);
}

.err{
  display: none;
  font-size: .7rem;
  color: #ff8fa3;
}
.err::before{ content: "! "; font-family: ui-monospace, monospace; }

.field.is-invalid input{ border-color: #ff8fa3; }
.field.is-invalid input:focus{ box-shadow: 0 0 0 3px rgba(255, 143, 163, .12); }
.field.is-invalid .err{ display: block; }

.submit{
  margin-top: 6px;
  border: 0;
  border-radius: 9px;
  padding: 11px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-size: .85rem;
  font-weight: 650;
  cursor: pointer;
}

.ok{
  display: none;
  font-size: .74rem;
  color: #b8f27c;
}
.login.is-ok .ok{ display: block; }`,
    js: `var form = document.getElementById('login');
var email = document.getElementById('email');
var pass = document.getElementById('pass');
var emailField = document.getElementById('emailField');
var passField = document.getElementById('passField');
var ok = document.getElementById('ok');

function validEmail(value){
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
}

form.addEventListener('submit', function(event){
  event.preventDefault();

  var emailBad = !validEmail(email.value.trim());
  var passBad = pass.value.length < 8;

  emailField.classList.toggle('is-invalid', emailBad);
  passField.classList.toggle('is-invalid', passBad);
  email.setAttribute('aria-invalid', emailBad ? 'true' : 'false');
  pass.setAttribute('aria-invalid', passBad ? 'true' : 'false');
  form.classList.toggle('is-ok', !emailBad && !passBad);

  if (emailBad){ email.focus(); }
  else if (passBad){ pass.focus(); }
});

[email, pass].forEach(function(input){
  input.addEventListener('input', function(){
    input.closest('.field').classList.remove('is-invalid');
    form.classList.remove('is-ok');
  });
});`,
    challenge: "Move validation to `blur` instead of submit and see how it feels. Then add a password strength meter — and decide whether the user needs it before or after they have typed eight characters."
  },

  /* ---------------------------------------------------------------- 100 */
  {
    d: 100,
    title: "Ship the portfolio hero",
    cat: "Tools",
    level: 3,
    blurb: "Everything at once: grid, clamp, gradients, serif contrast, hover states and a scrollable composition. The final exam.",
    concepts: ["composition", "clamp()", "layered design"],
    steps: [
      ["Start with hierarchy", "One idea per band: name, statement, proof. The grid exists to serve that order, not to show off columns."],
      ["Use two typefaces", "A high-contrast serif for the statement and a quiet sans for everything else. That contrast is doing more than decoration would."],
      ["Then add the surface", "Gradients, glass and motion come last. If the layout works in black and white, it will work with effects."]
    ],
    html: `<div class="page">
  <header class="nav">
    <span class="logo">Ava Noor</span>
    <nav><a href="#">Work</a><a href="#">About</a><a href="#">Contact</a></nav>
  </header>

  <section class="hero">
    <p class="kicker">Independent designer · available March</p>
    <h1>Interfaces with<br><em>a pulse.</em></h1>
    <p class="sub">I design and build small, fast, opinionated products — and teach the CSS that makes them work.</p>
    <div class="row">
      <a class="btn" href="#">See the work →</a>
      <a class="quiet" href="#">Read the notes</a>
    </div>
  </section>

  <section class="work">
    <a class="card c1" href="#">
      <span class="card__k">Product · 2026</span>
      <strong>Pulse analytics</strong>
      <span class="card__arrow">↗</span>
    </a>
    <a class="card c2" href="#">
      <span class="card__k">Identity</span>
      <strong>Orbit studio</strong>
      <span class="card__arrow">↗</span>
    </a>
    <a class="card c3" href="#">
      <span class="card__k">Experiment</span>
      <strong>100 days of CSS</strong>
      <span class="card__arrow">↗</span>
    </a>
  </section>

  <footer class="foot">
    <span>Built by hand · 100/100</span>
    <span>Back to day 1 ↑</span>
  </footer>
</div>`,
    css: `body{ display: block; padding: 0; }

.page{
  padding: 22px 24px 30px;
  background:
    radial-gradient(70% 60% at 80% -10%, rgba(154, 140, 255, .2), transparent 60%),
    radial-gradient(60% 50% at 10% 20%, rgba(99, 224, 255, .08), transparent 60%),
    #0a0c11;
}

.nav{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 26px;
}

.logo{
  font-size: .85rem;
  font-weight: 600;
  letter-spacing: -.02em;
}

.nav nav{ display: flex; gap: 16px; }
.nav a{
  font-size: .76rem;
  color: #8f98ad;
  text-decoration: none;
  transition: color .18s ease;
}
.nav a:hover{ color: #e9ecf5; }

.kicker{
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #9a8cff;
  margin-bottom: 14px;
}

.hero h1{
  font-size: clamp(2.4rem, 9.5vw, 4.2rem);
  line-height: .96;
  letter-spacing: -.05em;
  margin-bottom: 16px;
}

.hero h1 em{
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -.02em;
  background: linear-gradient(100deg, #cfc6ff, #63e0ff);
  -webkit-background-clip: text;
          background-clip: text;
  color: transparent;
}

.sub{
  max-width: 42ch;
  font-size: .88rem;
  line-height: 1.65;
  color: #98a0b6;
}

.row{ display: flex; align-items: center; gap: 16px; margin: 20px 0 30px; }

.btn{
  padding: 10px 20px;
  border-radius: 999px;
  background: #e9ecf5;
  color: #0b0c10;
  font-size: .8rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform .2s ease, box-shadow .2s ease;
}
.btn:hover{
  transform: translateY(-2px);
  box-shadow: 0 14px 26px -14px rgba(233, 236, 245, .6);
}

.quiet{
  font-size: .78rem;
  color: #8f98ad;
  text-decoration: none;
  border-bottom: 1px solid #2f364b;
  padding-bottom: 2px;
}
.quiet:hover{ color: #e9ecf5; border-color: #63e0ff; }

.work{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.card{
  position: relative;
  min-height: 120px;
  display: grid;
  align-content: end;
  gap: 5px;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #262c3e;
  text-decoration: none;
  overflow: hidden;
  transition: transform .25s ease, border-color .25s ease;
}

.card:hover{ transform: translateY(-4px); border-color: rgba(154, 140, 255, .45); }

.c1{ background: linear-gradient(160deg, rgba(154,140,255,.28), #12151d 70%); }
.c2{ background: linear-gradient(160deg, rgba(99,224,255,.2), #12151d 70%); }
.c3{ background: linear-gradient(160deg, rgba(255,196,107,.18), #12151d 70%); }

.card__k{
  font-family: ui-monospace, monospace;
  font-size: 7.5px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #8f98ad;
}

.card strong{
  font-size: .82rem;
  letter-spacing: -.01em;
  color: #e9ecf5;
}

.card__arrow{
  position: absolute;
  top: 12px;
  right: 12px;
  color: #6b7488;
  font-size: .8rem;
  transition: color .2s ease, transform .2s ease;
}
.card:hover .card__arrow{ color: #63e0ff; transform: translate(2px, -2px); }

.foot{
  display: flex;
  justify-content: space-between;
  margin-top: 26px;
  padding-top: 14px;
  border-top: 1px solid #1c2230;
  font-family: ui-monospace, monospace;
  font-size: 8px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #4d5568;
}`,
    challenge: "You have finished. Now rebuild this page from a blank file without looking at the code. Whatever you have to look up is the thing to practise next — that is the whole method, and it does not stop at day 100."
  }

]);
