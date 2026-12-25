<script lang="ts">
export const DEMO_LENGTH = 15;
const FILM_LENGTH = 102;
</script>

<script setup lang="ts">
import { computed } from "vue";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  EllipsisVertical,
  Forward,
  Lock,
  Maximize,
  Mic,
  Paperclip,
  Pause,
  RotateCw,
  Search,
  SendHorizontal,
  Smile,
  Volume2,
  X,
} from "lucide-vue-next";
import FilmFrame from "./FilmFrame.vue";

// Everything on screen follows from the time, so it can be dragged both ways
const { time } = defineProps<{ time: number }>();

function step(from: number, to: number) {
  const x = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

function clock(seconds: number) {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const ready = computed(() => time > 0.3 && time < 1.85);
const loading = computed(() => time < 6.3);
const film = computed(() => {
  if (time < 6.3) return 0;
  if (time < 10.2) return time - 6.3;
  return 3.9 + step(10.2, 11.2) * 59.1 + Math.max(0, time - 11.2);
});
const pressed = computed(
  () =>
    (time > 1.7 && time < 1.9) ||
    (time > 4.85 && time < 5.05) ||
    (time > 10.05 && time < 11.35),
);

// clears the chat at the end, so the loop starts clean
const rest = computed(() => 1 - step(14.3, 14.95));

const vars = computed(() => ({
  "--to-send": step(0.7, 1.6),
  "--to-stream": step(3.7, 4.7),
  "--to-knob": step(8.8, 9.9),
  "--drag": step(10.2, 11.2),
  "--pointer": step(0.4, 0.7) - step(12, 12.5),
  "--forward": step(0.15, 0.5) - step(1.85, 2.1),
  "--file": step(1.85, 2.1) * rest.value,
  "--reply": step(3, 3.25) * rest.value,
  "--open": step(5.1, 5.8) * rest.value,
  "--film": film.value / FILM_LENGTH,
}));
</script>

<template>
  <div class="frame" :style="vars">
    <div class="light day" :class="{ on: film < 32 }"></div>
    <div class="light night" :class="{ on: film >= 32 }"></div>
    <div
      class="stage"
      role="img"
      aria-label="A video is forwarded to the bot. The bot replies with a link and two buttons, Download and Stream. Stream opens the video in a browser, where it can jump straight to the middle."
    >
      <div class="window chat">
        <header>
          <ArrowLeft class="i" />
          <span class="avatar">FL</span>
          <span class="who"><b>File to Link Bot</b><small>bot</small></span>
          <Search class="i" />
          <EllipsisVertical class="i" />
        </header>

        <div class="messages">
          <div class="bubble mine">
            /start <span class="at">7:10 PM <CheckCheck class="tick" /></span>
          </div>
          <div class="bubble">
            Hi, send me any file to get a direct<br />streamable link to that
            file.
            <span class="at">7:10 PM</span>
          </div>

          <div class="slot file">
            <div class="bubble mine media">
              <span class="from">Forwarded from <b>Film club</b></span>
              <span class="thumb">
                <FilmFrame :at="2" />
                <i>{{ clock(FILM_LENGTH) }}</i>
              </span>
              <span class="caption">
                Paper plane.mp4
                <span class="at">
                  7:12 PM
                  <component
                    :is="time > 2.6 ? CheckCheck : Check"
                    class="tick"
                  />
                </span>
              </span>
            </div>
          </div>

          <div class="slot reply">
            <div class="bubble answer">
              <span class="quote"><b>You</b>Paper plane.mp4</span>
              <code>https://your-server.com/stream/<br />269?hash=fdf3d1</code>
              <span class="at">7:12 PM</span>
            </div>
            <div class="keys">
              <span>Download</span>
              <span :class="{ down: pressed && time < 6 }">Stream</span>
            </div>
          </div>
        </div>

        <footer>
          <div class="forwarding">
            <div>
              <Forward class="i" />
              <span><b>Forward message</b>Film club: Paper plane.mp4</span>
            </div>
          </div>
          <div class="compose">
            <Paperclip class="i" />
            <span>Write a message…</span>
            <Smile class="i" />
            <SendHorizontal v-if="ready" class="i send" />
            <Mic v-else class="i" />
          </div>
        </footer>
      </div>

      <div class="window browser" :class="{ shown: time > 5 }">
        <div class="bar">
          <X class="i phone" />
          <ChevronLeft class="i wide" />
          <ChevronRight class="i off wide" />
          <RotateCw class="i small wide" />
          <span class="address">
            <Lock class="i small wide" />
            <span><b>your-server.com</b>/stream/269?hash=fdf3d1</span>
          </span>
          <EllipsisVertical class="i phone" />
        </div>
        <div class="player">
          <FilmFrame v-if="!loading" :at="film" />
          <span v-else class="spinner"></span>
          <div class="controls">
            <div class="row">
              <Pause class="i" />
              <span>{{ clock(film) }} / {{ clock(FILM_LENGTH) }}</span>
              <Volume2 class="i push" />
              <Maximize class="i" />
            </div>
            <div class="track"><b></b></div>
          </div>
        </div>
      </div>

      <div class="pointer" :class="{ pressed }">
        <svg viewBox="0 0 24 24">
          <path
            d="M4 1.5V19l4.6-4.4 3 6.9 3.3-1.4-3-6.8h6.4Z"
            fill="#111"
            stroke="#fff"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.frame {
  container-type: inline-size;
  position: relative;
}

/* The film lights the page behind the glass */
.light {
  position: absolute;
  inset: -30% -22%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.6s;
  will-change: opacity;
  background:
    radial-gradient(closest-side, var(--cool), transparent) 0 0 / 72% 90%
      no-repeat,
    radial-gradient(closest-side, var(--warm), transparent) 100% 100% / 72% 90%
      no-repeat;
}

.light.on {
  opacity: calc(0.4 + 0.6 * var(--open));
}

.light.day {
  --cool: #5aa9dd80, #5aa9dd33 45%, #5aa9dd0d 75%;
  --warm: #f7c77d80, #f7c77d33 45%, #f7c77d0d 75%;
}

.light.night {
  --cool: #4a5fd099, #4a5fd03d 45%, #4a5fd00f 75%;
  --warm: #d8707f8c, #d8707f38 45%, #d8707f0d 75%;
}

:global(.dark .light.day) {
  --cool: #1f8fffd9, #1f8fff59 45%, #1f8fff14 75%;
  --warm: #ffa04da6, #ffa04d40 45%, #ffa04d0f 75%;
}

:global(.dark .light.night) {
  --cool: #4b5cffd9, #4b5cff59 45%, #4b5cff14 75%;
  --warm: #ff6f91a6, #ff6f9140 45%, #ff6f910f 75%;
}

/* Drawn on a fixed grid where 1em is 16px, then scaled to the page */
.stage {
  /* phone: the browser slides up over the chat */
  --w: 24.375;
  --h: 35;
  --chat-shift: 0em;
  --x0: 13em;
  --y0: 18em;
  --x1: 22.75em;
  --y1: 33.4em;
  --x2: 13.8em;
  --y2: 30em;
  --x3: 1.85em;
  --x4: 14.83em;
  --y3: 33.35em;

  position: relative;
  height: calc(var(--h) * 1em);
  width: calc(var(--w) * 1em);
  margin: 0 auto;
  overflow: hidden;
  font-size: calc(min(100cqi, 26rem) / var(--w));
  border-radius: 1.25em;
  box-shadow: 0 1.5em 4em rgb(0 0 0 / 0.3);
  line-height: 1.35;
  color: var(--ink);
  user-select: none;

  --glass: rgb(255 255 255 / 0.72);
  --bar: rgb(255 255 255 / 0.6);
  --edge: rgb(255 255 255 / 0.7);
  --bubble: #ffffff;
  --ink: #17181b;
  --dim: #6b7078;
  --line: rgb(0 0 0 / 0.07);
  --mine: #d8ecff;
  --blue: #1d74c4;
  --tick: #1f78c8;
  --key: rgb(20 24 48 / 0.5);
  --wall: linear-gradient(160deg, #a9cbe8, #cdd3ee 45%, #f0d3cf 80%, #f6e2c4);
}

:global(.dark .stage) {
  --glass: rgb(22 22 28 / 0.38);
  --bar: rgb(255 255 255 / 0.05);
  --edge: rgb(255 255 255 / 0.16);
  --bubble: rgb(255 255 255 / 0.13);
  --ink: #ffffff;
  --dim: rgb(255 255 255 / 0.66);
  --line: rgb(255 255 255 / 0.12);
  --mine: rgb(32 116 226 / 0.72);
  --blue: #9ad4ff;
  --tick: #cfe9ff;
  --key: rgb(255 255 255 / 0.16);
  --wall: none;
}

.i {
  flex: none;
  width: 1.25em;
  height: 1.25em;
  color: var(--dim);
}

.i.small {
  width: 0.95em;
  height: 0.95em;
}

.i.off {
  opacity: 0.4;
}

.window {
  position: absolute;
  overflow: hidden;
  background: var(--glass);
  backdrop-filter: blur(1.75em) saturate(1.6);
}

/* the lit rim of the glass */
.window::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--edge);
  border-radius: inherit;
  pointer-events: none;
}

.wide {
  display: none;
}

/* ── Chat ── */
.chat {
  inset: 0;
  display: flex;
  flex-direction: column;
  border-radius: 1.25em;
  transform: translateX(calc(var(--chat-shift) * (1 - var(--open))));
}

.chat header {
  display: flex;
  align-items: center;
  gap: 0.75em;
  height: 3.4em;
  padding: 0 0.9em;
  background: var(--bar);
  border-bottom: 1px solid var(--line);
}

.avatar {
  display: grid;
  place-items: center;
  width: 2.3em;
  height: 2.3em;
  font-weight: 700;
  font-size: 0.95em;
  color: #fff;
  border-radius: 50%;
  background: linear-gradient(#a695e7, #7b62d3);
}

.who {
  flex: 1;
  line-height: 1.2;
}

.who small {
  display: block;
  font-size: 0.8125em;
  color: var(--dim);
}

.messages {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 0;
  padding: 0 0.6em 0.6em;
  overflow: hidden;
  font-size: 1em;
  background: var(--wall);
}

.messages > * {
  flex: none;
}

.bubble {
  align-self: flex-start;
  white-space: nowrap;
  margin-bottom: 0.4em;
  padding: 0.35em 0.7em 0.4em;
  font-size: 0.9375em;
  border-radius: 1em 1em 1em 0.3em;
  background: var(--bubble);
}

.bubble.mine {
  align-self: flex-end;
  border-radius: 1em 1em 0.3em 1em;
  background: var(--mine);
}

.at {
  float: right;
  display: inline-flex;
  align-items: center;
  gap: 0.2em;
  margin: 0.45em 0 0 0.8em;
  font-size: 0.75em;
  color: var(--dim);
}

.mine .at,
.tick {
  color: var(--tick);
}

.tick {
  width: 1.35em;
  height: 1.35em;
}

/* new messages push the older ones up */
.slot {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}

.slot.file {
  height: calc(12.55em * var(--file));
  opacity: var(--file);
}

.slot.reply {
  height: calc(8.55em * var(--reply));
  opacity: var(--reply);
}

.media {
  display: flex;
  flex: none;
  flex-direction: column;
  width: 17em;
  padding: 0.35em 0.35em 0.2em;
}

.from {
  padding: 0 0.4em 0.3em;
  color: var(--tick);
}

.thumb {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border-radius: 0.6em;
}

.thumb i {
  position: absolute;
  top: 0.5em;
  left: 0.5em;
  padding: 0 0.5em;
  font-size: 0.8125em;
  font-style: normal;
  color: #fff;
  border-radius: 1em;
  background: rgb(0 0 0 / 0.45);
}

.caption {
  padding: 0.25em 0.4em 0;
}

.answer {
  flex: none;
  width: 18.67em;
  margin-bottom: 0.27em;
}

.quote {
  display: block;
  margin-bottom: 0.35em;
  padding: 0.1em 0.6em;
  font-size: 0.9375em;
  line-height: 1.3;
  border-left: 0.2em solid var(--tick);
  border-radius: 0.3em;
  background: color-mix(in srgb, var(--tick) 13%, transparent);
}

.quote b {
  display: block;
  color: var(--tick);
}

.answer code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.875em;
  line-height: 1.4;
  color: var(--blue);
}

.keys {
  display: flex;
  flex: none;
  gap: 0.25em;
  width: 17.5em;
  height: 2.25em;
}

.keys span {
  flex: 1;
  display: grid;
  place-items: center;
  font-size: 0.9375em;
  font-weight: 600;
  color: #fff;
  border-radius: 0.6em;
  background: var(--key);
}

.keys .down {
  background: color-mix(in srgb, var(--key), #1f78e0 70%);
}

.chat footer {
  position: relative;
  background: var(--bar);
  border-top: 1px solid var(--line);
}

.forwarding {
  height: calc(3em * var(--forward));
  overflow: hidden;
  opacity: var(--forward);
}

.forwarding > div {
  display: flex;
  align-items: center;
  gap: 0.75em;
  height: 3.2em;
  padding: 0 0.9em;
  font-size: 0.9375em;
  line-height: 1.25;
  border-bottom: 1px solid var(--line);
}

.forwarding .i,
.forwarding b,
.send {
  color: var(--blue);
}

.forwarding b {
  display: block;
}

.compose {
  display: flex;
  align-items: center;
  gap: 0.8em;
  height: 3.25em;
  padding: 0 1em;
}

.compose span {
  flex: 1;
  color: var(--dim);
}

/* ── Browser ── */
.browser {
  inset: 3.4em 0 0;
  display: flex;
  flex-direction: column;
  border-radius: 1.25em;
  visibility: hidden;
  transform: translateY(calc(102% * (1 - var(--open))));
}

.browser.shown {
  visibility: visible;
}

.bar {
  display: flex;
  align-items: center;
  gap: 0.6em;
  flex: none;
  height: 2.75em;
  padding: 0 0.8em;
}

.address {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.5em;
  min-width: 0;
  height: 1.9em;
  padding: 0 0.8em;
  color: var(--dim);
  white-space: nowrap;
  border-radius: 1em;
  background: var(--line);
}

.address > span {
  overflow: hidden;
  margin: 0 auto;
  font-size: 0.8125em;
  text-overflow: ellipsis;
}

.address b {
  font-weight: 500;
  color: var(--ink);
}

.player {
  position: relative;
  display: grid;
  flex: 1;
  min-height: 0;
  background: #000;
}

.player > svg {
  position: absolute;
  width: 100%;
  height: 100%;
}

.spinner {
  place-self: center;
  width: 3em;
  height: 3em;
  border: 0.25em solid rgb(255 255 255 / 0.25);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}

.controls {
  position: absolute;
  inset: auto 0 0;
  padding: 3em 1em 1.5em;
  color: #fff;
  background: linear-gradient(transparent, rgb(0 0 0 / 0.65));
}

.row {
  display: flex;
  align-items: center;
  gap: 0.8em;
  height: 2em;
  font-size: 0.9375em;
  font-variant-numeric: tabular-nums;
}

.controls .i {
  color: #fff;
}

.push {
  margin-left: auto;
}

.track {
  position: relative;
  height: 0.3em;
  border-radius: 1em;
  background: linear-gradient(
    90deg,
    #fff calc(var(--film) * 100%),
    rgb(255 255 255 / 0.55) 0 calc(var(--film) * 100% + 11%),
    rgb(255 255 255 / 0.25) 0
  );
}

.track b {
  position: absolute;
  top: 50%;
  left: calc(var(--film) * 100%);
  width: 0.85em;
  height: 0.85em;
  border-radius: 50%;
  background: #fff;
  transform: translate(-50%, -50%);
}

/* ── Pointer: a fingertip on phones, an arrow on desktop ── */
.pointer {
  position: absolute;
  top: 0;
  left: 0;
  width: 2.4em;
  height: 2.4em;
  margin: -1.2em 0 0 -1.2em;
  border: 0.125em solid rgb(255 255 255 / 0.9);
  border-radius: 50%;
  background: rgb(150 160 180 / 0.35);
  box-shadow: 0 0.1em 0.6em rgb(0 0 0 / 0.35);
  opacity: var(--pointer);
  transform: translate(
    calc(
      var(--x0) + (var(--x1) - var(--x0)) * var(--to-send) +
        (var(--x2) - var(--x1)) * var(--to-stream) + (var(--x3) - var(--x2)) *
        var(--to-knob) + (var(--x4) - var(--x3)) * var(--drag)
    ),
    calc(
      var(--y0) + (var(--y1) - var(--y0)) * var(--to-send) +
        (var(--y2) - var(--y1)) * var(--to-stream) + (var(--y3) - var(--y2)) *
        var(--to-knob)
    )
  );
}

.pointer.pressed {
  background: rgb(150 160 180 / 0.55);
}

.pointer svg {
  display: none;
}

@container (min-width: 880px) {
  .stage {
    --w: 75;
    --chat-shift: 25em;
    --x0: 41em;
    --x1: 48.4em;
    --x2: 38.8em;
    --x3: 29.76em;
    --x4: 56.41em;
    --y3: 31.25em;

    overflow: visible;
    font-size: calc(100cqi / var(--w));
    box-shadow: none;
  }

  .window {
    box-shadow: 0 1.5em 4em rgb(0 0 0 / 0.3);
  }

  .chat {
    right: auto;
    width: 25em;
  }

  .browser {
    inset: 2.6em 0 auto 27em;
    height: 29.75em;
    opacity: var(--open);
    transform: translateY(calc(3em * (1 - var(--open))))
      scale(calc(0.94 + 0.06 * var(--open)));
  }

  .wide {
    display: block;
  }

  .address > span {
    margin: 0;
    font-size: 0.875em;
  }

  .phone {
    display: none;
  }

  .controls {
    padding-bottom: 0.95em;
  }

  .pointer {
    width: 1.5em;
    height: 1.5em;
    margin: -0.1em 0 0 -0.25em;
    border: 0;
    border-radius: 0;
    background: none !important;
    box-shadow: none;
  }

  .pointer.pressed svg {
    transform: scale(0.88);
  }

  .pointer svg {
    display: block;
    transform-origin: 20% 10%;
    filter: drop-shadow(0 0.1em 0.15em rgb(0 0 0 / 0.35));
  }
}
</style>
