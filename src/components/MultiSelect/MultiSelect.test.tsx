import { axe } from "vitest-axe";
import { act, render, screen, waitFor } from "@testing-library/react";
import renderer from "react-test-renderer";
import userEvent from "@testing-library/user-event";
import { useEffect } from "react";
import MultiSelect from "./MultiSelect";
import useMultiSelect from "../../hooks/useMultiSelect";
import withLazyLoadItems from "./MultiSelectWithLazyLoadItems";

vi.mock("../../hooks/useSafeId", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../hooks/useSafeId")>()),
  useSafeId: vi.fn((id) => id || "test-id"),
}));

let intersectionCallback: IntersectionObserverCallback | null = null;

const observeMock = vi.fn();
const disconnectMock = vi.fn();
const unobserveMock = vi.fn();

beforeEach(() => {
  intersectionCallback = null;
  observeMock.mockClear();
  disconnectMock.mockClear();
  unobserveMock.mockClear();

  // A `function` (not an arrow function) is required because the component
  // calls `new IntersectionObserver(...)` and Vitest constructs the mock
  // implementation with `new`.
  window.IntersectionObserver = vi.fn().mockImplementation(function (callback) {
    intersectionCallback = callback;
    return {
      observe: observeMock,
      disconnect: disconnectMock,
      unobserve: unobserveMock,
    };
  });
});

const triggerIntersection = () => {
  if (!intersectionCallback) return;

  intersectionCallback(
    [
      {
        isIntersecting: true,
        target: document.createElement("div"),
        intersectionRatio: 1,
        time: 0,
        boundingClientRect: {} as DOMRectReadOnly,
        intersectionRect: {} as DOMRectReadOnly,
        rootBounds: null,
      },
    ],
    {} as IntersectionObserver
  );
};

const items = [
  { id: "dogs", name: "Dogs", isDisabled: false },
  { id: "cats", name: "Cats", isDisabled: false },
  { id: "cars", name: "Cars", isDisabled: true },
  {
    id: "colors",
    name: "Colors",
    isDisabled: false,
    children: [
      { id: "red", name: "Red", isDisabled: false },
      { id: "blue", name: "Blue", isDisabled: false },
    ],
  },
  { id: "plants", name: "Plants", isDisabled: false },
  { id: "furniture", name: "Furniture", isDisabled: false },
];

const disabledItems = [
  { id: "dogs", name: "Dogs", isDisabled: false },
  { id: "cats", name: "Cats", isDisabled: false },
  { id: "cars", name: "Cars", isDisabled: true },
  {
    id: "colors",
    name: "Colors",
    isDisabled: false,
    children: [
      { id: "red", name: "Red", isDisabled: true },
      { id: "blue", name: "Blue", isDisabled: true },
    ],
  },
  { id: "plants", name: "Plants", isDisabled: false },
  { id: "furniture", name: "Furniture", isDisabled: false },
];

const itemsWithCount = [
  { id: "dogs", name: "Dogs", itemCount: 5 },
  { id: "cats", name: "Cats", itemCount: 11 },
  { id: "cars", name: "Cars", itemCount: 7 },
  {
    id: "colors",
    name: "Colors",
    itemCount: 9,
    children: [
      { id: "red", name: "Red", itemCount: 8 },
      { id: "blue", name: "Blue", itemCount: 1 },
    ],
  },
  { id: "plants", name: "Plants", itemCount: 4 },
  { id: "furniture", name: "Furniture", itemCount: 6 },
  { id: "home", name: "Home", itemCount: 0 },
];

const defaultItemsVisible = 5;

