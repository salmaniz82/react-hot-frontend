// hooks/useSliceRedux.js
import { useDispatch, useSelector } from "react-redux";
import { bindActionCreators } from "redux";

export function useSliceRedux(sliceModule, selector) {
  const dispatch = useDispatch();
  const state = useSelector(selector);

  const { default: _reducer, ...actions } = sliceModule;

  console.log("checing actions before bind", actions);

  const boundActions = bindActionCreators(actions, dispatch);

  return [state, boundActions];
}
