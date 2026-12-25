// https://vitepress.dev/guide/custom-theme
import { h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import GitHubSnippet from "./components/GitHubSnippet.vue";
import HomePage from "./components/HomePage.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-features-after": () => h(HomePage),
    }),
  enhanceApp({ app }) {
    app.component("GitHubSnippet", GitHubSnippet);
  },
} satisfies Theme;
