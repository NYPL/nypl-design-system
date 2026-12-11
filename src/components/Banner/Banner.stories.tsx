import { VStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, expect, userEvent, screen } from "storybook/test";

import Banner from "./Banner";

import Button from "../Button/Button";
import ButtonGroup from "../ButtonGroup/ButtonGroup";
import Heading from "../Heading/Heading";
import Icon from "../Icons/Icon";
import Link from "../Link/Link";
import Table from "../Table/Table";
import Text from "../Text/Text";
import {
  bgColorsArray,
  highlightColorsArray,
  messageVariantsArray,
} from "../../theme/sharedTypes";

const meta: Meta<typeof Banner> = {
  title: "Components/Feedback/Banner",
  component: Banner,
  argTypes: {
    backgroundColor: {
      control: { type: "select" },
      options: bgColorsArray,
    },
    content: { control: false },
    heading: { control: false },
    highlightColor: {
      control: { type: "select" },
      options: highlightColorsArray,
    },
    icon: { control: false },
    isDismissible: { control: { type: "boolean" } },
    onClose: { control: false },
    variant: {
      control: { type: "select" },
      options: messageVariantsArray,
      table: { defaultValue: { summary: "neutral" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Banner>;

/**
 * Main Story for the Banner component. This must contains the `args`
 * and `parameters` properties in this object.
 */
export const WithControls: Story = {
  args: {
    backgroundColor: undefined,
    content: `Cras mattis consectetur purus sit amet fermentum. Maecenas
      faucibus mollis interdum. Morbileo risus, porta ac consectetur ac,
      vestibulum at eros. Cum sociis natoque penatibus et magnis dis parturient
      montes, nascetur ridiculus mus. Vivamus sagittis lacus vel augue laoreet
      rutrum faucibus dolor auctor.`,
    heading: "Heading text",
    highlightColor: undefined,
    icon: undefined,
    isDismissible: true,
    onClose: fn(),
    variant: "neutral",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/qShodlfNCJHb8n03IFyApM/Main?type=design&node-id=86601-97661&mode=design&t=wZy1nqVOOZ4Dzuu2-11",
    },
    jest: ["Banner.test.tsx"],
  },
  play: async ({ args, mount }) => {
    // Mount the component initially
    await mount(<Banner {...args} />);

    const heading = screen.getByText("Heading text");
    expect(heading).toBeInTheDocument();
    const button = screen.getAllByRole("button")[0];
    await userEvent.click(button);
    expect(args.onClose).toBeCalled();
    expect(heading).not.toBeInTheDocument();

    // Re-render the banner after tests complete for manual testing
    await new Promise((resolve) => setTimeout(resolve, 100));
    await mount(<Banner {...args} isDismissible onClose={fn()} />);
  },
};

// The following are additional Banner example Stories.
export const TypeVariants: Story = {
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out: landmark-unique
    a11y: { test: "todo" },
  },
  render: () => (
    <Table
      columnHeaders={["Variant", "Purpose"]}
      tableData={[
        [
          <>
            <Banner
              content={
                <>
                  This is a "neutral" Banner with a heading. Cras mattis
                  consectetur purus sit amet fermentum. Maecenas faucibus mollis
                  interdum. Morbi leo risus, porta ac consectetur ac, vestibulum
                  at eros. Cum sociis natoque penatibus et magnis dis parturient
                  montes, nascetur ridiculus mus. Vivamus sagittis lacus vel
                  augue laoreet rutrum faucibus dolor auctor.{" "}
                  <Link href="#">This is a link</Link>.
                </>
              }
              heading="Neutral Banner"
            />
          </>,
          "Indicates a general, non-critical status update.",
        ],
        [
          <>
            <Banner
              content={`
              This is an "informative" Banner with a heading. Cras mattis consectetur
              purus sit amet fermentum. Maecenas faucibus mollis interdum. Morbi
              leo risus, porta ac consectetur ac, vestibulum at eros. Cum sociis
              natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Vivamus sagittis lacus vel augue laoreet rutrum
              faucibus dolor auctor.
              `}
              heading="Informative Banner"
              variant="informative"
            />
          </>,
          "Communicates helpful information or an important attribute.",
        ],
        [
          <>
            <Banner
              content={`
              This is a "positive" Banner with a heading. Cras mattis consectetur
              purus sit amet fermentum. Maecenas faucibus mollis interdum. Morbi
              leo risus, porta ac consectetur ac, vestibulum at eros. Cum sociis
              natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Vivamus sagittis lacus vel augue laoreet rutrum
              faucibus dolor auctor.
              `}
              heading="Positive Banner"
              variant="positive"
            />
          </>,
          "Indicates a constructive or successful state.",
        ],
        [
          <>
            <Banner
              content={
                <>
                  This is a "negative" Banner with a heading. Cras mattis
                  consectetur purus sit amet fermentum. Maecenas faucibus mollis
                  interdum. Morbi leo risus, porta ac consectetur ac, vestibulum
                  at eros. Cum sociis natoque penatibus et magnis dis parturient
                  montes, nascetur ridiculus mus. Vivamus sagittis lacus vel
                  augue laoreet rutrum faucibus dolor auctor.{" "}
                  <Link href="#">This is a link</Link>.
                </>
              }
              heading="Negative Banner"
              variant="negative"
            />
          </>,
          "Informs users of problems or errors that require potential action to correct.",
        ],
        [
          <>
            <Banner
              content={`
              This is a "warning" Banner with a heading. Cras mattis consectetur
              purus sit amet fermentum. Maecenas faucibus mollis interdum. Morbi
              leo risus, porta ac consectetur ac, vestibulum at eros. Cum sociis
              natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Vivamus sagittis lacus vel augue laoreet rutrum
              faucibus dolor auctor.
              `}
              heading="Warning Banner"
              variant="warning"
            />
          </>,
          "Communicates cautionary or time-sensitive information.",
        ],
        [
          <>
            <Banner
              content={`
              This is a "recommendation" Banner with a heading. Cras mattis consectetur
              purus sit amet fermentum. Maecenas faucibus mollis interdum. Morbi
              leo risus, porta ac consectetur ac, vestibulum at eros. Cum sociis
              natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Vivamus sagittis lacus vel augue laoreet rutrum
              faucibus dolor auctor.
              `}
              heading="Recommendation Banner"
              variant="recommendation"
            />
          </>,
          "Highlights a suggestion that will improve the experience and achieve better results.",
        ],
      ]}
    />
  ),
};

export const BannerHeading: Story = {
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out: heading-order, landmark-unique
    a11y: { test: "todo" },
  },
  render: () => (
    <VStack>
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus. Vivamus sagittis lacus
            vel augue laoreet rutrum faucibus dolor auctor.
          </>
        }
        heading={<Heading level="h3">Custom H3 Heading</Heading>}
      />
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus. Vivamus sagittis lacus
            vel augue laoreet rutrum faucibus dolor auctor.
          </>
        }
        heading={<Heading level="h5">Custom H5 Heading</Heading>}
        variant="positive"
      />
      <Banner
        content={
          <>
            This example has no heading. Cras mattis consectetur purus sit amet
            fermentum. Maecenas faucibus mollis interdum. Morbi leo risus, porta
            ac consectetur ac, vestibulum at eros. Cum sociis natoque penatibus
            et magnis dis parturient montes, nascetur ridiculus mus. Vivamus
            sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
          </>
        }
        variant="warning"
      />
    </VStack>
  ),
};

