import { useContext } from "react";
import { LikedContext } from "./liked.context";

export const useLiked = () => {
  const ctx = useContext(LikedContext);
  if (!ctx) throw new Error("useLiked must be used inside LikedProvider");
  return ctx;
};
