import type { MockedFunction } from "vitest";
import {
  render,
  RenderResult,
  screen,
  fireEvent,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import * as React from "react";
import renderer from "react-test-renderer";

import Button from "./Button";
import Icon from "../Icons/Icon";

vi.mock("../../hooks/useSafeId", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../hooks/useSafeId")>()),
  useSafeId: vi.fn((id) => id || "test-id"),
}));

describe("Button Accessibility", () => {
  it("passes axe accessibility test with no id", async () => {
    const onClick = vi.fn();
    const { container } = render(<Button onClick={onClick}>Submit</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe accessibility test", async () => {
    const onClick = vi.fn();
    const { container } = render(
      <Button id="button" onClick={onClick}>
        Submit
      </Button>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe accessibility test for hidden text", async () => {
    const onClick = vi.fn();
    const { container } = render(
      <Button id="button" onClick={onClick} screenreaderOnlyText="hidden text">
        Submit
      </Button>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Button", () => {
  let onClick: MockedFunction<() => void>;
  let utils: RenderResult;

  beforeEach(() => {
    onClick = vi.fn();
    utils = render(
      <Button id="button" onClick={onClick}>
        Submit
      </Button>
    );
  });

  it("should add an id to the component even if none is passed", () => {
    utils.rerender(<Button onClick={onClick}>Submit</Button>);

    expect(screen.getByTestId("ds-button")).toHaveAttribute("id", "test-id");
  });

  it("calls the onClick", async () => {
    expect(onClick).toHaveBeenCalledTimes(0);
    await userEvent.click(screen.getByText("Submit"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("optionally calls the onClick on mouseDown instead of on click", async () => {
    expect(onClick).toHaveBeenCalledTimes(0);
    utils.rerender(
      <Button id="button5" mouseDown={true}>
        Submit
      </Button>
    );
    await userEvent.click(screen.getByText("Submit"));
    expect(onClick).toHaveBeenCalledTimes(0);
    fireEvent.mouseDown(screen.getByText("Submit"));
    // TODO:
    // expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("should render string children", () => {
    expect(screen.getByText("Submit")).toBeInTheDocument();
  });

  it("should render element children", () => {
    const { container } = render(
      <Button id="button3" onClick={onClick}>
        <em>I'm an em element</em>
      </Button>
    );
    expect(screen.getByText(/an em element/i)).toBeInTheDocument();
    expect(container.querySelector("em")).toBeInTheDocument();
  });

  it("button has proper child svg for the icon only button", () => {
    const onClick = vi.fn();
    const { container } = render(
      <Button id="button" onClick={onClick} type="button">
        <Icon align="left" name="check" size="small" />
      </Button>
    );
    expect(container.querySelector("button svg")).toBeInTheDocument();
  });

  it("passes a ref to the button element", () => {
    const ref = React.createRef<HTMLButtonElement>();
    const { container } = render(
      <Button id="button-ref" onClick={onClick} ref={ref}>
        Ref
      </Button>
    );

    expect(container.querySelector("button")).toBe(ref.current);
  });
});

describe("Button Snapshot", () => {
  it("Renders the UI snapshot correctly", () => {
    const primary = renderer
      .create(
        <Button id="button" onClick={vi.fn()}>
          Primary
        </Button>
      )
      .toJSON();
    const disabled = renderer
      .create(
        <Button id="button" onClick={vi.fn()} isDisabled>
          Disabled
        </Button>
      )
      .toJSON();
    const secondary = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="secondary">
          Seconday
        </Button>
      )
      .toJSON();
    const callout = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="callout">
          Callout
        </Button>
      )
      .toJSON();
    const pill = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="pill">
          Pill
        </Button>
      )
      .toJSON();
    const text = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="text">
          Text
        </Button>
      )
      .toJSON();
    const iconOnly = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="iconOnly">
          <Icon name="arrow" />
        </Button>
      )
      .toJSON();
    const noBrand = renderer
      .create(
        <Button id="button" onClick={vi.fn()} variant="noBrand">
          NoBrand
        </Button>
      )
      .toJSON();
    const withChakraProps = renderer
      .create(
        <Button id="button" onClick={vi.fn()} p="s" color="ui.error.primary" />
      )
      .toJSON();
    const withOtherProps = renderer
      .create(<Button id="button" onClick={vi.fn()} data-testid="testid" />)
      .toJSON();

    expect(primary).toMatchSnapshot();
    expect(disabled).toMatchSnapshot();
    expect(secondary).toMatchSnapshot();
    expect(callout).toMatchSnapshot();
    expect(pill).toMatchSnapshot();
    expect(text).toMatchSnapshot();
    expect(iconOnly).toMatchSnapshot();
    expect(noBrand).toMatchSnapshot();
    expect(withChakraProps).toMatchSnapshot();
    expect(withOtherProps).toMatchSnapshot();
  });
});
