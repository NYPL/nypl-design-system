import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import * as React from "react";
import renderer from "react-test-renderer";

import Fieldset from "./Fieldset";

describe("Fieldset Accessibility", () => {
  it("passes axe accessibility", async () => {
    const { container } = render(
      <Fieldset id="fieldset" legendText="Legend Text">
        <p>Some other fields</p>
      </Fieldset>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe accessibility with no id", async () => {
    const { container } = render(
      <Fieldset legendText="Legend Text">
        <p>Some other fields</p>
      </Fieldset>
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("passes axe accessibility with the legend hidden", async () => {
    const { container } = render(
      <Fieldset id="fieldset" legendText="Legend Text" isLegendHidden>
        <p>Some other fields</p>
      </Fieldset>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("Fieldset", () => {
  it("should not render an id if none is passed", () => {
    render(
      <Fieldset legendText="Legend Text">
        <p>Some other fields</p>
      </Fieldset>
    );

    const container = screen.getByTestId("ds-fieldset");
    expect(container).not.toHaveAttribute("id");
  });

  it("renders text in a legend and fieldset along with its children", () => {
    render(
      <Fieldset id="fieldset" legendText="Legend Text">
        <p>Some other fields</p>
      </Fieldset>
    );

    expect(screen.getByRole("group")).toBeInTheDocument();
    // `legend` has no HTML role
    expect(screen.getByText(/Legend Text/i)).toBeInTheDocument();
    expect(screen.getByText("Some other fields")).toBeInTheDocument();
  });

  it("renders '(required)' text in the legend when `isRequired` is true", () => {
    render(
      <Fieldset id="fieldset" legendText="Legend Text" isRequired>
        <p>Some other fields</p>
      </Fieldset>
    );

    expect(screen.getByText(/required/i)).toBeInTheDocument();
  });

  it("can hide the '(required)' text in the legend but still show the main text", () => {
    const { rerender } = render(
      <Fieldset id="fieldset" legendText="Legend Text" isRequired>
        <p>Some other fields</p>
      </Fieldset>
    );

    expect(screen.getByText(/required/i)).toBeInTheDocument();

    rerender(
      <Fieldset
        id="fieldset"
        isRequired
        legendText="Legend Text"
        showRequiredLabel={false}
      >
        <p>Some other fields</p>
      </Fieldset>
    );

    expect(screen.getByText(/Legend Text/i)).toBeInTheDocument();
    expect(screen.queryByText(/required/i)).not.toBeInTheDocument();
  });

  it("renders the UI snapshot correctly", () => {
    const basic = renderer
      .create(
        <Fieldset id="fieldset" legendText="Legend Text">
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();
    const required = renderer
      .create(
        <Fieldset id="fieldset" legendText="Legend Text" isRequired>
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();
    const hiddenHelperText = renderer
      .create(
        <Fieldset
          id="fieldset"
          legendText="Legend Text"
          isRequired
          showRequiredLabel={false}
        >
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();
    const hiddenLegend = renderer
      .create(
        <Fieldset id="fieldset" legendText="Legend Text" isLegendHidden>
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();
    const withChakraProps = renderer
      .create(
        <Fieldset
          id="withChakraProps"
          legendText="Legend Text"
          p="20px"
          color="ui.error.primary"
        >
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();
    const withOtherProps = renderer
      .create(
        <Fieldset
          id="withOtherProps"
          legendText="Legend Text"
          data-testid="props"
        >
          <p>Some other fields</p>
        </Fieldset>
      )
      .toJSON();

    expect(basic).toMatchSnapshot();
    expect(required).toMatchSnapshot();
    expect(hiddenHelperText).toMatchSnapshot();
    expect(hiddenLegend).toMatchSnapshot();
    expect(withChakraProps).toMatchSnapshot();
    expect(withOtherProps).toMatchSnapshot();
  });

  it("passes a ref to the fieldset element", () => {
    const ref = React.createRef<HTMLDivElement & HTMLFieldSetElement>();
    const { container } = render(
      <Fieldset id="ref" legendText="Legend Text" ref={ref}>
        <p>Some other fields</p>
      </Fieldset>
    );

    expect(container.querySelector("fieldset")).toBe(ref.current);
  });
});
