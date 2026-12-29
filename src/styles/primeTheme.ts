import { definePreset } from "@primeuix/themes";
import Aura from "@primeuix/themes/aura";

export const preset = definePreset(Aura, {
  semantic: {
    primary: {
      50: "#effcf6",
      100: "#dff6eb",
      200: "#9ee8c7",
      300: "#65d8a4",
      400: "#42b883",
      500: "#08764f",
      600: "#056141",
      700: "#075137",
      800: "#09422e",
      900: "#0b3428",
      950: "#062319",
    },
    formField: {
      borderRadius: "var(--radius)",
      paddingX: "0.875rem",
      paddingY: "0.625rem",
    },
    colorScheme: {
      dark: {
        surface: {
          0: "#ffffff",
          50: "#f9fbfc",
          100: "#edf3f8",
          200: "#cbd6e2",
          300: "#acbccd",
          400: "#9faebf",
          500: "#708297",
          600: "#405266",
          700: "#303f50",
          800: "#202c39",
          900: "#151e28",
          950: "#0e141b",
        },
        primary: { activeColor: "{primary.200}" },
      },
    },
  },
});
