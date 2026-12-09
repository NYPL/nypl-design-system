import { render, screen } from "@testing-library/react";
import { axe } from "vitest-axe";
import renderer from "react-test-renderer";

import MultiSelectGroup from "./MultiSelectGroup";
import MultiSelect from "../MultiSelect/MultiSelect";

vi.mock("../../hooks/useSafeId", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../hooks/useSafeId")>()),
  useSafeId: vi.fn((id) => id || "test-id"),
}));

const multiSelectItems = [
  {
    id: "colors",
    name: "Colors",
    items: [
      { id: "red", name: "Red" },
      { id: "blue", name: "Blue" },
      { id: "yellow", name: "Yellow" },
    ],
  },
  {
    id: "pets",
    name: "Pets",
    items: [
      { id: "cat", name: "Cat" },
      {
        id: "dog",
        name: "Dog",
        children: [
          { id: "corgy", name: "Corgy" },
          { id: "german-sheperd", name: "German Sheperd" },
          { id: "afghan-hound", name: "Afghan Hound" },
        ],
      },
      { id: "rat", name: "Rat" },
    ],
  },
  {
    id: "tools",
    name: "Tools",
    items: [
      { id: "hammer", name: "Hammer" },
      {
        id: "skrewdriver",
        name: "Skrewdriver",
        children: [
          { id: "slottet", name: "Slotted Skrewdriver" },
          { id: "phillips", name: "Phillips Skrewdriver" },
          { id: "allen", name: "Allen Skrewdriver" },
        ],
      },
      { id: "whisk", name: "Whisk" },
    ],
  },
];

const defaultItemsVisible = 5;

describe("MulitSelectGroup Accessibility", () => {
  it("passes axe accessibility with string labels ", async () => {
    const handleChangeMock = vi.fn();
    const { container } = render(
      <MultiSelectGroup
        labelText="MultiSelectGroup example"
        showLabel={true}
        multiSelectWidth="full"
        renderMultiSelect={() => {
          return multiSelectItems.map((multiSelectItem) => (
            <MultiSelect
              key={multiSelectItem.id}
              id={multiSelectItem.id}
              items={multiSelectItem.items}
              selectedItems={{}}
              isDefaultOpen={false}
              isSearchable={false}
              isBlockElement={false}
              buttonText="MultiSelect"
              defaultItemsVisible={defaultItemsVisible}
              onChange={handleChangeMock}
              onClear={() => "onClear"}
            />
          ));
        }}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
  it("passes axe accessibility with the legend hidden", async () => {
    const handleChangeMock = vi.fn();
    const { container } = render(
      <MultiSelectGroup
        id="MultiSelectGroup"
        labelText="MultiSelectGroup example"
        showLabel={false}
        multiSelectWidth="full"
        renderMultiSelect={() => {
          return multiSelectItems.map((multiSelectItem) => (
            <MultiSelect
              key={multiSelectItem.id}
              id={multiSelectItem.id}
              items={multiSelectItem.items}
              selectedItems={{}}
              isDefaultOpen={false}
              isSearchable={false}
              isBlockElement={false}
              buttonText="MultiSelect"
              defaultItemsVisible={defaultItemsVisible}
              onChange={handleChangeMock}
              onClear={() => "onClear"}
            />
          ));
        }}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("should add an id to the component even if none is passed", () => {
    const handleChangeMock = vi.fn();
    render(
      <MultiSelectGroup
        labelText="MultiSelectGroup example"
        showLabel={true}
        multiSelectWidth="full"
        renderMultiSelect={() => {
          return multiSelectItems.map((multiSelectItem) => (
            <MultiSelect
              key={multiSelectItem.id}
              id={multiSelectItem.id}
              items={multiSelectItem.items}
              selectedItems={{}}
              isDefaultOpen={false}
              isSearchable={false}
              isBlockElement={false}
              buttonText="MultiSelect"
              defaultItemsVisible={defaultItemsVisible}
              onChange={handleChangeMock}
              onClear={() => "onClear"}
            />
          ));
        }}
      />
    );
    expect(screen.getByTestId("ds-multiSelectGroup")).toHaveAttribute(
      "id",
      "test-id-fieldset"
    );
  });

  it("<legend> element is available in the DOM when 'showLabel' prop is set to true or false", () => {
    const handleChangeMock = vi.fn();
    const { container, rerender } = render(
      <MultiSelectGroup
        id="MultiSelectGroup"
        labelText="MultiSelectGroup example"
        showLabel={true}
        multiSelectWidth="full"
        renderMultiSelect={() => {
          return multiSelectItems.map((multiSelectItem) => (
            <MultiSelect
              key={multiSelectItem.id}
              id={multiSelectItem.id}
              items={multiSelectItem.items}
              selectedItems={{}}
              isDefaultOpen={false}
              isSearchable={false}
              isBlockElement={false}
              buttonText="MultiSelect"
              defaultItemsVisible={defaultItemsVisible}
              onChange={handleChangeMock}
              onClear={() => "onClear"}
            />
          ));
        }}
      />
    );
    expect(container.querySelector("legend")).toBeVisible();
    expect(container.querySelector("legend")).toHaveTextContent(
      "MultiSelectGroup example"
    );

    rerender(
      <MultiSelectGroup
        id="MultiSelectGroup"
        labelText="MultiSelectGroup example"
        showLabel={false}
        multiSelectWidth="full"
        renderMultiSelect={() => {
          return multiSelectItems.map((multiSelectItem) => (
            <MultiSelect
              key={multiSelectItem.id}
              id={multiSelectItem.id}
              items={multiSelectItem.items}
              isDefaultOpen={false}
              isSearchable={false}
              isBlockElement={false}
              selectedItems={{}}
              buttonText="MultiSelect"
              defaultItemsVisible={defaultItemsVisible}
              onChange={handleChangeMock}
              onClear={() => "onClear"}
            />
          ));
        }}
      />
    );
    expect(container.querySelector("legend")).toBeVisible();
    expect(container.querySelector("legend")).toHaveTextContent(
      "MultiSelectGroup example"
    );
  });

  it("renders the UI snapshots correctly", () => {
    const handleChangeMock = vi.fn();
    const renderGroup = (
      props: Partial<React.ComponentProps<typeof MultiSelectGroup>> = {}
    ) =>
      renderer
        .create(
          <MultiSelectGroup
            id="MultiSelectGroup"
            multiSelectWidth="full"
            labelText="MultiSelectGroup example"
            showLabel={true}
            renderMultiSelect={() =>
              multiSelectItems.map((multiSelectItem) => (
                <MultiSelect
                  key={multiSelectItem.id}
                  id={multiSelectItem.id}
                  items={multiSelectItem.items}
                  selectedItems={{}}
                  isDefaultOpen={false}
                  isSearchable={false}
                  isBlockElement={false}
                  buttonText="MultiSelect"
                  defaultItemsVisible={defaultItemsVisible}
                  onChange={handleChangeMock}
                  onClear={() => "onClear"}
                />
              ))
            }
            {...props}
          />
        )
        .toJSON();

    expect(renderGroup()).toMatchSnapshot();
    expect(renderGroup({ showLabel: false })).toMatchSnapshot();
    expect(
      renderGroup({ layout: "row", showDividers: true })
    ).toMatchSnapshot();
    expect(
      renderGroup({ layout: "column", showDividers: true })
    ).toMatchSnapshot();
  });
});
