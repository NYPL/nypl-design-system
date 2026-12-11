import type { Meta, StoryObj } from "@storybook/react-vite";

import HelperErrorText from "./HelperErrorText";
import Link from "../Link/Link";
import Text from "../Text/Text";
import TextInput from "../TextInput/TextInput";

const meta: Meta<typeof HelperErrorText> = {
  title: "Components/Content Display/HelperErrorText",
  component: HelperErrorText,
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out so the
    // stories fail on a11y violations like other components.
    // Violations: link-in-text-block
    a11y: { test: "todo" },
  },
  argTypes: {
    text: { control: false },
    isInvalid: {
      table: { defaultValue: { summary: "false" } },
    },
    isRenderedText: {
      table: { defaultValue: { summary: "true" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof HelperErrorText>;

/**
 * Main Story for the HelperErrorText component. This must contain the `args`
 * and `parameters` properties in this object.
 */
export const WithControls: Story = {
  args: {
    isInvalid: false,
    text: "This is the helper text!",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/tR5I1IaS3LlmUrH4lhVDtI/Reservoir-Visual-Design-Library-v2--components?node-id=509-43868&m=dev",
    },
    jest: ["HelperErrorText.test.tsx"],
  },
  render: (args) => (
    <HelperErrorText
      {...args}
      text={args.isInvalid ? "This is the error text :(" : args.text}
    />
  ),
};

// The following are additional HelperErrorText example Stories.
export const TextInputExample: Story = {
  name: "TextInput Example",
  render: () => (
    <TextInput
      helperText="name@email.com"
      id="emailInput-id"
      invalidText="There was a problem. Please include an '@' symbol in your email address."
      isInvalid={true}
      labelText="Email"
      name="emailInput-name"
      placeholder="Your email address"
      value="name2email.com"
    />
  ),
};

export const HTMLChildren: Story = {
  name: "HTML Children",
  render: () => (
    <>
      <HelperErrorText
        mb="xs"
        text={
          <>
            This first example uses an HTML anchor element for{" "}
            <a href="https://nypl.org">a link</a>.
          </>
        }
      />
      <HelperErrorText
        text={
          <Text>
            This second example uses Reservoir Design System (DS) components,
            such as the <Link href="#">`Link`</Link> component, and the `Text`
            component.
          </Text>
        }
      />
    </>
  ),
};

export const InvalidState: Story = {
  name: "Invalid State",
  render: () => <HelperErrorText isInvalid text="This is the error text :(" />,
};
