import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderHook } from "@testing-library/react";
import { axe } from "jest-axe";
import * as React from "react";
import renderer from "react-test-renderer";

import Button from "../Button/Button";
import Heading from "../Heading/Heading";
import { ModalTrigger, useModal } from "./Modal";

// Test helpers
const openAndVerify = async (
  user: ReturnType<typeof userEvent.setup>,
  buttonText?: string
) => {
  await user.click(screen.getByText("Open Modal"));
  isOpen(buttonText);
};

const closeAndVerify = async (
  user: ReturnType<typeof userEvent.setup>,
  buttonText?: string
) => {
  await user.click(screen.getByText(buttonText ?? "Modal Close/Cancel Button"));
  await waitFor(() => isClosed(buttonText));
};

const isOpen = (buttonText?: string) => {
  expect(
    screen.getByText(buttonText ?? "Modal Close/Cancel Button")
  ).toBeInTheDocument();
  expect(screen.getByText("Modal Heading Text")).toBeInTheDocument();
};

const isClosed = (buttonText?: string) => {
  expect(
    screen.queryByText(buttonText ?? "Modal Close/Cancel Button")
  ).not.toBeInTheDocument();
  expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();
};

describe("Modal Accessibility", () => {
  it("passes axe accessibility for ModalTrigger", async () => {
    const { container } = render(
      <ModalTrigger
        buttonText="Button Text"
        modalProps={{
          variant: "default",
          bodyContent: "body text",
          closeButtonLabel: "Close Button",
          headingText: "Modal Heading Text",
          onClose: () => {
            console.log("custom close");
          },
        }}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe accessibility for useModal", async () => {
    const { result } = renderHook(() => useModal());
    const { onClose, onOpen, Modal } = result.current;
    const modalProps = {
      type: "default",
      bodyContent: (
        <>
          <Button id="custom-close" onClick={onClose}>
            Go back
          </Button>
          <p>This is the body content.</p>
          <Button variant="noBrand" id="custom-close2" onClick={onClose}>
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
    };
    const { container } = render(
      <>
        <Button id="1" onClick={onOpen} variant="noBrand">
          Open Modal
        </Button>
        <Modal {...modalProps} />
      </>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("ModalTrigger", () => {
  const ModalDefaultTrigger = ({
    buttonRef,
    onClose,
    onCancel,
    headingText = "Modal Heading Text",
  }: {
    buttonRef?: React.RefObject<HTMLButtonElement>;
    variant?: "default" | "confirmation";
    onClose?: () => void;
    onCancel?: () => void;
    headingText?: string | React.ReactElement;
  }) => (
    <ModalTrigger
      buttonText="Open Modal"
      modalProps={{
        variant: "default",
        bodyContent: "body text",
        closeButtonLabel: "Close Button",
        headingText,
        onClose,
        onCancel,
      }}
      ref={buttonRef}
    />
  );

  const ModalConfirmationTrigger = ({
    onCancel,
    onClose,
    onConfirm,
  }: {
    onCancel?: () => void;
    onClose?: () => void;
    onConfirm?: () => void;
  }) => (
    <ModalTrigger
      buttonText="Open Modal"
      modalProps={{
        variant: "confirmation",
        bodyContent: "body text",
        closeButtonLabel: "Cancel Button",
        confirmButtonLabel: "Confirm Button",
        headingText: "Modal Heading Text",
        onCancel,
        onClose,
        onConfirm,
      }}
    />
  );

  // @TODO: Chakra doesn't seem to propagate the data-testid
  // for their Modal component.
  // it("should not render an id if none is passed", () => {
  //   render(modalTrigger());
  //   userEvent.click(screen.getByText("Button Text"));

  //   expect(screen.getByTestId("ds-modal")).not.toHaveAttribute("id");
  // });

  it("renders content when it is opened", async () => {
    const user = userEvent.setup();
    render(<ModalDefaultTrigger />);
    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    isClosed("Close Button");

    await openAndVerify(user, "Close Button");
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });

  it("renders default heading with expected size", async () => {
    const user = userEvent.setup();
    render(<ModalDefaultTrigger />);

    await openAndVerify(user, "Close Button");

    expect(screen.getByRole("heading", { level: 2 })).toHaveStyle(
      //var(--nypl-fontSizes-mobile-heading-heading4) = 1.5em
      "font-size: 1.5em"
    );
  });

  it("renders a custom heading", async () => {
    const user = userEvent.setup();
    render(
      <ModalDefaultTrigger
        headingText={<Heading level="h3">Modal Heading Text</Heading>}
      />
    );

    await openAndVerify(user, "Close Button");
    // Check for custom heading level
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Modal Heading Text"
    );
  });

  it("passes a ref to the inner button element", () => {
    const ref = React.createRef<HTMLButtonElement>();
    const { container } = render(<ModalDefaultTrigger buttonRef={ref} />);

    expect(container.querySelector("button")).toBe(ref.current);
  });

  it("passes custom onClose and onCancel callbacks", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    const onCancel = jest.fn();
    render(<ModalDefaultTrigger onClose={onClose} onCancel={onCancel} />);

    isClosed("Close Button");

    await openAndVerify(user, "Close Button");
    // Close button triggers onCancel
    // await user.click(screen.getByText("Close Button"));
    await closeAndVerify(user, "Close Button");
    expect(onCancel).toHaveBeenCalledTimes(1);

    await openAndVerify(user, "Close Button");
    // "X" button triggers onClose
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders the confirmation variant", async () => {
    const user = userEvent.setup();
    render(<ModalConfirmationTrigger />);

    let cancelButton = screen.queryByText("Cancel Button");
    expect(cancelButton).not.toBeInTheDocument();
    let confirmButton = screen.queryByText("Confirm Button");
    expect(confirmButton).not.toBeInTheDocument();

    await openAndVerify(user, "Cancel Button");

    cancelButton = screen.queryByText("Cancel Button");
    expect(cancelButton).toBeInTheDocument();
    confirmButton = screen.queryByText("Confirm Button");
    expect(confirmButton).toBeInTheDocument();
  });

  it("passes custom onClose and onCancel callbacks to the confirmation variant", async () => {
    const user = userEvent.setup();
    const onClose = jest.fn();
    const onCancel = jest.fn();
    render(<ModalConfirmationTrigger onClose={onClose} onCancel={onCancel} />);

    await openAndVerify(user, "Cancel Button");

    // Calls onCancel when the cancel button is clicked
    await closeAndVerify(user, "Cancel Button");
    expect(onCancel).toHaveBeenCalledTimes(1);

    await openAndVerify(user, "Cancel Button");

    // Calls onClose when the "X" button is clicked
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("renders the UI snapshot correctly", () => {
    const basic = renderer.create(<ModalDefaultTrigger />).toJSON();

    expect(basic).toMatchSnapshot();
  });
});

describe("useModal", () => {
  const UseModalComponent = ({
    variant = "default",
    onClose,
    onCancel,
    bodyContent,
  }: {
    variant?: "default" | "confirmation";
    onClose?: () => void;
    onCancel?: () => void;
    bodyContent?: React.ReactNode;
  }) => {
    const { onOpen, onClose: modalOnClose, Modal } = useModal();
    // Logic for handling optional props onClose and onCancel
    const handleClose = onClose
      ? () => {
          onClose?.();
          modalOnClose();
        }
      : variant === "default"
        ? () => modalOnClose()
        : undefined;
    const handleCancel = onCancel
      ? () => {
          onCancel?.();
          modalOnClose();
        }
      : variant === "confirmation"
        ? () => modalOnClose()
        : undefined;

    return (
      <>
        <Button id="1" onClick={onOpen} variant="noBrand">
          Open Modal
        </Button>
        <Modal
          variant={variant}
          bodyContent={bodyContent}
          closeButtonLabel="Modal Close/Cancel Button"
          headingText="Modal Heading Text"
          onCancel={handleCancel}
          onClose={handleClose}
        />
      </>
    );
  };

  // @TODO: Chakra doesn't seem to propagate the data-testid
  // for their Modal component.
  // it("should not render an id if none is passed", () => {
  //   render(useModalComponent);
  //   await userEvent.click(screen.getByText("Open Modal"));

  //   expect(screen.getByTestId("ds-modal")).not.toHaveAttribute("id");
  // });

  it("renders Modal with open and close functionality", async () => {
    const user = userEvent.setup();

    render(<UseModalComponent />);

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);

    await closeAndVerify(user);
  });

  it("renders Modal with custom body content if passed", async () => {
    const user = userEvent.setup();
    const bodyContent = (
      <>
        <p>This is the body content.</p>
        <Button id="custom-close2" onClick={jest.fn()}>
          This is a custom Modal Close/Cancel Button.
        </Button>
      </>
    );

    render(<UseModalComponent bodyContent={bodyContent} />);

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("This is the body content.")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);
    expect(screen.getByText("This is the body content.")).toBeInTheDocument();
    expect(
      screen.getByText("This is a custom Modal Close/Cancel Button.")
    ).toBeInTheDocument();

    await closeAndVerify(user);
  });

  it("renders default Modal with custom onClose function when passed", async () => {
    const user = userEvent.setup();
    const customOnClose = jest.fn();
    render(<UseModalComponent onClose={customOnClose} />);

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);

    // Click Modal Close/Cancel Button
    await closeAndVerify(user);
    expect(customOnClose).toHaveBeenCalled();
  });

  it("renders default Modal with custom onCancel function when passed", async () => {
    const user = userEvent.setup();
    const customOnCancel = jest.fn();
    render(<UseModalComponent onCancel={customOnCancel} />);

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();

    // Click the "X" close button, which does not call onCancel
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(customOnCancel).not.toHaveBeenCalled();
    // Modal is closed.
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);

    // Click Modal close/cancel button, which calls onCancel
    await closeAndVerify(user);
    expect(customOnCancel).toHaveBeenCalled();
  });

  it("renders default Modal with custom onClose and onCancel function when passed", async () => {
    const user = userEvent.setup();
    const customOnClose = jest.fn();
    const customOnCancel = jest.fn();
    render(
      <UseModalComponent onClose={customOnClose} onCancel={customOnCancel} />
    );

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await user.click(openButton);

    expect(screen.getByText("Modal Close/Cancel Button")).toBeInTheDocument();
    expect(screen.getByText("Modal Heading Text")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();

    // Click the "X" close button, which does not call onCancel
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(customOnClose).toHaveBeenCalled();
    expect(customOnCancel).not.toHaveBeenCalled();
    // Modal is closed.
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await user.click(openButton);

    expect(screen.getByText("Modal Close/Cancel Button")).toBeInTheDocument();
    expect(screen.getByText("Modal Heading Text")).toBeInTheDocument();

    // Click Modal close/cancel button, which calls onCancel
    await user.click(screen.getByText("Modal Close/Cancel Button"));
    expect(customOnClose).toHaveBeenCalledTimes(1);
    expect(customOnCancel).toHaveBeenCalled();
    // Modal is closed.
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();
  });

  it("renders confirmation Modal with custom onCancel function when passed", async () => {
    const user = userEvent.setup();
    const customOnCancel = jest.fn();
    render(<UseModalComponent onCancel={customOnCancel} />);

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);
    // Click Modal Close/Cancel Button
    await closeAndVerify(user);
    expect(customOnCancel).toHaveBeenCalled();

    await openAndVerify(user);

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();
    // "X" button does not call onCancel
    expect(customOnCancel).toHaveBeenCalledTimes(1);
  });

  it("renders confirmation Modal with custom onClose and onCancel function when passed", async () => {
    const user = userEvent.setup();
    const customOnClose = jest.fn();
    render(
      <UseModalComponent variant="confirmation" onClose={customOnClose} />
    );

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);
    // Button calls onCancel
    await closeAndVerify(user);
    expect(customOnClose).not.toHaveBeenCalled();

    await openAndVerify(user);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();

    // "X" button calls custom onClose
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();
    expect(customOnClose).toHaveBeenCalled();
  });

  it("renders confirmation Modal with custom onClose function when passed", async () => {
    const user = userEvent.setup();
    const customOnClose = jest.fn();
    const customOnCancel = jest.fn();
    render(
      <UseModalComponent
        variant="confirmation"
        onClose={customOnClose}
        onCancel={customOnCancel}
      />
    );

    const openButton = screen.getByText("Open Modal");

    expect(openButton).toBeInTheDocument();
    expect(
      screen.queryByText("Modal Close/Cancel Button")
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    await openAndVerify(user);
    // Button calls onCancel
    await closeAndVerify(user);
    expect(customOnClose).not.toHaveBeenCalled();
    expect(customOnCancel).toHaveBeenCalledTimes(1);

    await openAndVerify(user);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();

    // "X" button calls custom onClose
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByText("Modal Heading Text")).not.toBeInTheDocument();

    expect(customOnClose).toHaveBeenCalled();
    expect(customOnCancel).toHaveBeenCalledTimes(1);
  });

  it("renders the UI snapshot correctly", () => {
    const basic = renderer.create(<UseModalComponent />).toJSON();

    expect(basic).toMatchSnapshot();
  });
});
