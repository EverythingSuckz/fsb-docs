<script setup lang="ts">
import { onMounted, onUnmounted, shallowRef } from "vue";
import { Pause, Play } from "lucide-vue-next";
import DemoScene, { DEMO_LENGTH } from "./DemoScene.vue";

const screen = shallowRef<HTMLElement | null>(null);
const time = shallowRef(0);
const playing = shallowRef(false);
const visible = shallowRef(true);
let frame = 0;
let last = 0;
let observer: IntersectionObserver | undefined;

function tick(now: number) {
  // the cap keeps it from skipping ahead after a pause of the page
  const passed = Math.min(0.5, (now - last) / 1000);
  last = now;
  if (visible.value) time.value = (time.value + passed) % DEMO_LENGTH;
  frame = requestAnimationFrame(tick);
}

function play() {
  playing.value = true;
  last = performance.now();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(tick);
}

function pause() {
  playing.value = false;
  cancelAnimationFrame(frame);
}

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    time.value = 13;
    return;
  }
  observer = new IntersectionObserver(([entry]) => {
    visible.value = entry?.isIntersecting ?? true;
  });
  if (screen.value) observer.observe(screen.value);
  play();
});

onUnmounted(() => {
  pause();
  observer?.disconnect();
});
</script>

<template>
  <section class="demo">
    <div ref="screen">
      <DemoScene :time="time" />
    </div>
    <button
      type="button"
      class="toggle"
      :aria-label="playing ? 'Pause the demo' : 'Play the demo'"
      @click="playing ? pause() : play()"
    >
      <component :is="playing ? Pause : Play" :size="16" />
    </button>
  </section>
</template>

<style scoped>
.demo {
  position: relative;
  max-width: 80rem;
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem);
}

.toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0.75rem auto 0;
  cursor: pointer;
  color: var(--vp-c-text-2);
  border-radius: 50%;
}

.toggle:hover {
  color: var(--vp-c-text-1);
  background: var(--fsb-glass);
}

@media (min-width: 960px) {
  /* sized so the whole scene fits on the first screen */
  .demo {
    max-width: clamp(60rem, (100svh - 18rem) * 2.14 + 5rem, 80rem);
  }

  /* the corner under the browser */
  .toggle {
    position: absolute;
    right: clamp(1rem, 4vw, 2.5rem);
    bottom: -0.5rem;
  }
}
</style>
