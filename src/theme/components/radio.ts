import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";
import { defineStyleConfig } from "@chakra-ui/react";
import {
  activeFocus,
  checkboxRadioLabelStyles,
  screenreaderOnly,
} from "./global";

// This function creates a set of function that helps us
// create multipart component styles.
const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers([
    "label",
    "control",
    "container",
    "helperErrorText",
    "hiddenLabel",
  ]);

// Style object for the Radio's "control" or visual icon.
const baseStyle = {
  control: {
    verticalAlign: "middle",
    transitionProperty: "box-shadow",
    transitionDuration: "normal",
    border: "2px solid",
    borderRadius: "v5.round",
    borderColor: "v5.radio.border.default",
    backgroundColor: "v5.radio.bg.default",
    outline: "none",
    _checked: {
      bg: "v5.radio.bg.selected.default",
      borderColor: "v5.radio.border.selected",
      _disabled: {
        bg: "v5.radio.bg.selected.disabled",
        borderColor: "v5.radio.border.disabled",
        _before: {
          bg: "v5.radio.icon.disabled",
        },
      },
      _invalid: {
        bg: "v5.radio.bg.selected.error",
        borderColor: "v5.radio.border.error",
        _hover: {
          bg: "v5.radio.bg.selected.error",
          borderColor: "v5.radio.border.error",
        },
        _before: {
          bg: "v5.radio.icon.error",
          borderColor: "v5.radio.border.error",
        },
      },
      _hover: {
        bg: "v5.radio.bg.selected.default",
        borderColor: "v5.radio.border.selected",
      },
      _before: {
        content: `""`,
        display: "block",
        w: "8px",
        h: "8px",
        borderRadius: "v5.round",
        bg: "v5.radio.icon.default",
      },
    },
    _disabled: {
      borderColor: "v5.radio.border.disabled",
      bg: "v5.radio.bg.disabled",
    },
    _focus: {
      ...activeFocus,
      boxShadow: "outline",
    },
    _invalid: {
      borderColor: "v5.radio.border.error",
      bg: "v5.radio.bg.error",
    },
  },
};

const radioBaseStyle = definePartsStyle({
  // Chakra-inserted elements in the Chakra Radio component
  control: baseStyle.control,
  // `RadioGroup`'s `isFullWidth` isn't wired through yet, so preserve the
  // existing always-full-width behavior for now.
  label: checkboxRadioLabelStyles(true),
  container: {},
  helperErrorText: {
    // calc(16px + var(--density-condensed))
    marginStart: "24px",
  },
  hiddenLabel: screenreaderOnly(),
});

// Sticking to "md" for the default size.
const sizes = {
  md: {
    control: {
      w: "v5.radio",
      h: "v5.radio",
    },
    label: { fontSize: "v5.body" },
  },
};

const Radio = defineMultiStyleConfig({
  baseStyle: radioBaseStyle,
  sizes,
  // Default values
  defaultProps: {
    size: "md",
  },
});

// Target the Radio's ComponentWrapper parent to be able to
// style the hover styles when the label is hovered.
export const RadioWrapper = defineStyleConfig({
  baseStyle: {
    label: {
      _hover: {
        span: {
          _first: {
            borderColor: "v5.radio.border.hover",
            _checked: {
              borderColor: "v5.radio.border.selected",
            },
            _indeterminate: {
              borderColor: "v5.radio.border.selected",
            },
            _disabled: {
              borderColor: "v5.radio.border.disabled",
            },
            _invalid: {
              borderColor: "v5.radio.border.error",
            },
          },
        },
      },
    },
  },
});

export default Radio;
