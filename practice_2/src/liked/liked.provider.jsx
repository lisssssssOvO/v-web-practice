import { useState, useEffect } from "react";
import { LikedContext } from "./liked.context";

export const LikedProvider = ({ children }) => {
  const [likes, setLikes] = useState(() => {
    const saved = localStorage.getItem("liked");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("liked", JSON.stringify(likes));
  }, [likes]);

  const addToLiked = (product) => {
    setLikes((prev) =>
      prev.find((i) => i.id === product.id)
        ? prev.filter((i) => i.id !== product.id)
        : [...prev, product]
    );
  };

  const clearLiked = () => setLikes([]);

  return (
    <LikedContext.Provider value={{ likes, addToLiked, clearLiked }}>
      {children}
    </LikedContext.Provider>
  );
};
