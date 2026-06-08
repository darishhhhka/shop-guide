import type React from "react";
import "./Title.scss";

type Props = { children: React.ReactNode };

export const Title = ({ children }: Props) => {
  return <div className="title">{children}</div>;
};
