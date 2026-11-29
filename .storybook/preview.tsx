import type { Preview } from '@storybook/nextjs-vite'
import "../src/app/globals.css";
import { fontVariables } from "../src/app/fonts";

// Storybook не бачить layout, тому класи шрифтів вішаємо на <html> тут (і для історій, і для docs).
if (typeof document !== "undefined") {
  document.documentElement.classList.add(...fontVariables.flatMap((c) => c.split(" ")));
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
};

export default preview;