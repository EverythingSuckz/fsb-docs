<script setup lang="ts">
import { computed, shallowRef } from "vue";
import type { EnvField } from "../utils/envFile";

const props = defineProps<{ field: EnvField; problem?: string }>();
const value = defineModel<string>({ required: true });

// don't complain while someone is still typing
const left = shallowRef(false);
const error = computed(() => (left.value ? props.problem : undefined));

const id = computed(() => `env-${props.field.key}`);
const describedBy = computed(
  () =>
    [props.field.help && `${id.value}-help`, error.value && `${id.value}-error`]
      .filter(Boolean)
      .join(" ") || undefined,
);
const input = computed(() => ({
  id: id.value,
  placeholder: props.field.example ?? props.field.default,
  required: props.field.required,
  "aria-invalid": !!error.value,
  "aria-describedby": describedBy.value,
  autocomplete: "off",
  autocapitalize: "off",
  spellcheck: false,
}));

defineExpose({ showProblem: () => (left.value = true) });
</script>

<template>
  <div class="field" :class="{ switch: field.type === 'switch' }">
    <input
      v-if="field.type === 'switch'"
      :id="id"
      type="checkbox"
      :checked="value === 'true'"
      :aria-describedby="describedBy"
      @change="value = String(($event.target as HTMLInputElement).checked)"
    />
    <label :for="id">{{ field.label }}</label>
    <a v-if="field.link" :href="field.link.href" target="_blank"
      >{{ field.link.text
      }}<span class="visually-hidden">
        ({{ field.label }}, opens in a new tab)</span
      ></a
    >
    <p v-if="field.help" :id="`${id}-help`" class="help">{{ field.help }}</p>
    <textarea
      v-if="field.type === 'tokens'"
      v-model="value"
      v-bind="input"
      rows="3"
      @blur="left = true"
    ></textarea>
    <input
      v-else-if="field.type !== 'switch'"
      v-model="value"
      v-bind="input"
      type="text"
      @blur="left = value !== '' || left"
    />
    <p v-if="error" :id="`${id}-error`" class="error">{{ error }}</p>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.25rem 1rem;
  align-items: baseline;
}

.switch {
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.75rem;
}

label {
  font-weight: 700;
}

a {
  font-size: 0.9375rem;
}

.help,
.error {
  grid-column: 1 / -1;
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.4;
}

.help {
  color: var(--vp-c-text-2);
}

.switch .help {
  grid-column: 2;
}

.error {
  font-weight: 600;
  color: var(--fsb-danger);
}

input[type="text"],
textarea {
  grid-column: 1 / -1;
  width: 100%;
  min-height: 2.75rem;
  margin-top: 0.25rem;
  padding: 0.625rem 0.875rem;
  /* smaller text makes iPhones zoom in */
  font: 1rem/1.4 var(--vp-font-family-mono);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-text-3);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
}

textarea {
  resize: vertical;
}

::placeholder {
  color: var(--vp-c-text-3);
  opacity: 1;
}

.field [aria-invalid="true"] {
  border-color: var(--fsb-danger);
}

/* VitePress turns this off for text fields */
input:focus-visible,
textarea:focus-visible {
  outline: 3px solid var(--fsb-link);
  outline-offset: 2px;
}

input[type="checkbox"] {
  width: 1.25rem;
  height: 1.25rem;
  align-self: center;
  accent-color: var(--vp-c-text-1);
}
</style>
