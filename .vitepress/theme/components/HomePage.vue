<script setup lang="ts">
import { computed, onMounted, shallowRef } from "vue";
import { Check, Copy } from "lucide-vue-next";
import DemoPlayer from "./DemoPlayer.vue";
import { useGitHubRepo } from "../composables/useGitHubRepo";
import { formatStars } from "../utils/formatStars";

const { stars, people } = useGitHubRepo();

const windows = shallowRef(false);
const command = computed(() =>
  windows.value
    ? "irm https://filestream.bot/install.ps1 | iex"
    : "curl -sL https://filestream.bot/install | bash",
);
const copied = shallowRef(false);

onMounted(() => {
  windows.value = navigator.userAgent.includes("Windows");
});

async function copy() {
  await navigator.clipboard.writeText(command.value);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<template>
  <div class="home">
    <section class="intro">
      <h1>Send a file. Get a link.</h1>
      <p>Your own Telegram bot that streams any file.</p>
    </section>

    <DemoPlayer />

    <section class="start">
      <div class="actions">
        <button
          type="button"
          class="button glass command"
          :aria-label="copied ? 'Copied' : `Copy the command: ${command}`"
          @click="copy"
        >
          <code
            >{{ command.split(" | ")[0] }}
            <span>| {{ command.split(" | ")[1] }}</span></code
          >
          <component :is="copied ? Check : Copy" :size="18" />
        </button>
        <a class="button" href="/getting-started/">Set up your bot</a>
      </div>
      <a class="other" href="/getting-started/installation">{{
        windows ? "Linux, macOS or Docker?" : "Windows or Docker?"
      }}</a>
    </section>

    <section class="end">
      <ul class="facts">
        <li>No database</li>
        <li><a href="/advanced/multi-bot">Up to 50 bots</a></li>
        <li>
          <a
            href="https://github.com/EverythingSuckz/TG-FileStreamBot"
            target="_blank"
            rel="noreferrer"
            >Open source<template v-if="stars !== null"
              >, {{ formatStars(stars) }} stars</template
            ></a
          >
        </li>
        <li>
          <a href="https://t.me/AlteredVoid" target="_blank" rel="noreferrer"
            >Telegram group</a
          >
        </li>
      </ul>
      <ul
        v-if="people.length"
        class="people"
        aria-label="People who wrote code for the bot"
      >
        <li v-for="person in people" :key="person.id">
          <a
            :href="person.html_url"
            :title="person.login"
            target="_blank"
            rel="noreferrer"
          >
            <img
              :src="`${person.avatar_url}&s=80`"
              :alt="person.login"
              width="36"
              height="36"
              loading="lazy"
            />
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.home {
  overflow: hidden;
  color: var(--vp-c-text-1);
}

.intro {
  padding: clamp(1.75rem, 4vh, 3rem) 1.25rem clamp(1.5rem, 4vh, 2.25rem);
  text-align: center;
}

h1 {
  font-size: clamp(2.75rem, 6vw, 5rem);
  font-weight: 800;
  line-height: 0.98;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.intro p {
  margin-top: 0.625rem;
  font-size: clamp(1.125rem, 2vw, 1.375rem);
  color: var(--vp-c-text-2);
}

.start {
  position: relative;
  padding: clamp(2.5rem, 6vw, 4rem) 1.25rem 0;
  text-align: center;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 3.25rem;
  padding: 0.75rem 1.5rem;
  font-weight: 700;
  cursor: pointer;
  color: var(--vp-c-bg);
  border-radius: 1rem;
  background: var(--vp-c-text-1);
}

.button.glass {
  color: var(--vp-c-text-1);
  background: var(--fsb-glass);
  box-shadow: inset 0 0 0 1px var(--fsb-edge);
  backdrop-filter: blur(24px) saturate(1.6);
}

.button svg {
  flex: none;
}

.command {
  max-width: 100%;
  text-align: left;
}

.command code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.9375rem;
  font-weight: 450;
}

.command span {
  white-space: nowrap;
}

.button:hover,
.other:hover,
.facts a:hover {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

@media (max-width: 639px) {
  .command code {
    font-size: clamp(0.6875rem, 3vw, 0.9375rem);
  }

  .actions {
    flex-direction: column;
  }

  .command {
    justify-content: space-between;
    padding: 0.75rem 1rem;
  }
}

.other {
  display: inline-block;
  margin-top: 1rem;
  color: var(--vp-c-text-2);
}

.end {
  display: grid;
  justify-items: center;
  gap: 2rem;
  padding: clamp(3rem, 7vw, 5rem) 1.25rem;
}

.facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 2.75rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.people {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

.people img {
  border-radius: 50%;
}
</style>
