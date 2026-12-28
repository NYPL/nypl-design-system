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

import { act, renderHook } from "@testing-library/react";
import MatchMedia from "../../__tests__/mediaMatchMock";
import useNYPLBreakpoints from "../useNYPLBreakpoints";

describe("useNYPLBreakpoints", () => {
  beforeAll(() => {
    new MatchMedia();

    window.resizeTo = function resizeTo(width, height) {
      Object.assign(this, {
        innerWidth: width,
        innerHeight: height,
        outerWidth: width,
        outerHeight: height,
      }).dispatchEvent(new this.Event("resize"));
    };
  });

  it("should report the correct media query match on window resize", () => {
    const { result } = renderHook(() => useNYPLBreakpoints());

    act(() => window.resizeTo(390, 600));
    expect(result.current).toEqual({
      isLargerThanSmall: false,
      isLargerThanMedium: false,
      isLargerThanLarge: false,
      isLargerThanXLarge: false,
      isLargerThanSmallMobile: false,
      isLargerThanLargeMobile: false,
      isLargerThanSmallTablet: false,
      isLargerThanLargeTablet: false,
      isLargerThanMobile: false,
      isLargerThanTablet: false,
    });

    act(() => window.resizeTo(480, 600));
    expect(result.current).toEqual({
      isLargerThanSmall: true,
      isLargerThanMedium: false,
      isLargerThanLarge: false,
      isLargerThanXLarge: false,
      isLargerThanSmallMobile: true,
      isLargerThanLargeMobile: false,
      isLargerThanSmallTablet: false,
      isLargerThanLargeTablet: false,
      isLargerThanMobile: false,
      isLargerThanTablet: false,
    });

    act(() => window.resizeTo(768, 600));
    expect(result.current).toEqual({
      isLargerThanSmall: true,
      isLargerThanMedium: true,
      isLargerThanLarge: false,
      isLargerThanXLarge: false,
      isLargerThanSmallMobile: true,
      isLargerThanLargeMobile: true,
      isLargerThanSmallTablet: false,
      isLargerThanLargeTablet: false,
      isLargerThanMobile: true,
      isLargerThanTablet: false,
    });

    act(() => window.resizeTo(1024, 600));
    expect(result.current).toEqual({
      isLargerThanSmall: true,
      isLargerThanMedium: true,
      isLargerThanLarge: true,
      isLargerThanXLarge: false,
      isLargerThanSmallMobile: true,
      isLargerThanLargeMobile: true,
      isLargerThanSmallTablet: true,
      isLargerThanLargeTablet: false,
      isLargerThanMobile: true,
      isLargerThanTablet: false,
    });

    act(() => window.resizeTo(1280, 600));
    expect(result.current).toEqual({
      isLargerThanSmall: true,
      isLargerThanMedium: true,
      isLargerThanLarge: true,
      isLargerThanXLarge: true,
      isLargerThanSmallMobile: true,
      isLargerThanLargeMobile: true,
      isLargerThanSmallTablet: true,
      isLargerThanLargeTablet: true,
      isLargerThanMobile: true,
      isLargerThanTablet: true,
    });
  });
});
