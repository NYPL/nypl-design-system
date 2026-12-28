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

import React, { useEffect, useState, useRef } from "react";

/**
 * The `useScrollFadeStyles` hook manages the visibility of a right-side fade effect
 * based on horizontal scrolling. It tracks scroll events and shows the fade effect
 * when scrolling to the left and more content is available to the right, hiding it
 * when scrolling right or when at the right edge of the scrollable container.
 */
export default function useScrollFadeStyles() {
  const [showRightFade, setShowRightFade] = useState(false);
  const [lastScrollLeft, setLastScrollLeft] = useState(0);
  const scrollableRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollableRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollableRef.current;

        // If content fits exactly or only has a small amount of extra space, hide the fade
        if (
          scrollWidth <= clientWidth ||
          scrollLeft + clientWidth >= scrollWidth
        ) {
          setShowRightFade(false);
          return;
        }

        // Determine if we are scrolling to the left or right
        const isScrollingRight = scrollLeft > lastScrollLeft;
        setLastScrollLeft(scrollLeft); // Update last scroll position

        // Show right fade only if scrolling to the left and not at the end
        const atRightEdge = scrollLeft + clientWidth >= scrollWidth - 1; // Buffer to prevent flickering
        if (!isScrollingRight && !atRightEdge) {
          setShowRightFade(true);
        } else {
          setShowRightFade(false); // Hide when scrolling right or when near the right edge
        }
      }
    };

    const refCurrent = scrollableRef.current;
    if (refCurrent) {
      refCurrent.addEventListener("scroll", handleScroll);

      // Initial check to set the right fade effect based on the initial scroll state
      const { scrollWidth, clientWidth, scrollLeft } = refCurrent;
      const atRightEdge = scrollLeft + clientWidth >= scrollWidth - 1; // Buffer to prevent flickering

      // Set the right fade effect if content is scrollable and not at the right edge
      if (scrollWidth > clientWidth && !atRightEdge) {
        setShowRightFade(true);
      } else {
        setShowRightFade(false);
      }
    }

    // Cleanup event listener on component unmount
    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener("scroll", handleScroll);
      }
    };
  }, [lastScrollLeft]); // Only depend on `lastScrollLeft`

  return {
    scrollableRef,
    showRightFade,
  };
}