const MultiSelectTestComponent = ({
  multiSelectId,
  initialSelectedItems = {},
}) => {
  const {
    onChange,
    onMixedStateChange,
    selectedItems,
    setSelectedItems,
    onClear,
  } = useMultiSelect();

  useEffect(() => {
    setSelectedItems(initialSelectedItems);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MultiSelect
      id={multiSelectId}
      buttonText="multiselect-button-text"
      defaultItemsVisible={defaultItemsVisible}
      isDefaultOpen={false}
      isSearchable={false}
      isBlockElement={false}
      items={items}
      selectedItems={selectedItems}
      onChange={(e) => onChange(e.target.id, multiSelectId)}
      onMixedStateChange={(e) => {
        onMixedStateChange({
          parentId: e.target.id,
          multiSelectId: multiSelectId,
          items,
        });
      }}
      onClear={() => onClear(multiSelectId)}
    />
  );
};

describe("MultiSelect Accessibility", () => {
  let selectedTestItems;
  beforeEach(() => (selectedTestItems = {}));

  it("should have no axe violations for the 'multi-select' component", async () => {
    const { container } = render(
      <MultiSelect
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe("MultiSelect", () => {
  beforeAll(() => {
    window.resizeTo = function resizeTo(width, height) {
      Object.assign(this, {
        innerWidth: width,
        innerHeight: height,
        outerWidth: width,
        outerHeight: height,
      }).dispatchEvent(new this.Event("resize"));
    };
  });

  let selectedTestItems;
  beforeEach(() => (selectedTestItems = {}));

  it("should add an id to the component even if none is passed", () => {
    render(
      <MultiSelect
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getByTestId("ds-multiSelect")).toHaveAttribute(
      "id",
      "test-id"
    );
  });

  it("should initially render with provided id", () => {
    const { container } = render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(container.querySelector("#multiselect-test-id")).toBeInTheDocument();
  });

  it("should initially render with a given button text", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(
      screen.getByRole("button", { name: /Multiselect button text/ })
    ).toBeInTheDocument();
  });

  it("the CheckboxGroup legend should have the same button text", () => {
    const { container } = render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(container.querySelector("legend")).toHaveTextContent(
      "Multiselect button text"
    );
  });

  it("should initially render with a closed menu when the isDefaultOpen is omitted or set to false", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.queryByRole("checkbox")).toBeNull();
  });

  it("should initially render with open menu and disabled items", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={disabledItems}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(8);
    expect(screen.getByLabelText("Cats")).not.toBeDisabled();
    expect(screen.getByLabelText("Dogs")).not.toBeDisabled();
    expect(screen.getByLabelText("Cars")).toBeDisabled();
    expect(screen.getByLabelText("Red")).toBeDisabled();
    expect(screen.getByLabelText("Blue")).toBeDisabled();
  });

  it("should initially render with open menu and items with item count", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={itemsWithCount}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(9);
    expect(screen.getByLabelText("Dogs (5)")).toBeInTheDocument();
    expect(screen.getByLabelText("Cats (11)")).toBeInTheDocument();
    expect(screen.getByLabelText("Cars (7)")).toBeInTheDocument();
    expect(screen.getByLabelText("Red (8)")).toBeInTheDocument();
    expect(screen.getByLabelText("Home (0)")).toBeInTheDocument();
  });

  it("should initially render with open menu if isDefaultOpen prop is true", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(8);
  });

  it("should initially render with open menu if isDefaultOpen prop is true and when items are selected", () => {
    selectedTestItems = { "multiselect-test-id": { items: ["red", "blue"] } };
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(8);
    expect(screen.getByLabelText("Red")).toBeChecked();
    expect(screen.getByLabelText("Blue")).toBeChecked();
    expect(
      screen.getByTestId("ds-multiSelectItemsCountButton")
    ).toBeInTheDocument();
  });

  it("should initially render with open menu if isDefaultOpen prop is true and when selected items are empty", () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isSearchable={false}
        isBlockElement={false}
        isDefaultOpen={true}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getAllByRole("checkbox")).toHaveLength(8);
    expect(
      screen.queryByTestId("ds-multiSelectItemsCountButton")
    ).not.toBeInTheDocument();
  });

  it("sets the 'disabled' attribute if entire MultiSelect is disabled", () => {
    selectedTestItems = { "multiselect-test-id": { items: ["red", "blue"] } };
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        items={items}
        isDisabled={true}
        isSearchable={false}
        isBlockElement={false}
        isDefaultOpen={false}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );
    const multiSelectButton = screen.getByRole("button", {
      name: "Multiselect button text, 2 items currently selected",
    });
    const itemCountButton = screen.getByRole("button", {
      name: "remove 2 items selected from Multiselect button text",
    });
    expect(multiSelectButton).toHaveAttribute("disabled");
    expect(multiSelectButton.getAttribute("aria-expanded")).toEqual("false");
    expect(itemCountButton).toHaveAttribute("disabled");
  });

  it("should close the multiselect when the component loses focus, if `closeOnBlur` is true", async () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        closeOnBlur={true}
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={true}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );

    const multiSelectButton = screen.getByRole("button");
    expect(multiSelectButton.getAttribute("aria-expanded")).toEqual("true");

    await userEvent.click(document.body);

    await waitFor(() =>
      expect(multiSelectButton).toHaveAttribute("aria-expanded", "false")
    );
  });

  it("should close the multiselect when the 'esc' key is pressed", async () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );

    const multiSelectButton = screen.getByRole("button");
    const multiSelectCheckbox = screen.getByRole("checkbox", { name: /dogs/i });

    expect(multiSelectButton.getAttribute("aria-expanded")).toEqual("true");

    await userEvent.click(multiSelectCheckbox);

    await userEvent.keyboard("[Escape]");

    expect(multiSelectButton).toHaveAttribute("aria-expanded", "false");
  });

  it("should allow user to toggle menu by clicking menu button or use the 'Enter'/'Spacebar' key", async () => {
    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );

    // Initially closed
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "false"
    );
    expect(screen.queryByRole("checkbox")).toBeNull();

    // Open multiselect.
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );

    // Close multiselect.
    await userEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "false"
    );

    // TESTING FOR ENTER KEY
    // Open multiselect using ENTER key.
    await userEvent.keyboard("[Enter]");
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );

    // Close multiselect using ENTER key.
    await userEvent.keyboard("[Enter]");
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "false"
    );

    // TESTING FOR SPACEBAR KEY
    // Open multiselect using SPACEBAR key.
    await userEvent.keyboard("[Space]");
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );

    // Close multiselect using SPACEBAR key.
    await userEvent.keyboard("[Space]");
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "false"
    );
  });

  it("should lazily load more list items with a large items list", async () => {
    render(
      <MultiSelect
        id="multiselect-lazy-load-id"
        buttonText="Multiselect button text"
        items={withLazyLoadItems}
        isDefaultOpen={true}
        isSearchable={false}
        isBlockElement={false}
        listOverflow="scroll"
        selectedItems={selectedTestItems}
        onChange={() => null}
        onClear={() => null}
      />
    );

    expect(screen.queryAllByRole("checkbox")).toHaveLength(25);

    await waitFor(() => expect(observeMock).toHaveBeenCalled());

    act(() => triggerIntersection());
    await waitFor(() =>
      expect(screen.queryAllByRole("checkbox")).toHaveLength(45)
    );

    act(() => triggerIntersection());
    await waitFor(() =>
      expect(screen.queryAllByRole("checkbox")).toHaveLength(65)
    );

    act(() => triggerIntersection());
    await waitFor(() =>
      expect(screen.queryAllByRole("checkbox")).toHaveLength(85)
    );
  });

  it("should call onChange when an item without child items or a child item is selected/unselected", async () => {
    const onChangeMock = vi.fn();
    const onMixedStateChangeMock = vi.fn();

    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        items={items}
        selectedItems={selectedTestItems}
        onChange={onChangeMock}
        onMixedStateChange={onMixedStateChangeMock}
        onClear={() => null}
      />
    );
    // Open multiselect menu.
    await userEvent.click(screen.queryByRole("button"));
    expect(screen.queryByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );

    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        selectedItems={selectedTestItems}
        onChange={onChangeMock}
        onMixedStateChange={onMixedStateChangeMock}
        onClear={() => null}
      />
    );
    await userEvent.click(screen.queryByRole("checkbox", { name: /dogs/i }));
    expect(onMixedStateChangeMock).not.toHaveBeenCalled();
    expect(onChangeMock).toHaveBeenCalledTimes(1);

    await userEvent.click(screen.queryByRole("checkbox", { name: /blue/i }));
    await userEvent.click(screen.queryByRole("checkbox", { name: /plants/i }));
    expect(onMixedStateChangeMock).not.toHaveBeenCalled();
    expect(onChangeMock).toHaveBeenCalledTimes(3);

    await userEvent.click(screen.queryByRole("checkbox", { name: /blue/i }));
    expect(onMixedStateChangeMock).not.toHaveBeenCalled();
    expect(onChangeMock).toHaveBeenCalledTimes(4);
  });

  it("should call onMixedStateChange when a parent item is selected/unselected", async () => {
    const onChangeMock = vi.fn();
    const onMixedStateChangeMock = vi.fn();
    const { rerender } = render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        selectedItems={selectedTestItems}
        onChange={onChangeMock}
        onMixedStateChange={onMixedStateChangeMock}
        onClear={() => null}
      />
    );

    // Open menu
    await userEvent.click(screen.queryByRole("button"));
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );
    rerender(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isDefaultOpen={false}
        isSearchable={false}
        isBlockElement={false}
        selectedItems={selectedTestItems}
        onChange={onChangeMock}
        onMixedStateChange={onMixedStateChangeMock}
        onClear={() => null}
      />
    );
    expect(screen.queryAllByRole("checkbox")).toHaveLength(8);
    expect(
      screen.queryByRole("checkbox", { name: /colors/i })
    ).toBeInTheDocument();
    await userEvent.click(screen.queryByRole("checkbox", { name: /colors/i }));
    expect(onMixedStateChangeMock).toHaveBeenCalledTimes(1);
    expect(onChangeMock).not.toHaveBeenCalled();

    await userEvent.click(screen.queryByRole("checkbox", { name: /colors/i }));
    expect(onMixedStateChangeMock).toHaveBeenCalledTimes(2);
    expect(onChangeMock).not.toHaveBeenCalled();
  });

  it("should have indeterminate state for parent item if not all child items are checked", async () => {
    const { rerender } = render(
      <MultiSelectTestComponent multiSelectId="multiselect-test-id" />
    );
    // Open menu
    await userEvent.click(screen.queryByRole("button"));
    expect(screen.queryByRole("button").getAttribute("aria-expanded")).toEqual(
      "true"
    );
    rerender(<MultiSelectTestComponent multiSelectId="multiselect-test-id" />);
    expect(screen.queryAllByRole("checkbox")).toHaveLength(8);
    // Check the child
    await userEvent.click(screen.getByText("Red"));
    // Child is checked
    expect(screen.getByLabelText("Red")).toBeChecked();
    // Parent is indeterminated
    expect(screen.getByLabelText("Colors")).toBePartiallyChecked();
  });

  it("should check all child items if parent is checked", async () => {
    const { rerender } = render(
      <MultiSelectTestComponent multiSelectId="multiselect-test-id" />
    );
    // Open menu
    await userEvent.click(screen.queryByRole("button"));
    rerender(<MultiSelectTestComponent multiSelectId="multiselect-test-id" />);
    expect(screen.queryAllByRole("checkbox")).toHaveLength(8);
    // Check the parent item
    await userEvent.click(screen.getByText("Colors"));
    // Parent is checked
    expect(screen.getByLabelText("Colors")).toBeChecked();
    // Children are checked
    expect(screen.getByLabelText("Red")).toBeChecked();
    expect(screen.getByLabelText("Blue")).toBeChecked();
  });

  it("should check parent item if all child items are checked", () => {
    selectedTestItems = {
      "multiselect-test-id": { items: ["red", "blue"] },
    };

    render(
      <MultiSelect
        id="multiselect-test-id"
        buttonText="Multiselect button text"
        defaultItemsVisible={defaultItemsVisible}
        items={items}
        isSearchable={false}
        isBlockElement={false}
        isDefaultOpen={true}
        selectedItems={selectedTestItems}
        onMixedStateChange={() => null}
        onChange={() => null}
        onClear={() => null}
      />
    );
    expect(screen.getByLabelText("Colors")).toBeChecked();
  });

  it("should render a count button with the correct count, should clear the selectedItems on click ", async () => {
    const { rerender } = render(
      <MultiSelectTestComponent multiSelectId="multiselect-test-id" />
    );
    expect(
      screen.queryByTestId("ds-multiSelectItemsCountButton")
    ).not.toBeInTheDocument();

    // Open menu
    await userEvent.click(screen.queryByRole("button"));

    rerender(<MultiSelectTestComponent multiSelectId="multiselect-test-id" />);
    // Check on item
    await userEvent.click(screen.queryByRole("checkbox", { name: /dogs/i }));
    const countButton = screen.queryByTestId("ds-multiSelectItemsCountButton");

    // Check for the selectedItems count button to be present and reflect the count of selectedItems
    expect(countButton).toBeInTheDocument();
    expect(countButton).toHaveTextContent("1");

    // Check the parent item with two child item
    await userEvent.click(screen.queryByRole("checkbox", { name: /colors/i }));
    // Check for the count of selectedItems
    expect(countButton).toHaveTextContent("3");

    // Close menu
    await userEvent.click(
      screen.queryByTestId("ds-multiSelectItemsCountButton")
    );
    // Count button is still present
    expect(countButton).toHaveTextContent("3");
    // Click count button
    await userEvent.click(countButton);
    // Count button disapeared
    expect(countButton).not.toBeInTheDocument();
  });

  it("should render the UI snapshot correctly", () => {
    const defaultComponent = renderer
      .create(
        <MultiSelect
          id="multiselect-test-id"
          buttonText="multiselect-button-text"
          defaultItemsVisible={defaultItemsVisible}
          items={items}
          isDefaultOpen={false}
          isSearchable={false}
          isBlockElement={false}
          selectedItems={selectedTestItems}
          onChange={() => null}
          onClear={() => null}
        />
      )
      .toJSON();

    const isOpen = renderer
      .create(
        <MultiSelect
          id="multiselect-test-id"
          buttonText="multiselect-button-text"
          defaultItemsVisible={defaultItemsVisible}
          items={items}
          isSearchable={false}
          isBlockElement={false}
          isDefaultOpen={true}
          selectedItems={selectedTestItems}
          onChange={() => null}
          onClear={() => null}
        />
      )
      .toJSON();

    selectedTestItems = { "multiselect-test-id": { items: ["red"] } };
    const mixedState = renderer
      .create(
        <MultiSelect
          id="multiselect-test-id"
          buttonText="multiselect-button-text"
          defaultItemsVisible={defaultItemsVisible}
          items={items}
          isDefaultOpen={true}
          isSearchable={false}
          isBlockElement={false}
          selectedItems={selectedTestItems}
          onMixedStateChange={() => null}
          onChange={() => null}
          onClear={() => null}
        />
      )
      .toJSON();

    selectedTestItems = {
      "multiselect-test-id": { items: ["red", "blue"] },
    };
    const allChecked = renderer
      .create(
        <MultiSelect
          id="multiselect-test-id"
          buttonText="multiselect-button-text"
          defaultItemsVisible={defaultItemsVisible}
          items={items}
          isDefaultOpen={false}
          isSearchable={false}
          isBlockElement={false}
          selectedItems={selectedTestItems}
          onMixedStateChange={() => null}
          onChange={() => null}
          onClear={() => null}
        />
      )
      .toJSON();

    expect(defaultComponent).toMatchSnapshot();
    expect(isOpen).toMatchSnapshot();
    expect(mixedState).toMatchSnapshot();
    expect(allChecked).toMatchSnapshot();
  });
});
