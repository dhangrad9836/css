/* =========================================================================
   Days 51–75 — Motion & Art
   ========================================================================= */
window.DAYS = (window.DAYS || []).concat([

  /* ---------------------------------------------------------------- 51 */
  {
    d: 51,
    title: "The magnetic button",
    cat: "Motion",
    level: 2,
    blurb: "The button leans toward your cursor before you click it. One pointer event, two custom properties, a lot of charm.",
    concepts: ["mousemove", "CSS variables", "transform"],
    steps: [
      ["Measure from the centre", "Take the pointer position, subtract the button's bounding box, then subtract half its width. That gives a vector from the centre."],
      ["Scale it down", "Multiply by a small factor like 0.25. Full tracking feels broken; a quarter of the distance feels magnetic."],
      ["Write two variables", "JavaScript sets `--x` and `--y`; the CSS transform reads them. The stylesheet never changes, only the numbers do."]
    ],
    html: `<button class="magnetic" type="button">Hover me</button>
<p class="hint">Move around the button, then leave</p>`,
    css: `body{ padding: 50px; }

.magnetic{
  --x: 0px;
  --y: 0px;
  position: relative;
  border: 0;
  border-radius: 999px;
  padding: 18px 36px;
  background: linear-gradient(120deg, #9a8cff, #63e0ff);
  color: #0b0c10;
  font-size: .95rem;
  font-weight: 700;
  cursor: pointer;
  transform: translate(var(--x), var(--y));
  transition: transform .18s ease, box-shadow .25s ease;
  box-shadow: 0 18px 40px -22px rgba(154, 140, 255, .95);
}

.magnetic:hover{
  box-shadow: 0 26px 55px -22px rgba(154, 140, 255, 1);
}

.magnetic::after{
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: inherit;
  border: 1px solid rgba(154, 140, 255, .35);
  opacity: 0;
  transition: opacity .25s ease;
}
.magnetic:hover::after{ opacity: 1; }

.hint{
  margin-top: 26px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var mag = document.querySelector('.magnetic');

mag.addEventListener('mousemove', function(event){
  var rect = mag.getBoundingClientRect();
  var dx = event.clientX - rect.left - rect.width / 2;
  var dy = event.clientY - rect.top - rect.height / 2;

  mag.style.setProperty('--x', (dx * 0.25) + 'px');
  mag.style.setProperty('--y', (dy * 0.25) + 'px');
});

mag.addEventListener('mouseleave', function(){
  mag.style.setProperty('--x', '0px');
  mag.style.setProperty('--y', '0px');
});`,
    challenge: "Change the factor to `0.6`. Then animate the shadow position with the same variables so the light source follows the tilt — that is how 3D interfaces fake depth."
  },

  /* ---------------------------------------------------------------- 52 */
  {
    d: 52,
    title: "The cursor follower",
    cat: "Motion",
    level: 2,
    blurb: "A soft blob that trails behind the pointer. The lag is a lerp, and the lag is the entire effect.",
    concepts: ["requestAnimationFrame", "lerp", "mix-blend-mode"],
    steps: [
      ["Track the target", "Store the pointer position, not the blob's. The blob chases the target instead of teleporting to it."],
      ["Ease toward it", "Every frame, move 12% of the remaining distance. This is linear interpolation — the classic 'smooth follow'."],
      ["Blend it in", "`mix-blend-mode: screen` on a blurred blob makes it glow over the background instead of sitting on top of it."]
    ],
    html: `<div class="area">
  <div class="blob"></div>
  <h2>move your pointer</h2>
  <p class="sub">the blob follows with a delay</p>
</div>`,
    css: `body{ display: block; padding: 0; }

.area{
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 8px;
  background:
    radial-gradient(70% 60% at 50% 0%, rgba(154,140,255,.16), transparent 65%),
    #0b0e14;
  cursor: crosshair;
}

.blob{
  position: absolute;
  top: 0;
  left: 0;
  width: 210px;
  height: 210px;
  margin: -105px 0 0 -105px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #63e0ff, #9a8cff 55%, transparent 72%);
  filter: blur(26px);
  opacity: .8;
  mix-blend-mode: screen;
  pointer-events: none;
}

.area h2{
  position: relative;
  z-index: 1;
  font-size: clamp(1.7rem, 6vw, 2.6rem);
  letter-spacing: -.04em;
  color: #f2f0ff;
  text-align: center;
  max-width: 12ch;
}

.sub{
  position: relative;
  z-index: 1;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var area = document.querySelector('.area');
var blob = document.querySelector('.blob');

var targetX = window.innerWidth / 2;
var targetY = window.innerHeight / 2;
var x = targetX;
var y = targetY;

area.addEventListener('mousemove', function(event){
  var rect = area.getBoundingClientRect();
  targetX = event.clientX - rect.left;
  targetY = event.clientY - rect.top;
});

function frame(){
  x += (targetX - x) * 0.12;
  y += (targetY - y) * 0.12;
  blob.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
  requestAnimationFrame(frame);
}

frame();`,
    challenge: "Change `0.12` to `0.5` and then `0.03`. Those three feels are the same twenty lines of code — the constant is the personality."
  },

  /* ---------------------------------------------------------------- 53 */
  {
    d: 53,
    title: "Scroll reveal, done right",
    cat: "Motion",
    level: 2,
    blurb: "Content fades up as it enters the viewport. IntersectionObserver does the watching, and each card gets a small delay.",
    concepts: ["IntersectionObserver", "threshold", "stagger"],
    steps: [
      ["Start hidden", "The reveal class starts at zero opacity and a small offset. Apply it in CSS so JavaScript is never responsible for the initial state."],
      ["Watch the intersection", "IntersectionObserver fires when 20% of the card is visible. Unobserve after revealing so it never runs again."],
      ["Stagger the group", "A `--i` custom property per card multiplies the delay. The list reads as one gesture instead of four separate pops."]
    ],
    html: `<div class="scroller">
  <p class="kicker">Scroll down inside this frame</p>
  <div class="reveal" style="--i: 0"><strong>01</strong><span>Skeleton</span></div>
  <div class="reveal" style="--i: 1"><strong>02</strong><span>Reveal</span></div>
  <div class="reveal" style="--i: 2"><strong>03</strong><span>Repeat</span></div>
  <div class="reveal" style="--i: 3"><strong>04</strong><span>Unobserve</span></div>
  <p class="tail">Keep scrolling — the effect never replays.</p>
</div>`,
    css: `body{ display: block; padding: 0; }

.scroller{
  padding: 40px 24px 80px;
  background:
    radial-gradient(80% 50% at 50% 0%, rgba(99,224,255,.08), transparent 60%),
    #0b0e14;
}

.kicker{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #6b7488;
  margin-bottom: 26px;
}

.reveal{
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 14px;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid #262c3e;
  background: linear-gradient(120deg, #141926, #0f131b);
  opacity: 0;
  transform: translateY(26px);
  transition: opacity .6s ease, transform .6s cubic-bezier(.2, .8, .2, 1);
  transition-delay: calc(var(--i) * 80ms);
}

.reveal.in{ opacity: 1; transform: none; }

.reveal strong{
  font-family: ui-monospace, monospace;
  font-size: 11px;
  color: #63e0ff;
}

.reveal span{
  font-size: 1rem;
  letter-spacing: -.02em;
  color: #e9ecf5;
}

.tail{
  margin-top: 30px;
  padding: 30px;
  border: 1px dashed #262c3e;
  border-radius: 14px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .08em;
  color: #6b7488;
}`,
    js: `var items = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(function(item){ io.observe(item); });
} else {
  items.forEach(function(item){ item.classList.add('in'); });
}`,
    challenge: "Set the threshold to `0.8` and reload. Cards now wait until they are almost fully visible — that changes the effect from 'notice' to 'announcement'."
  },

  /* ---------------------------------------------------------------- 54 */
  {
    d: 54,
    title: "Parallax with one variable",
    cat: "Motion",
    level: 2,
    blurb: "Three words, three speeds, one scroll value. JavaScript writes one custom property; CSS gives each layer its own multiplier.",
    concepts: ["scrollY", "calc() with variables", "depth"],
    steps: [
      ["Publish the scroll value", "One listener writes `--sy` (the scroll offset in pixels) onto the scene. That is the only JavaScript in the effect."],
      ["Give each layer a factor", "`translateY(calc(var(--sy) * -0.12))` moves slowly, `-0.3` moves faster. Different factors create the depth."],
      ["Keep the listener passive", "Scroll handlers must not block. `{ passive: true }` tells the browser you will not call `preventDefault`."]
    ],
    html: `<div class="scene">
  <span class="word w1">CSS</span>
  <span class="word w2">moves</span>
  <span class="word w3">with&nbsp;you</span>
  <span class="note">scroll ↓</span>
</div>
<div class="space"></div>`,
    css: `body{ display: block; padding: 0; }

.scene{
  position: relative;
  height: 100vh;
  overflow: hidden;
  display: grid;
  place-items: center;
  background:
    radial-gradient(60% 50% at 50% 30%, rgba(154,140,255,.14), transparent 70%),
    #0b0e14;
}

.word{
  position: absolute;
  font-family: "Instrument Serif", Georgia, serif;
  font-size: clamp(3rem, 14vw, 6.5rem);
  line-height: .9;
  letter-spacing: -.03em;
  color: #f0edff;
  white-space: nowrap;
  will-change: transform;
}

.w1{
  top: 20%;
  color: rgba(154, 140, 255, .35);
  transform: translateY(calc(var(--sy, 0px) * -0.08));
}

.w2{
  top: 42%;
  color: #cfc6ff;
  transform: translateY(calc(var(--sy, 0px) * -0.2));
}

.w3{
  top: 62%;
  color: #63e0ff;
  transform: translateY(calc(var(--sy, 0px) * -0.36));
}

.note{
  position: absolute;
  bottom: 26px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #4d5568;
}

.space{
  height: 70vh;
  background: linear-gradient(#0b0e14, #12151d);
}`,
    js: `var scene = document.querySelector('.scene');

function onScroll(){
  scene.style.setProperty('--sy', window.scrollY + 'px');
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();`,
    challenge: "Make the third word move *down* while the others move up by flipping its factor to positive. That kind of counter-motion is what makes depth feel physical."
  },

  /* ---------------------------------------------------------------- 55 */
  {
    d: 55,
    title: "Draw a line with stroke-dashoffset",
    cat: "Motion",
    level: 2,
    blurb: "The classic SVG line-draw: dash the whole path, then animate the offset to zero. Hover to watch it write itself.",
    concepts: ["stroke-dasharray", "stroke-dashoffset", "SVG stroke"],
    steps: [
      ["Make one giant dash", "Set `stroke-dasharray` to the path length. The path is now a single dash, with a single gap of the same size."],
      ["Push the dash off the path", "`stroke-dashoffset` equal to the length hides the whole line. Animating it to 0 reveals it from the start."],
      ["Round the ends", "`stroke-linecap: round` gives the growing line a hand-drawn tip instead of a flat cut."]
    ],
    html: `<div class="draw">
  <svg viewBox="0 0 440 220" aria-hidden="true">
    <path class="path back" d="M24 168 C 84 40, 132 40, 180 120 S 280 196, 330 90 S 396 40, 416 96" />
    <path class="path front" d="M24 168 C 84 40, 132 40, 180 120 S 280 196, 330 90 S 396 40, 416 96" />
  </svg>
  <p class="hint">Hover to draw</p>
</div>`,
    css: `.draw{
  width: min(100%, 480px);
  display: grid;
  gap: 10px;
  justify-items: center;
}

svg{ width: 100%; height: auto; overflow: visible; }

.path{
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.back{
  stroke: rgba(154, 140, 255, .14);
  stroke-width: 10;
}

.front{
  stroke: #63e0ff;
  stroke-width: 3;
  stroke-dasharray: 620;
  stroke-dashoffset: 620;
  transition: stroke-dashoffset 1.9s cubic-bezier(.4, 0, .2, 1);
  filter: drop-shadow(0 0 6px rgba(99, 224, 255, .55));
}

.draw:hover .front{ stroke-dashoffset: 0; }

.hint{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Set `stroke-dasharray: 12 10` with no offset. The line becomes dashed — and the same two properties now control a completely different look."
  },

  /* ---------------------------------------------------------------- 56 */
  {
    d: 56,
    title: "The morphing blob",
    cat: "Motion",
    level: 2,
    blurb: "border-radius takes four horizontal and four vertical values. Animate between two sets and the shape breathes.",
    concepts: ["border-radius slash syntax", "keyframes", "filter"],
    steps: [
      ["Learn the slash syntax", "`border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%` sets four corners horizontally and four vertically. That is where organic shapes come from."],
      ["Animate the corners", "Keyframes move each corner to a different value. Because all sides use percentages, nothing can clip as it changes."],
      ["Add a little rotation", "A few degrees of rotation on the same keyframes stops the shape from reading as a pulsing circle."]
    ],
    html: `<div class="stage">
  <div class="blob"></div>
  <div class="label">border-radius</div>
</div>`,
    css: `.stage{
  position: relative;
  width: 280px;
  height: 280px;
  display: grid;
  place-items: center;
}

.blob{
  width: 210px;
  height: 210px;
  background: linear-gradient(140deg, #9a8cff, #63e0ff 55%, #b8f27c);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
  box-shadow:
    0 30px 70px -30px rgba(154, 140, 255, .8),
    inset -18px -20px 40px rgba(20, 10, 60, .25);
  animation: morph 9s ease-in-out infinite;
}

@keyframes morph{
  0%, 100%{
    border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
    transform: rotate(0deg) scale(1);
  }
  33%{
    border-radius: 63% 37% 41% 59% / 56% 63% 37% 44%;
    transform: rotate(6deg) scale(1.04);
  }
  66%{
    border-radius: 37% 63% 56% 44% / 63% 37% 59% 41%;
    transform: rotate(-6deg) scale(.97);
  }
}

.label{
  position: absolute;
  bottom: -6px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Set all eight values to `50%` and the blob becomes a circle. Then move one corner at a time — you will start seeing shapes in the numbers."
  },

  /* ---------------------------------------------------------------- 57 */
  {
    d: 57,
    title: "The flip card",
    cat: "Motion",
    level: 2,
    blurb: "Two faces, one perspective, 180 degrees. The back face is hidden from the front and vice versa — no opacity tricks needed.",
    concepts: ["perspective", "transform-style", "backface-visibility"],
    steps: [
      ["Set the stage", "`perspective` on the outer card gives the rotation depth. Without it, the flip looks flat rather than dimensional."],
      ["Preserve the 3D space", "`transform-style: preserve-3d` on the inner element keeps the two faces in the same 3D space instead of flattening them."],
      ["Hide the back", "Both faces are absolutely positioned. `backface-visibility: hidden` means you only ever see the one facing you."]
    ],
    html: `<button class="flip" type="button">
  <span class="flip__inner">
    <span class="face front">
      <span class="k">Day 57</span>
      <strong>Hover or focus me</strong>
      <span class="small">three faces, no JavaScript</span>
    </span>
    <span class="face back">
      <span class="k">Back face</span>
      <strong>rotateY(180deg)</strong>
      <span class="small">backface-visibility: hidden</span>
    </span>
  </span>
</button>`,
    css: `.flip{
  width: 230px;
  height: 280px;
  border: 0;
  padding: 0;
  background: none;
  perspective: 900px;
  cursor: pointer;
}

.flip__inner{
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform .7s cubic-bezier(.2, .8, .2, 1);
}

.flip:hover .flip__inner,
.flip:focus-visible .flip__inner{
  transform: rotateY(180deg);
}

.face{
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  gap: 8px;
  padding: 24px;
  border-radius: 18px;
  border: 1px solid #2a3145;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  text-align: left;
}

.front{
  background:
    radial-gradient(90% 80% at 20% 0%, rgba(154, 140, 255, .22), transparent 60%),
    #12151d;
  color: #e9ecf5;
}

.back{
  transform: rotateY(180deg);
  background:
    radial-gradient(90% 80% at 80% 100%, rgba(99, 224, 255, .2), transparent 60%),
    #0f1620;
  color: #9fe9ff;
  border-color: rgba(99, 224, 255, .35);
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #8f98ad;
}

.face strong{
  font-size: 1.2rem;
  letter-spacing: -.03em;
  line-height: 1.2;
}

.small{ font-size: .76rem; color: #7c859c; }`,
    challenge: "Remove `transform-style: preserve-3d` and watch the back face collapse into the front. Then put it back — that one property is the entire illusion."
  },

  /* ---------------------------------------------------------------- 58 */
  {
    d: 58,
    title: "3D tilt card",
    cat: "Motion",
    level: 2,
    blurb: "The card rotates toward the pointer, with a glare that follows. Two rotations and one moving gradient.",
    concepts: ["rotateX / rotateY", "pointer position", "radial glare"],
    steps: [
      ["Map pointer to degrees", "Divide the pointer's position by the card size to get −0.5…0.5, then multiply by a small angle. That is your rotation range."],
      ["Tilt around both axes", "`rotateX` follows vertical movement, `rotateY` follows horizontal. Get the signs wrong and the card feels like it is dodging you."],
      ["Move the light", "A radial gradient positioned at `--gx`/`--gy` behaves like a reflection sliding across glass."]
    ],
    html: `<div class="tilt">
  <div class="glare"></div>
  <div class="tilt__body">
    <p class="k">Depth</p>
    <h3>Move your pointer</h3>
    <p>The card leans toward the cursor and the glare follows.</p>
  </div>
</div>
<p class="hint">Leave the card to reset</p>`,
    css: `.tilt{
  --rx: 0deg;
  --ry: 0deg;
  --gx: 50%;
  --gy: 50%;
  position: relative;
  width: min(100%, 300px);
  height: 190px;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid #2f364b;
  background: linear-gradient(150deg, #1a2030, #10141d);
  transform: perspective(800px) rotateX(var(--rx)) rotateY(var(--ry));
  transform-style: preserve-3d;
  transition: transform .16s ease-out, box-shadow .3s ease;
  box-shadow: 0 30px 60px -34px #000;
  overflow: hidden;
  cursor: crosshair;
}

.glare{
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at var(--gx) var(--gy),
    rgba(255, 255, 255, .14), transparent 45%);
  pointer-events: none;
}

.tilt__body{ position: relative; }

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #9a8cff;
  margin-bottom: 10px;
}

.tilt h3{
  font-size: 1.25rem;
  letter-spacing: -.03em;
  margin-bottom: 8px;
}

.tilt p:last-child{
  font-size: .8rem;
  line-height: 1.55;
  color: #8f98ad;
}

.hint{
  margin-top: 24px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    js: `var card = document.querySelector('.tilt');

card.addEventListener('mousemove', function(event){
  var rect = card.getBoundingClientRect();
  var px = (event.clientX - rect.left) / rect.width - 0.5;
  var py = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.setProperty('--ry', (px * 18) + 'deg');
  card.style.setProperty('--rx', (-py * 18) + 'deg');
  card.style.setProperty('--gx', ((px + 0.5) * 100) + '%');
  card.style.setProperty('--gy', ((py + 0.5) * 100) + '%');
});

card.addEventListener('mouseleave', function(){
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--gx', '50%');
  card.style.setProperty('--gy', '50%');
});`,
    challenge: "Raise the multiplier to 45 degrees and the card feels like a toy. Then add `translateZ(20px)` to the heading so it lifts off the card in 3D."
  },

  /* ---------------------------------------------------------------- 59 */
  {
    d: 59,
    title: "Accordion with grid-template-rows",
    cat: "Motion",
    level: 2,
    blurb: "For years, animating to auto height was impossible. `grid-template-rows: 0fr → 1fr` solves it in two lines.",
    concepts: ["0fr → 1fr", "min-height: 0", "overflow: hidden"],
    steps: [
      ["Make the panel a grid", "One row, `0fr` tall. The child has `overflow: hidden` and `min-height: 0` so it can actually shrink below its content size."],
      ["Open it with 1fr", "Transitioning the row to `1fr` animates to the content's natural height, without measuring anything in JavaScript."],
      ["Keep it accessible", "The checkbox drives the state, and the label is a real control. The content is always in the DOM, not injected."]
    ],
    html: `<div class="acc">
  <input type="checkbox" id="a1" checked>
  <label for="a1">Why 0fr to 1fr?</label>
  <div class="panel">
    <div class="panel__inner">
      <p>Because <code>auto</code> is not animatable, but a fraction is. The row grows from zero to exactly the content height, and the browser handles all the maths.</p>
    </div>
  </div>
</div>

<div class="acc">
  <input type="checkbox" id="a2">
  <label for="a2">Does it need JavaScript?</label>
  <div class="panel">
    <div class="panel__inner">
      <p>No. A checkbox, :has(), and a transition cover it. In production you would use a button with aria-expanded — same CSS, better semantics.</p>
    </div>
  </div>
</div>`,
    css: `.acc{
  width: min(100%, 420px);
  margin-bottom: 8px;
  border: 1px solid #262c3e;
  border-radius: 12px;
  background: #12151d;
  overflow: hidden;
}

.acc input{ position: absolute; opacity: 0; pointer-events: none; }

.acc label{
  display: block;
  padding: 15px 16px;
  font-size: .88rem;
  color: #e9ecf5;
  cursor: pointer;
}

.acc label::after{
  content: "＋";
  float: right;
  color: #9a8cff;
  transition: transform .3s ease;
}

.acc:has(input:checked) label::after{
  transform: rotate(45deg);
}

.panel{
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .38s cubic-bezier(.2, .8, .2, 1);
}

.acc:has(input:checked) .panel{
  grid-template-rows: 1fr;
}

.panel__inner{
  overflow: hidden;
  min-height: 0;
}

.panel p{
  padding: 0 16px 16px;
  font-size: .82rem;
  line-height: 1.65;
  color: #98a0b6;
}`,
    challenge: "Give `.panel__inner` some padding instead of the paragraph. Padding is part of the scroll height and can cause a jump at the end of the animation — that is the one gotcha."
  },

  /* ---------------------------------------------------------------- 60 */
  {
    d: 60,
    title: "The underline sweep",
    cat: "Motion",
    level: 2,
    blurb: "A link underline that grows from the left and retreats to the right. One pseudo-element, two transform origins.",
    concepts: ["scaleX", "transform-origin", "focus-visible"],
    steps: [
      ["Draw the rule", "A absolutely positioned 1px line at the bottom of the link, scaled to zero on the X axis. No layout space is used."],
      ["Grow from the left", "On hover, `transform-origin: left` and `scaleX(1)`. The line appears to be drawn by the cursor."],
      ["Retreat to the right", "When the hover ends, switch the origin to the right. The line exits the way it came instead of snapping back."]
    ],
    html: `<nav class="links">
  <a href="#" class="sweep">Selected work</a>
  <a href="#" class="sweep">Studio notes</a>
  <a href="#" class="sweep">Contact</a>
</nav>`,
    css: `.links{
  display: grid;
  gap: 16px;
  font-size: 1.35rem;
  letter-spacing: -.03em;
}

.sweep{
  position: relative;
  align-self: start;
  padding-bottom: 4px;
  color: #cfd5e6;
  text-decoration: none;
  transition: color .2s ease;
}

.sweep::after{
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1.5px;
  background: linear-gradient(90deg, #9a8cff, #63e0ff);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform .35s cubic-bezier(.2, .8, .2, 1);
}

.sweep:hover{ color: #fff; }

.sweep:hover::after{
  transform: scaleX(1);
  transform-origin: left;
}

.sweep:focus-visible{
  outline: 2px solid #63e0ff;
  outline-offset: 4px;
}

.sweep.is-active{ color: #fff; }
.sweep.is-active::after{
  transform: scaleX(1);
  background: #63e0ff;
}`,
    challenge: "Add `transition-delay: .1s` only on the hover state. The line starts late and leaves immediately — a small asymmetry that feels intentional."
  },

  /* ---------------------------------------------------------------- 61 */
  {
    d: 61,
    title: "Animated gradient text",
    cat: "Motion",
    level: 1,
    blurb: "A gradient that drifts through the letters. The text is a background clip, and the background is twice as wide as it needs to be.",
    concepts: ["background-clip: text", "background-size", "background-position"],
    steps: [
      ["Paint the text with a gradient", "`background-clip: text` with a transparent text colour turns the glyphs into a window onto the background."],
      ["Make the background wider", "`background-size: 200% 100%` gives the gradient room to move. At 100% there is nothing to scroll."],
      ["Animate the position", "One keyframe from 0% to 200% moves the gradient through the letters and loops seamlessly if the stops repeat."]
    ],
    html: `<h1 class="shine">Colour that keeps moving</h1>
<p class="sub">background-clip: text</p>`,
    css: `body{ padding: 40px; }

.shine{
  max-width: 16ch;
  text-align: center;
  font-size: clamp(2.2rem, 8vw, 3.6rem);
  line-height: 1.02;
  letter-spacing: -.05em;
  background: linear-gradient(100deg,
    #9a8cff 0%, #63e0ff 25%, #b8f27c 50%, #ffc46b 72%, #9a8cff 100%);
  background-size: 220% 100%;
  -webkit-background-clip: text;
          background-clip: text;
  color: transparent;
  animation: drift 7s linear infinite;
}

@keyframes drift{
  to{ background-position: 220% 0; }
}

.sub{
  margin-top: 18px;
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #6b7488;
}`,
    challenge: "Remove `color: transparent` and the text turns black on a gradient block. That is the exact failure mode of `background-clip: text` — it needs both declarations together."
  },

  /* ---------------------------------------------------------------- 62 */
  {
    d: 62,
    title: "The marker highlight",
    cat: "Motion",
    level: 1,
    blurb: "A highlighter stroke that swipes across a word on hover. It is a background gradient resized from 0% to 100%.",
    concepts: ["background-size", "background-position", "no-repeat"],
    steps: [
      ["Make a thick gradient", "A linear gradient with transparent stops at the edges looks like a marker with a soft tip. Paint it behind the text."],
      ["Start at zero width", "`background-size: 0% 100%` with `background-repeat: no-repeat`. The height stays constant so the stroke does not squash."],
      ["Sweep it on hover", "Transition `background-size` to 100%. Because the position is bottom-left, it grows from the start of the word."]
    ],
    html: `<p class="copy">
  Learning CSS is really learning to
  <a href="#" class="mark">notice the invisible boxes</a>
  around every element on the page.
</p>`,
    css: `.copy{
  max-width: 34ch;
  font-size: 1.3rem;
  line-height: 1.6;
  letter-spacing: -.02em;
  color: #cfd5e6;
}

.mark{
  color: #f3e9d2;
  text-decoration: none;
  font-weight: 550;
  background-image: linear-gradient(180deg,
    transparent 12%,
    rgba(255, 196, 107, .5) 12%,
    rgba(255, 196, 107, .5) 88%,
    transparent 88%);
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 0% 100%;
  transition: background-size .45s cubic-bezier(.2, .8, .2, 1), color .2s ease;
}

.mark:hover,
.mark:focus-visible{
  background-size: 100% 100%;
  color: #fff8ea;
}

.mark:focus-visible{
  outline: 2px solid #ffc46b;
  outline-offset: 3px;
}`,
    challenge: "Change the position to `100% 0` and hover. The stroke now grows backwards from the end of the word — the same two properties, the opposite gesture."
  },

  /* ---------------------------------------------------------------- 63 */
  {
    d: 63,
    title: "Staggered list entrance",
    cat: "Motion",
    level: 1,
    blurb: "Five rows arriving one after another. The only trick is a delay derived from an index.",
    concepts: ["animation-delay", "calc()", "custom property index"],
    steps: [
      ["Set an index per item", "Put `--i: 0…4` on each row, in the markup. It is data, not styling, so it belongs in the HTML."],
      ["Derive the delay", "`animation-delay: calc(var(--i) * 70ms)` spaces them out. Change the 70 and the whole rhythm changes."],
      ["Use both fill modes", "`both` keeps the start state before the delay and the end state after the animation. Without it, the rows flash in unstyled."]
    ],
    html: `<ul class="queue">
  <li style="--i: 0"><span class="dot"></span><span>Parse the Markdown</span><span class="tag">done</span></li>
  <li style="--i: 1"><span class="dot"></span><span>Build the layout</span><span class="tag">done</span></li>
  <li style="--i: 2"><span class="dot"></span><span>Optimise the images</span><span class="tag tag--live">live</span></li>
  <li style="--i: 3"><span class="dot"></span><span>Deploy to the edge</span><span class="tag">queued</span></li>
  <li style="--i: 4"><span class="dot"></span><span>Warm the cache</span><span class="tag">queued</span></li>
</ul>`,
    css: `.queue{
  width: min(100%, 380px);
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.queue li{
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px 14px;
  border: 1px solid #262c3e;
  border-radius: 10px;
  background: #12151d;
  font-size: .82rem;
  color: #cfd5e6;
  animation: arrive .5s cubic-bezier(.2, .8, .2, 1) both;
  animation-delay: calc(var(--i) * 70ms);
}

@keyframes arrive{
  from{ opacity: 0; transform: translateX(-14px); }
  to{ opacity: 1; transform: none; }
}

.dot{
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #b8f27c;
  box-shadow: 0 0 0 3px rgba(184, 242, 124, .12);
  flex: none;
}

.tag{
  margin-left: auto;
  font-family: ui-monospace, monospace;
  font-size: 8.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: #6b7488;
}
.tag--live{ color: #63e0ff; }`,
    challenge: "Change the delay to `calc(var(--i) * 200ms)` and reload. Now the list feels slow and deliberate — the same content, a completely different message about how fast the app is."
  },

  /* ---------------------------------------------------------------- 64 */
  {
    d: 64,
    title: "View transitions",
    cat: "Motion",
    level: 3,
    blurb: "The browser can cross-fade between two DOM states for you. Name the element and it morphs from its old box to its new one.",
    concepts: ["startViewTransition", "view-transition-name", "cross-fade"],
    steps: [
      ["Change state inside the callback", "`document.startViewTransition(fn)` snapshots the old state, runs `fn`, then animates to the new snapshot. The DOM change is synchronous inside it."],
      ["Name what should morph", "`view-transition-name: hero` on the card tells the browser to treat it as the same object across states. Names must be unique."],
      ["Tune, don't rebuild", "`::view-transition-old(root)` and `-new(root)` let you adjust duration and easing. Everything else is handled."]
    ],
    html: `<div class="layout">
  <article class="card" id="hero">
    <span class="k">Day 64</span>
    <h3>Morph between layouts</h3>
    <p>Click the button. The card changes size and position — and the browser animates the difference.</p>
    <button id="vtBtn">Toggle layout</button>
  </article>
  <aside class="side">
    <p>Sidebar</p>
    <span>Some supporting content that does not need to move.</span>
  </aside>
</div>`,
    css: `body{ display: block; padding: 24px; }

.layout{
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  gap: 12px;
  align-items: start;
}

body.alt .layout{
  grid-template-columns: minmax(0, 1fr);
}

.card{
  view-transition-name: hero;
  padding: 20px;
  border-radius: 14px;
  border: 1px solid rgba(154, 140, 255, .35);
  background:
    radial-gradient(90% 120% at 10% 0%, rgba(154, 140, 255, .2), transparent 60%),
    #12151d;
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #9a8cff;
}

.card h3{
  margin: 8px 0;
  font-size: 1.2rem;
  letter-spacing: -.03em;
}

.card p{
  font-size: .82rem;
  line-height: 1.6;
  color: #98a0b6;
  margin-bottom: 16px;
}

#vtBtn{
  border: 0;
  border-radius: 999px;
  padding: 10px 18px;
  background: #e9ecf5;
  color: #0b0c10;
  font-size: .8rem;
  font-weight: 650;
  cursor: pointer;
}

.side{
  padding: 18px;
  border-radius: 14px;
  border: 1px dashed #2a3145;
  color: #6b7488;
  font-size: .8rem;
  line-height: 1.6;
}

.side p{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  margin-bottom: 8px;
}

::view-transition-old(root),
::view-transition-new(root){
  animation-duration: .35s;
}

::view-transition-group(hero){
  animation-duration: .45s;
  animation-timing-function: cubic-bezier(.2, .8, .2, 1);
}`,
    js: `var btn = document.getElementById('vtBtn');

btn.addEventListener('click', function(){
  var swap = function(){ document.body.classList.toggle('alt'); };

  if (document.startViewTransition){
    document.startViewTransition(swap);
  } else {
    swap();
  }
});`,
    challenge: "Remove `view-transition-name` from the card and click again. The card now fades instead of morphing — that property is what makes the browser connect the two boxes."
  },

  /* ---------------------------------------------------------------- 65 */
  {
    d: 65,
    title: "A sunset in three gradients",
    cat: "Art",
    level: 1,
    blurb: "Sky, sun, and water. No images, no SVG — just gradients stacked with absolute positioning.",
    concepts: ["gradient stacking", "radial-gradient", "atmosphere"],
    steps: [
      ["Paint the sky", "A vertical gradient from deep violet through rose to orange. Real skies change hue as they approach the horizon."],
      ["Place the sun", "A radial gradient circle with a wide, soft box-shadow glow. The glow is what makes it read as light, not a sticker."],
      ["Add the water", "Below the horizon, a darker band with a few thin, blurred highlights. Reflections are just repeating horizontal lines."]
    ],
    html: `<div class="sunset">
  <div class="sun"></div>
  <div class="sea"><span></span><span></span><span></span><span></span></div>
</div>`,
    css: `.sunset{
  position: relative;
  width: min(100%, 520px);
  height: 300px;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg,
    #241a3f 0%,
    #5d3157 28%,
    #b4505a 52%,
    #e8894f 68%,
    #f6b56a 76%,
    #131826 76.5%,
    #0b0f18 100%);
}

.sun{
  position: absolute;
  left: 50%;
  top: 57%;
  width: 76px;
  height: 76px;
  margin: -38px 0 0 -38px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 45%, #fff6db, #ffce86 58%, #ff9a5c);
  box-shadow:
    0 0 40px 14px rgba(255, 190, 120, .45),
    0 0 140px 60px rgba(255, 130, 90, .25);
}

.sea{
  position: absolute;
  left: 8%;
  right: 8%;
  top: 80%;
  display: grid;
  gap: 9px;
}

.sea span{
  height: 2px;
  border-radius: 3px;
  background: linear-gradient(90deg, transparent, rgba(255, 190, 130, .75), transparent);
  filter: blur(.4px);
}
.sea span:nth-child(1){ width: 46%; margin-inline: auto; opacity: .95; }
.sea span:nth-child(2){ width: 62%; margin-inline: auto; opacity: .7; }
.sea span:nth-child(3){ width: 78%; margin-inline: auto; opacity: .5; }
.sea span:nth-child(4){ width: 90%; margin-inline: auto; opacity: .3; }`,
    challenge: "Move the sun below 76% — it sinks into the sea layer. Then raise the horizon and watch the whole mood change. Composition is just where the lines sit."
  },

  /* ---------------------------------------------------------------- 66 */
  {
    d: 66,
    title: "Mountains with clip-path",
    cat: "Art",
    level: 2,
    blurb: "Four polygons stacked from back to front. Clip-path turns flat rectangles into a landscape with real depth.",
    concepts: ["clip-path: polygon", "layered depth", "atmospheric perspective"],
    steps: [
      ["Start with rectangles", "Each mountain range is a full-width div. Its height and the polygon do the shaping."],
      ["Cut the silhouette", "`polygon(0 100%, 18% 40%, …)` traces the ridgeline and closes along the bottom. Percentages keep it responsive."],
      ["Distance with colour", "The far range is lighter and lower contrast. Nearer ranges get darker and more saturated — that is atmospheric perspective."]
    ],
    html: `<div class="range">
  <div class="sky"></div>
  <div class="mount m1"></div>
  <div class="mount m2"></div>
  <div class="mount m3"></div>
  <div class="sun"></div>
</div>`,
    css: `.range{
  position: relative;
  width: min(100%, 540px);
  height: 300px;
  border-radius: 16px;
  overflow: hidden;
  background: #0b0f18;
}

.sky{
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #101a30 0%, #2b3a5c 55%, #6b5a6f 100%);
}

.sun{
  position: absolute;
  top: 34px;
  right: 84px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #ffe6bd;
  box-shadow: 0 0 60px 18px rgba(255, 220, 170, .28);
}

.mount{
  position: absolute;
  left: -2%;
  right: -2%;
  bottom: 0;
}

.m1{
  height: 72%;
  background: linear-gradient(180deg, #4b5a7a, #38445e);
  clip-path: polygon(0 100%, 0 74%, 12% 52%, 24% 66%, 38% 28%, 52% 62%, 66% 40%, 80% 64%, 92% 46%, 100% 66%, 100% 100%);
}

.m2{
  height: 54%;
  background: linear-gradient(180deg, #34415c, #232d42);
  clip-path: polygon(0 100%, 0 62%, 14% 40%, 30% 68%, 46% 34%, 60% 60%, 74% 30%, 88% 56%, 100% 38%, 100% 100%);
}

.m3{
  height: 32%;
  background: linear-gradient(180deg, #1a2233, #10151f);
  clip-path: polygon(0 100%, 0 54%, 18% 30%, 36% 62%, 52% 26%, 70% 58%, 86% 34%, 100% 60%, 100% 100%);
}`,
    challenge: "Add a fourth range in front with a darker colour and a taller ridge. Then remove one — the scene gets flatter immediately. Depth needs at least three planes."
  },

  /* ---------------------------------------------------------------- 67 */
  {
    d: 67,
    title: "Moon and stars",
    cat: "Art",
    level: 2,
    blurb: "A night sky with a cratered moon and two layers of stars, one of which twinkles. All radial gradients and box-shadows.",
    concepts: ["radial-gradient", "box-shadow", "opacity animation"],
    steps: [
      ["Scatter stars with backgrounds", "Each radial gradient is a tiny white dot at a fixed position. Stacking eight of them builds a sky with no images."],
      ["Sculpt the moon", "A light radial gradient for the body, then inset box-shadows for craters. A softer outer shadow becomes the halo."],
      ["Twinkle selectively", "Only the top star layer animates opacity, and slowly. A sky where everything moves is a screensaver, not a scene."]
    ],
    html: `<div class="night">
  <div class="stars sm"></div>
  <div class="stars lg"></div>
  <div class="moon"></div>
</div>`,
    css: `.night{
  position: relative;
  width: min(100%, 520px);
  height: 300px;
  border-radius: 16px;
  overflow: hidden;
  background:
    radial-gradient(120% 100% at 75% 10%, #1c2547, #0a0d18 62%);
}

.stars{
  position: absolute;
  inset: 0;
  background-repeat: no-repeat;
}

.sm{
  opacity: .55;
  background-image:
    radial-gradient(1.5px 1.5px at 12% 22%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 28% 64%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 43% 18%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 58% 42%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 72% 70%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 84% 28%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 92% 58%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 36% 84%, #fff, transparent);
}

.lg{
  background-image:
    radial-gradient(2.2px 2.2px at 20% 40%, #fff, transparent),
    radial-gradient(2.2px 2.2px at 48% 72%, #fff, transparent),
    radial-gradient(2.2px 2.2px at 66% 24%, #fff, transparent),
    radial-gradient(2.2px 2.2px at 88% 78%, #fff, transparent);
  animation: twinkle 4.5s ease-in-out infinite alternate;
}

@keyframes twinkle{
  from{ opacity: .25; }
  to{ opacity: .95; }
}

.moon{
  position: absolute;
  top: 42px;
  left: 64px;
  width: 84px;
  height: 84px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 32%, #fffdf2, #e7e2d2 55%, #bdb7a8);
  box-shadow:
    inset -10px -8px 18px rgba(90, 90, 110, .35),
    inset 12px 14px 12px rgba(120, 118, 130, .18),
    0 0 60px 18px rgba(220, 225, 255, .12);
}

.moon::before,
.moon::after{
  content: "";
  position: absolute;
  border-radius: 50%;
  background: rgba(130, 128, 138, .28);
}
.moon::before{ width: 16px; height: 16px; top: 22px; left: 48px; }
.moon::after{ width: 11px; height: 11px; top: 50px; left: 24px; box-shadow: 20px 8px 0 -2px rgba(130, 128, 138, .22); }`,
    challenge: "Add a third star layer with `animation-delay: -2s`. The sky stops pulsing in unison — the same trick as staggering list items, applied to a starfield."
  },

  /* ---------------------------------------------------------------- 68 */
  {
    d: 68,
    title: "Clouds that drift",
    cat: "Art",
    level: 1,
    blurb: "A cloud is a pill with two circles on top. Two clouds at different speeds and heights turn a gradient into a sky.",
    concepts: ["border-radius", "pseudo-elements", "infinite animation"],
    steps: [
      ["Build one cloud", "A wide, short rounded rectangle for the base. Two absolutely positioned circles on top create the silhouette."],
      ["Inherit the fill", "`background: inherit` on the pseudo-elements keeps the whole cloud one colour, so you only style the parent."],
      ["Drift them", "Translate from off-screen left to off-screen right, with different durations and delays. The loop restarts invisibly."]
    ],
    html: `<div class="sky">
  <div class="cloud c1"></div>
  <div class="cloud c2"></div>
  <div class="cloud c3"></div>
</div>`,
    css: `.sky{
  position: relative;
  width: min(100%, 540px);
  height: 300px;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, #17233f 0%, #354b74 48%, #8a6f86 82%, #c58b7c 100%);
}

.cloud{
  position: absolute;
  width: 110px;
  height: 32px;
  border-radius: 999px;
  background: rgba(240, 245, 255, .88);
  filter: blur(.4px);
  box-shadow: 0 12px 30px -12px rgba(0, 0, 0, .35);
}

.cloud::before,
.cloud::after{
  content: "";
  position: absolute;
  border-radius: 50%;
  background: inherit;
}

.cloud::before{ width: 54px; height: 54px; top: -26px; left: 16px; }
.cloud::after{ width: 40px; height: 40px; top: -16px; left: 58px; }

.c1{
  top: 26%;
  left: -20%;
  opacity: .9;
  animation: drift 26s linear infinite;
}

.c2{
  top: 44%;
  left: -20%;
  transform: scale(.7);
  opacity: .6;
  animation: drift 38s linear infinite;
  animation-delay: -12s;
}

.c3{
  top: 64%;
  left: -20%;
  transform: scale(1.3);
  opacity: .4;
  animation: drift 46s linear infinite;
  animation-delay: -28s;
}

@keyframes drift{
  from{ left: -25%; }
  to{ left: 105%; }
}`,
    challenge: "Give the nearest cloud a slight vertical bob by combining two animations. Then remove it — too much motion in a background competes with the content in front of it."
  },

  /* ---------------------------------------------------------------- 69 */
  {
    d: 69,
    title: "A cup of coffee",
    cat: "Art",
    level: 2,
    blurb: "Cup, handle, saucer, steam. A handful of divs and border-radius values, plus three rising steam trails.",
    concepts: ["border-radius", "clip-path", "steam animation"],
    steps: [
      ["Draw the cup", "A rounded rectangle with a heavier bottom radius. Fill it with a warm gradient so it reads as ceramic, not flat."],
      ["Attach the handle", "A bordered circle positioned at the right edge, with the left half hidden behind the cup. The border is the handle."],
      ["Steam, subtly", "Three blurred vertical bars with different delays, drifting up and fading. Keep the opacity low — steam is a hint, not a graphic."]
    ],
    html: `<div class="table">
  <div class="steam"><i></i><i></i><i></i></div>
  <div class="cup"><div class="coffee"></div></div>
  <div class="handle"></div>
  <div class="saucer"></div>
</div>`,
    css: `.table{
  position: relative;
  width: 300px;
  height: 250px;
  display: grid;
  place-items: center;
}

.cup{
  position: relative;
  z-index: 2;
  width: 120px;
  height: 116px;
  margin-top: 24px;
  border-radius: 12px 12px 46px 46px;
  background: linear-gradient(100deg, #f4f1ea 0%, #ddd7cb 45%, #c4bcae 100%);
  box-shadow: inset -12px 0 22px rgba(90, 80, 70, .18), 0 20px 30px -20px #000;
  overflow: hidden;
}

.coffee{
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 26px;
  background: radial-gradient(80% 120% at 50% 0%, #6b3f28, #3a2114);
  border-radius: 50%;
  transform: translateY(-2px);
}

.handle{
  position: absolute;
  z-index: 1;
  width: 66px;
  height: 66px;
  margin-left: 86px;
  margin-top: 18px;
  border: 12px solid #d8d2c6;
  border-left-color: transparent;
  border-radius: 50%;
}

.saucer{
  position: absolute;
  bottom: 26px;
  width: 190px;
  height: 20px;
  border-radius: 50%;
  background: linear-gradient(180deg, #cfc8bb, #a89f90);
  box-shadow: 0 18px 30px -18px #000;
}

.steam{
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.steam i{
  display: block;
  width: 7px;
  height: 44px;
  border-radius: 999px;
  background: linear-gradient(180deg, rgba(255, 255, 255, .6), transparent);
  filter: blur(2.5px);
  animation: rise 3.4s ease-in-out infinite;
}

.steam i:nth-child(2){ animation-delay: .7s; height: 52px; }
.steam i:nth-child(3){ animation-delay: 1.3s; }

@keyframes rise{
  0%{ opacity: 0; transform: translateY(10px) scaleX(.7); }
  35%{ opacity: .8; }
  100%{ opacity: 0; transform: translateY(-26px) scaleX(1.2); }
}`,
    challenge: "Make the coffee a latte by adding a second radial gradient for the foam ring. Then try a darker cup — warm ceramics and cold light change the whole image."
  },

  /* ---------------------------------------------------------------- 70 */
  {
    d: 70,
    title: "A plant that grows",
    cat: "Art",
    level: 2,
    blurb: "A pot, three stems, and leaves made from a single border-radius trick. One animation makes them grow in.",
    concepts: ["border-radius leaf", "transform-origin", "scale animation"],
    steps: [
      ["Shape the pot", "A trapezoid via `clip-path` with a lip on top. Two shades give it a curved surface."],
      ["Make a leaf", "A tall box with `border-radius: 0 100% 0 100%` becomes a leaf. Rotate it around its base to attach it to a stem."],
      ["Grow with scale", "Animate the leaves from `scaleY(0)` with `transform-origin: bottom`, staggered. The plant appears to sprout."]
    ],
    html: `<div class="scene">
  <div class="plant">
    <span class="stem s1"><i class="leaf l1"></i><i class="leaf l2"></i></span>
    <span class="stem s2"><i class="leaf l3"></i><i class="leaf l4"></i></span>
    <span class="stem s3"><i class="leaf l5"></i></span>
  </div>
  <div class="pot"></div>
  <div class="shelf"></div>
</div>`,
    css: `.scene{
  position: relative;
  width: 300px;
  height: 260px;
  display: grid;
  place-items: end center;
  padding-bottom: 34px;
}

.plant{
  position: relative;
  width: 120px;
  height: 140px;
  z-index: 2;
}

.stem{
  position: absolute;
  bottom: 0;
  width: 3px;
  border-radius: 3px;
  background: linear-gradient(180deg, #7cc93f, #3f7a2a);
  transform-origin: bottom center;
}

.s1{ left: 58px; height: 128px; transform: rotate(-4deg); }
.s2{ left: 44px; height: 100px; transform: rotate(-16deg); }
.s3{ left: 72px; height: 92px; transform: rotate(15deg); }

.leaf{
  position: absolute;
  width: 26px;
  height: 44px;
  border-radius: 0 100% 0 100%;
  background: linear-gradient(135deg, #a9e06b, #4c8f2f);
  transform-origin: bottom center;
  box-shadow: inset -4px -4px 8px rgba(20, 50, 10, .25);
  animation: grow .8s cubic-bezier(.2, .9, .3, 1.1) both;
}

.l1{ left: -22px; top: 16px; transform: rotate(-58deg) scaleY(0); animation-delay: .15s; }
.l2{ left: 2px; top: 44px; transform: rotate(52deg) scaleY(0); animation-delay: .3s; }
.l3{ left: -20px; top: 12px; transform: rotate(-64deg) scaleY(0); animation-delay: .4s; }
.l4{ left: 2px; top: 38px; transform: rotate(48deg) scaleY(0); animation-delay: .55s; }
.l5{ left: -10px; top: 8px; transform: rotate(-20deg) scaleY(0); animation-delay: .7s; }

@keyframes grow{
  to{ transform: rotate(var(--r, 0deg)) scaleY(1); }
}

.pot{
  position: relative;
  z-index: 1;
  width: 96px;
  height: 66px;
  margin-bottom: 6px;
  clip-path: polygon(8% 0, 92% 0, 82% 100%, 18% 100%);
  background: linear-gradient(100deg, #c97a52, #8f4a2c 70%, #6e3620);
}

.pot::after{
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 12px;
  background: linear-gradient(180deg, #e0956a, #b3643d);
}

.shelf{
  position: absolute;
  bottom: 18px;
  width: 220px;
  height: 8px;
  border-radius: 4px;
  background: #232b3e;
  box-shadow: 0 12px 24px -12px #000;
}`,
    challenge: "The leaves animate from `scaleY(0)` in their CSS transform, which the keyframe overrides. Fix it by animating a wrapper, or by setting `--r` per leaf — a real CSS gotcha."
  },

  /* ---------------------------------------------------------------- 71 */
  {
    d: 71,
    title: "A glass cube in 3D",
    cat: "Art",
    level: 3,
    blurb: "Six faces, one preserve-3d container, and a slow rotation. This is what 3D transforms actually look like when they click.",
    concepts: ["preserve-3d", "translateZ", "rotate3d"],
    steps: [
      ["Build six faces", "Each face is the same square, moved outward on the Z axis after being rotated into place. `translateZ` must come after the rotation."],
      ["Give it depth", "`transform-style: preserve-3d` on the cube. Without it, the faces flatten into a stack of flat squares."],
      ["Turn it slowly", "A single `rotateY` animation on the cube. Slow is important: fast rotation hides the geometry you are trying to see."]
    ],
    html: `<div class="stage">
  <div class="cube">
    <div class="face f1"></div>
    <div class="face f2"></div>
    <div class="face f3"></div>
    <div class="face f4"></div>
    <div class="face f5"></div>
    <div class="face f6"></div>
  </div>
</div>`,
    css: `.stage{
  perspective: 900px;
  width: 260px;
  height: 260px;
  display: grid;
  place-items: center;
}

.cube{
  position: relative;
  width: 110px;
  height: 110px;
  transform-style: preserve-3d;
  animation: turn 16s linear infinite;
}

.face{
  position: absolute;
  inset: 0;
  border: 1px solid rgba(154, 140, 255, .55);
  background:
    linear-gradient(140deg, rgba(154, 140, 255, .22), rgba(99, 224, 255, .1));
  box-shadow: inset 0 0 30px rgba(154, 140, 255, .25);
  backdrop-filter: blur(1px);
}

.f1{ transform: translateZ(55px); }
.f2{ transform: rotateY(180deg) translateZ(55px); }
.f3{ transform: rotateY(90deg) translateZ(55px); }
.f4{ transform: rotateY(-90deg) translateZ(55px); }
.f5{ transform: rotateX(90deg) translateZ(55px); }
.f6{ transform: rotateX(-90deg) translateZ(55px); }

@keyframes turn{
  from{ transform: rotateX(-24deg) rotateY(0deg); }
  to{ transform: rotateX(-24deg) rotateY(360deg); }
}

.stage::before{
  content: "preserve-3d";
  position: absolute;
  bottom: 12px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #4d5568;
}`,
    challenge: "Remove `transform-style: preserve-3d` from the cube. The six faces collapse into one plane — and the animation becomes a card flip you have already seen."
  },

  /* ---------------------------------------------------------------- 72 */
  {
    d: 72,
    title: "An aurora background",
    cat: "Art",
    level: 2,
    blurb: "Four blurred colour blobs drifting behind glass. This is the mesh-gradient look that normally ships as a heavy image.",
    concepts: ["filter: blur", "animation", "overflow clipping"],
    steps: [
      ["Place colour blobs", "Four large circles with different gradients, positioned so they overlap only partly. Where they mix is where the magic happens."],
      ["Blur heavily", "`filter: blur(55px)` on each blob removes the edges entirely. The container's `overflow: hidden` keeps the blur from bleeding."],
      ["Drift them", "Each blob gets its own translate keyframes and duration. Never sync the timings or the motion becomes a pulse."]
    ],
    html: `<div class="aurora">
  <span class="blob b1"></span>
  <span class="blob b2"></span>
  <span class="blob b3"></span>
  <span class="blob b4"></span>
  <div class="glass">
    <p class="k">Mesh gradient</p>
    <h3>Four blobs, one background</h3>
  </div>
</div>`,
    css: `.aurora{
  position: relative;
  width: min(100%, 520px);
  height: 300px;
  border-radius: 18px;
  overflow: hidden;
  background: #0a0d16;
  isolation: isolate;
}

.blob{
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  filter: blur(52px);
  opacity: .85;
}

.b1{
  background: radial-gradient(circle, #9a8cff, transparent 68%);
  top: -60px;
  left: -40px;
  animation: float1 14s ease-in-out infinite;
}
.b2{
  background: radial-gradient(circle, #63e0ff, transparent 68%);
  bottom: -80px;
  right: -30px;
  animation: float2 18s ease-in-out infinite;
}
.b3{
  background: radial-gradient(circle, #ff8fa3, transparent 68%);
  top: 40px;
  right: 60px;
  opacity: .55;
  animation: float1 22s ease-in-out infinite reverse;
}
.b4{
  background: radial-gradient(circle, #b8f27c, transparent 66%);
  bottom: -60px;
  left: 70px;
  opacity: .45;
  animation: float2 16s ease-in-out infinite reverse;
}

@keyframes float1{
  0%, 100%{ transform: translate(0, 0) scale(1); }
  50%{ transform: translate(40px, 26px) scale(1.12); }
}

@keyframes float2{
  0%, 100%{ transform: translate(0, 0) scale(1); }
  50%{ transform: translate(-34px, -30px) scale(1.08); }
}

.glass{
  position: absolute;
  left: 22px;
  bottom: 22px;
  z-index: 2;
  padding: 16px 18px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, .16);
  background: rgba(12, 15, 22, .45);
  backdrop-filter: blur(10px);
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: #a79dff;
  margin-bottom: 5px;
}

.glass h3{
  font-size: .95rem;
  letter-spacing: -.02em;
  color: #f0f2fa;
}`,
    challenge: "Remove `blur` and see the raw circles. Then set blur to `90px` — the colour becomes atmosphere. Somewhere between those two numbers is your background."
  },

  /* ---------------------------------------------------------------- 73 */
  {
    d: 73,
    title: "Grain, the analog secret",
    cat: "Art",
    level: 2,
    blurb: "A tiny inline SVG noise texture, blended over a gradient. It is the cheapest way to stop gradients looking like plastic.",
    concepts: ["SVG feTurbulence", "data URI", "mix-blend-mode"],
    steps: [
      ["Generate noise in the browser", "`feTurbulence` with `type=\"fractalNoise\"` produces static. Put it in an SVG data URI so it needs no file."],
      ["Tile it small", "A 120px tile repeats invisibly. `background-size` controls the apparent grain size without regenerating anything."],
      ["Blend, don't cover", "`mix-blend-mode: overlay` at a low opacity adds texture to the shadows and highlights instead of sitting on top like film dust."]
    ],
    html: `<div class="card">
  <div class="grain"></div>
  <div class="content">
    <p class="k">Texture</p>
    <h3>Grain makes gradients feel real</h3>
    <p>Printed gradients are never perfectly smooth. A touch of noise tells the eye this surface has material.</p>
  </div>
</div>`,
    css: `.card{
  position: relative;
  width: min(100%, 420px);
  height: 260px;
  border-radius: 18px;
  overflow: hidden;
  background:
    radial-gradient(90% 120% at 15% 0%, #7a6bff, transparent 62%),
    radial-gradient(80% 100% at 100% 100%, #2fb6e0, transparent 60%),
    #191430;
  box-shadow: 0 30px 60px -30px #000;
}

.grain{
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .45;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 160px 160px;
}

.content{
  position: relative;
  z-index: 1;
  height: 100%;
  display: grid;
  align-content: end;
  gap: 8px;
  padding: 24px;
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: #d9d2ff;
}

.card h3{
  font-size: 1.35rem;
  letter-spacing: -.035em;
  color: #fff;
  text-shadow: 0 2px 20px rgba(20, 10, 50, .3);
}

.card p:last-child{
  font-size: .82rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, .78);
}`,
    challenge: "Set `mix-blend-mode: soft-light` and then `multiply`. Each blend treats the noise differently — overlay is usually the most neutral starting point."
  },

  /* ---------------------------------------------------------------- 74 */
  {
    d: 74,
    title: "Halftone dots",
    cat: "Art",
    level: 1,
    blurb: "A print-style dot grid you can fade with a mask. One radial gradient, one background-size, one mask.",
    concepts: ["radial-gradient tiling", "background-size", "mask-image"],
    steps: [
      ["Tile a dot", "A radial gradient that is transparent except for a 2px centre, repeated at a fixed size. That is a dot grid."],
      ["Fade it with a mask", "A radial or linear mask makes the dots disappear toward the edges, so the pattern does not read as wallpaper."],
      ["Layer it over colour", "Put the dots above a gradient card and give them `mix-blend-mode: overlay` for a screen-printed feel."]
    ],
    html: `<div class="poster">
  <div class="dots"></div>
  <div class="copy">
    <p class="k">Print shop</p>
    <h3>Halftone<br>is a grid</h3>
  </div>
</div>`,
    css: `.poster{
  position: relative;
  width: min(100%, 460px);
  height: 280px;
  border-radius: 16px;
  overflow: hidden;
  background:
    radial-gradient(90% 100% at 100% 0%, #ffc46b, transparent 55%),
    linear-gradient(150deg, #ff8fa3, #9a8cff 60%, #2d2350);
}

.dots{
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at center,
    rgba(15, 12, 25, .85) 1.6px, transparent 1.8px);
  background-size: 11px 11px;
  -webkit-mask-image: radial-gradient(120% 100% at 20% 20%, #000 20%, transparent 72%);
          mask-image: radial-gradient(120% 100% at 20% 20%, #000 20%, transparent 72%);
}

.copy{
  position: absolute;
  left: 26px;
  bottom: 24px;
  color: #17121f;
}

.k{
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: rgba(23, 18, 31, .65);
  margin-bottom: 8px;
}

.copy h3{
  font-size: clamp(2rem, 9vw, 2.8rem);
  line-height: .95;
  letter-spacing: -.05em;
  font-weight: 700;
}`,
    challenge: "Change the dot colour to white and put it over a dark gradient. Same pattern, completely different print — proof that halftone is about the grid, not the ink."
  },

  /* ---------------------------------------------------------------- 75 */
  {
    d: 75,
    title: "The infinite graph paper",
    cat: "Art",
    level: 1,
    blurb: "Graph paper, a red margin, a pencil note. Four repeating gradients and a rotated label turn a div into a notebook page.",
    concepts: ["repeating gradients", "background-size layering", "rotation"],
    steps: [
      ["Two scales of grid", "Fine 8px lines under heavier 40px lines. Both are linear gradients repeated with `background-size`, stacked in one declaration."],
      ["Add the margin", "A single vertical line positioned from the left. It does not repeat — it is one gradient with a hard stop."],
      ["Dress the page", "A rotated, monospace note and a warm paper colour do the rest. The details sell the metaphor more than the grid does."]
    ],
    html: `<div class="paper">
  <span class="marginNote">CSS-100</span>
  <div class="sketch">
    <p class="hand">day 75</p>
    <p class="scribble">grid + gradient</p>
    <div class="box"></div>
  </div>
</div>`,
    css: `.paper{
  position: relative;
  width: min(100%, 480px);
  height: 300px;
  border-radius: 6px;
  overflow: hidden;
  background-color: #f5f1e4;
  background-image:
    linear-gradient(rgba(70, 100, 150, .28) 1px, transparent 1px),
    linear-gradient(90deg, rgba(70, 100, 150, .28) 1px, transparent 1px),
    linear-gradient(rgba(70, 100, 150, .12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(70, 100, 150, .12) 1px, transparent 1px),
    linear-gradient(90deg, transparent 0 39px, rgba(200, 90, 80, .45) 39px 40px, transparent 40px);
  background-size:
    40px 40px,
    40px 40px,
    8px 8px,
    8px 8px,
    100% 100%;
  box-shadow: 0 30px 60px -34px #000;
}

.marginNote{
  position: absolute;
  top: 14px;
  left: 6px;
  font-family: ui-monospace, monospace;
  font-size: 9px;
  letter-spacing: .1em;
  color: rgba(200, 90, 80, .8);
  writing-mode: vertical-rl;
}

.sketch{
  position: absolute;
  left: 62px;
  top: 42px;
}

.hand{
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-size: 1.5rem;
  color: #3a4a63;
  margin-bottom: 2px;
}

.scribble{
  font-family: ui-monospace, monospace;
  font-size: 10px;
  letter-spacing: .06em;
  color: #7c8898;
  margin-bottom: 20px;
}

.box{
  width: 140px;
  height: 100px;
  border: 1.5px solid #9a8cff;
  border-radius: 4px;
  background: rgba(154, 140, 255, .12);
  transform: rotate(-2deg);
}`,
    challenge: "Change the fine grid to 4px and the heavy grid to 32px. The same page now looks like engineering paper — scale is the whole distinction."
  }

]);
