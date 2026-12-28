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

import { useEffect, useState } from "react";

/**
 * DS internal helper hook to use state with prop dependencies.
 *
 * This hook should NOT be used by consuming apps. DS components should use
 * this hook rather than useState() whenever a change in state is expected
 * for a given prop from a consuming app. The hook updates the DS component
 * with useEffect().
 */
function useStateWithDependencies(initialValue: any): typeof initialValue {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return [value, setValue];
}

export default useStateWithDependencies;
