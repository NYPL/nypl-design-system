import { HStack } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import Menu, { ActionItem, ListItemsData } from "./Menu";
import { sectionTypeArray } from "../../helpers/types";
import { getPlaceholderImage } from "../../utils/utils";
import { useState } from "react";

const meta: Meta<typeof Menu> = {
  title: "Components/Navigation/Menu",
  component: Menu,
  argTypes: {
    highlightColor: {
      control: "select",
      options: sectionTypeArray,
      defaultValue: { summary: "blogs" },
    },
    labelAsAriaLabel: {
      control: { type: "boolean" },
      defaultValue: { summary: "false" },
    },
    labelText: { description: "Set menu button text." },
    listAlignment: {
      options: ["left", "right"],
      table: { defaultValue: { summary: "left" } },
    },
    showSelectionAsLabel: {
      control: { type: "boolean" },
      defaultValue: { summary: "false" },
    },
    listItemsData: { control: false },
    selectedItem: { description: "Set item id to be selected on open." },
    showBorder: {
      control: { type: "boolean" },
      defaultValue: { summary: "true" },
    },
    showLabel: {
      control: { type: "boolean" },
      defaultValue: { summary: "true" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const defaultListItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1",
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2",
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
];

const labelListItems: ListItemsData[] = [
  {
    type: "action",
    id: "ascending",
    label: "Ascending",
    onClick: () => {
      console.log("Ascending clicked");
    },
  },
  {
    type: "action",
    id: "descending",
    label: "Descending",
    onClick: () => {
      console.log("Descending clicked");
    },
  },
  {
    type: "action",
    id: "alphabetical",
    label: "Alphabetical",
    onClick: () => {
      console.log("Alphabetical clicked");
    },
  },
];

const iconListItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1",
    media: { type: "icon", name: "search" },
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2",
    media: { type: "icon", name: "arrow" },
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    media: { type: "icon", name: "actionCheckCircle" },
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
];

const imageListItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1",
    media: {
      type: "image",
      src: getPlaceholderImage("smaller"),
      alt: "",
    },
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2",
    media: {
      type: "image",
      src: getPlaceholderImage("smaller"),
      alt: "",
    },
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    media: {
      type: "image",
      src: getPlaceholderImage("smaller"),
      alt: "",
    },
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
];

const groupListItems: ListItemsData[] = [
  {
    type: "group",
    id: "group-1",
    label: "I'm group 1",
    children: [
      {
        type: "action",
        id: "item-title-1",
        label: "I'm item 1",
        onClick: () => {
          console.log("Item Title 1 clicked");
        },
      },
      {
        type: "action",
        id: "item-title-2",
        label: "I'm item 2",
        onClick: () => {
          console.log("Item Title 2 clicked");
        },
      },
    ],
  },
  {
    type: "group",
    id: "group-2",
    label: "I'm group 2",
    children: [
      {
        type: "action",
        id: "item-title-3",
        label: "I'm item 3",
        onClick: () => {
          console.log("Item Title 3 clicked");
        },
      },
      {
        type: "action",
        id: "item-title-4",
        label: "I'm item 4",
        onClick: () => {
          console.log("Item Title 4 clicked");
        },
      },
    ],
  },
];

const dividerListItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1",
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  { type: "divider", id: "divider-0" },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2",
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  { type: "divider", id: "divider-1" },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
  { type: "divider", id: "divider-2" },
  {
    type: "action",
    id: "item-title-4",
    label: "I'm item 4",
    onClick: () => {
      console.log("Item Title 4 clicked");
    },
  },
];