export const CustomBannerIcon: Story = {
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out: landmark-unique
    a11y: { test: "todo" },
  },
  render: () => (
    <VStack>
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus.
          </>
        }
        heading="Banner with Custom Icon"
        icon={
          <Icon
            name="actionLightbulb"
            title="Banner with custom icon"
            size="large"
            marginTop="xxxs"
          />
        }
        variant="informative"
      />
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus.
          </>
        }
        heading="Banner with Custom Icon"
        icon={
          <Icon
            name="actionLightbulb"
            title="Banner with custom icon"
            size="large"
            marginTop="xxxs"
          />
        }
        variant="positive"
      />
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus.
          </>
        }
        heading="Banner with Custom Icon"
        icon={
          <Icon
            name="alertWarningOutline"
            title="Banner with custom icon"
            size="large"
            marginTop="xxxs"
          />
        }
        variant="negative"
      />
      <Banner
        content={
          <>
            Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
            mollis interdum. Morbi leo risus, porta ac consectetur ac,
            vestibulum at eros. Cum sociis natoque penatibus et magnis dis
            parturient montes, nascetur ridiculus mus.
          </>
        }
        heading="Banner with Custom Icon"
        icon={
          <Icon
            name="check"
            title="Banner with custom icon"
            size="large"
            marginTop="xxxs"
          />
        }
      />
    </VStack>
  ),
};
export const HTMLContent: Story = {
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out: landmark-unique
    a11y: { test: "todo" },
  },
  render: () => (
    <VStack>
      <Banner
        heading="Standard Banner with HTML content"
        content={
          <>
            <Text mb="s">
              Cras mattis consectetur purus sit amet fermentum. Maecenas
              faucibus mollis interdum.
            </Text>
            <Text>
              Morbi leo risus, porta ac consectetur ac, vestibulum at eros.{" "}
              <b>
                Cum sociis natoque penatibus et magnis dis parturient montes,
                nascetur ridiculus mus
              </b>
              . <Link href="#">This is a link</Link>.
            </Text>
          </>
        }
      />
      <Banner
        heading="Standard Banner with Buttons"
        content={
          <>
            <Text mb="s">
              Cras mattis consectetur purus sit amet fermentum. Maecenas
              faucibus mollis interdum.
            </Text>
            <ButtonGroup>
              <Button variant="secondary" id="group-1">
                Button
              </Button>
              <Button id="group-2">Submit</Button>
            </ButtonGroup>
          </>
        }
      />
    </VStack>
  ),
};
export const CustomColors: Story = {
  render: () => (
    <Banner
      backgroundColor="section.research-library.schomburg-05"
      content={`
        Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus
        mollis interdum. Morbi leo risus, porta ac consectetur ac, vestibulum
        at eros. Cum sociis natoque penatibus et magnis dis parturient montes,
        nascetur ridiculus mus.
      `}
      heading="Custom Color Banner"
      highlightColor="brand.primary"
    />
  ),
};
export const Dismissible: Story = {
  render: () => (
    <Banner
      content={
        <>
          This is a dismissible Banner with an X icon. Cras mattis consectetur
          purus sit amet fermentum. Maecenas faucibus mollis interdum. Morbi leo
          risus, porta ac consectetur ac, vestibulum at eros. Cum sociis natoque
          penatibus et magnis dis parturient montes, nascetur ridiculus mus.
        </>
      }
      heading="Dismissible Banner"
      isDismissible
      onClose={() => {
        console.log("custom close");
      }}
      variant="neutral"
    />
  ),
};
export const StringContentWithHTML: Story = {
  parameters: {
    // TODO: Fix these axe violations, then remove this opt-out: link-in-text-block
    a11y: { test: "todo" },
  },
  render: () => (
    <Banner
      content={
        "<p style='margin-bottom: 1rem'>Cras mattis consectetur purus sit amet fermentum. Maecenas faucibus mollis interdum.</p><p>Morbi leo risus, porta ac consectetur ac, vestibulum at eros. <b>Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus</b>. <a href='#'>This is a link</a>.</p>"
      }
      heading="String content with HTML"
      variant="neutral"
    />
  ),
};
