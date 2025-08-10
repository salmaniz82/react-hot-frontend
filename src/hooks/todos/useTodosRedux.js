import * as todosSlice from "../../store/Redux/todosSlice.js";
import { useSliceRedux } from "../useSlicedRedux.js";

export function useTodosRedux() {
  return useSliceRedux(todosSlice, (state) => state.todos);
}
