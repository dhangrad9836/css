/* =========================================================================
   Days 1–25 — Foundations & Components
   Each entry is rendered live in a sandboxed iframe by assets/app.js.
   ========================================================================= */
window.DAYS = (window.DAYS || []).concat([

  /* ---------------------------------------------------------------- 01 */
  {
    d: 1,
    title: "The rule that wins",
    cat: "Foundations",
    level: 1,
    blurb: "Three pills, three selectors, one winner. This is the cascade — the part of CSS everyone skips and later regrets.",
    concepts: ["cascade", "specificity", "source order"],
    steps: [
      ["Give everything one class", "Start with a single `.pill` rule. Every pill inherits that look, colour included. One class is cheap and easy to override."],
      ["Add a second class to one pill", "`.pill.two` weighs more than `.pill`, so its colour wins even though it only changes colour. Specificity is a score, not a suggestion."],
      ["Use an id for the last one", "`#last` beats any number of classes. Use ids in CSS sparingly: once you use one, only another id — or `!important` — can overrule it."]
    ],
    html: `<div class="stack">
  <span class="pill">one class</span>
  <span class="pill two">two classes</span>
  <span class="pill" id="last">one id</span>
</div>`,
    css: `.stack{
  display: grid;
  gap: 10px;
  justify-items: start;
}

/* (0,1,0) — one class */
.pill{
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid #262c3e;
  background: #171b26;
  color: #7c859c;
  font-size: .9rem;
}

/* (0,2,0) — two classes beat one */
.pill.two{
  color: #ecdfc8;
  border-color: #3a3852;
  background: #1c1b26;
}

/* (1,0,0) — an id beats any number of classes */
#last{
  color: #63e0ff;
  border-color: rgba(99, 224, 255, .4);
  background: rgba(99, 224, 255, .07);
}`,
    challenge: "Delete the `#last` rule and add `.stack .pill { color: #b8f27c; }`. Predict the winner before you refresh — then explain it out loud."
  },

  /* ---------------------------------------------------------------- 02 */
  {
    d: 2,
    title: "The box that lies to you",
    cat: "Foundations",
    level: 1,
    blurb: "Two boxes are told to be 240px wide. One of them is 308px. The difference is one line of CSS.",
    concepts: ["box-sizing", "padding", "border"],
    steps: [
      ["Draw the box", "Both boxes get `width: 240px`, 28px of padding and a 6px border. By default (`content-box`) padding and border are added on top of the width."],
      ["Do the maths", "240 + 28×2 + 6×2 = 308. That is why the first box spills out of a layout you thought you controlled."],
      ["Switch the model", "`box-sizing: border-box` makes padding and border grow inward, so the box stays exactly 240px. Nearly every project sets it on `*` as a reset."]
    ],
    html: `<div class="row">
  <div class="box box--content">
    <span class="tag">content-box</span>
    <strong>308px</strong>
    <span class="note">240 + 2×28 + 2×6</span>
  </div>
  <div class="box box--border">
    <span class="tag">border-box</span>
    <strong>240px</strong>
    <span class="note">padding grows inward</span>
  </div>
</div>`,
    css: `.row{
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: flex-start;
}

.box{
  width: 240px;
  padding: 28px;
  border: 6px solid #2a3145;
  border-radius: 8px;
  background: #141824;
  display: grid;
  gap: 4px;
}

/* the default: width describes the content area only */
.box--content{ box-sizing: content-box; }

/* the fix: width includes padding + border */
.box--border{
  box-sizing: border-box;
  border-color: rgba(99, 224, 255, .45);
  background: rgba(99, 224, 255, .06);
}

.tag{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #6b7488;
}

.box strong{ font-size: 1.5rem; letter-spacing: -.04em; }
.note{ font-size: .72rem; color: #6b7488; }`,
    challenge: "Add `box-sizing: content-box` back to the second box and watch the layout jump. Then put `* { box-sizing: border-box }` at the top of the file and see why everyone does this."
  },

  /* ---------------------------------------------------------------- 03 */
  {
    d: 3,
    title: "Flexbox in one bar",
    cat: "Foundations",
    level: 1,
    blurb: "A nav bar is the perfect first flexbox: a logo, a group of links that pushes right, and a button that stays put.",
    concepts: ["display: flex", "gap", "margin: auto", "align-items"],
    steps: [
      ["Turn the bar into a row", "`display: flex` puts the children on one line. `align-items: center` lines up their middles — no more vertical-align guessing."],
      ["Push the links right", "`margin-left: auto` on the link list eats all the free space on its left. It is the quiet flexbox trick that replaces floats."],
      ["Space the children", "`gap: 20px` handles the space between items. Never use margins for gaps inside a flex row: gap keeps the edges clean."]
    ],
    html: `<nav class="nav">
  <a class="logo" href="#">orbit</a>
  <ul class="links">
    <li><a href="#">Work</a></li>
    <li><a href="#">Studio</a></li>
    <li><a href="#">Journal</a></li>
  </ul>
  <button class="cta">Hire us</button>
</nav>`,
    css: `.nav{
  width: min(100%, 620px);
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 12px 10px 20px;
  border: 1px solid #262c3e;
  border-radius: 999px;
  background: #12151d;
}

.logo{
  font-weight: 700;
  letter-spacing: -.03em;
  text-decoration: none;
  color: #e9ecf5;
}

.links{
  display: flex;
  gap: 18px;
  margin: 0 0 0 auto;   /* eat all free space on the left */
  padding: 0;
  list-style: none;
}

.links a{
  color: #98a0b6;
  text-decoration: none;
  font-size: .88rem;
}
.links a:hover{ color: #e9ecf5; }

.cta{
  border: 0;
  border-radius: 999px;
  padding: 9px 16px;
  background: #e9ecf5;
  color: #0b0c10;
  font-size: .84rem;
  font-weight: 650;
  cursor: pointer;
}`,
    challenge: "Delete `margin-left: auto` and add `justify-content: space-between`. The bar looks the same — then remove the link list entirely and see what `space-between` does differently."
  },

  /* ---------------------------------------------------------------- 04 */
  {
    d: 4,
    title: "Grow, shrink, and the min-width trap",
    cat: "Foundations",
    level: 1,
    blurb: "Three panels share one row, but the middle one asks for twice the space. Meet flex-grow, flex-basis and the overflow bug everyone hits.",
    concepts: ["flex-grow", "flex-basis", "min-width: 0"],
    steps: [
      ["Give every panel a base of zero", "`flex: 1 1 0` means: grow, shrink, and start from zero width. All free space is then split by the grow numbers alone."],
      ["Let the middle one ask for more", "`flex: 2` makes it take two shares of the space. The row still fills exactly the container — nothing is measured by hand."],
      ["Stop long content from breaking it", "Flex items have an automatic minimum size based on their content. `min-width: 0` lets a panel actually shrink, so text can wrap instead of forcing overflow."]
    ],
    html: `<div class="demo">
  <div class="row">
    <div class="panel"><span>flex: 1</span></div>
    <div class="panel panel--wide"><span>flex: 2</span></div>
    <div class="panel panel--long"><span>min-width: 0</span></div>
  </div>
  <p class="hint">Free space splits 1 : 2 : 1. The long word wraps because the item is allowed to shrink.</p>
</div>`,
    css: `.demo{
  width: min(100%, 560px);
  display: grid;
  gap: 14px;
}

.row{
  display: flex;
  gap: 10px;
  height: 176px;
}

.panel{
  flex: 1 1 0;        /* grow, shrink, base zero */
  min-width: 0;       /* the overflow fix */
  display: grid;
  place-items: end center;
  padding: 12px;
  border: 1px solid #2a3145;
  border-radius: 14px;
  background: linear-gradient(180deg, rgba(154,140,255,.16), rgba(154,140,255,.03));
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: #9a8cff;
}

.panel--wide{ flex-grow: 2; }

.panel--long{
  background: linear-gradient(180deg, rgba(99,224,255,.14), rgba(99,224,255,.02));
  color: #63e0ff;
  overflow-wrap: anywhere;
}

.hint{ font-size: .78rem; color: #7c859c; line-height: 1.6; }`,
    challenge: "Remove `min-width: 0` from `.panel` and add a very long unbroken word inside the third panel. Watch the row overflow. Put it back — that property is doing real work."
  },

  /* ---------------------------------------------------------------- 05 */
  {
    d: 5,
    title: "The grid that fits itself",
    cat: "Foundations",
    level: 1,
    blurb: "One grid rule gives you a gallery that reflows at any width, with no media queries at all.",
    concepts: ["CSS grid", "auto-fit", "minmax"],
    steps: [
      ["Repeat a column", "`repeat(auto-fit, minmax(78px, 1fr))` means: make as many columns as fit, each at least 78px, then share the leftovers equally."],
      ["Let the tiles be square", "`aspect-ratio: 1` keeps every tile square without knowing its width. Height follows width automatically."],
      ["Span when it matters", "A single `grid-column: span 2` makes one tile twice as wide. The grid absorbs it and keeps every other tile aligned."]
    ],
    html: `<div class="gallery">
  <div class="tile">01</div>
  <div class="tile tile--wide">featured</div>
  <div class="tile">03</div>
  <div class="tile">04</div>
  <div class="tile">05</div>
  <div class="tile">06</div>
  <div class="tile">07</div>
  <div class="tile">08</div>
  <div class="tile">09</div>
  <div class="tile">10</div>
  <div class="tile">11</div>
</div>`,
    css: `.gallery{
  width: min(100%, 540px);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(78px, 1fr));
  gap: 8px;
}

.tile{
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: 12px;
  border: 1px solid #262c3e;
  background: #161a24;
  color: #6b7488;
  font-family: ui-monospace, monospace;
  font-size: 11px;
}

.tile--wide{
  grid-column: span 2;
  aspect-ratio: auto;
  background: linear-gradient(120deg, rgba(154,140,255,.32), rgba(99,224,255,.12));
  border-color: rgba(154,140,255,.35);
  color: #d9d2ff;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
}`,
    challenge: "Change `auto-fit` to `auto-fill` and widen the preview. The empty tracks should give it away. Then swap `minmax(78px, 1fr)` for `minmax(78px, 140px)` and watch the grid stop stretching."
  },

  /* ---------------------------------------------------------------- 06 */
  {
    d: 6,
    title: "Name your areas",
    cat: "Foundations",
    level: 2,
    blurb: "Draw a layout as ASCII art, then let grid-template-areas make it real. Sidebars and footers stop being a negotiation.",
    concepts: ["grid-template-areas", "grid-area", "minmax(0, 1fr)"],
    steps: [
      ["Draw the layout", "Write the areas as strings: two rows with `top top`, then `side main`, then `side foot`. Every word is a room in the plan."],
      ["Name the rooms", "Each child gets `grid-area: top` (or side, main, foot). The element jumps into its named slot, no matter where it sits in the HTML."],
      ["Protect the content column", "Use `minmax(0, 1fr)` for the main column. Without it, long content can push a grid track wider than you planned."]
    ],
    html: `<div class="shell">
  <header class="cell top">header</header>
  <aside class="cell side">sidebar</aside>
  <main class="cell main">main content</main>
  <footer class="cell foot">footer</footer>
</div>`,
    css: `.shell{
  width: min(100%, 560px);
  height: 330px;
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "top  top"
    "side main"
    "side foot";
  gap: 8px;
}

.cell{
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid #262c3e;
  background: #151a26;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #7c859c;
}

.top { grid-area: top; }
.side {
  grid-area: side;
  background: rgba(154, 140, 255, .1);
  border-color: rgba(154, 140, 255, .3);
  color: #b7adff;
}
.main {
  grid-area: main;
  background: rgba(99, 224, 255, .05);
  border-color: rgba(99, 224, 255, .3);
  color: #9fe9ff;
  font-size: 12px;
}
.foot{ grid-area: foot; }`,
    challenge: "Rewrite the areas for a mobile layout — header, main, footer — by changing only the three template strings. That is the whole point of named areas."
  },

  /* ---------------------------------------------------------------- 07 */
  {
    d: 7,
    title: "Exactly where you want it",
    cat: "Foundations",
    level: 1,
    blurb: "A status dot, a notification badge and an avatar. Three absolutely positioned children that never disturb the layout.",
    concepts: ["position: relative", "position: absolute", "inset"],
    steps: [
      ["Make a containing block", "The avatar gets `position: relative`. Now any absolutely positioned child measures itself from the avatar, not from the page."],
      ["Pin the dot to the corner", "`right` and `bottom` position the dot. Because it is out of flow, it sits on top of the avatar without nudging anything."],
      ["Offset the badge outward", "A negative `top` pulls the badge past the avatar's edge. Add a border in the panel colour and it reads as if it was cut out."]
    ],
    html: `<div class="profile">
  <div class="avatar">
    <span>AR</span>
    <span class="status" title="Online"></span>
    <span class="bell">3</span>
  </div>
  <div class="who">
    <strong>Ada Rivers</strong>
    <span>Product designer</span>
  </div>
</div>`,
    css: `.profile{
  width: min(100%, 360px);
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  border: 1px solid #262c3e;
  border-radius: 18px;
  background: #12151d;
}

.avatar{
  position: relative;                /* containing block */
  width: 76px;
  height: 76px;
  flex: none;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: conic-gradient(from 200deg, #9a8cff, #63e0ff, #9a8cff);
  font-weight: 700;
  color: #0b0c10;
  letter-spacing: -.02em;
}

.status{
  position: absolute;
  right: 2px;
  bottom: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #b8f27c;
  border: 3px solid #12151d;
}

.bell{
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #ff8fa3;
  color: #2b0a11;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  font-weight: 700;
  border: 2px solid #12151d;
}

.who{ display: grid; gap: 3px; }
.who strong{ font-size: .95rem; letter-spacing: -.015em; }
.who span{ font-size: .8rem; color: #7c859c; }`,
    challenge: "Change `.status` to `top: 50%; left: 50%; transform: translate(-50%, -50%)`. The dot centres perfectly — then decide which version communicates 'online' better."
  },

  /* ---------------------------------------------------------------- 08 */
  {
    d: 8,
    title: "Who is on top?",
    cat: "Foundations",
    level: 2,
    blurb: "A fanned deck of cards, where the hovered card always wins. z-index only behaves when you give it a stacking context.",
    concepts: ["z-index", "isolation", "transform"],
    steps: [
      ["Overlap the cards", "Negative margins pull each card over the previous one. Each card also gets its own `z-index`, which decides the overlap."],
      ["Contain the fight", "`isolation: isolate` on the deck creates a stacking context. Now these z-index values only compete with each other, not with the rest of the page."],
      ["Raise on hover", "On `:hover`, push the card up and give it `z-index: 9`. Because the transition covers transform, the lift feels physical."]
    ],
    html: `<div class="deck">
  <div class="c c1">01</div>
  <div class="c c2">02</div>
  <div class="c c3">03</div>
  <div class="c c4">04</div>
</div>`,
    css: `.deck{
  display: flex;
  width: min(100%, 460px);
  isolation: isolate;   /* a private stacking context */
}

.c{
  flex: 1;
  height: 200px;
  margin-left: -46px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  border: 1px solid #2a3145;
  background: linear-gradient(180deg, #171c28, #11141c);
  box-shadow: -14px 0 26px -16px #000;
  font-family: ui-monospace, monospace;
  font-size: 12px;
  color: #7c859c;
  transition: transform .25s ease, border-color .25s ease;
}

.c:first-child{ margin-left: 0; }

.c1{ transform: translateY(14px) rotate(-4deg); z-index: 1; }
.c2{ transform: translateY(-2px) rotate(-1deg); z-index: 2; }
.c3{ transform: translateY(4px) rotate(2deg);  z-index: 3; }
.c4{ transform: translateY(18px) rotate(5deg); z-index: 4; }

.c:hover{
  transform: translateY(-16px) rotate(0deg);
  z-index: 9;
  border-color: rgba(99, 224, 255, .55);
  color: #9fe9ff;
}`,
    challenge: "Remove `isolation: isolate` and add a `position: relative; z-index: 50` wrapper around the whole page. Same result — then explain what changed and why the deck is still safer."
  },

  /* ---------------------------------------------------------------- 09 */
  {
    d: 9,
    title: "Themes with custom properties",
    cat: "Foundations",
    level: 2,
    blurb: "One switch, two themes, zero duplicated rules. Custom properties plus :has() give you a real design-token system.",
    concepts: ["custom properties", ":has()", "design tokens"],
    steps: [
      ["Collect the decisions", "Put every colour behind a variable on `.theme`: background, card, ink, muted, accent, line. The component rules stop mentioning colours."],
      ["Override the set", "When the switch is checked, redeclare only the variables. Every rule that reads them repaints — that is the whole theme."],
      ["Let the DOM do the work", "`:has(#flip:checked)` lets a parent react to a descendant's state. No JavaScript, no class toggling."]
    ],
    html: `<div class="theme">
  <div class="bar">
    <span class="bar__label">light mode</span>
    <label class="switch">
      <input id="flip" type="checkbox">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="sr">Toggle light mode</span>
    </label>
  </div>

  <div class="panel">
    <p class="panel__kicker">Design tokens</p>
    <h3>Change one variable, repaint everything</h3>
    <p>Every colour in this card is a custom property. The switch rewrites six values and the card does the rest.</p>
    <button class="panel__btn">Get started</button>
  </div>
</div>`,
    css: `.theme{
  width: min(100%, 400px);
  padding: 16px;
  border-radius: 20px;
  display: grid;
  gap: 14px;

  --bg: #0f1117;
  --card: #151a26;
  --ink: #e9ecf5;
  --muted: #98a0b6;
  --line: #262c3e;
  --accent: #9a8cff;

  background: var(--bg);
  border: 1px solid var(--line);
  color: var(--ink);
  transition: background .35s ease, color .35s ease, border-color .35s ease;
}

.theme:has(#flip:checked){
  --bg: #f3efe6;
  --card: #fffdf7;
  --ink: #1b1a17;
  --muted: #6d6a63;
  --line: #e3ddd0;
  --accent: #6b4dff;
}

.bar{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px 6px 14px;
  border-radius: 999px;
  background: var(--card);
  border: 1px solid var(--line);
}
.bar__label{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--muted);
}

.switch{ position: relative; display: inline-flex; cursor: pointer; }
.switch input{ position: absolute; opacity: 0; pointer-events: none; }
.switch__track{
  width: 44px;
  height: 24px;
  padding: 3px;
  display: flex;
  border-radius: 999px;
  background: var(--line);
  transition: background .25s ease;
}
.switch__knob{
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--ink);
  transition: transform .25s cubic-bezier(.2, .9, .3, 1.3);
}
.switch input:checked + .switch__track{ background: var(--accent); }
.switch input:checked + .switch__track .switch__knob{ transform: translateX(20px); }

.panel{
  padding: 20px;
  border-radius: 14px;
  background: var(--card);
  border: 1px solid var(--line);
}
.panel__kicker{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 8px;
}
.panel h3{
  font-size: 1.25rem;
  letter-spacing: -.03em;
  color: var(--ink);
  margin-bottom: 8px;
}
.panel p{
  font-size: .84rem;
  line-height: 1.6;
  color: var(--muted);
  margin-bottom: 16px;
}
.panel__btn{
  border: 0;
  border-radius: 999px;
  padding: 9px 18px;
  background: var(--accent);
  color: #0b0c10;
  font-size: .82rem;
  font-weight: 650;
  cursor: pointer;
}

.sr{ position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }`,
    challenge: "Add a third variable for the radius and switch the card from 20px to 4px in light mode. Then remove `:has()` and try to do it with a class instead — notice how much simpler the CSS stayed."
  },

  /* ---------------------------------------------------------------- 10 */
  {
    d: 10,
    title: "Type that fits its own box",
    cat: "Foundations",
    level: 2,
    blurb: "clamp() puts a floor and ceiling on size. Container query units let it respond to the box, not the window.",
    concepts: ["clamp()", "container queries", "cqi units"],
    steps: [
      ["Clamp the size", "`clamp(1rem, 11cqi, 3.4rem)` means: never smaller than 1rem, never bigger than 3.4rem, otherwise 11% of the container's inline size."],
      ["Name a container", "`container-type: inline-size` on the box makes it a query container. Its width becomes the ruler that `cqi` measures."],
      ["Drag the corner", "This box is resizable. The type reflows with the box, because it is reacting to the container — not to the viewport."]
    ],
    html: `<div class="wrap">
  <div class="resize">
    <p>Big type,<br>small box.</p>
  </div>
  <p class="hint">Drag the bottom-right corner of the box. Nothing here depends on the window width.</p>
</div>`,
    css: `.wrap{
  display: grid;
  gap: 12px;
  justify-items: start;
}

.resize{
  width: 400px;
  height: 200px;
  min-width: 170px;
  min-height: 120px;
  resize: both;
  overflow: auto;
  container-type: inline-size;   /* the ruler */
  padding: 18px;
  border: 1px dashed #333b55;
  border-radius: 14px;
  background:
    linear-gradient(rgba(255,255,255,.02), rgba(255,255,255,0)),
    #12151d;
}

.resize p{
  margin: 0;
  font-size: clamp(1rem, 11cqi, 3.4rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -.045em;
  color: #e9ecf5;
}

.hint{ font-size: .76rem; color: #6b7488; }`,
    challenge: "Change `11cqi` to `18cqi` and drag again. Then swap `cqi` for `vw` and notice the type ignores the box completely — that is the difference between a container and a viewport."
  },

  /* ---------------------------------------------------------------- 11 */
  {
    d: 11,
    title: "A page that reads well",
    cat: "Foundations",
    level: 1,
    blurb: "Measure, rhythm and a drop cap. Typography is 80% spacing decisions and 20% font choice.",
    concepts: ["measure (ch)", "line-height", "text-wrap"],
    steps: [
      ["Limit the measure", "`max-width: 52ch` keeps lines around 50–60 characters. Long lines tire the eye; this one rule fixes most reading problems."],
      ["Set a rhythm", "`line-height: 1.75` for body copy, `1.1` for the heading. Headings want tightness; paragraphs want air."],
      ["Let the browser balance", "`text-wrap: balance` stops a heading from leaving one lonely word on its own line. `text-wrap: pretty` does the same job for paragraphs."]
    ],
    html: `<article class="read">
  <p class="kicker">Field notes · No. 11</p>
  <h2>Type is the interface</h2>
  <p class="lead">Before the buttons, before the shadows, there is a column of text. If that column is comfortable, the rest of the design gets away with a lot.</p>
  <p>Good typography is invisible until it is missing. The line length is too long, the paragraphs are too tight, the heading floats away from the content it belongs to. None of it is dramatic — all of it is felt.</p>
  <blockquote>Design is not decoration. It is the shape of the reading experience.</blockquote>
  <p>Start with three values: a measure, a line height, and a scale. Everything else is variation on those three.</p>
</article>`,
    css: `.read{
  width: min(100%, 520px);
  max-width: 52ch;
  padding: 30px 28px 34px;
  background: #f4f0e6;
  color: #23211c;
  border-radius: 4px;
  box-shadow: 0 30px 60px -40px #000;
}

.kicker{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #8a6b4f;
  margin-bottom: 14px;
}

.read h2{
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.8rem, 5cqi, 2.6rem);
  font-weight: 400;
  letter-spacing: -.03em;
  line-height: 1.05;
  text-wrap: balance;
  margin-bottom: 16px;
}

.read p{
  font-size: .98rem;
  line-height: 1.75;
  margin-bottom: 14px;
  text-wrap: pretty;
  color: #3a362e;
}

.read .lead{
  font-size: 1.06rem;
  color: #23211c;
}

.read .lead::first-letter{
  float: left;
  font-family: Georgia, serif;
  font-size: 3.4rem;
  line-height: .82;
  padding: 4px 8px 0 0;
  color: #8a3f2a;
}

.read blockquote{
  margin: 20px 0;
  padding-left: 16px;
  border-left: 2px solid #c9b79a;
  font-family: Georgia, serif;
  font-style: italic;
  font-size: 1.05rem;
  line-height: 1.55;
  color: #5b4a35;
}`,
    challenge: "Change `max-width: 52ch` to `90ch`, then back. Then remove `text-wrap: balance` from the heading and resize the box — the orphaned word is the tell."
  },

  /* ---------------------------------------------------------------- 12 */
  {
    d: 12,
    title: "One hue, five colours",
    cat: "Foundations",
    level: 1,
    blurb: "HSL lets you build a whole palette from a single number. Change the hue and the whole system moves together.",
    concepts: ["hsl()", "colour scales", "contrast"],
    steps: [
      ["Pick one hue", "Store it once: `--h: 265`. Every swatch reads that variable, so moving the hue rotates the entire palette."],
      ["Vary lightness only", "`hsl(var(--h) 70% var(--l))` keeps saturation steady and changes only brightness. That is a scale, not a pile of random colours."],
      ["Check the text", "The two darkest and lightest swatches can carry white or near-black text. The middle ones need care — that is where contrast fails."]
    ],
    html: `<div class="sheet">
  <div class="swatches">
    <div class="sw" style="--l: 14%"><span>950</span></div>
    <div class="sw" style="--l: 28%"><span>800</span></div>
    <div class="sw" style="--l: 46%"><span>600</span></div>
    <div class="sw" style="--l: 66%"><span>400</span></div>
    <div class="sw" style="--l: 88%"><span>100</span></div>
  </div>
  <p class="code">hsl(var(--h) 70% var(--l))</p>
</div>`,
    css: `.sheet{
  --h: 265;
  width: min(100%, 480px);
  padding: 20px;
  border-radius: 18px;
  background: #12151d;
  border: 1px solid #262c3e;
}

.swatches{
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-bottom: 16px;
}

.sw{
  height: 104px;
  border-radius: 12px;
  background: hsl(var(--h) 70% var(--l));
  display: grid;
  align-items: end;
  padding: 9px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: hsl(var(--h) 40% calc(100% - var(--l)));
  border: 1px solid rgba(255,255,255,.08);
}

.code{
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: #7c859c;
  text-align: center;
}`,
    challenge: "Change `--h` to `25` and then `155`. The entire palette shifts in one edit. Now try `--h: 25` with saturation `40%` — which swatch loses its text contrast first?"
  },

  /* ---------------------------------------------------------------- 13 */
  {
    d: 13,
    title: "A button that answers back",
    cat: "Components",
    level: 1,
    blurb: "Hover, focus, active, disabled. Four states that make a button feel like a physical object instead of a rectangle.",
    concepts: [":hover", ":focus-visible", ":active", "transition"],
    steps: [
      ["Pick the properties", "Animate `transform`, `background` and `box-shadow` — cheap properties that do not trigger layout. Avoid animating width or top."],
      ["Separate focus from hover", "`:focus-visible` shows a ring for keyboard users only. Mouse clicks stay clean; Tab navigation stays obvious."],
      ["Give the press weight", "On `:active`, translate down 1px and shrink the shadow. A 1px movement reads as a press better than any colour change."]
    ],
    html: `<div class="wrap">
  <div class="row">
    <button class="btn">Save changes</button>
    <button class="btn btn--ghost">Cancel</button>
    <button class="btn" disabled>Disabled</button>
  </div>
  <p class="hint">Click, then Tab through them. Focus is a state too.</p>
</div>`,
    css: `.wrap{ display: grid; gap: 14px; }

.row{ display: flex; flex-wrap: wrap; gap: 10px; }

.btn{
  position: relative;
  border: 1px solid #2a3145;
  border-radius: 999px;
  padding: 11px 22px;
  background: linear-gradient(180deg, #1c2230, #151a26);
  color: #e9ecf5;
  font-size: .9rem;
  font-weight: 550;
  cursor: pointer;
  box-shadow: 0 8px 18px -12px #000;
  transition: transform .15s ease, border-color .15s ease,
              box-shadow .15s ease, background .15s ease;
}

.btn:hover{
  border-color: #3d4463;
  background: linear-gradient(180deg, #222839, #191e2b);
  box-shadow: 0 14px 24px -14px #000;
}

.btn:active{
  transform: translateY(1px);
  box-shadow: 0 4px 10px -8px #000;
}

.btn:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 3px;
}

.btn--ghost{
  background: transparent;
  color: #98a0b6;
}
.btn--ghost:hover{ color: #e9ecf5; background: rgba(255,255,255,.03); }

.btn:disabled{
  opacity: .4;
  cursor: not-allowed;
  box-shadow: none;
}
.btn:disabled:hover{
  border-color: #2a3145;
  background: linear-gradient(180deg, #1c2230, #151a26);
}

.hint{ font-size: .76rem; color: #6b7488; }`,
    challenge: "Add `transition: all .15s ease` and then remove it. Then name the four properties that actually need animating, and put only those in the list."
  },

  /* ---------------------------------------------------------------- 14 */
  {
    d: 14,
    title: "Four gradients, four moods",
    cat: "Components",
    level: 1,
    blurb: "Linear for direction, radial for focus, conic for rotation, repeating for texture. Same function, completely different jobs.",
    concepts: ["linear-gradient", "radial-gradient", "conic-gradient", "repeating gradients"],
    steps: [
      ["Linear moves in a line", "`linear-gradient(135deg, …)` is the workhorse: backgrounds, borders, text fills. Two colours and an angle get you 90% of the way."],
      ["Radial focuses", "A radial gradient with a positioned centre behaves like a light source. Push the centre to 30% 30% and the surface gains depth."],
      ["Conic and repeating", "Conic sweeps around a centre — perfect for colour wheels and pie charts. Repeating gradients make stripes from a single declaration."]
    ],
    html: `<div class="gallery">
  <div class="g g1"><span>linear</span></div>
  <div class="g g2"><span>radial</span></div>
  <div class="g g3"><span>conic</span></div>
  <div class="g g4"><span>repeating-linear</span></div>
</div>`,
    css: `.gallery{
  width: min(100%, 460px);
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.g{
  position: relative;
  height: 118px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,.08);
  overflow: hidden;
}

.g span{
  position: absolute;
  left: 11px;
  bottom: 9px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .04em;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0,0,0,.6);
}

.g1{ background: linear-gradient(135deg, #9a8cff, #63e0ff); }

.g2{
  background: radial-gradient(circle at 30% 30%,
    #ffc46b, #ff8fa3 42%, #12151d 82%);
}

.g3{
  background: conic-gradient(from 45deg,
    #9a8cff, #63e0ff, #b8f27c, #ffc46b, #9a8cff);
}

.g4{
  background: repeating-linear-gradient(45deg,
    #1a2030 0 10px, #232b40 10px 20px);
}`,
    challenge: "Give `.g4` three colours at uneven stops, like `0 2px`, `2px 12px`, `12px 20px`. You now have a pattern, not a gradient — and a very cheap texture."
  },

  /* ---------------------------------------------------------------- 15 */
  {
    d: 15,
    title: "The gradient-border button",
    cat: "Components",
    level: 2,
    blurb: "Gradients cannot be borders, so you fake one: paint the gradient on a wrapper, then hide the middle with an inner surface.",
    concepts: ["padding-box", "border-box", "background-clip"],
    steps: [
      ["Paint a gradient pill", "The outer element is a gradient with 1px of padding. It looks like a gradient outline — because it is a gradient with a hole."],
      ["Fill the hole", "An inner span covers the middle with the page colour, using `border-radius: inherit` so the curves line up perfectly."],
      ["Invert on hover", "To fill the button on hover, hide the inner background and let the gradient show through, switching the text colour for contrast."]
    ],
    html: `<button class="grad">
  <span>Start building</span>
</button>`,
    css: `body{ padding: 40px; }

.grad{
  position: relative;
  border: 0;
  padding: 1px;                       /* the border thickness */
  border-radius: 999px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff, #b8f27c);
  cursor: pointer;
  isolation: isolate;
}

.grad span{
  display: block;
  padding: 13px 30px;
  border-radius: inherit;             /* same curve as the wrapper */
  background: #0f1117;
  color: #e9ecf5;
  font-size: .92rem;
  font-weight: 600;
  letter-spacing: -.01em;
  transition: background .25s ease, color .25s ease;
}

.grad:hover span{
  background: transparent;
  color: #0a0b0f;
}`,
    challenge: "Change padding from `1px` to `3px`. Then try adding `background-clip: padding-box` to the wrapper and remove the inner span — you will see why the two-layer version is more reliable."
  },

  /* ---------------------------------------------------------------- 16 */
  {
    d: 16,
    title: "The toggle switch",
    cat: "Components",
    level: 1,
    blurb: "A checkbox in disguise. Hide the input, style the track and knob from its state, and it stays keyboard-accessible.",
    concepts: ["input:checked", "sibling selector", "transition"],
    steps: [
      ["Keep the checkbox", "A real `<input type=\"checkbox\">` stays in the DOM for keyboard and screen readers. Make it invisible, not absent."],
      ["Style the track from state", "`:checked + .track` changes the track colour. The input and the track are siblings, so no JS is needed to connect them."],
      ["Move the knob", "`translateX` on the knob gives a bouncy, physical slide. A slightly overshooting cubic-bezier makes it feel like a real switch."]
    ],
    html: `<label class="toggle">
  <input type="checkbox" checked>
  <span class="track"><span class="knob"></span></span>
  <span class="txt">Notifications</span>
</label>
<label class="toggle">
  <input type="checkbox">
  <span class="track"><span class="knob"></span></span>
  <span class="txt">Auto-play</span>
</label>`,
    css: `body{ display: grid; gap: 14px; place-items: start; padding: 40px; }

.toggle{
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  font-size: .9rem;
  color: #cfd5e6;
}

.toggle input{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.track{
  width: 48px;
  height: 26px;
  padding: 3px;
  border-radius: 999px;
  background: #232838;
  border: 1px solid #2f364b;
  display: flex;
  transition: background .25s ease, border-color .25s ease;
}

.knob{
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #98a0b6;
  transition: transform .3s cubic-bezier(.2, .9, .3, 1.4), background .25s ease;
}

.toggle input:checked + .track{
  background: rgba(184, 242, 124, .18);
  border-color: rgba(184, 242, 124, .45);
}

.toggle input:checked + .track .knob{
  transform: translateX(22px);
  background: #b8f27c;
}

.toggle input:focus-visible + .track{
  outline: 2px solid #63e0ff;
  outline-offset: 3px;
}`,
    challenge: "Remove the `<input>` and use a `<button aria-pressed>` instead. The CSS gets harder and the accessibility story gets worse — decide which trade you actually want."
  },

  /* ---------------------------------------------------------------- 17 */
  {
    d: 17,
    title: "The checkbox you can style",
    cat: "Components",
    level: 1,
    blurb: "Native checkboxes ignore most of your CSS. The fix: keep the input, hide it visually, and draw your own box next to it.",
    concepts: ["appearance", "::after", "rotate"],
    steps: [
      ["Hide, don't delete", "The input is still focusable and still announces itself. `opacity: 0` on top of an empty box is enough — never `display: none`."],
      ["Draw a tick with borders", "A 6×11 rectangle with two borders, rotated 45°, is the classic CSS tick. No icon font, no SVG."],
      ["Scale it from state", "The tick starts at `scale(0)` and grows on `:checked`. Scaling is cheap and the overshoot makes it feel responsive."]
    ],
    html: `<div class="list">
  <label class="check">
    <input type="checkbox" checked>
    <span class="box"></span>
    <span>Send me the weekly digest</span>
  </label>
  <label class="check">
    <input type="checkbox">
    <span class="box"></span>
    <span>Include CSS tips for beginners</span>
  </label>
  <label class="check">
    <input type="checkbox">
    <span class="box"></span>
    <span>Only email me when something ships</span>
  </label>
</div>`,
    css: `.list{
  display: grid;
  gap: 12px;
  width: min(100%, 380px);
}

.check{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid #232838;
  background: #12151d;
  cursor: pointer;
  font-size: .87rem;
  color: #cfd5e6;
  transition: border-color .18s ease, background .18s ease;
}
.check:hover{ border-color: #333b55; }

.check input{
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.box{
  position: relative;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 1.5px solid #3a4160;
  background: #0f1117;
  transition: background .18s ease, border-color .18s ease;
}

.box::after{
  content: "";
  position: absolute;
  left: 6px;
  top: 2px;
  width: 6px;
  height: 11px;
  border: 2px solid #0b0c10;
  border-top: 0;
  border-left: 0;
  transform: rotate(45deg) scale(0);
  transform-origin: center;
  transition: transform .2s cubic-bezier(.2, 1.3, .4, 1);
}

.check input:checked + .box{
  background: #b8f27c;
  border-color: #b8f27c;
}
.check input:checked + .box::after{
  transform: rotate(45deg) scale(1);
}

.check input:focus-visible + .box{
  outline: 2px solid #63e0ff;
  outline-offset: 3px;
}

.check:has(input:checked){
  border-color: rgba(184, 242, 124, .35);
  background: rgba(184, 242, 124, .05);
}`,
    challenge: "Change the tick to a dash for an indeterminate state using `.check input:indeterminate + .box::after`. Then uncheck everything and Tab through — the focus ring should follow the hidden input."
  },

  /* ---------------------------------------------------------------- 18 */
  {
    d: 18,
    title: "Segmented control",
    cat: "Components",
    level: 1,
    blurb: "Radio buttons, laid flat. One choice, three labels, and the active one gets a raised surface.",
    concepts: ["radio inputs", ":checked + label", "inset shadows"],
    steps: [
      ["Use radios, not buttons", "Radios give you arrow-key navigation and single selection for free. Hiding them keeps the semantics while you style the labels."],
      ["Style the label from the input", "Each input is immediately followed by its label, so `:checked + label` is all the connection you need."],
      ["Raise the chosen one", "A light surface, a dark text colour and a small inner highlight make the active segment look pressed into the track."]
    ],
    html: `<div class="seg">
  <input type="radio" name="plan" id="m" checked>
  <label for="m">Monthly</label>

  <input type="radio" name="plan" id="y">
  <label for="y">Yearly</label>

  <input type="radio" name="plan" id="l">
  <label for="l">Lifetime</label>
</div>`,
    css: `.seg{
  display: inline-flex;
  gap: 4px;
  padding: 5px;
  border-radius: 999px;
  background: #12151d;
  border: 1px solid #262c3e;
}

.seg input{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.seg label{
  padding: 9px 20px;
  border-radius: 999px;
  font-size: .86rem;
  color: #98a0b6;
  cursor: pointer;
  transition: background .2s ease, color .2s ease, box-shadow .2s ease;
}

.seg label:hover{ color: #e9ecf5; }

.seg input:checked + label{
  background: #e9ecf5;
  color: #0b0c10;
  font-weight: 600;
  box-shadow: 0 1px 0 rgba(255,255,255,.5) inset, 0 6px 14px -8px #000;
}

.seg input:focus-visible + label{
  outline: 2px solid #63e0ff;
  outline-offset: 2px;
}`,
    challenge: "Add a fourth option and count the CSS you had to write: zero. That is the argument for styling states instead of toggling classes in JavaScript."
  },

  /* ---------------------------------------------------------------- 19 */
  {
    d: 19,
    title: "Floating label field",
    cat: "Components",
    level: 2,
    blurb: "The label starts inside the input and floats up when you type. Pure CSS, no state tracking, no placeholder hacks.",
    concepts: [":placeholder-shown", ":focus", "transform-origin"],
    steps: [
      ["Give the input a blank placeholder", "`placeholder=\" \"` makes `:placeholder-shown` true exactly when the field is empty. That is the switch for the whole effect."],
      ["Float the label", "When the field is focused or no longer showing the placeholder, the label shrinks and moves to the top edge. Both states use the same selector list."],
      ["Style the focus state", "A cyan border plus a soft ring tells the user where they are. Do not remove the outline without replacing it with something visible."]
    ],
    html: `<div class="field">
  <input id="email" type="email" placeholder=" " autocomplete="off">
  <label for="email">Email address</label>
</div>
<div class="field">
  <input id="name" type="text" placeholder=" " value="Ada Rivers">
  <label for="name">Full name</label>
</div>`,
    css: `body{ display: grid; gap: 18px; place-items: start; padding: 40px; }

.field{
  position: relative;
  width: min(100%, 320px);
}

.field input{
  width: 100%;
  padding: 23px 14px 9px;
  border-radius: 12px;
  border: 1px solid #2a3145;
  background: #12151d;
  color: #e9ecf5;
  font: inherit;
  font-size: .92rem;
  outline: none;
  transition: border-color .18s ease, box-shadow .18s ease;
}

.field label{
  position: absolute;
  left: 14px;
  top: 15px;
  font-size: .92rem;
  color: #6b7488;
  pointer-events: none;
  transform-origin: left top;
  transition: transform .18s ease, color .18s ease;
}

.field input:focus{
  border-color: #63e0ff;
  box-shadow: 0 0 0 3px rgba(99, 224, 255, .13);
}

.field input:focus + label,
.field input:not(:placeholder-shown) + label{
  transform: translateY(-8px) scale(.72);
  color: #63e0ff;
  letter-spacing: .06em;
  text-transform: uppercase;
}`,
    challenge: "Remove `placeholder=\" \"` and click away without typing. The label snaps back down over your text — and you have just seen why that one attribute matters."
  },

  /* ---------------------------------------------------------------- 20 */
  {
    d: 20,
    title: "The conic spinner",
    cat: "Components",
    level: 2,
    blurb: "A ring that fades out as it spins, made from one conic gradient and a mask. No SVG, no images.",
    concepts: ["conic-gradient", "mask", "animation"],
    steps: [
      ["Paint a sweep", "A conic gradient from violet to transparent, starting at 0deg, is a full disc that fades around its circumference."],
      ["Cut out the middle", "A radial mask hides everything except the outer 7px. What is left is a ring that fades into nothing."],
      ["Spin it", "`animation: spin 0.9s linear infinite` rotates the element. Linear is important: any easing would make the loop stutter."]
    ],
    html: `<div class="load">
  <div class="spinner"></div>
  <p>Loading your workspace…</p>
</div>`,
    css: `.load{
  display: grid;
  justify-items: center;
  gap: 18px;
}

.spinner{
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: conic-gradient(from 0deg,
    #9a8cff 0deg,
    #63e0ff 140deg,
    rgba(99, 224, 255, 0) 320deg);
  -webkit-mask: radial-gradient(farthest-side,
    transparent calc(100% - 7px), #000 calc(100% - 6px));
          mask: radial-gradient(farthest-side,
    transparent calc(100% - 7px), #000 calc(100% - 6px));
  animation: spin .9s linear infinite;
}

@keyframes spin{
  to{ transform: rotate(360deg); }
}

.load p{
  font-family: ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Change `linear` to `cubic-bezier(.4,0,.2,1)` and watch the ring pulse instead of spin. Then lower the mask thickness to 3px — the spinner gets lighter and sharper."
  },

  /* ---------------------------------------------------------------- 21 */
  {
    d: 21,
    title: "A progress bar that feels alive",
    cat: "Components",
    level: 1,
    blurb: "A track, a fill, and stripes that move. What makes a progress bar feel fast is motion, not accuracy.",
    concepts: ["gradients", "keyframes", "background-size"],
    steps: [
      ["Build the track", "A pill-shaped track with an inset shadow reads as a groove. The fill sits on top with a gradient and the same radius."],
      ["Stripe the fill", "A repeating gradient with a transparent stripe becomes a barber pole. Animate `background-position` and the stripes crawl."],
      ["Give it a mouth", "A small highlight blob animates along the fill, like a reflection crossing glass. It sells progress even when the percentage is fake."]
    ],
    html: `<div class="meter">
  <div class="meter__top">
    <span>Uploading assets</span>
    <span class="pct">68%</span>
  </div>
  <div class="track">
    <div class="fill">
      <span class="sheen"></span>
    </div>
  </div>
  <p class="meta">31 of 45 files · 12 seconds left</p>
</div>`,
    css: `.meter{
  width: min(100%, 420px);
  display: grid;
  gap: 10px;
}

.meter__top{
  display: flex;
  justify-content: space-between;
  font-size: .82rem;
  color: #cfd5e6;
}
.pct{ font-family: ui-monospace, monospace; color: #63e0ff; }

.track{
  height: 12px;
  border-radius: 999px;
  background: #171b26;
  border: 1px solid #262c3e;
  box-shadow: 0 1px 2px rgba(0,0,0,.6) inset;
  overflow: hidden;
}

.fill{
  position: relative;
  width: 68%;
  height: 100%;
  border-radius: inherit;
  background:
    repeating-linear-gradient(115deg,
      rgba(255,255,255,.16) 0 8px,
      rgba(255,255,255,0) 8px 18px),
    linear-gradient(90deg, #9a8cff, #63e0ff);
  background-size: 200% 100%, 100% 100%;
  animation: crawl 1.4s linear infinite;
}

@keyframes crawl{
  to{ background-position: -36px 0, 0 0; }
}

.sheen{
  position: absolute;
  inset: 0;
  width: 40%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
  animation: sweep 2.2s ease-in-out infinite;
}

@keyframes sweep{
  0%{ transform: translateX(-120%); }
  100%{ transform: translateX(320%); }
}

.meta{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  color: #6b7488;
}`,
    challenge: "Set the fill to `width: 100%` and add `transition: width .6s ease`. Then change it with a click handler later — the transition is what makes real progress feel satisfying."
  },

  /* ---------------------------------------------------------------- 22 */
  {
    d: 22,
    title: "Status chip with a pulse",
    cat: "Components",
    level: 1,
    blurb: "Three states, three colours, one animated dot. Small components like this are where product polish actually lives.",
    concepts: ["box-shadow", "animation", "::before"],
    steps: [
      ["Build the base chip", "A pill with a 1px border, a tinted background and a dot. Keep the dot on a pseudo-element so the markup stays short."],
      ["Tint per state", "One custom property `--c` per chip controls the dot, border and text. The base rule only ever references the variable."],
      ["Pulse one of them", "An expanding box-shadow ring on the live dot implies a heartbeat. Do not animate all three — meaning is contrast."]
    ],
    html: `<div class="row">
  <span class="chip chip--live"><i></i>Live</span>
  <span class="chip chip--idle"><i></i>Idle</span>
  <span class="chip chip--fail"><i></i>Failing</span>
</div>`,
    css: `.row{ display: flex; flex-wrap: wrap; gap: 10px; }

.chip{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: .78rem;
  letter-spacing: .02em;
  color: var(--c);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  background: color-mix(in srgb, var(--c) 9%, transparent);
}

.chip i{
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--c);
}

.chip--live{ --c: #b8f27c; }
.chip--idle{ --c: #98a0b6; }
.chip--fail{ --c: #ff8fa3; }

.chip--live i{
  animation: pulse 2s ease-out infinite;
}

@keyframes pulse{
  0%{ box-shadow: 0 0 0 0 rgba(184, 242, 124, .55); }
  70%{ box-shadow: 0 0 0 7px rgba(184, 242, 124, 0); }
  100%{ box-shadow: 0 0 0 0 rgba(184, 242, 124, 0); }
}`,
    challenge: "Add a fourth chip with `--c: #ffc46b` and no animation. Then check the contrast of the label against the tinted background — tinting is where chips quietly fail."
  },

  /* ---------------------------------------------------------------- 23 */
  {
    d: 23,
    title: "Avatar stack that fans out",
    cat: "Components",
    level: 1,
    blurb: "Overlapping faces in a row, plus a +7 counter. On hover, the stack opens up so you can actually see everyone.",
    concepts: ["negative margins", "z-index on hover", "transition"],
    steps: [
      ["Overlap with negative margin", "`margin-left: -12px` pulls each avatar over the last. A border in the page colour draws a clean separator."],
      ["Fan on hover", "Set the stack to `margin-left: 0` on hover of the stack. Each avatar transitions to its new position."],
      ["Raise the hovered face", "A per-avatar `:hover` with `z-index` and a small lift makes the group feel explorable instead of decorative."]
    ],
    html: `<div class="stack">
  <span class="av av--1">MK</span>
  <span class="av av--2">JR</span>
  <span class="av av--3">AL</span>
  <span class="av av--4">TN</span>
  <span class="av av--more">+7</span>
</div>
<p class="hint">Hover the group</p>`,
    css: `.stack{
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 999px;
  background: #12151d;
  border: 1px solid #262c3e;
}

.av{
  width: 44px;
  height: 44px;
  flex: none;
  display: grid;
  place-items: center;
  margin-left: -12px;
  border-radius: 50%;
  border: 3px solid #12151d;
  font-family: ui-monospace, monospace;
  font-size: 11px;
  font-weight: 600;
  color: #0b0c10;
  cursor: default;
  transition: margin .3s cubic-bezier(.2,.8,.2,1), transform .2s ease;
}

.av:first-child{ margin-left: 0; }

.av--1{ background: linear-gradient(140deg, #9a8cff, #6f5cff); }
.av--2{ background: linear-gradient(140deg, #63e0ff, #2fb6e0); }
.av--3{ background: linear-gradient(140deg, #b8f27c, #7cc93f); }
.av--4{ background: linear-gradient(140deg, #ffc46b, #e09a2f); }
.av--more{
  background: #1a1f2b;
  color: #98a0b6;
  font-size: 10px;
}

.stack:hover .av{ margin-left: 4px; }
.stack:hover .av:first-child{ margin-left: 0; }

.av:hover{
  transform: translateY(-4px);
  z-index: 2;
}

.hint{
  margin-top: 12px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Replace the hover selector with `:focus-within` on the stack and make the avatars buttons. Now keyboard users get the fan-out too — that is the difference between a demo and a component."
  },

  /* ---------------------------------------------------------------- 24 */
  {
    d: 24,
    title: "Tooltip with a delay",
    cat: "Components",
    level: 2,
    blurb: "A CSS-only tooltip with an arrow, a delay, and no layout shift. Hover intent matters more than the tooltip itself.",
    concepts: ["attr()", "transition-delay", "::before / ::after"],
    steps: [
      ["Read the text from the attribute", "`content: attr(data-tip)` means one tooltip rule works for every element. The content lives in the markup where it belongs."],
      ["Position and hide", "Absolute positioning above the trigger, `opacity: 0`, and a small translateY. It stays out of the way until it is needed."],
      ["Add intent delay", "A 250ms `transition-delay` on hover stops tooltips from flashing as the cursor crosses the page. Remove it to feel the difference."]
    ],
    html: `<div class="row">
  <button class="tt" data-tip="Copied to your clipboard">Copy link</button>
  <button class="tt" data-tip="Runs entirely in your browser">Preview</button>
  <button class="tt" data-tip="Nothing leaves this page">Share</button>
</div>`,
    css: `body{ padding-top: 90px; }

.row{ display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }

.tt{
  position: relative;
  border: 1px solid #2a3145;
  border-radius: 10px;
  padding: 9px 16px;
  background: #151a26;
  color: #cfd5e6;
  font-size: .84rem;
  cursor: pointer;
}

.tt:hover{
  border-color: #3d4463;
  color: #fff;
}

.tt::after{
  content: attr(data-tip);
  position: absolute;
  left: 50%;
  bottom: calc(100% + 10px);
  transform: translate(-50%, 4px);
  padding: 7px 11px;
  border-radius: 8px;
  background: #e9ecf5;
  color: #0b0c10;
  font-size: .74rem;
  font-weight: 550;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity .18s ease, transform .18s ease;
  transition-delay: 0s;
  z-index: 5;
}

.tt::before{
  content: "";
  position: absolute;
  left: 50%;
  bottom: calc(100% + 4px);
  transform: translateX(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: #e9ecf5;
  opacity: 0;
  transition: opacity .18s ease;
  transition-delay: 0s;
}

.tt:hover::after,
.tt:hover::before{
  opacity: 1;
  transition-delay: .25s;
}
.tt:hover::after{ transform: translate(-50%, 0); }`,
    challenge: "Add `transition-delay: 0s` to the hide state (it is already there) and then a 2s delay on show. You have just built an accidental 'are you sure?' interaction."
  },

  /* ---------------------------------------------------------------- 25 */
  {
    d: 25,
    title: "Card lift with image zoom",
    cat: "Components",
    level: 1,
    blurb: "The hover effect every portfolio uses — done properly, with the lift on the card and the zoom inside a clipped frame.",
    concepts: ["overflow: hidden", "transform: scale", "box-shadow"],
    steps: [
      ["Clip the art", "The media box has `overflow: hidden`, so the image can scale past its edges without breaking the card's corners."],
      ["Two transforms, two jobs", "The card lifts, the image zooms. They are on different elements, so they do not fight over the same transform property."],
      ["Light the card", "A gradient border highlight on hover is enough. Avoid animating box-shadow over large areas — it repaints a lot of pixels."]
    ],
    html: `<article class="card">
  <div class="card__media">
    <span>25</span>
  </div>
  <div class="card__body">
    <p class="card__k">Components</p>
    <h3>Hover lift</h3>
    <p>One card, two transforms. The media zooms, the card rises, and the page stays calm.</p>
  </div>
</article>`,
    css: `.card{
  width: min(100%, 300px);
  border-radius: 16px;
  border: 1px solid #262c3e;
  background: #12151d;
  overflow: hidden;
  transition: transform .28s cubic-bezier(.2,.7,.2,1),
              border-color .28s ease, box-shadow .28s ease;
}

.card:hover{
  transform: translateY(-6px);
  border-color: rgba(154, 140, 255, .45);
  box-shadow: 0 28px 44px -30px #000;
}

.card__media{
  position: relative;
  height: 150px;
  overflow: hidden;                    /* the clip */
  background:
    radial-gradient(90% 120% at 20% 10%, rgba(154,140,255,.75), transparent 60%),
    radial-gradient(80% 120% at 100% 100%, rgba(99,224,255,.55), transparent 60%),
    #171b26;
  display: grid;
  place-items: center;
}

.card__media span{
  font-family: ui-monospace, monospace;
  font-size: 54px;
  letter-spacing: -.06em;
  color: rgba(255,255,255,.22);
  transition: transform .5s cubic-bezier(.2,.7,.2,1);
}

.card:hover .card__media span{
  transform: scale(1.18) rotate(-3deg);
}

.card__body{ padding: 16px 18px 20px; }

.card__k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #9a8cff;
  margin-bottom: 8px;
}

.card__body h3{
  font-size: 1.05rem;
  letter-spacing: -.02em;
  margin-bottom: 6px;
}

.card__body p:last-child{
  font-size: .82rem;
  line-height: 1.6;
  color: #98a0b6;
}`,
    challenge: "Move `overflow: hidden` to `.card` instead of the media box, then scale the media itself. The gradient corners reveal themselves — and you will understand why the clip belongs one level down."
  }

]);
