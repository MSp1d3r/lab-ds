import type { Preview } from "@storybook/react-vite";
import { themes } from "storybook/theming";
import "../src/styles/global.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    docs: { theme: themes.dark },
  },
};

export default preview;
