/* =========================================================================
   Days 26–50 — Components, Menus & the start of Motion
   ========================================================================= */
window.DAYS = (window.DAYS || []).concat([

  /* ---------------------------------------------------------------- 26 */
  {
    d: 26,
    title: "Pricing card with a ribbon",
    cat: "Components",
    level: 1,
    blurb: "A featured plan needs to win without shouting. A corner ribbon, a glow and one gradient do the work.",
    concepts: ["position: absolute", "rotate", "box-shadow"],
    steps: [
      ["Build the base card", "Padding, radius and a soft border. The card is a container, not a poster — the content inside sets the rhythm."],
      ["Float the ribbon", "An absolutely positioned strip rotated 45° in the top corner. Give the card `overflow: hidden` and the ends get clipped cleanly."],
      ["Make one plan glow", "A gradient border plus a diffuse shadow separates the featured tier. Do that instead of making the other cards smaller."]
    ],
    html: `<div class="plans">
  <article class="plan plan--featured">
    <span class="ribbon">Best value</span>
    <p class="plan__name">Studio</p>
    <p class="price"><span class="cur">$</span>24<small>/mo</small></p>
    <ul class="perks">
      <li>100 projects</li>
      <li>Unlimited exports</li>
      <li>Priority support</li>
    </ul>
    <button class="cta">Choose Studio</button>
  </article>

  <article class="plan">
    <p class="plan__name">Solo</p>
    <p class="price"><span class="cur">$</span>9<small>/mo</small></p>
    <ul class="perks">
      <li>10 projects</li>
      <li>PNG exports</li>
      <li>Email support</li>
    </ul>
    <button class="cta cta--ghost">Choose Solo</button>
  </article>
</div>`,
    css: `.plans{
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: stretch;
  justify-content: center;
}

.plan{
  position: relative;
  width: 220px;
  padding: 24px 22px 22px;
  border-radius: 16px;
  border: 1px solid #262c3e;
  background: #12151d;
  overflow: hidden;
}

.plan--featured{
  border-color: transparent;
  background:
    linear-gradient(#141824, #12151d) padding-box,
    linear-gradient(140deg, #9a8cff, #63e0ff) border-box;
  box-shadow: 0 28px 50px -34px rgba(154, 140, 255, .9);
}

.ribbon{
  position: absolute;
  top: 17px;
  right: -34px;
  width: 130px;
  padding: 4px 0;
  transform: rotate(45deg);
  background: linear-gradient(90deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: .08em;
  text-align: center;
  text-transform: uppercase;
}

.plan__name{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #98a0b6;
  margin-bottom: 10px;
}

.price{
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-size: 2.1rem;
  font-weight: 650;
  letter-spacing: -.05em;
  color: #e9ecf5;
}
.price .cur{ font-size: .9rem; color: #6b7488; font-weight: 500; }
.price small{ font-size: .78rem; color: #6b7488; font-weight: 400; margin-left: 2px; }

.perks{
  list-style: none;
  margin: 18px 0 20px;
  padding: 0;
  display: grid;
  gap: 8px;
  font-size: .82rem;
  color: #98a0b6;
}
.perks li::before{
  content: "—";
  color: #9a8cff;
  margin-right: 8px;
}

.cta{
  width: 100%;
  border: 0;
  border-radius: 999px;
  padding: 10px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-size: .84rem;
  font-weight: 650;
  cursor: pointer;
}

.cta--ghost{
  background: transparent;
  border: 1px solid #2f364b;
  color: #cfd5e6;
}`,
    challenge: "Move the ribbon to the left side by flipping `right` to `left` and the rotation to -45°. Then decide which corner reads better with the price on the left."
  },

  /* ---------------------------------------------------------------- 27 */
  {
    d: 27,
    title: "Accordion without JavaScript",
    cat: "Components",
    level: 1,
    blurb: "<details> and <summary> already open and close. You just have to stop the browser's default marker from winning.",
    concepts: ["<details>", "<summary>", "::marker", "rotate"],
    steps: [
      ["Use the native element", "`<details>` is an accordion with keyboard support and screen-reader semantics built in. No div soup, no aria attributes to remember."],
      ["Remove the marker", "The triangle is a `::marker` on the summary. Hide it in WebKit with `::-webkit-details-marker` and in standard CSS with `list-style: none`."],
      ["Draw your own plus", "A pseudo-element plus sign rotates 45° when `[open]`. One state selector, no JavaScript toggling a class."]
    ],
    html: `<div class="faq">
  <details class="acc" open>
    <summary>What is the cascade?</summary>
    <div class="acc__body">
      <p>When two rules set the same property, the winner is decided by importance, specificity, then source order. Learn that and CSS stops being random.</p>
    </div>
  </details>

  <details class="acc">
    <summary>Why does my padding change my width?</summary>
    <div class="acc__body">
      <p>Because the default box-sizing is <code>content-box</code>: width describes the content area, then padding and border are added outside it.</p>
    </div>
  </details>

  <details class="acc">
    <summary>When should I use flexbox vs grid?</summary>
    <div class="acc__body">
      <p>Flex for one dimension — a row or a column. Grid when you care about both axes at once, or when the layout has named regions.</p>
    </div>
  </details>
</div>`,
    css: `.faq{
  width: min(100%, 440px);
  display: grid;
  gap: 8px;
}

.acc{
  border: 1px solid #262c3e;
  border-radius: 12px;
  background: #12151d;
  overflow: hidden;
}

.acc summary{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 15px 16px;
  list-style: none;
  cursor: pointer;
  font-size: .88rem;
  color: #e9ecf5;
}

.acc summary::-webkit-details-marker{ display: none; }

.acc summary::after{
  content: "+";
  flex: none;
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 6px;
  border: 1px solid #2f364b;
  color: #9a8cff;
  font-size: 15px;
  line-height: 1;
  transition: transform .25s ease, background .25s ease;
}

.acc[open] summary::after{
  transform: rotate(45deg);
  background: rgba(154, 140, 255, .12);
}

.acc__body{
  padding: 0 16px 16px;
  font-size: .83rem;
  line-height: 1.65;
  color: #98a0b6;
}

.acc__body p{ margin: 0; }
.acc__body code{
  font-family: ui-monospace, monospace;
  font-size: .92em;
  color: #63e0ff;
}`,
    challenge: "Add `name=\"faq\"` to every `<details>`. The browser now allows only one open at a time — an exclusive accordion with zero JavaScript."
  },

  /* ---------------------------------------------------------------- 28 */
  {
    d: 28,
    title: "A real modal dialog",
    cat: "Components",
    level: 2,
    blurb: "Focus trapping, Escape to close, a backdrop: the native <dialog> element does all of it. Style it, don't rebuild it.",
    concepts: ["<dialog>", "showModal()", "::backdrop"],
    steps: [
      ["Open it the right way", "`showModal()` makes the dialog modal: focus moves inside, the rest of the page becomes inert, and Escape closes it for free."],
      ["Style the backdrop", "`::backdrop` is a real pseudo-element. Blur it, tint it — but leave it clearly darker than the dialog."],
      ["Animate the entrance", "A tiny scale and fade on `[open]`. Animations on `display` used to be impossible; keep them short so it still feels instant."]
    ],
    html: `<button class="open" onclick="document.getElementById('dlg').showModal()">Delete project</button>

<dialog id="dlg" class="dlg">
  <div class="dlg__icon">!</div>
  <h3>Delete this project?</h3>
  <p>Every file, export and comment will go. This cannot be undone.</p>
  <div class="dlg__actions">
    <button class="btn btn--ghost" onclick="this.closest('dialog').close()">Keep it</button>
    <button class="btn btn--danger" onclick="this.closest('dialog').close()">Delete forever</button>
  </div>
</dialog>`,
    css: `.open{
  border: 1px solid rgba(255, 143, 163, .35);
  border-radius: 10px;
  padding: 11px 20px;
  background: rgba(255, 143, 163, .1);
  color: #ffb3c1;
  font-size: .88rem;
  cursor: pointer;
}

.dlg{
  width: min(92vw, 360px);
  padding: 26px 24px 22px;
  border: 1px solid #2f364b;
  border-radius: 16px;
  background: #151a26;
  color: #e9ecf5;
  box-shadow: 0 40px 80px -30px #000;
}

.dlg[open]{
  animation: pop .22s cubic-bezier(.2, .9, .3, 1.15);
}

@keyframes pop{
  from{ opacity: 0; transform: translateY(8px) scale(.97); }
  to{ opacity: 1; transform: none; }
}

.dlg::backdrop{
  background: rgba(5, 6, 10, .65);
  backdrop-filter: blur(5px);
}

.dlg__icon{
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 143, 163, .14);
  border: 1px solid rgba(255, 143, 163, .35);
  color: #ff8fa3;
  font-family: ui-monospace, monospace;
  font-weight: 700;
  margin-bottom: 16px;
}

.dlg h3{
  font-size: 1.18rem;
  letter-spacing: -.03em;
  margin-bottom: 8px;
}

.dlg p{
  font-size: .86rem;
  line-height: 1.6;
  color: #98a0b6;
  margin-bottom: 22px;
}

.dlg__actions{ display: flex; gap: 8px; justify-content: flex-end; }

.btn{
  border: 1px solid #2f364b;
  border-radius: 9px;
  padding: 9px 15px;
  background: #1a1f2b;
  color: #cfd5e6;
  font-size: .82rem;
  cursor: pointer;
}
.btn--ghost{ background: transparent; }
.btn--danger{
  border-color: transparent;
  background: #ff8fa3;
  color: #2b0a11;
  font-weight: 650;
}`,
    challenge: "Add `<form method=\"dialog\">` around the buttons. Now both buttons close the dialog natively — and you can drop the inline onclick entirely."
  },

  /* ---------------------------------------------------------------- 29 */
  {
    d: 29,
    title: "Toast notifications",
    cat: "Components",
    level: 1,
    blurb: "Three short messages, stacked, each with an icon that matches its mood. Toasts should be skimmable in a glance.",
    concepts: ["position: fixed", "staggered animation", "colour + icon"],
    steps: [
      ["Fix the stack", "Bottom-right, `position: fixed`, and a flex column with `gap`. The stack grows upward from the newest message."],
      ["One icon per type", "Colour alone is not a signal for everyone. Pair green/amber/red with a check, a warning and an error glyph."],
      ["Stagger the entrance", "The same keyframes with `animation-delay` per toast makes a stack feel alive without being slow."]
    ],
    html: `<div class="toasts">
  <div class="toast toast--ok" style="--d: .05s">
    <span class="ico">✓</span>
    <div><strong>Saved</strong><p>Your changes are live.</p></div>
  </div>
  <div class="toast toast--warn" style="--d: .15s">
    <span class="ico">!</span>
    <div><strong>Slow connection</strong><p>Retrying in 5 seconds.</p></div>
  </div>
  <div class="toast toast--err" style="--d: .25s">
    <span class="ico">×</span>
    <div><strong>Upload failed</strong><p>The file is larger than 20 MB.</p></div>
  </div>
</div>`,
    css: `.toasts{
  display: grid;
  gap: 10px;
  width: min(100%, 320px);
}

.toast{
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid color-mix(in srgb, var(--c) 30%, #262c3e);
  background: #141822;
  box-shadow: 0 18px 40px -24px #000;
  animation: arrive .45s cubic-bezier(.2, .9, .2, 1) both;
  animation-delay: var(--d, 0s);
}

@keyframes arrive{
  from{ opacity: 0; transform: translateY(10px) scale(.98); }
  to{ opacity: 1; transform: none; }
}

.toast--ok{ --c: #b8f27c; }
.toast--warn{ --c: #ffc46b; }
.toast--err{ --c: #ff8fa3; }

.ico{
  flex: none;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: color-mix(in srgb, var(--c) 18%, transparent);
  color: var(--c);
  font-family: ui-monospace, monospace;
  font-size: 12px;
  font-weight: 700;
}

.toast strong{
  display: block;
  font-size: .82rem;
  font-weight: 600;
  color: #e9ecf5;
  margin-bottom: 2px;
}

.toast p{
  font-size: .76rem;
  line-height: 1.45;
  color: #8f98ad;
}`,
    challenge: "Make the newest toast slide in from the right instead of below by swapping the transform axis. Then ask which direction matches where notifications come from."
  },

  /* ---------------------------------------------------------------- 30 */
  {
    d: 30,
    title: "A range slider that shows its value",
    cat: "Components",
    level: 2,
    blurb: "Native range inputs are nearly unstyleable — except for the two pseudo-elements that matter. Fill them with a gradient.",
    concepts: ["::-webkit-slider-thumb", "::-moz-range-thumb", "custom properties"],
    steps: [
      ["Reset the appearance", "`appearance: none` strips the browser chrome. Then you can give the input its own track height and radius."],
      ["Style both engines", "WebKit uses `::-webkit-slider-thumb`; Firefox uses `::-moz-range-thumb`. Write both — there is no shared selector."],
      ["Paint the filled part", "A gradient with a hard stop at `var(--p)` looks like a filled track. JavaScript updates one custom property."]
    ],
    html: `<div class="slider">
  <div class="slider__top">
    <label for="vol">Output volume</label>
    <output id="volOut" for="vol">64%</output>
  </div>
  <input id="vol" type="range" min="0" max="100" value="64">
  <p class="hint">Drag it. The track fill is a gradient with a hard stop.</p>
</div>`,
    css: `.slider{
  width: min(100%, 360px);
  display: grid;
  gap: 12px;
}

.slider__top{
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: .84rem;
  color: #cfd5e6;
}

output{
  font-family: ui-monospace, monospace;
  font-size: .8rem;
  color: #63e0ff;
}

input[type="range"]{
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(90deg, #9a8cff var(--p, 64%), #232838 var(--p, 64%));
  outline: none;
  cursor: pointer;
}

input[type="range"]::-webkit-slider-thumb{
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #e9ecf5;
  border: 3px solid #0f1117;
  box-shadow: 0 0 0 1px #3a4160, 0 4px 12px -4px #000;
  transition: transform .15s ease;
}

input[type="range"]::-moz-range-thumb{
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #e9ecf5;
  border: 3px solid #0f1117;
  box-shadow: 0 0 0 1px #3a4160;
}

input[type="range"]:active::-webkit-slider-thumb{ transform: scale(1.12); }

input[type="range"]:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 5px;
}

.hint{ font-size: .74rem; color: #6b7488; }`,
    js: `var range = document.getElementById('vol');
var out = document.getElementById('volOut');

function paint(){
  out.textContent = range.value + '%';
  range.style.setProperty('--p', range.value + '%');
}

range.addEventListener('input', paint);
paint();`,
    challenge: "Remove the `--p` update from the JavaScript. The thumb still moves but the fill stays put — proof that the gradient and the value are two separate systems."
  },

  /* ---------------------------------------------------------------- 31 */
  {
    d: 31,
    title: "Star rating, no JavaScript",
    cat: "Components",
    level: 2,
    blurb: "Five radios, a reversed row, and the sibling combinator. The classic CSS-only rating still holds up.",
    concepts: ["row-reverse", "~ sibling", ":checked + label"],
    steps: [
      ["Start from radios", "Each star is a radio input plus a label. Radios give you arrow-key selection and a real checked state to style."],
      ["Reverse the row", "`flex-direction: row-reverse` puts star 5 on the right while the DOM keeps 5 first. That inversion is what makes the sibling trick work."],
      ["Fill everything after", "A checked input colours its own label and every label after it in the DOM — which is every lower star. Hover does the same preview."]
    ],
    html: `<div class="rating">
  <input type="radio" name="stars" id="s5">
  <label for="s5" aria-label="5 stars">★</label>
  <input type="radio" name="stars" id="s4">
  <label for="s4" aria-label="4 stars">★</label>
  <input type="radio" name="stars" id="s3" checked>
  <label for="s3" aria-label="3 stars">★</label>
  <input type="radio" name="stars" id="s2">
  <label for="s2" aria-label="2 stars">★</label>
  <input type="radio" name="stars" id="s1">
  <label for="s1" aria-label="1 star">★</label>
</div>
<p class="hint">Tab in, then use the arrow keys.</p>`,
    css: `.rating{
  display: flex;
  flex-direction: row-reverse;
  justify-content: flex-end;
  gap: 2px;
}

.rating input{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.rating label{
  font-size: 38px;
  line-height: 1;
  color: #2b3145;
  cursor: pointer;
  transition: color .15s ease, transform .15s ease;
}

/* hover preview: this star and every lower one */
.rating label:hover,
.rating label:hover ~ label{
  color: #ffc46b;
}
.rating label:hover{ transform: translateY(-2px); }

/* the chosen rating */
.rating input:checked + label,
.rating input:checked ~ label{
  color: #ffc46b;
  text-shadow: 0 0 18px rgba(255, 196, 107, .35);
}

.rating input:focus-visible + label{
  outline: 2px solid #63e0ff;
  outline-offset: 2px;
  border-radius: 4px;
}

.hint{
  margin-top: 14px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Swap `row-reverse` for a normal row. The stars fill from the wrong end — then explain why, using the DOM order and `~` in one sentence."
  },

  /* ---------------------------------------------------------------- 32 */
  {
    d: 32,
    title: "Skeleton screens",
    cat: "Components",
    level: 1,
    blurb: "A loading state that hints at the shape of the content. The shimmer is one gradient moving across a fixed background.",
    concepts: ["background-size", "keyframes", "prefers-reduced-motion"],
    steps: [
      ["Block out the shape", "Skeleton bars mirror the real content: a title, two lines, an avatar. Shape match matters more than any animation."],
      ["Sweep a highlight", "A background image several times wider than its box, moved with `background-position`. That is the entire shimmer."],
      ["Respect motion settings", "A looping shimmer can be uncomfortable. `prefers-reduced-motion` should turn it into a static, slightly darker block."]
    ],
    html: `<div class="skel">
  <div class="skel__head">
    <div class="bar circle"></div>
    <div class="skel__meta">
      <div class="bar" style="width: 55%"></div>
      <div class="bar" style="width: 32%"></div>
    </div>
  </div>
  <div class="bar" style="height: 96px; border-radius: 10px"></div>
  <div class="bar" style="width: 92%"></div>
  <div class="bar" style="width: 78%"></div>
  <div class="bar" style="width: 48%"></div>
</div>`,
    css: `.skel{
  width: min(100%, 360px);
  display: grid;
  gap: 10px;
  padding: 18px;
  border-radius: 16px;
  border: 1px solid #232838;
  background: #12151d;
}

.skel__head{ display: flex; gap: 12px; align-items: center; margin-bottom: 6px; }
.skel__meta{ display: grid; gap: 7px; flex: 1; }

.bar{
  height: 12px;
  border-radius: 999px;
  background-color: #1d2330;
  background-image: linear-gradient(100deg,
    transparent 20%,
    rgba(255, 255, 255, .075) 38%,
    rgba(255, 255, 255, .12) 50%,
    rgba(255, 255, 255, .075) 62%,
    transparent 80%);
  background-size: 220% 100%;
  background-repeat: no-repeat;
  animation: shimmer 1.6s linear infinite;
}

.circle{ width: 44px; height: 44px; border-radius: 50%; flex: none; }

@keyframes shimmer{
  from{ background-position: 180% 0; }
  to{ background-position: -80% 0; }
}

@media (prefers-reduced-motion: reduce){
  .bar{ animation: none; background-image: none; }
}`,
    challenge: "Change `220%` to `100%` and the shimmer stops reading as movement. Then set `background-position: 0 0` and you have a flat loader with no motion at all."
  },

  /* ---------------------------------------------------------------- 33 */
  {
    d: 33,
    title: "A bell that rings",
    cat: "Components",
    level: 1,
    blurb: "An icon button with a count badge. On hover the bell shakes — three lines of keyframes, a lot of personality.",
    concepts: ["transform-origin", "keyframes", "badge positioning"],
    steps: [
      ["Place the badge", "Absolute, top-right, on top of the icon. A border in the page colour cuts it out of the bell cleanly."],
      ["Shake from the top", "`transform-origin: top center` makes the rotation swing like a hanging bell instead of spinning in place."],
      ["Interrupt politely", "Short, one-off animations on hover are fun. Avoid a looping shake — it becomes noise within ten seconds."]
    ],
    html: `<button class="bell" aria-label="Notifications, 3 unread">
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
    <path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z"
          fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10 20a2.2 2.2 0 0 0 4 0"
          fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>
  <span class="badge">3</span>
</button>`,
    css: `.bell{
  position: relative;
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  border: 1px solid #2a3145;
  background: #151a26;
  color: #cfd5e6;
  cursor: pointer;
  transition: border-color .2s ease, color .2s ease;
}

.bell:hover{
  border-color: #3d4463;
  color: #e9ecf5;
}

.bell:hover svg{
  transform-origin: top center;
  animation: ring .6s ease-in-out;
}

@keyframes ring{
  0%, 100%{ transform: rotate(0); }
  20%{ transform: rotate(12deg); }
  40%{ transform: rotate(-10deg); }
  60%{ transform: rotate(6deg); }
  80%{ transform: rotate(-3deg); }
}

.badge{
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
  border: 2px solid #0f1117;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  font-weight: 700;
}

.bell:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 3px;
}`,
    challenge: "Make the bell ring on `:focus-visible` too, so keyboard users get the same feedback. Then change the badge to `content: counter` with a data attribute for a no-markup version."
  },

  /* ---------------------------------------------------------------- 34 */
  {
    d: 34,
    title: "Tabs without JavaScript",
    cat: "Components",
    level: 2,
    blurb: "Three radios, three panels, and the general sibling combinator. Tabs are just a radio group wearing a different hat.",
    concepts: [":checked ~ panel", "radio group", "ARIA basics"],
    steps: [
      ["Radios before panels", "Put all inputs first, then the labels, then the panels. Sibling selectors only look forward, so the order of the DOM is the whole architecture."],
      ["Style the label from the input", "`#t1:checked ~ .nav label[for=\"t1\"]` highlights the active tab without any JS state."],
      ["Show one panel", "Hide every panel by default and reveal the one that matches the checked input. Three rules, no display flicker."]
    ],
    html: `<div class="tabs">
  <input type="radio" name="tab" id="t1" checked>
  <input type="radio" name="tab" id="t2">
  <input type="radio" name="tab" id="t3">

  <div class="nav">
    <label for="t1">Overview</label>
    <label for="t2">Specs</label>
    <label for="t3">Reviews</label>
  </div>

  <div class="panel p1">
    <h4>Built for the long haul</h4>
    <p>A tab panel is just a box that appears. The hard part is the state, and the radio group already keeps it.</p>
  </div>
  <div class="panel p2">
    <h4>Specification</h4>
    <p>38 mm case · sapphire glass · 80-hour movement · 50 m water resistance.</p>
  </div>
  <div class="panel p3">
    <h4>Reviews</h4>
    <p>“Six months in, it still feels like the first week.” — 4.8 stars from 214 owners.</p>
  </div>
</div>`,
    css: `.tabs{
  width: min(100%, 420px);
  border: 1px solid #262c3e;
  border-radius: 14px;
  background: #12151d;
  overflow: hidden;
}

.tabs > input{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.nav{
  display: flex;
  gap: 4px;
  padding: 8px;
  border-bottom: 1px solid #232838;
  background: #0e1017;
}

.nav label{
  flex: 1;
  text-align: center;
  padding: 8px 6px;
  border-radius: 8px;
  font-size: .8rem;
  color: #7c859c;
  cursor: pointer;
  transition: background .18s ease, color .18s ease;
}

.nav label:hover{ color: #cfd5e6; }

#t1:checked ~ .nav label[for="t1"],
#t2:checked ~ .nav label[for="t2"],
#t3:checked ~ .nav label[for="t3"]{
  background: #1c2230;
  color: #e9ecf5;
  box-shadow: 0 1px 0 rgba(255,255,255,.06) inset;
}

.panel{ display: none; padding: 18px; }

#t1:checked ~ .p1,
#t2:checked ~ .p2,
#t3:checked ~ .p3{ display: block; }

.panel h4{
  font-size: .92rem;
  letter-spacing: -.015em;
  margin-bottom: 6px;
}

.panel p{
  font-size: .82rem;
  line-height: 1.6;
  color: #98a0b6;
}`,
    challenge: "Add a fourth tab. Count what you touched: HTML, one selector line, one panel rule. Now imagine the same feature with JavaScript state — that contrast is the lesson."
  },

  /* ---------------------------------------------------------------- 35 */
  {
    d: 35,
    title: "Hamburger to X",
    cat: "Menus",
    level: 1,
    blurb: "Three bars become a cross in 300 milliseconds. The trick is moving the outer bars into the middle before rotating them.",
    concepts: ["transform", "nth-child", "transition timing"],
    steps: [
      ["Stack three bars", "One span with three children, spacing them with `gap`. Keep each bar the same width and height so the maths stays simple."],
      ["Translate, then rotate", "The first bar moves down by exactly the gap plus its height, then rotates 45°. The last bar does the mirror."],
      ["Hide the middle", "Scale the middle bar to zero. Doing it with opacity looks like a glitch; scaling it looks intentional."]
    ],
    html: `<label class="burger">
  <input type="checkbox">
  <span class="bars"><i></i><i></i><i></i></span>
  <span class="sr">Toggle menu</span>
</label>
<p class="hint">Click it</p>`,
    css: `.burger{
  display: inline-grid;
  justify-items: center;
  gap: 14px;
  cursor: pointer;
  padding: 10px;
}

.burger input{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.bars{
  width: 34px;
  height: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2px 0;
}

.bars i{
  display: block;
  height: 2px;
  width: 100%;
  border-radius: 2px;
  background: #e9ecf5;
  transition: transform .3s cubic-bezier(.2, .8, .2, 1), opacity .2s ease;
}

.burger input:checked + .bars i:nth-child(1){
  transform: translateY(7px) rotate(45deg);
}
.burger input:checked + .bars i:nth-child(2){
  transform: scaleX(0);
  opacity: 0;
}
.burger input:checked + .bars i:nth-child(3){
  transform: translateY(-7px) rotate(-45deg);
}

.burger input:focus-visible + .bars{
  outline: 2px solid #63e0ff;
  outline-offset: 6px;
}

.hint{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Change the translation to 10px. The bars miss each other — now measure the gap plus the bar height and work out the exact number instead of guessing."
  },

  /* ---------------------------------------------------------------- 36 */
  {
    d: 36,
    title: "Slide-in drawer",
    cat: "Menus",
    level: 2,
    blurb: "A panel that enters from the left, a backdrop that dims the page, and a checkbox holding the state. No framework required.",
    concepts: ["position: fixed", "translateX", "backdrop", "checkbox state"],
    steps: [
      ["Fix the panel", "The drawer is fixed to the left edge and translated fully off-screen. The transition animates that transform, which is cheap."],
      ["Dim the page", "A fixed, full-viewport backdrop with opacity and pointer-events. It sits below the drawer and above everything else."],
      ["Let the checkbox drive", "`:checked ~ .drawer` and `:checked ~ .backdrop` keep the whole interaction in CSS. Clicking the backdrop is a label that unchecks it."]
    ],
    html: `<input type="checkbox" id="nav" class="navToggle">

<label for="nav" class="openBtn">☰ Open drawer</label>

<label for="nav" class="backdrop" aria-hidden="true"></label>

<aside class="drawer">
  <div class="drawer__head">
    <span class="mark"></span>
    <label for="nav" class="close" aria-label="Close menu">×</label>
  </div>
  <nav class="drawer__nav">
    <a href="#">Dashboard</a>
    <a href="#">Projects</a>
    <a href="#">Assets</a>
    <a href="#">Team</a>
    <a href="#">Settings</a>
  </nav>
  <p class="drawer__foot">Day 36 · CSS drawer</p>
</aside>`,
    css: `body{ display: block; padding: 0; }

.navToggle{
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.openBtn{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 11px 20px;
  border-radius: 999px;
  border: 1px solid #2f364b;
  background: #151a26;
  color: #cfd5e6;
  font-size: .86rem;
  cursor: pointer;
}

.backdrop{
  position: fixed;
  inset: 0;
  background: rgba(4, 6, 10, .6);
  backdrop-filter: blur(3px);
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s ease;
  cursor: pointer;
}

.drawer{
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 264px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  background: #10131b;
  border-right: 1px solid #2a3145;
  box-shadow: 30px 0 60px -30px #000;
  transform: translateX(-101%);
  transition: transform .35s cubic-bezier(.2, .8, .2, 1);
}

.navToggle:checked ~ .backdrop{ opacity: 1; pointer-events: auto; }
.navToggle:checked ~ .drawer{ transform: translateX(0); }

.drawer__head{
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mark{
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: conic-gradient(from 210deg, #9a8cff, #63e0ff, #9a8cff);
}

.close{
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  border: 1px solid #2a3145;
  color: #98a0b6;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}

.drawer__nav{ display: grid; gap: 4px; }

.drawer__nav a{
  padding: 9px 11px;
  border-radius: 8px;
  color: #cfd5e6;
  text-decoration: none;
  font-size: .88rem;
}
.drawer__nav a:hover{ background: rgba(255,255,255,.04); color: #fff; }

.drawer__foot{
  margin-top: auto;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #4d5568;
}`,
    challenge: "Change the transition to `left` from `-280px` to `0` and feel the difference. Then put the drawer on the right with `right: 0` and `translateX(101%)` — the pattern moves with three edits."
  },

  /* ---------------------------------------------------------------- 37 */
  {
    d: 37,
    title: "Icon rail that opens",
    cat: "Menus",
    level: 2,
    blurb: "A 64px sidebar that widens on hover to show labels. Width animates here because it is a single small element, not the whole layout.",
    concepts: ["width transition", "overflow: hidden", "nth-child"],
    steps: [
      ["Fix the rail", "A narrow column with icon buttons. Labels are in the DOM but clipped by `overflow: hidden` while the rail is narrow."],
      ["Widen on hover", "`width` transitions to 200px. It is not the cheapest property, but one small sidebar is fine — measure before optimising."],
      ["Reveal the labels", "Fade them in with a slight delay and a small translate so the widening and the text arrival feel like one gesture."]
    ],
    html: `<nav class="rail">
  <div class="rail__top">
    <span class="rail__mark"></span>
    <span class="rail__label">studio</span>
  </div>

  <a class="item is-active" href="#"><span class="ico">◧</span><span class="lbl">Dashboard</span></a>
  <a class="item" href="#"><span class="ico">▤</span><span class="lbl">Projects</span></a>
  <a class="item" href="#"><span class="ico">✦</span><span class="lbl">Assets</span></a>
  <a class="item" href="#"><span class="ico">⌕</span><span class="lbl">Search</span></a>

  <a class="item rail__bottom" href="#"><span class="ico">⚙</span><span class="lbl">Settings</span></a>
</nav>`,
    css: `body{ display: block; padding: 24px; }

.rail{
  height: 320px;
  width: 66px;
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border: 1px solid #262c3e;
  border-radius: 16px;
  background: #12151d;
  overflow: hidden;
  transition: width .3s cubic-bezier(.2, .8, .2, 1);
}

.rail:hover{ width: 208px; }

.rail__top{
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 2px 6px 14px;
  white-space: nowrap;
}

.rail__mark{
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: conic-gradient(from 210deg, #9a8cff, #63e0ff, #9a8cff);
}

.rail__label{
  font-size: .84rem;
  font-weight: 600;
  color: #e9ecf5;
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity .2s ease .05s, transform .2s ease .05s;
}

.rail:hover .rail__label,
.rail:hover .lbl{ opacity: 1; transform: none; }

.item{
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 6px;
  border-radius: 9px;
  text-decoration: none;
  color: #7c859c;
  font-size: .83rem;
  white-space: nowrap;
  transition: background .18s ease, color .18s ease;
}

.item:hover{ background: rgba(255,255,255,.04); color: #e9ecf5; }
.item.is-active{ color: #b7adff; background: rgba(154,140,255,.1); }

.ico{
  flex: none;
  width: 22px;
  text-align: center;
  font-family: ui-monospace, monospace;
  font-size: 14px;
}

.lbl{
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity .2s ease, transform .2s ease;
}

.rail__bottom{ margin-top: auto; }`,
    challenge: "Remove the delays so the labels fade in instantly. Then add 60ms back. The difference is small, and it is most of why the interaction feels expensive."
  },

  /* ---------------------------------------------------------------- 38 */
  {
    d: 38,
    title: "Breadcrumbs that read like a path",
    cat: "Menus",
    level: 1,
    blurb: "A tiny component that answers 'where am I?'. The separator is generated by CSS so the markup stays a clean list.",
    concepts: ["li + li::before", "flex-wrap", "current page state"],
    steps: [
      ["Use an ordered list", "Breadcrumbs are a hierarchy, so `<ol>` is the honest element. Screen readers announce the count and the order."],
      ["Generate the separators", "`li + li::before` inserts a slash between items only — never before the first. CSS does it, so the markup has no decorative noise."],
      ["Mark the current page", "The last item is not a link. Give it `aria-current=\"page\"` and a lighter colour, and it becomes obvious where you are."]
    ],
    html: `<nav class="crumbs" aria-label="Breadcrumb">
  <ol>
    <li><a href="#">Studio</a></li>
    <li><a href="#">Projects</a></li>
    <li><a href="#">Aurora</a></li>
    <li><span aria-current="page">Assets</span></li>
  </ol>
</nav>`,
    css: `.crumbs{
  width: min(100%, 460px);
  padding: 14px 18px;
  border: 1px solid #262c3e;
  border-radius: 12px;
  background: #12151d;
}

.crumbs ol{
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.crumbs li{
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .8rem;
}

.crumbs li + li::before{
  content: "/";
  color: #39405c;
  font-family: ui-monospace, monospace;
  font-size: .74rem;
}

.crumbs a{
  color: #8f98ad;
  text-decoration: none;
  transition: color .16s ease;
}
.crumbs a:hover{ color: #e9ecf5; text-decoration: underline; text-underline-offset: 3px; }

.crumbs [aria-current="page"]{
  color: #63e0ff;
  font-weight: 550;
}`,
    challenge: "Replace the slash with a `›` and add `aria-hidden: true` — a generated pseudo-element is not read by screen readers, so this is safe. Then try a chevron with borders instead of a character."
  },

  /* ---------------------------------------------------------------- 39 */
  {
    d: 39,
    title: "Pagination with an ellipsis",
    cat: "Menus",
    level: 1,
    blurb: "Page numbers are a small puzzle: current, nearby, and a gap. The styling is easy; the logic is the lesson.",
    concepts: ["flex", "aria-current", "disabled states"],
    steps: [
      ["Show the edges and the neighbours", "A real pagination shows first, last, current, and a little context. The ellipsis stands in for the pages you skipped."],
      ["Make the current page obvious", "Not just colour: a filled surface, a heavier weight and `aria-current=\"page\"`. Colour alone fails for some users."],
      ["Disable, don't hide", "The previous arrow on page 1 is disabled, not removed. Keeping it in place avoids the row jumping around."]
    ],
    html: `<nav class="pager" aria-label="Pagination">
  <button class="arrow" disabled aria-label="Previous page">←</button>
  <a href="#" class="page">1</a>
  <a href="#" class="page is-current" aria-current="page">2</a>
  <a href="#" class="page">3</a>
  <span class="gap">…</span>
  <a href="#" class="page">12</a>
  <button class="arrow" aria-label="Next page">→</button>
</nav>`,
    css: `.pager{
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border: 1px solid #262c3e;
  border-radius: 999px;
  background: #12151d;
}

.page, .arrow, .gap{
  min-width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  font-family: ui-monospace, monospace;
  font-size: .82rem;
  text-decoration: none;
}

.page{ color: #8f98ad; transition: background .16s ease, color .16s ease; }
.page:hover{ background: rgba(255,255,255,.05); color: #e9ecf5; }

.page.is-current{
  background: #e9ecf5;
  color: #0b0c10;
  font-weight: 700;
}

.gap{ color: #4d5568; }

.arrow{
  border: 1px solid #2a3145;
  background: transparent;
  color: #cfd5e6;
  cursor: pointer;
  transition: border-color .16s ease, color .16s ease;
}
.arrow:hover:not(:disabled){ border-color: #3d4463; color: #fff; }
.arrow:disabled{ opacity: .3; cursor: not-allowed; }

.page:focus-visible, .arrow:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 2px;
}`,
    challenge: "Swap the current page to 7 and update the numbers around it by hand. Then decide whether showing `1 …` before it makes the row too busy for a mobile screen."
  },

  /* ---------------------------------------------------------------- 40 */
  {
    d: 40,
    title: "Dropdown with a hover bridge",
    cat: "Menus",
    level: 2,
    blurb: "The menu closes the moment your cursor leaves the trigger. The fix is invisible padding, not JavaScript timers.",
    concepts: ["padding as a bridge", ":focus-within", "visibility"],
    steps: [
      ["Open on hover", "A wrapper containing both trigger and menu listens for `:hover`. CSS has no way to wait for intent, but it does understand geometry."],
      ["Bridge the gap", "Give the menu wrapper `padding-top` and keep its background transparent. The cursor crosses real element area, so the menu stays open."],
      ["Add keyboard support", "`:focus-within` opens the menu when the trigger is tabbed to. Now the same menu works without a mouse."]
    ],
    html: `<div class="menuWrap">
  <button class="trigger">Move to <span class="chev">▾</span></button>
  <div class="menu">
    <div class="menu__card">
      <button class="menu__item"><span class="ico">▤</span> Inbox</button>
      <button class="menu__item"><span class="ico">✦</span> Starred</button>
      <button class="menu__item"><span class="ico">◷</span> Snoozed</button>
      <hr>
      <button class="menu__item menu__item--danger"><span class="ico">×</span> Archive</button>
    </div>
  </div>
</div>`,
    css: `.menuWrap{
  position: relative;
  display: inline-block;
}

.trigger{
  border: 1px solid #2a3145;
  border-radius: 10px;
  padding: 10px 16px;
  background: #151a26;
  color: #cfd5e6;
  font-size: .86rem;
  cursor: pointer;
}

.trigger:hover{ border-color: #3d4463; color: #fff; }
.chev{ color: #6b7488; margin-left: 4px; }

.menu{
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 9px;              /* the bridge */
  opacity: 0;
  visibility: hidden;
  transform: translateY(-5px);
  transition: opacity .18s ease, transform .18s ease, visibility .18s;
  z-index: 10;
}

.menuWrap:hover .menu,
.menuWrap:focus-within .menu{
  opacity: 1;
  visibility: visible;
  transform: none;
}

.menu__card{
  width: 190px;
  padding: 6px;
  border: 1px solid #2f364b;
  border-radius: 12px;
  background: #161b27;
  box-shadow: 0 24px 50px -22px #000;
}

.menu__item{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #cfd5e6;
  font-size: .82rem;
  text-align: left;
  cursor: pointer;
}
.menu__item:hover{ background: rgba(255,255,255,.05); color: #fff; }
.menu__item--danger{ color: #ff9fb0; }
.menu__item .ico{ font-family: ui-monospace, monospace; color: #7c859c; }

hr{ border: 0; border-top: 1px solid #262c3e; margin: 5px 4px; }`,
    challenge: "Add a 300ms `transition-delay` on close instead of using a bridge. Hover away diagonally and notice how the menu lingers — then compare the two approaches."
  },

  /* ---------------------------------------------------------------- 41 */
  {
    d: 41,
    title: "Mega menu on hover",
    cat: "Menus",
    level: 2,
    blurb: "One nav item, a full-width panel, three columns of links. Keep it open with focus-within and it becomes usable without a mouse.",
    concepts: ["full-width panel", ":focus-within", "grid columns"],
    steps: [
      ["Anchor the panel", "Make the nav item `position: relative` and the panel absolute, then span it across the header with `left: 0; right: 0` relative to a positioned parent."],
      ["Bridge the gap", "A transparent padding-top keeps the hover path continuous, exactly like the dropdown — just wider."],
      ["Make it a grid", "Three columns with a heading per column. A mega menu is only useful when its contents are scannable at a glance."]
    ],
    html: `<nav class="nav">
  <a class="nav__link" href="#">Home</a>

  <div class="nav__item">
    <button class="nav__link nav__link--open">Products <span>▾</span></button>

    <div class="mega">
      <div class="mega__inner">
        <div class="mega__col">
          <p class="mega__k">Build</p>
          <a href="#">Editor</a>
          <a href="#">Components</a>
          <a href="#">Templates</a>
        </div>
        <div class="mega__col">
          <p class="mega__k">Publish</p>
          <a href="#">Hosting</a>
          <a href="#">Domains</a>
          <a href="#">Forms</a>
        </div>
        <div class="mega__col mega__col--promo">
          <p class="mega__k">New</p>
          <p class="mega__promo">Ship a 100-day project in one afternoon.</p>
          <a href="#" class="mega__cta">Read the guide →</a>
        </div>
      </div>
    </div>
  </div>

  <a class="nav__link" href="#">Pricing</a>
</nav>`,
    css: `body{ display: block; padding: 24px; }

.nav{
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 7px;
  border: 1px solid #262c3e;
  border-radius: 12px;
  background: #12151d;
  width: min(100%, 520px);
}

.nav__link{
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 9px 14px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: #98a0b6;
  font-size: .85rem;
  text-decoration: none;
  cursor: pointer;
}
.nav__link:hover{ color: #e9ecf5; background: rgba(255,255,255,.04); }

.nav__item{ position: static; }

.mega{
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  padding-top: 10px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-6px);
  transition: opacity .2s ease, transform .2s ease, visibility .2s;
}

.nav__item:hover .mega,
.nav__item:focus-within .mega{
  opacity: 1;
  visibility: visible;
  transform: none;
}

.mega__inner{
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding: 20px;
  border: 1px solid #2f364b;
  border-radius: 14px;
  background: #161b27;
  box-shadow: 0 30px 60px -24px #000;
}

.mega__k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #6b7488;
  margin-bottom: 10px;
}

.mega__col a{
  display: block;
  padding: 5px 0;
  font-size: .84rem;
  color: #cfd5e6;
  text-decoration: none;
}
.mega__col a:hover{ color: #63e0ff; }

.mega__promo{
  font-size: .82rem;
  line-height: 1.5;
  color: #98a0b6;
  margin-bottom: 10px;
}

.mega__cta{ color: #9a8cff !important; }`,
    challenge: "Add a second mega item with its own panel. Use a shared class and move the panel content into the item — then decide whether two panels in one nav is help or noise."
  },

  /* ---------------------------------------------------------------- 42 */
  {
    d: 42,
    title: "Sticky header with a shadow on scroll",
    cat: "Menus",
    level: 2,
    blurb: "The header stays glued to the top, then grows a border once you leave the hero. Four lines of JavaScript, one class.",
    concepts: ["position: sticky", "scrollY", "class toggling"],
    steps: [
      ["Make it sticky", "`position: sticky; top: 0` keeps the header in view while its parent scrolls. No fixed positioning means no layout jump."],
      ["Watch the scroll", "A passive scroll listener reads `window.scrollY`. Passive listeners do not block scrolling, so the page stays smooth."],
      ["Toggle one class", "Past 8px, add `is-stuck`. The shadow and background live in CSS — JavaScript only decides which state you are in."]
    ],
    html: `<div class="page">
  <header class="hdr" id="hdr">
    <span class="mark"></span>
    <strong>Aurora</strong>
    <nav><a href="#">Work</a><a href="#">About</a></nav>
  </header>

  <section class="hero">
    <p class="kicker">Scroll down</p>
    <h3>The header gets a shadow</h3>
    <p>Only after you leave the very top of the page.</p>
  </section>

  <section class="content">
    <div class="block"></div>
    <div class="block"></div>
    <div class="block"></div>
    <div class="block"></div>
  </section>
</div>`,
    css: `body{ display: block; padding: 0; background: #0f1117; }

.page{ min-height: 100%; }

.hdr{
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: rgba(15, 17, 23, .8);
  border-bottom: 1px solid transparent;
  backdrop-filter: blur(10px);
  transition: border-color .25s ease, box-shadow .25s ease, background .25s ease;
}

.hdr.is-stuck{
  border-bottom-color: #262c3e;
  background: rgba(15, 17, 23, .94);
  box-shadow: 0 12px 30px -18px #000;
}

.mark{
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: conic-gradient(from 210deg, #9a8cff, #63e0ff, #9a8cff);
}

.hdr strong{ font-size: .88rem; letter-spacing: -.01em; }
.hdr nav{ margin-left: auto; display: flex; gap: 16px; }
.hdr nav a{ font-size: .8rem; color: #8f98ad; text-decoration: none; }
.hdr nav a:hover{ color: #e9ecf5; }

.hero{
  padding: 46px 22px 34px;
  background:
    radial-gradient(80% 120% at 20% 0%, rgba(154,140,255,.22), transparent 60%),
    #12151d;
  border-bottom: 1px solid #232838;
}

.kicker{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #9a8cff;
  margin-bottom: 10px;
}

.hero h3{ font-size: 1.5rem; letter-spacing: -.035em; margin-bottom: 8px; }
.hero p:last-child{ font-size: .85rem; color: #98a0b6; }

.content{ display: grid; gap: 10px; padding: 18px; }

.block{
  height: 120px;
  border-radius: 12px;
  border: 1px solid #232838;
  background:
    repeating-linear-gradient(135deg, #12151d 0 12px, #141824 12px 24px);
}`,
    js: `var hdr = document.getElementById('hdr');

function onScroll(){
  hdr.classList.toggle('is-stuck', window.scrollY > 8);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();`,
    challenge: "Replace `window.scrollY > 8` with an IntersectionObserver on the hero. The header updates when the hero leaves — no scroll listener at all. Which version would you rather maintain?"
  },

  /* ---------------------------------------------------------------- 43 */
  {
    d: 43,
    title: "Bottom nav with an active pill",
    cat: "Menus",
    level: 1,
    blurb: "The mobile tab bar. Four items, one active state, and a safe-area inset so it clears the home indicator.",
    concepts: ["position: fixed", "safe-area-inset", "active state"],
    steps: [
      ["Fix it to the bottom", "Centered with `left: 50%; translateX(-50%)`. A translucent background plus blur keeps the content visible underneath."],
      ["Respect the hardware", "`padding-bottom: env(safe-area-inset-bottom)` keeps the bar above the iPhone home indicator. One line, prevents a real bug."],
      ["Give the active item a surface", "A tinted pill behind icon and label, not just a colour change. The shape is what makes the current tab obvious at a glance."]
    ],
    html: `<div class="screen">
  <p class="screen__hint">Content scrolls behind the bar</p>
</div>

<nav class="tabbar" aria-label="Main">
  <a class="tab is-active" href="#">
    <span class="tab__ico">◧</span><span>Home</span>
  </a>
  <a class="tab" href="#">
    <span class="tab__ico">⌕</span><span>Search</span>
  </a>
  <a class="tab" href="#">
    <span class="tab__ico">✦</span><span>Saved</span>
  </a>
  <a class="tab" href="#">
    <span class="tab__ico">◔</span><span>You</span>
  </a>
</nav>`,
    css: `body{ display: block; padding: 0; }

.screen{
  min-height: 100vh;
  display: grid;
  place-items: center;
  background:
    radial-gradient(70% 50% at 50% 0%, rgba(154,140,255,.14), transparent 60%),
    #0f1117;
}

.screen__hint{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #4d5568;
}

.tabbar{
  position: fixed;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  width: min(calc(100% - 28px), 360px);
  display: flex;
  gap: 2px;
  padding: 6px 6px calc(6px + env(safe-area-inset-bottom));
  border: 1px solid #2a3145;
  border-radius: 18px;
  background: rgba(18, 21, 29, .88);
  backdrop-filter: blur(14px);
  box-shadow: 0 22px 40px -20px #000;
}

.tab{
  flex: 1;
  display: grid;
  justify-items: center;
  gap: 3px;
  padding: 8px 4px;
  border-radius: 12px;
  color: #6b7488;
  font-size: .64rem;
  text-decoration: none;
  transition: background .18s ease, color .18s ease;
}

.tab:hover{ color: #cfd5e6; }

.tab.is-active{
  background: rgba(154, 140, 255, .14);
  color: #c9c1ff;
}

.tab__ico{
  font-family: ui-monospace, monospace;
  font-size: 16px;
  line-height: 1;
}`,
    challenge: "Remove the safe-area padding and view it on a phone. The difference is invisible on desktop and very visible on a device — that is why you test on the target."
  },

  /* ---------------------------------------------------------------- 44 */
  {
    d: 44,
    title: "Full-screen menu with staggered links",
    cat: "Menus",
    level: 2,
    blurb: "A menu that takes over the screen, with links that arrive one after another. The stagger is a transition-delay, nothing more.",
    concepts: ["full-screen overlay", "staggered delays", "z-index"],
    steps: [
      ["Cover the viewport", "A fixed overlay with a solid, slightly gradient background. It gets its own stacking context, above the header and the page."],
      ["Stagger the links", "Each item transitions its opacity and translateY, with an increasing delay via `nth-child`. Open and close should use different delays."],
      ["Make closing easy", "A large close button plus clicking any link. Escape-to-close would need JS — for a nav demo, a visible close is enough."]
    ],
    html: `<input type="checkbox" id="fullnav" class="toggle">

<header class="bar">
  <span class="mark"></span>
  <label for="fullnav" class="openBtn" aria-label="Open menu"><i></i><i></i></label>
</header>

<div class="overlay">
  <div class="overlay__top">
    <span class="overlay__label">menu</span>
    <label for="fullnav" class="close" aria-label="Close menu">×</label>
  </div>
  <nav class="big">
    <a href="#" style="--i: 0">Work</a>
    <a href="#" style="--i: 1">Studio</a>
    <a href="#" style="--i: 2">Journal</a>
    <a href="#" style="--i: 3">Contact</a>
  </nav>
  <p class="overlay__foot">Day 44 — full-screen navigation</p>
</div>`,
    css: `body{ display: block; padding: 0; }

.toggle{ position: absolute; opacity: 0; pointer-events: none; }

.bar{
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
}

.mark{
  width: 24px; height: 24px; border-radius: 7px;
  background: conic-gradient(from 210deg, #9a8cff, #63e0ff, #9a8cff);
}

.openBtn{
  display: grid;
  gap: 5px;
  padding: 8px;
  cursor: pointer;
}

.openBtn i{
  display: block;
  width: 22px;
  height: 2px;
  background: #e9ecf5;
  border-radius: 2px;
}

.overlay{
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: 20px 24px 28px;
  background:
    radial-gradient(80% 70% at 15% 0%, rgba(154,140,255,.22), transparent 60%),
    #0b0d12;
  opacity: 0;
  visibility: hidden;
  transition: opacity .35s ease, visibility .35s;
}

.toggle:checked ~ .overlay{
  opacity: 1;
  visibility: visible;
}

.overlay__top{
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.overlay__label{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: #6b7488;
}

.close{
  width: 36px; height: 36px;
  display: grid; place-items: center;
  border: 1px solid #2a3145;
  border-radius: 10px;
  color: #cfd5e6;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.big{
  display: grid;
  gap: 6px;
  margin: auto 0;
}

.big a{
  font-family: "Instrument Serif", Georgia, serif;
  font-size: clamp(2.4rem, 11vw, 4rem);
  line-height: 1.1;
  letter-spacing: -.03em;
  color: #e9ecf5;
  text-decoration: none;
  opacity: 0;
  transform: translateY(16px);
  transition: opacity .4s ease, transform .4s ease, color .2s ease;
}

.toggle:checked ~ .overlay .big a{
  opacity: 1;
  transform: none;
  transition-delay: calc(.08s + var(--i) * .06s);
}

.big a:hover{ color: #9a8cff; }

.overlay__foot{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #4d5568;
}`,
    challenge: "Remove the `transition-delay` on the link rule, so the closing animation also staggers. Then put the delay back only on the open state — closing should be fast."
  },

  /* ---------------------------------------------------------------- 45 */
  {
    d: 45,
    title: "Easing, side by side",
    cat: "Motion",
    level: 1,
    blurb: "Same distance, same duration, three timing functions. Easing is the difference between mechanical and alive.",
    concepts: ["cubic-bezier", "timing functions", "comparison"],
    steps: [
      ["Linear is the robot", "Constant speed has no weight. It is right for spinners and marquees — anything that must loop seamlessly."],
      ["Ease-out decelerates", "`cubic-bezier(.2,.9,.2,1)` starts fast and settles. This is the default for entrances and UI that answers a human action."],
      ["Ease-in-out for journeys", "Accelerate, then brake. Use it when an element travels across the screen and both ends matter."]
    ],
    html: `<div class="board">
  <div class="row">
    <span class="name">linear</span>
    <div class="track"><i class="dot d1"></i></div>
  </div>
  <div class="row">
    <span class="name">ease-out</span>
    <div class="track"><i class="dot d2"></i></div>
  </div>
  <div class="row">
    <span class="name">ease-in-out</span>
    <div class="track"><i class="dot d3"></i></div>
  </div>
</div>`,
    css: `.board{
  width: min(100%, 560px);
  display: grid;
  gap: 18px;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid #262c3e;
  background: #12151d;
}

.row{
  display: grid;
  grid-template-columns: 88px 1fr;
  align-items: center;
  gap: 14px;
}

.name{
  font-family: ui-monospace, monospace;
  font-size: 9.5px;
  letter-spacing: .06em;
  color: #7c859c;
}

.track{
  position: relative;
  height: 3px;
  border-radius: 3px;
  background: #232838;
}

.dot{
  position: absolute;
  top: 50%;
  left: 0;
  width: 18px;
  height: 18px;
  margin-top: -9px;
  border-radius: 50%;
  background: linear-gradient(140deg, #9a8cff, #63e0ff);
  box-shadow: 0 0 0 4px rgba(154,140,255,.12);
  animation: travel 3s infinite;
}

.d1{ animation-timing-function: linear; }
.d2{ animation-timing-function: cubic-bezier(.2, .9, .2, 1); }
.d3{ animation-timing-function: cubic-bezier(.7, 0, .3, 1); }

@keyframes travel{
  0%{ left: 0; }
  45%, 55%{ left: calc(100% - 18px); }
  100%{ left: 0; }
}`,
    challenge: "Set all three dots to the same easing. Then change the duration to 1.2s. Feel how much of the personality was in the curve, not the speed."
  },

  /* ---------------------------------------------------------------- 46 */
  {
    d: 46,
    title: "A ball with weight",
    cat: "Motion",
    level: 2,
    blurb: "Bounce is not one animation. It is a fall, a squash, and a shadow that shrinks — three things moving together.",
    concepts: ["keyframes", "squash and stretch", "secondary motion"],
    steps: [
      ["Animate the fall", "Move the ball up and back down with a curve that accelerates downward. Gravity does the timing, not a linear loop."],
      ["Squash on impact", "At the bottom, scale X up and Y down. The ball does not lose volume — it redistributes it. That is the whole trick."],
      ["Move the shadow", "The shadow shrinks and fades as the ball rises. Without it, the ball looks like it is sliding, not falling."]
    ],
    html: `<div class="scene">
  <div class="ball"></div>
  <div class="shadow"></div>
</div>`,
    css: `.scene{
  position: relative;
  width: 220px;
  height: 240px;
  display: grid;
  place-items: end center;
  padding-bottom: 30px;
}

.ball{
  position: relative;
  z-index: 2;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 28%, #ffe3b8, #ff9d63 45%, #c94f2b 90%);
  box-shadow: inset -8px -10px 18px rgba(120, 30, 10, .45);
  animation: bounce 1.05s cubic-bezier(.45, 0, .55, 1) infinite;
}

@keyframes bounce{
  0%, 100%{ transform: translateY(0) scale(1.1, .9); }
  15%{ transform: translateY(-30px) scale(.96, 1.04); }
  45%{ transform: translateY(-118px) scale(1, 1); }
  85%{ transform: translateY(-24px) scale(.98, 1.02); }
}

.shadow{
  position: absolute;
  bottom: 24px;
  width: 54px;
  height: 10px;
  border-radius: 50%;
  background: rgba(0, 0, 0, .55);
  filter: blur(4px);
  animation: shade 1.05s cubic-bezier(.45, 0, .55, 1) infinite;
}

@keyframes shade{
  0%, 100%{ transform: scaleX(1.15); opacity: .8; }
  45%{ transform: scaleX(.55); opacity: .28; }
}`,
    challenge: "Delete the shadow. The ball still bounces, but it stops feeling like it lands. Then re-add it with `filter: blur(2px)` and notice how much sharper the scene becomes."
  },

  /* ---------------------------------------------------------------- 47 */
  {
    d: 47,
    title: "The infinite marquee",
    cat: "Motion",
    level: 1,
    blurb: "Duplicate the content, translate exactly half the track, and loop. It works because the seam is invisible.",
    concepts: ["translateX(-50%)", "linear infinite", "mask-image"],
    steps: [
      ["Build a wide track", "`width: max-content` lets the row be as wide as its content. Duplicate the list inside it so the second copy fills the gap."],
      ["Move exactly half", "Animating to `-50%` moves the track by exactly one copy. At the end, the second copy is where the first began, so the reset is invisible."],
      ["Feather the edges", "A horizontal mask fades the ends instead of cutting them. The marquee now enters and leaves softly."]
    ],
    html: `<div class="marquee">
  <div class="track">
    <span>CSS</span><i>✳</i><span>grid</span><i>✳</i><span>flexbox</span><i>✳</i>
    <span>cascade</span><i>✳</i><span>motion</span><i>✳</i><span>colour</span><i>✳</i>
    <span>CSS</span><i>✳</i><span>grid</span><i>✳</i><span>flexbox</span><i>✳</i>
    <span>cascade</span><i>✳</i><span>motion</span><i>✳</i><span>colour</span><i>✳</i>
  </div>
</div>`,
    css: `.marquee{
  width: min(100%, 560px);
  overflow: hidden;
  border-top: 1px solid #262c3e;
  border-bottom: 1px solid #262c3e;
  padding: 16px 0;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.track{
  display: flex;
  align-items: center;
  gap: 22px;
  width: max-content;
  animation: slide 22s linear infinite;
}

.track span{
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -.03em;
  color: #e9ecf5;
  white-space: nowrap;
}

.track i{
  color: #9a8cff;
  font-style: normal;
  font-size: .8rem;
}

@keyframes slide{
  to{ transform: translateX(-50%); }
}

.marquee:hover .track{ animation-play-state: paused; }`,
    challenge: "Remove one of the duplicated halves and watch the track run out. Then change `gap` — the halves no longer align, and you have to account for it. That is the only real gotcha."
  },

  /* ---------------------------------------------------------------- 48 */
  {
    d: 48,
    title: "Typewriter with steps()",
    cat: "Motion",
    level: 2,
    blurb: "A width animation with a stepped timing function reveals one character at a time. The caret blinks on a second animation.",
    concepts: ["steps()", "width animation", "border caret"],
    steps: [
      ["Reserve one line", "`white-space: nowrap` keeps the text on a single line, so animating the width reveals characters left to right."],
      ["Step, don't glide", "`steps(30)` moves the width in 30 jumps. Each jump exposes exactly one character — that is why it looks typed."],
      ["Blink the caret", "A right border with `step-end` blinking. Two animations on one element, separated by commas."]
    ],
    html: `<div class="term">
  <div class="term__bar"><i></i><i></i><i></i></div>
  <p class="type"><span>Talk is cheap. Show me the CSS.</span></p>
</div>`,
    css: `.term{
  width: min(100%, 460px);
  border: 1px solid #262c3e;
  border-radius: 12px;
  background: #0d1016;
  overflow: hidden;
}

.term__bar{
  display: flex;
  gap: 5px;
  padding: 10px 12px;
  border-bottom: 1px solid #232838;
  background: #0a0c11;
}
.term__bar i{
  width: 7px; height: 7px; border-radius: 50%;
  background: #262c3e;
}

.type{
  margin: 0;
  padding: 26px 22px 30px;
}

.type span{
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  width: 0;
  max-width: 100%;
  font-family: ui-monospace, monospace;
  font-size: clamp(.8rem, 2.6vw, 1rem);
  color: #63e0ff;
  border-right: 2px solid #63e0ff;
  animation:
    type 4.4s steps(30, end) infinite,
    caret .8s step-end infinite;
}

@keyframes type{
  0%{ width: 0; }
  55%, 88%{ width: 30ch; }
  100%{ width: 0; }
}

@keyframes caret{
  50%{ border-color: transparent; }
}`,
    challenge: "Change `steps(30, end)` to `steps(30, start)` and watch the first character appear late. The `start`/`end` flag decides which edge of the step the change lands on."
  },

  /* ---------------------------------------------------------------- 49 */
  {
    d: 49,
    title: "Skeleton to content",
    cat: "Motion",
    level: 2,
    blurb: "A loading card that resolves into real content. Cross-fading two stacked layers is more convincing than a spinner swap.",
    concepts: ["cross-fade", "stacked layers", ":has()"],
    steps: [
      ["Stack both states", "Put the skeleton and the content in the same grid cell. One cell, two layers — nothing reflows when the state changes."],
      ["Cross-fade", "Fade the skeleton out while the content fades in, with a slight upward move. The overlap hides the moment of the swap."],
      ["Trigger it", "A checkbox drives the state with `:has()`. In a real app, the same selectors would key off a loading class or `aria-busy`."]
    ],
    html: `<div class="demo">
  <label class="switch">
    <input type="checkbox" checked>
    <span class="switch__track"><span class="switch__knob"></span></span>
    <span>Data loaded</span>
  </label>

  <div class="card">
    <div class="skeleton" aria-hidden="true">
      <div class="sk sk--avatar"></div>
      <div class="sk" style="width: 60%"></div>
      <div class="sk" style="width: 85%"></div>
      <div class="sk" style="width: 45%"></div>
    </div>

    <div class="content">
      <div class="avatar">AL</div>
      <h3>Ada Lovelace</h3>
      <p>Mathematician, first programmer, and a suspiciously good debugger.</p>
      <span class="status">Online</span>
    </div>
  </div>
</div>`,
    css: `.demo{
  display: grid;
  gap: 16px;
  justify-items: center;
}

.switch{
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: .78rem;
  color: #98a0b6;
  cursor: pointer;
}
.switch input{ position: absolute; opacity: 0; pointer-events: none; }
.switch__track{
  width: 40px; height: 22px; padding: 3px;
  display: flex; border-radius: 999px;
  background: #232838; border: 1px solid #2f364b;
  transition: background .25s ease;
}
.switch__knob{
  width: 16px; height: 16px; border-radius: 50%;
  background: #98a0b6;
  transition: transform .25s ease, background .25s ease;
}
.switch input:checked + .switch__track{ background: rgba(184,242,124,.18); border-color: rgba(184,242,124,.4); }
.switch input:checked + .switch__track .switch__knob{ transform: translateX(18px); background: #b8f27c; }

.card{
  position: relative;
  width: min(100%, 320px);
  min-height: 210px;
  border-radius: 16px;
  border: 1px solid #262c3e;
  background: #12151d;
  overflow: hidden;
}

.skeleton, .content{
  grid-area: 1 / 1;
  padding: 22px;
}

.card{
  display: grid;
}

.skeleton{
  display: grid;
  gap: 11px;
  align-content: start;
  transition: opacity .35s ease, transform .35s ease;
}

.sk{
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(100deg, #1b2130 20%, #232b3e 45%, #1b2130 70%);
  background-size: 220% 100%;
  animation: shimmer 1.4s linear infinite;
}
.sk--avatar{ width: 52px; height: 52px; border-radius: 50%; margin-bottom: 6px; }

@keyframes shimmer{
  from{ background-position: 180% 0; }
  to{ background-position: -80% 0; }
}

.content{
  display: grid;
  gap: 8px;
  align-content: start;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity .4s ease, transform .4s ease;
}

.avatar{
  width: 52px; height: 52px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: linear-gradient(140deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-weight: 700;
  font-size: .9rem;
  margin-bottom: 4px;
}

.content h3{ font-size: 1rem; letter-spacing: -.02em; }
.content p{ font-size: .8rem; line-height: 1.55; color: #98a0b6; }

.status{
  justify-self: start;
  margin-top: 4px;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #b8f27c;
  background: rgba(184,242,124,.1);
  border: 1px solid rgba(184,242,124,.3);
}

.demo:has(input:checked) .skeleton{
  opacity: 0;
  transform: translateY(-6px);
}
.demo:has(input:checked) .content{
  opacity: 1;
  transform: none;
}`,
    challenge: "Make the content appear first and the skeleton after — a refresh, not a load. Then add `animation-delay` so the skeleton shows for 400ms before resolving."
  },

  /* ---------------------------------------------------------------- 50 */
  {
    d: 50,
    title: "Ripple on click",
    cat: "Motion",
    level: 2,
    blurb: "A material-style ripple, created at the pointer's exact position. Small JavaScript, most of the work in CSS.",
    concepts: ["event coordinates", "transform-origin", "animation fill"],
    steps: [
      ["Make the button a canvas", "`position: relative; overflow: hidden` on the button. Any span added inside is clipped to the button's shape."],
      ["Place the ripple at the click", "Subtract the button's bounding box from `clientX/clientY`. That gives a centre inside the button, wherever the pointer landed."],
      ["Animate, then clean up", "Scale from 0 to 1 while fading out. Remove the element after the animation so the DOM does not fill up with dead spans."]
    ],
    html: `<button class="rip" type="button">Click anywhere on me</button>
<p class="hint">Every click starts from the pointer, not the centre.</p>`,
    css: `.rip{
  position: relative;
  overflow: hidden;
  border: 0;
  border-radius: 12px;
  padding: 16px 30px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-size: .92rem;
  font-weight: 650;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.ripple{
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, .55);
  transform: scale(0);
  animation: rip .62s ease-out forwards;
  pointer-events: none;
}

@keyframes rip{
  to{ transform: scale(1); opacity: 0; }
}

.hint{
  margin-top: 16px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var buttons = document.querySelectorAll('.rip');

buttons.forEach(function(btn){
  btn.addEventListener('click', function(event){
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 2.2;

    var ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';

    btn.appendChild(ripple);
    setTimeout(function(){ ripple.remove(); }, 650);
  });
});`,
    challenge: "Set `transform-origin: center` and compare. Then remove the `setTimeout` cleanup and hold down a click for a few seconds — the DOM tells you why cleanup is not optional."
  }

]);