const reallyLongListItems: ListItemsData[] = [
  {
    type: "group",
    id: "group-1",
    label: "I'm group 1",
    children: [
      {
        type: "action",
        id: "item-title-1",
        label: "I'm item 1",
        onClick: () => {
          console.log("Item Title 1 clicked");
        },
      },
      {
        type: "action",
        id: "item-title-2",
        label: "I'm item 2",
        onClick: () => {
          console.log("Item Title 2 clicked");
        },
      },
    ],
  },
  {
    type: "group",
    id: "group-2",
    label: "I'm group 2",
    children: [
      {
        type: "action",
        id: "item-title-3",
        label: "I'm item 3",
        onClick: () => {
          console.log("Item Title 3 clicked");
        },
      },
      {
        type: "action",
        id: "item-title-4",
        label: "I'm item 4",
        onClick: () => {
          console.log("Item Title 4 clicked");
        },
      },
    ],
  },
  {
    type: "group",
    id: "group-3",
    label: "I'm group 3",
    children: [
      {
        type: "action",
        id: "item-title-5",
        label: "I'm item 5",
        onClick: () => {
          console.log("Item Title 5 clicked");
        },
      },
      {
        type: "action",
        id: "item-title-6",
        label: "I'm item 6",
        onClick: () => {
          console.log("Item Title 6 clicked");
        },
      },
    ],
  },
  { type: "divider", id: "divider-1" },
  {
    type: "action",
    id: "item-title-7",
    label: "I'm item 7",
    onClick: () => {
      console.log("Item Title 7 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-8",
    label: "I'm item 8",
    onClick: () => {
      console.log("Item Title 8 clicked");
    },
  },
];

const wideListItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1 and I'm very long, too long even, I should be shorter",
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2 and I'm also very very long",
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
];

const disabledItems: ListItemsData[] = [
  {
    type: "action",
    id: "item-title-1",
    label: "I'm item 1",
    onClick: () => {
      console.log("Item Title 1 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-2",
    label: "I'm item 2",
    isDisabled: true,
    onClick: () => {
      console.log("Item Title 2 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-3",
    label: "I'm item 3",
    media: {
      type: "image",
      src: getPlaceholderImage("smaller"),
      alt: "",
    },
    onClick: () => {
      console.log("Item Title 3 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-4",
    label: "I'm item 4",
    isDisabled: true,
    media: {
      type: "image",
      src: getPlaceholderImage("smaller"),
      alt: "",
    },
    onClick: () => {
      console.log("Item Title 4 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-5",
    label: "I'm item 5",
    media: { type: "icon", name: "search" },
    onClick: () => {
      console.log("Item Title 5 clicked");
    },
  },
  {
    type: "action",
    id: "item-title-6",
    label: "I'm item 6",
    isDisabled: true,
    media: { type: "icon", name: "search" },
    onClick: () => {
      console.log("Item Title 6 clicked");
    },
  },
];

/**
 * Main Story for the Menu component. This must contain the `args`
 * and `parameters` properties in this object.
 */
export const WithControls: Story = {
  args: {
    highlightColor: "blogs",
    labelText: "I'm the menu",
    listAlignment: "left",
    listItemsData: undefined,
    selectedItem: undefined,
    showBorder: true,
    showLabel: true,
  },
  render: (args: any) => (
    <Menu
      {...args}
      className="testing"
      labelText={args.labelText}
      listItemsData={defaultListItems}
    />
  ),
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/qShodlfNCJHb8n03IFyApM/Main?node-id=80460%3A101982",
    },
    jest: ["Menu.test.tsx"],
    docs: {
      story: { height: "170px" },
    },
  },
};

// The following are additional Menu Stories.

export const MenuTypes: Story = {
  render: () => (
    <HStack>
      <Menu labelText={"Default Button"} listItemsData={defaultListItems} />
      <Menu
        showBorder={false}
        labelText={"Text Button"}
        listItemsData={defaultListItems}
      />
      <Menu
        showLabel={false}
        labelText={"Menu"}
        listItemsData={defaultListItems}
      />
      <Menu
        showBorder={false}
        labelText={"Menu"}
        showLabel={false}
        listItemsData={defaultListItems}
      />
    </HStack>
  ),
  parameters: {
    docs: {
      story: { height: "170px" },
    },
  },
};

export const MenuAlignment: Story = {
  render: () => (
    <HStack>
      <Menu
        labelText={"Left aligned"}
        listAlignment="left"
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Right aligned"}
        listAlignment="right"
        listItemsData={defaultListItems}
      />
    </HStack>
  ),
  parameters: {
    docs: {
      story: { height: "170px" },
    },
  },
};

export const MenuLabel: Story = {
  render: () => {
    const MenuLabelExample = () => {
      const [selectedSort, setSelectedSort] = useState("ascending");
      const stateListItems = [
        { type: "action" as const, id: "ascending", label: "Ascending" },
        { type: "action" as const, id: "descending", label: "Descending" },
        { type: "action" as const, id: "alphabetical", label: "Alphabetical" },
      ];

      const items: ActionItem[] = stateListItems.map((item) => ({
        ...item,
        onClick: () => {
          console.log(`${item.label} clicked`);
          setSelectedSort(item.id);
        },
      }));

      const selectedItemLabel =
        stateListItems.find((i) => i.id === selectedSort)?.label ?? "";

      return (
        <HStack>
          <Menu labelText={"Sort By"} listItemsData={labelListItems} />
          <Menu
            showSelectionAsLabel
            labelText={"Sort By"}
            listItemsData={labelListItems}
          />
          <Menu
            showSelectionAsLabel
            selectedItem="ascending"
            labelText={"Sort By"}
            listItemsData={labelListItems}
          />
          <Menu
            showLabel
            selectedItem={selectedSort}
            labelText={`Sort by: ${selectedItemLabel}`}
            listItemsData={items}
            labelAsAriaLabel
          />
        </HStack>
      );
    };

    return <MenuLabelExample />;
  },
  parameters: {
    docs: {
      story: { height: "200px" },
    },
  },
};

export const MenuContent: Story = {
  render: () => (
    <HStack>
      <Menu labelText={"I have images"} listItemsData={imageListItems} />
      <Menu labelText={"I have icons"} listItemsData={iconListItems} />
      <Menu labelText={"I have groups"} listItemsData={groupListItems} />
      <Menu labelText={"I have dividers"} listItemsData={dividerListItems} />
      <Menu
        labelText={"I have max height"}
        listItemsData={reallyLongListItems}
      />
      <Menu labelText={"I have max width"} listItemsData={wideListItems} />
      <Menu
        listAlignment="left"
        labelText={"I have disabled items"}
        listItemsData={disabledItems}
      />
    </HStack>
  ),
  parameters: {
    docs: {
      story: { height: "350px" },
    },
  },
};

export const MenuHighlightColors: Story = {
  render: () => (
    <HStack>
      <Menu
        labelText={"Blogs (default) "}
        highlightColor={"blogs"}
        selectedItem={"item-title-2"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Research"}
        highlightColor={"research"}
        selectedItem={"item-title-3"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Books And More"}
        highlightColor={"booksAndMore"}
        selectedItem={"item-title-1"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Education"}
        highlightColor={"education"}
        selectedItem={"item-title-2"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Schomburg"}
        highlightColor={"researchLibrarySchomburg"}
        selectedItem={"item-title-3"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"LPA"}
        highlightColor={"researchLibraryLpa"}
        selectedItem={"item-title-1"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Schwarzman"}
        highlightColor={"researchLibrarySchwarzman"}
        selectedItem={"item-title-2"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"What's On"}
        highlightColor={"whatsOn"}
        selectedItem={"item-title-3"}
        listItemsData={defaultListItems}
      />
      <Menu
        labelText={"Connect"}
        highlightColor={"connect"}
        selectedItem={"item-title-1"}
        listItemsData={defaultListItems}
      />
    </HStack>
  ),
  parameters: {
    docs: {
      story: { height: "170px" },
    },
  },
};
