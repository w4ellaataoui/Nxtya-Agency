import { menuAnatomy } from "@chakra-ui/anatomy";
import { createMultiStyleConfigHelpers, defineStyle } from "@chakra-ui/react";

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(menuAnatomy.keys);

// define the base component styles
const baseStyle = definePartsStyle({
  // define the part you're going to style
  button: {
    // px: "4",
  },
  list: {
    // this will style the MenuList component
    width: "215px",
    py: "4",
    borderRadius: "md",
    border: "none",
    boxShadow:
      "0 20px 32px -8px rgb(17 16 19 / 15%), 0 0 1px rgb(17 16 19 / 5%)",
  },
  item: {
    // this will style the MenuItem and MenuItemOption components

    py: "2",
    transitionDuration: "var(--chakra-transition-duration-slow)",
    _hover: {
      color: "pink.200",
      bg: "rgba(150, 144, 162, 0.06)",
    },
    _focus: {
      bg: "none",
    },
  },

  divider: {
    // this will style the MenuDivider component
    my: "4",
    borderColor: "white",
    borderBottom: "2px dotted",
  },
});
// export the base styles in the component theme
export const menuTheme = defineMultiStyleConfig({ baseStyle });
