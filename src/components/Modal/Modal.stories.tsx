import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "../Button/Button";
import ButtonGroup from "../ButtonGroup/ButtonGroup";
import Heading from "../Heading/Heading";
import Link from "../Link/Link";
import Text from "../Text/Text";
import { BaseModalProps, ModalTrigger, useModal, BaseModal } from "./Modal";

const meta: Meta<typeof BaseModal> = {
  title: "Components/Overlays & Switchers/Modal",
  component: BaseModal,
  argTypes: {
    bodyContent: {
      control: { type: "text" },
      description: "The content to display in the modal body.",
    },
    closeButtonLabel: {
      control: { type: "text" },
      description:
        "The label for the close button OR the label for the cancel button.",
    },
    confirmButtonLabel: {
      control: { type: "text" },
      description: "The label for the confirm button.",
    },
    headingText: {
      control: "select",
      options: ["none", "text", "custom Heading element"],
      mapping: {
        none: undefined,
        text: "Modal heading",
        "custom Heading element": <Heading level="h3">Custom Heading</Heading>,
      },
      description:
        "The text to display in the modal heading. By default this will render a `h2` element with size `heading4`. Can be a string or JSX Element.",
    },
    id: { control: false },
    isOpen: {
      control: false,
      description: "Boolean to determine if the modal is open or closed.",
    },
    onClose: {
      control: "select",
      options: ["none", "custom close"],
      mapping: {
        none: undefined,
        "custom close": () => {
          console.log("Custom close");
        },
      },
      table: {
        type: {
          summary: "() => void",
        },
      },
      description:
        "Function to call when the modal is closed. This function will be called on the 'X' button click and depending on the variant, may also be called on the footer close/cancel button. If omitted on the confirmation variant, the onCancel behavior will be used.",
    },
    onConfirm: {
      control: "select",
      options: ["none", "custom confirm"],
      mapping: {
        none: undefined,
        "custom confirm": () => {
          console.log("Custom confirm");
        },
      },
      description:
        "Function to call when the modal action is confirmed. Do not pass this prop with the default variant.",
    },
    onCancel: {
      control: "select",
      options: ["none", "custom cancel"],
      mapping: {
        none: undefined,
        "custom cancel": () => {
          console.log("Custom cancel");
        },
      },
      table: {
        type: {
          summary: "() => void",
        },
      },
      description:
        "Function to call when the modal footer close/cancel button is clicked. Required for the confirmation variant, optional for the default variant. If omitted on the default variant, the onClose behavior will be used.",
    },
    variant: {
      control: { type: "radio" },
      options: ["default", "confirmation"],
      table: {
        defaultValue: { summary: "default" },
      },
      description: "Modal variants: default or confirmation.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BaseModal>;

// Component for rendering the modal with controls via args.
const ControlledModal = (args: BaseModalProps) => {
  const {
    bodyContent,
    closeButtonLabel,
    confirmButtonLabel,
    headingText,
    onClose: argsOnClose,
    onCancel: argsOnCancel,
    onConfirm: argsOnConfirm,
    variant,
  } = args;
  const { onClose, onOpen, Modal } = useModal();
  const modalProps = {
    bodyContent: bodyContent || (
      <>
        <Button id="close-1" onClick={onClose}>
          Go back
        </Button>
        <Text mb="s">This is the body content.</Text>
        <Button id="close-2" onClick={onClose}>
          This is a custom close button.
        </Button>
      </>
    ),
    closeButtonLabel: closeButtonLabel || undefined,
    confirmButtonLabel: confirmButtonLabel || undefined,
    headingText: headingText || "Modal Heading Text",
    onClose: argsOnClose
      ? () => {
          argsOnClose?.();
          onClose();
        }
      : undefined,
    variant: variant || "default",
    onCancel: argsOnCancel
      ? () => {
          argsOnCancel?.();
          onClose();
        }
      : undefined,
    onConfirm:
      variant === "confirmation"
        ? () => {
            argsOnConfirm?.();
            onClose();
          }
        : undefined,
  };

  return (
    <>
      <Button id="open-modal" onClick={onOpen}>
        Open Modal
      </Button>
      <Modal {...modalProps} />
    </>
  );
};

/**
 * Main Story for the Modal component. This must contain the `args`
 * and `parameters` properties in this object.
 */
export const WithControls: Story = {
  args: {
    bodyContent:
      "Modal body text. Et perspiciatis ad nulla vel autem sed. Ad sequi cupiditate veritatis voluptas itaque aspernatur illo nostrum sequi eius soluta consectetur dolorem. Odit eum est officiis et natus doloribus sed in id. Voluptatum sed repellendus delectus voluptas sit omnis aut eius laboriosam corrupti.",
    closeButtonLabel: "Close Modal",
    headingText: "Modal Heading",
    onClose: () => {
      console.log("custom close");
    },
    variant: "default",
  },
  render: (args) => <ControlledModal {...args} />,
  parameters: {
    jest: ["Modal.test.tsx"],
  },
};

// Stories covering different ways to implement the Modal component.

export const ModalTriggerDefault: Story = {
  render: () => (
    <ModalTrigger
      buttonText="Open default modal"
      id="modal-default"
      modalProps={{
        bodyContent: <Text>The action is happening</Text>,
        closeButtonLabel: "Close action",
        onClose: () => {
          console.log("close");
        },
        headingText: "This is an action",
        variant: "default",
      }}
    />
  ),
  name: "ModalTrigger Default",
};

const DefaultWithUseModalCustomOnCancel = () => {
  const { onClose, onOpen, Modal } = useModal();
  const modalProps = {
    bodyContent: (
      <>
        <Text mb="s">This is the body content.</Text>
        <Button id="custom-close" onClick={onClose}>
          This is a custom close button.
        </Button>
      </>
    ),
    closeButtonLabel: "Close Button",
    headingText: "Modal Heading Text",
    onClose: () => {
      console.log("custom close");
      onClose();
    },
    onCancel: () => {
      console.log("custom cancel");
      onClose();
    },
    variant: "default",
  };
  return (
    <>
      <ButtonGroup>
        <Button id="open-modal-1" onClick={onOpen}>
          Open Modal
        </Button>
        <Button variant="secondary" id="open-modal-2" onClick={onOpen}>
          I can open the modal, too
        </Button>
      </ButtonGroup>
      <Modal {...modalProps} />
    </>
  );
};
export const UseModalDefaultWithCustomCancel: Story = {
  render: () => <DefaultWithUseModalCustomOnCancel />,
  name: "useModal Default with custom onCancel",
};

const modalTriggerConfirmationProps: BaseModalProps = {
  bodyContent: <Text>The action is happening</Text>,
  closeButtonLabel: "Cancel action",
  confirmButtonLabel: "Confirm action",
  onCancel: () => {
    console.log("cancel");
  },
  onConfirm: () => {
    console.log("confirm");
  },
  headingText: "This is an action",
  variant: "confirmation",
};
export const ModalTriggerConfirmation: Story = {
  render: () => (
    <ModalTrigger
      buttonText="Open confirmation modal"
      id="modal-confirmation"
      modalProps={modalTriggerConfirmationProps}
    />
  ),
  name: "ModalTrigger Confirmation",
};

const ConfirmationWithUseModalCustomClose = () => {
  const { onClose, onOpen, Modal } = useModal();
  const confirmationModalProps = {
    bodyContent: <Text>This is the body content.</Text>,
    closeButtonLabel: "Cancel Button",
    confirmButtonLabel: "Confirm Button",
    headingText: "useModal with Confirmation Variant",
    onCancel: () => {
      console.log("custom cancel");
      onClose();
    },
    onConfirm: () => {
      console.log("custom confirm");
      onClose();
    },
    onClose: () => {
      console.log("custom close");
      onClose();
    },
    variant: "confirmation",
  };

  return (
    <>
      <ButtonGroup>
        <Button id="button-1" onClick={onOpen}>
          Open Confirmation Modal
        </Button>
        <Button variant="secondary" id="button-2" onClick={onOpen}>
          I can open the modal, too
        </Button>
      </ButtonGroup>
      <Modal {...confirmationModalProps} />
    </>
  );
};
export const UseModalConfirmationWithCustomClose: Story = {
  render: () => <ConfirmationWithUseModalCustomClose />,
  name: "useModal Confirmation with custom onClose",
};

// The following are additional Modal example Stories.

const defaultHeadingModalProps: BaseModalProps = {
  bodyContent: (
    <Text>
      The heading of this modal is level "h2" and size "heading4", since the
      heading passed is a string.
    </Text>
  ),
  closeButtonLabel: "Close Button",
  headingText: "Default Heading",
  variant: "default",
};

export const DefaultHeading: Story = {
  render: () => (
    <ModalTrigger
      buttonText="Button Text"
      id="modal-default-heading"
      modalProps={defaultHeadingModalProps}
    />
  ),
};

const scrollModalProps: BaseModalProps = {
  variant: "default",
  bodyContent: (
    <>
      <Heading mb="s" text="Content Title" />
      <Text mb="s">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Pellentesque massa
        placerat duis ultricies lacus sed turpis tincidunt.{" "}
        <Link href="http://nypl.org">Porttitor eget dolor</Link> morbi non arcu
        risus quis varius. Faucibus in ornare quam viverra orci sagittis.
      </Text>
      <Text mb="s">
        Nisl vel pretium lectus quam id leo in. Etiam dignissim diam quis enim
        lobortis scelerisque fermentum. Diam maecenas sed enim ut sem viverra.
        Diam quam nulla porttitor massa id neque. Sed faucibus turpis in eu mi.
      </Text>
      <Text mb="s">
        Ornare lectus sit amet est placerat in. Quis blandit turpis cursus in.
        Aliquam ut porttitor leo a diam sollicitudin tempor id eu. Pellentesque
        eu tincidunt tortor aliquam nulla facilisi cras fermentum. Porttitor leo
        a diam sollicitudin tempor id eu nisl nunc. Feugiat nisl pretium fusce
        id velit ut tortor. Porttitor leo a diam sollicitudin tempor id eu nisl
        nunc.
      </Text>
      <Text mb="s">
        Mauris nunc congue nisi vitae suscipit tellus mauris a diam. Purus
        gravida quis blandit turpis cursus in hac. Morbi tempus iaculis urna id
        volutpat. Lectus nulla at volutpat diam ut venenatis. Donec ac odio
        tempor orci dapibus ultrices in iaculis. Dui vivamus arcu felis bibendum
        ut tristique. Cras semper auctor neque vitae tempus quam pellentesque.
        Placerat orci nulla pellentesque dignissim enim sit amet. Feugiat
        pretium nibh ipsum consequat. Placerat orci nulla pellentesque
        dignissim. Suspendisse faucibus interdum posuere lorem. Nullam non nisi
        est sit. Turpis egestas integer eget aliquet nibh praesent. Tortor at
        risus 'viverra adipiscing at. Eu augue ut lectus arcu bibendum at varius
        vel' pharetra.
      </Text>
      <Heading mb="s" text="Another Title" />
      <Text mb="s">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Pellentesque massa
        placerat duis ultricies lacus sed turpis tincidunt.{" "}
        <Link href="http://nypl.org">Porttitor eget dolor</Link> morbi non arcu
        risus quis varius. Faucibus in ornare quam viverra orci sagittis.
      </Text>
      <Text mb="s">
        Nisl vel pretium lectus quam id leo in. Etiam dignissim diam quis enim
        lobortis scelerisque fermentum. Diam maecenas sed enim ut sem viverra.
        Diam quam nulla porttitor massa id neque. Sed faucibus turpis in eu mi.
      </Text>
      <Text mb="s">
        Ornare lectus sit amet est placerat in. Quis blandit turpis cursus in.
        Aliquam ut porttitor leo a diam sollicitudin tempor id eu. Pellentesque
        eu tincidunt tortor aliquam nulla facilisi cras fermentum. Porttitor leo
        a diam sollicitudin tempor id eu nisl nunc. Feugiat nisl pretium fusce
        id velit ut tortor. Porttitor leo a diam sollicitudin tempor id eu nisl
        nunc.
      </Text>
      <Text>
        Mauris nunc congue nisi vitae suscipit tellus mauris a diam. Purus
        gravida quis blandit turpis cursus in hac. Morbi tempus iaculis urna id
        volutpat. Lectus nulla at volutpat diam ut venenatis. Donec ac odio
        tempor orci dapibus ultrices in iaculis. Dui vivamus arcu felis bibendum
        ut tristique. Cras semper auctor neque vitae tempus quam pellentesque.
        Placerat orci nulla pellentesque dignissim enim sit amet. Feugiat
        pretium nibh ipsum consequat. Placerat orci nulla pellentesque
        dignissim. Suspendisse faucibus interdum posuere lorem. Nullam non nisi
        est sit. Turpis egestas integer eget aliquet nibh praesent. Tortor at
        risus 'viverra adipiscing at. Eu augue ut lectus arcu bibendum at varius
        vel' pharetra.
      </Text>
    </>
  ),
  closeButtonLabel: "Close Button",
  headingText: "Modal Heading Text",
};
export const ContentWindowScrolling: Story = {
  render: () => (
    <ModalTrigger
      buttonText="Button Text"
      id="modal-scrolling"
      modalProps={scrollModalProps}
    />
  ),
};
