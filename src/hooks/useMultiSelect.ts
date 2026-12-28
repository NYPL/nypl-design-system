/*
 * add-copyright: begin
 * SPDX-License-Identifier: Apache-2.0
 * Copyright 2026 The New York Public Library
 * 
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * 
 * http://www.apache.org/licenses/LICENSE-2.0
 * 
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * add-copyright: end
 */

import { useState } from "react";
import {
  MultiSelectItem,
  SelectedItems,
} from "../components/MultiSelect/MultiSelect";

/**
 * The useMultiSelect hook returns an object containing all the functions and
 * state needed to handle the selectedItems of a `MultiSelect` component. It can
 * be used in conjunction with one single `MultiSelect` component as well as a
 * group of `MultiSelect`s in the `MultiSelectGroup` component. The returned
 * object includes the functions onChange, onClear, onMixedStateChange for
 * handling any changes to the selection of items and the current state of the
 * selection: selectedItems.
 */

export default function useMultiSelect(initialState?: SelectedItems) {
  const [selectedItems, setSelectedItems] = useState<SelectedItems | {}>(
    initialState !== undefined ? initialState : {}
  );

  /**
   * handleChange is used for both MultiSelect variants. It handles the state
   * for checkbox options that either have no child options or are child options
   * themselves. It accepts two arguments - the id of the checkbox option and
   * the id of the MultiSelect component.
   */
  const handleChange = (itemId: string, multiSelectId: string) => {
    let itemIds;
    // Check if the multiSelect already exists in the state.
    if (selectedItems.hasOwnProperty(multiSelectId)) {
      // Make a copy of the existing selected items.
      itemIds = selectedItems[multiSelectId].items.slice();
      // If itemId is in the selectedItems, remove it from the array.
      if (selectedItems[multiSelectId].items.indexOf(itemId) > -1) {
        itemIds = itemIds.filter((id) => id !== itemId);
      } else {
        // Add it to the array, but modify the copy, not the original.
        itemIds.push(itemId);
      }
      // If there were no items from the multiSelect in the selectedItems before
    } else {
      // Add the itemId to the itemsIds
      itemIds = [];
      itemIds.push(itemId);
    }
    // Update selectedItems on state to reflect the new selection
    setSelectedItems({
      ...selectedItems,
      [multiSelectId]: {
        items: itemIds,
      },
    });
  };

  /**
   * handleMixedStateChange handles the state for checkbox options with child
   * options. It accepts three arguments - the id of the checkbox option
   * (parentId), the id of the MultiSelect component and the items array of the
   * MultiSelect. `disabled` state of items are not included in the
   * selectedItems array.
   */
  const handleMixedStateChange = ({
    parentId,
    multiSelectId,
    items,
  }: {
    parentId: string;
    multiSelectId: string;
    items: MultiSelectItem[];
  }) => {
    // Build an array of child items.
    const childItems = items
      .filter((item: MultiSelectItem) => item.id === parentId)[0]
      .children.map((child) => ({
        id: child.id,
        isDisabled: child.isDisabled,
      }));

    const childIds = childItems.map((childItem) => childItem.id);

    let newItems;
    // If some items of the multiSelect are already selected

    if (selectedItems[multiSelectId] !== undefined) {
      const nonDisabledItems = childItems
        .filter((childItem) => {
          return !childItem.isDisabled;
        })
        .map((childItem) => childItem.id);

      // If all children of the parent are already selected
      if (
        nonDisabledItems.every((childItem) =>
          selectedItems[multiSelectId].items.includes(childItem)
        )
      ) {
        // Remove all children from the selectedItems array (unselect all child checkbox options)
        newItems = selectedItems[multiSelectId].items.filter(
          (stateItem) => !childIds.map((childId) => childId).includes(stateItem)
        );
      } else {
        // Else add missing childItems.
        newItems = [
          ...childItems
            .filter(
              (childItem) =>
                !childItem.isDisabled &&
                !selectedItems[multiSelectId].items.includes(childItem.id)
            )
            .map((childItem) => childItem.id),
          ...selectedItems[multiSelectId].items,
        ];
      }
    } else {
      // If no items of this multiSelect were selected before, select non-disabled child items
      newItems = childItems
        .filter((childItem) => {
          return !childItem.isDisabled;
        })
        .map((childItem) => childItem.id);
    }
    // Update selectedItems on state to reflect the new selection
    setSelectedItems({
      ...selectedItems,
      [multiSelectId]: {
        items: newItems,
      },
    });
  };

  /**
   * handleClear is used for both MultiSelect variants. It will remove all
   * selected items of specific MultiSelect component from the selectedItems
   * array. It accepts one argument - the id of the MultiSelect component.
   */
  const handleClear = (multiSelectId: string) => {
    let newSelectedItems = {};
    for (let key of Object.keys(selectedItems)) {
      if (key !== multiSelectId) {
        newSelectedItems[key] = selectedItems[key];
      }
    }
    setSelectedItems(newSelectedItems);
  };

  /**
   * handleClearAll is used to clear all MultiSelects of a group. It will remove
   * all selected items.
   */
  const handleClearAll = () => setSelectedItems({});

  return {
    selectedItems,
    setSelectedItems: (newState: SelectedItems) => setSelectedItems(newState),
    onChange: handleChange,
    onMixedStateChange: handleMixedStateChange,
    onClear: handleClear,
    onClearAll: handleClearAll,
  };
}
