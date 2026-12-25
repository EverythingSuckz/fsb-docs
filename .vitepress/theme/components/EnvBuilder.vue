<script setup lang="ts">
import { computed, nextTick, reactive, shallowRef, useTemplateRef } from "vue";
import { Check, Copy, Download } from "lucide-vue-next";
import EnvField from "./EnvField.vue";
import { envFile, fields, groups, problem } from "../utils/envFile";

const values = reactive<Record<string, string>>(
  Object.fromEntries(
    fields.map((f) => [f.key, f.type === "switch" ? f.default! : ""]),
  ),
);
const problems = computed(() =>
  Object.fromEntries(fields.map((f) => [f.key, problem(f, values)])),
);
const text = computed(() => envFile(values));

const form = useTemplateRef("form");
const inputs = useTemplateRef("inputs");
const message = shallowRef("");
const copied = shallowRef(false);

/** Shows what's wrong and goes to the first field that needs a fix. */
async function ready() {
  const wrong = fields.filter((f) => problems.value[f.key]);
  if (!wrong.length) return true;
  inputs.value?.forEach((input) => input?.showProblem());
  message.value =
    wrong.length === 1
      ? "One field needs a fix first."
      : `${wrong.length} fields need a fix first.`;
  await nextTick();
  const first = form.value?.querySelector<HTMLElement>("[aria-invalid=true]");
  first?.closest("details")?.setAttribute("open", "");
  first?.focus();
  return false;
}

async function copy() {
  if (!(await ready())) return;
  try {
    await navigator.clipboard.writeText(text.value);
  } catch {
    message.value = "Your browser blocked copying. Download the file instead.";
    return;
  }
  message.value = "Copied. Paste it into a file named fsb.env.";
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}

async function download() {
  if (!(await ready())) return;
  const url = URL.createObjectURL(new Blob([text.value]));
  Object.assign(document.createElement("a"), {
    href: url,
    download: "fsb.env",
  }).click();
  URL.revokeObjectURL(url);
  message.value = "Saved. Move fsb.env into the folder with the bot.";
}
</script>

<template>
  <form ref="form" class="builder" novalidate @submit.prevent="download">
    <component
      :is="i < 2 ? 'fieldset' : 'details'"
      v-for="(group, i) in groups"
      :key="group.title"
    >
      <component :is="i < 2 ? 'legend' : 'summary'">{{
        group.title
      }}</component>
      <p v-if="group.about" class="about">{{ group.about }}</p>
      <EnvField
        v-for="field in group.fields"
        :key="field.key"
        ref="inputs"
        v-model="values[field.key]!"
        :field="field"
        :problem="problems[field.key]"
      />
    </component>

    <section class="result" aria-label="Your fsb.env">
      <pre v-if="text" tabindex="0">{{ text }}</pre>
      <p v-else>Your file shows up here while you type.</p>
      <div class="actions">
        <button type="submit">
          <Download :size="18" aria-hidden="true" /> Download fsb.env
        </button>
        <button type="button" class="glass" @click="copy">
          <component
            :is="copied ? Check : Copy"
            :size="18"
            aria-hidden="true"
          />
          Copy
        </button>
      </div>
      <p role="status">{{ message }}</p>
    </section>
  </form>
</template>

<style scoped>
.builder {
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;
}

fieldset,
details,
.result {
  min-width: 0;
  padding: 1.25rem;
  border-radius: 1.25rem;
  background: var(--fsb-tint);
}

legend,
summary {
  font-size: 1.25rem;
  font-weight: 800;
}

legend {
  float: left;
}

legend ~ * {
  clear: both;
}

details > summary {
  margin: 0;
  cursor: pointer;
}

.about {
  margin: 0.25rem 0 0;
  color: var(--vp-c-text-2);
}

.field {
  padding-top: 1.25rem;
}

.result {
  display: grid;
  gap: 1rem;
  background: none;
  box-shadow: inset 0 0 0 1px var(--vp-c-border);
}

.result p {
  margin: 0;
  color: var(--vp-c-text-2);
}

pre {
  margin: 0;
  font: 0.9375rem/1.6 var(--vp-font-family-mono);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

button {
  display: inline-flex;
  flex: 1 0 auto;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  min-height: 3rem;
  padding: 0.625rem 1.25rem;
  font-weight: 700;
  cursor: pointer;
  color: var(--vp-c-bg);
  border-radius: 1rem;
  background: var(--vp-c-text-1);
}

button.glass {
  color: var(--vp-c-text-1);
  background: var(--fsb-glass);
  box-shadow: inset 0 0 0 1px var(--vp-c-border);
}

button:hover {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}

@media (min-width: 640px) {
  button {
    flex: none;
  }
}
</style>
