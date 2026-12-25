<script lang="ts">
// A long hilly outline, the same on every render
function ridge(seed: number, base: number, height: number, width: number) {
  let path = `M0 900`;
  for (let x = 0; x <= width; x += 20) {
    const y =
      Math.sin(x / 310 + seed) * 0.5 +
      Math.sin(x / 137 + seed * 2.3) * 0.3 +
      Math.sin(x / 61 + seed * 4.1) * 0.12;
    path += `L${x} ${Math.round(base - y * height)}`;
  }
  return `${path}L${width} 900Z`;
}

const mountains = ridge(1.2, 560, 190, 2400);
const hills = ridge(4.4, 690, 130, 3000);
const meadow = ridge(2.7, 800, 90, 4000);
const islands = ridge(5.6, 560, 80, 2400);

const clouds = [
  { x: 260, y: 170, s: 1.1 },
  { x: 980, y: 120, s: 0.8 },
  { x: 1500, y: 250, s: 1.3 },
  { x: 2150, y: 160, s: 1 },
];
const stars = Array.from({ length: 60 }, (_, i) => ({
  x: (i * 271) % 1600,
  y: (i * 97) % 430,
  r: 1.2 + (i % 4) * 0.7,
}));
const glints = Array.from({ length: 16 }, (_, i) => ({
  y: 590 + i * 19,
  w: 70 + i * 15,
  shift: (i % 2 ? 1 : -1) * (3 + i),
}));
</script>

<script setup lang="ts">
import { computed, useId } from "vue";

const { at } = defineProps<{ at: number }>();
const id = useId();

const night = computed(() => at >= 32);
const plane = computed(() => {
  const x = night.value ? 760 + Math.sin(at / 5) * 90 : 470 + at * 14;
  const y = 400 + Math.sin(at * 1.1) * 32;
  const turn = Math.cos(at * 1.1) * 5 - 4;
  return `translate(${x} ${y}) rotate(${turn}) scale(1.35)`;
});
</script>

<template>
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient :id="`${id}-day`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5aa9dd" />
        <stop offset="0.45" stop-color="#b9dcea" />
        <stop offset="0.72" stop-color="#fde3b4" />
      </linearGradient>
      <linearGradient :id="`${id}-night`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1638" />
        <stop offset="0.4" stop-color="#2c3a78" />
        <stop offset="0.63" stop-color="#c67a86" />
      </linearGradient>
      <linearGradient :id="`${id}-sea`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5b5488" />
        <stop offset="1" stop-color="#101b42" />
      </linearGradient>
      <radialGradient :id="`${id}-glow`">
        <stop offset="0" stop-color="#fff6d8" stop-opacity="0.95" />
        <stop offset="1" stop-color="#fff6d8" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g v-if="!night">
      <rect width="1600" height="900" :fill="`url(#${id}-day)`" />
      <circle cx="1080" cy="430" r="250" :fill="`url(#${id}-glow)`" />
      <circle cx="1080" cy="430" r="62" fill="#fffbe9" />
      <g fill="#ffffff" opacity="0.85">
        <g
          v-for="cloud in clouds"
          :key="cloud.x"
          :transform="`translate(${cloud.x - at * 9} ${cloud.y}) scale(${cloud.s})`"
        >
          <ellipse rx="130" ry="26" />
          <ellipse cx="-38" cy="-24" rx="56" ry="36" />
          <ellipse cx="34" cy="-34" rx="68" ry="48" />
        </g>
      </g>
      <path
        :d="mountains"
        fill="#8fb3bd"
        :transform="`translate(${-at * 7})`"
      />
      <path :d="hills" fill="#6f9f72" :transform="`translate(${-at * 20})`" />
      <path :d="meadow" fill="#3f7a4b" :transform="`translate(${-at * 52})`" />
    </g>

    <g v-else>
      <rect width="1600" height="900" :fill="`url(#${id}-night)`" />
      <circle
        v-for="star in stars"
        :key="star.x"
        :cx="star.x"
        :cy="star.y"
        :r="star.r"
        fill="#ffffff"
        opacity="0.8"
      />
      <circle
        cx="560"
        cy="250"
        r="230"
        :fill="`url(#${id}-glow)`"
        opacity="0.6"
      />
      <circle cx="560" cy="250" r="78" fill="#fff8e2" />
      <path
        :d="islands"
        fill="#3a3566"
        :transform="`translate(${-(at - 32) * 6})`"
      />
      <rect y="570" width="1600" height="330" :fill="`url(#${id}-sea)`" />
      <rect
        v-for="glint in glints"
        :key="glint.y"
        :x="560 + glint.shift + Math.sin(at * 1.6 + glint.y) * 16 - glint.w / 2"
        :y="glint.y"
        :width="glint.w"
        height="5"
        rx="2.5"
        fill="#fff1cf"
        opacity="0.55"
      />
    </g>

    <g :transform="plane">
      <path d="M240-60L0-14L78 20Z" fill="#ffffff" />
      <path d="M240-60L78 20L96 88Z" fill="#9fb0c4" />
      <path d="M240-60L104 34L176 74Z" fill="#e9eff6" />
    </g>
  </svg>
</template>
