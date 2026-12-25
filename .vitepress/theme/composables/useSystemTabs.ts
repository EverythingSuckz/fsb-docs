import { onMounted, onUnmounted } from "vue";
import { onContentUpdated } from "vitepress";

const SAVED = "fsb-system-tab";
const SYSTEMS = ["Linux/macOS/Termux", "Windows"];

/** Opens the tabs for the visitor's system, and all of them after a choice. */
export function useSystemTabs() {
  let system = "";

  function show(group: Element) {
    const labels = Array.from(group.querySelectorAll(".tabs label"));
    const index = labels.findIndex((l) => l.textContent?.trim() === system);
    const input = group.querySelectorAll("input")[index];
    if (!input) return;
    input.checked = true;
    Array.from(group.querySelector(".blocks")?.children ?? []).forEach(
      (block, i) => block.classList.toggle("active", i === index),
    );
  }

  const showAll = () =>
    document.querySelectorAll(".vp-code-group").forEach(show);

  function choose(event: Event) {
    const input = event.target as HTMLElement;
    const group = input.closest?.(".vp-code-group");
    const label = group?.querySelector(`label[for="${input.id}"]`);
    const choice = label?.textContent?.trim() ?? "";
    if (!group || !SYSTEMS.includes(choice)) return;
    system = choice;
    localStorage.setItem(SAVED, choice);
    // tabs above can change height, keep this one in place
    const before = group.getBoundingClientRect().top;
    showAll();
    window.scrollBy({
      top: group.getBoundingClientRect().top - before,
      behavior: "instant",
    });
  }

  onMounted(() => {
    system =
      localStorage.getItem(SAVED) ??
      SYSTEMS[navigator.userAgent.includes("Windows") ? 1 : 0]!;
    document.addEventListener("change", choose);
    showAll();
  });
  onUnmounted(() => document.removeEventListener("change", choose));
  onContentUpdated(() => system && showAll());
}
