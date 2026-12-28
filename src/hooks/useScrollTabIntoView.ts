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

import React, { useEffect, useRef } from "react";

/**
 * DS internal helper hook for the Tabs component to scroll
 * the selected tab into view using useEffect and querySelector.
 *
 * Returns a ref for the TabList component.
 */
export const useScrollTabIntoView = (index: number) => {
  const tablistRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = tablistRef?.current;
    const selectedTab = container?.querySelector(
      "[role=tab][aria-selected=true]"
    );

    if (!selectedTab) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = selectedTab.getBoundingClientRect();

    const isTabPartiallyHiddenLeft = tabRect.left < containerRect.left;
    const isTabPartiallyHiddenRight = tabRect.right > containerRect.right;

    if (isTabPartiallyHiddenLeft) {
      container.scrollLeft -= containerRect.left - tabRect.left;
    } else if (isTabPartiallyHiddenRight) {
      container.scrollLeft += tabRect.right - containerRect.right;
    }
  }, [index]);

  return tablistRef;
};

export default useScrollTabIntoView;
