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

/** The checkContrast function returns the status of a contrast ratio based on
 * the WCAG 2.1 standards.  WCAG Level AA requires a contrast ratio of at least
 * 4.5:1 for normal text and 3:1 for large text. WCAG Level AAA requires a
 * contrast ratio of at least 7:1 for normal text and 4.5:1 for large text. */
export const checkContrast = (ratio) => {
  const successSmall = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "Fail";
  const successLarge = ratio >= 4.5 ? "AAA" : ratio >= 3 ? "AA" : "Fail";
  const result = [ratio, successSmall, successLarge];
  return result;
};
