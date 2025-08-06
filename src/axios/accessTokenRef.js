import { useRef } from "react";

export default function useAccessTokenRef() {
  const accessTokenRef = useRef();

  return accessTokenRef;
}
