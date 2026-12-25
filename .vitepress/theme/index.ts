// https://vitepress.dev/guide/custom-theme
import { defineComponent, h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import HomePage from "./components/HomePage.vue";
import { useSystemTabs } from "./composables/useSystemTabs";
import "./style.css";

const Layout = defineComponent(() => {
  useSystemTabs();
  return () =>
    h(DefaultTheme.Layout, null, {
      "home-features-after": () => h(HomePage),
    });
});

export default { extends: DefaultTheme, Layout } satisfies Theme;
