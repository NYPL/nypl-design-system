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

import { useReducer } from "react";

type Action = {
  // The fields that we are updating or reset them all at once.
  type: "category" | "comment" | "email" | "clear";
  payload?: string;
};
interface FeedbackBoxState {
  category?: string;
  comment: string;
  email?: string;
}

const initialState: FeedbackBoxState = {
  category: "comment",
  comment: "",
  email: "",
};

/**
 * Simple reducer to manage the internal state of the form
 * fields in the FeedbackBox component.
 */
function reducer(state: FeedbackBoxState, action: Action) {
  switch (action.type) {
    case "category":
      return {
        ...state,
        category: action.payload,
      };
    case "comment":
      return {
        ...state,
        comment: action.payload,
      };
    case "email":
      return {
        ...state,
        email: action.payload,
      };
    case "clear":
    default:
      return initialState;
  }
}

/**
 * DS internal helper reducer hook to manage internal state for the FeedbackBox
 * component. Note: this custom hook is not tested directly as it's an
 * implementation detail of the FeedbackBox component, following the guidance
 * of RTL: https://testing-library.com/docs/example-react-hooks-useReducer
 */
function useFeedbackBoxReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const setCategory = (category: string) =>
    dispatch({ type: "category", payload: category });
  const setComment = (comment: string) =>
    dispatch({ type: "comment", payload: comment });
  const setEmail = (email: string) =>
    dispatch({ type: "email", payload: email });
  const clearValues = () => dispatch({ type: "clear" });

  return { state, setCategory, setComment, setEmail, clearValues };
}

export default useFeedbackBoxReducer;
