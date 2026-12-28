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

import { useEffect } from "react";
import { useOutsideClick } from "@chakra-ui/react";

/**
 * Close dropdowns when clicking outside of them or by pressing
 * the escape key. It expects an action callback that will set
 * the dropdown state to false (close).
 */
const useCloseDropDown = (
  actionCb: (val: boolean) => void,
  ref: React.RefObject<HTMLDivElement>
) => {
  // Listen for keydown events on the document for the escape key.
  useEffect(() => {
    const close = (e) => {
      const key = e.key || e.keyCode;
      if (key === "Escape" || key === "Esc" || key === 27) {
        actionCb(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen for click events on the document outside of the
  // element that the `ref` prop points to.
  useOutsideClick({
    ref,
    handler: () => actionCb(false),
  });
};

export default useCloseDropDown;
