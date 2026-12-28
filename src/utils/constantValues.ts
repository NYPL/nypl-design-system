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

export const autoCompleteValuesArray = [
  "on",
  "off",
  "additional-name",
  "address-level1",
  "address-level2",
  "address-level3",
  "address-level4",
  "address-line1",
  "address-line2",
  "address-line3",
  "bday-day",
  "bday-month",
  "bday-year",
  "bday",
  "cc-additional-name",
  "cc-csc",
  "cc-exp-month",
  "cc-exp-year",
  "cc-exp",
  "cc-family-name",
  "cc-given-name",
  "cc-name",
  "cc-number",
  "cc-type",
  "country-name",
  "country",
  "current-password",
  "email",
  "family-name",
  "given-name",
  "honorific-prefix",
  "honorific-suffix",
  "impp",
  "language",
  "name",
  "new-password",
  "nickname",
  "organization-title",
  "organization",
  "photo",
  "postal-code",
  "sex",
  "street-address",
  "tel-area-code",
  "tel-country-code",
  "tel-extension",
  "tel-local-prefix",
  "tel-local-suffix",
  "tel-local",
  "tel-national",
  "tel",
  "transaction-amount",
  "transaction-currency",
  "url",
  "username",
] as const;
export type AutoCompleteValues = typeof autoCompleteValuesArray[number];
