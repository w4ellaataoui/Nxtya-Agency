export const toggleTheme = (toggleColorMode: Function) => {
  document.documentElement.classList.add("theming");
  document.documentElement.addEventListener(
    "transitionend",
    () => {
      if (document.documentElement) {
        document.documentElement.classList.remove("theming");
      }
    },
    { once: true }
  );
  toggleColorMode();
};
