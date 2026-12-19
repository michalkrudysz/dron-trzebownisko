import type { MouseEventHandler, ReactNode } from "react";
import classes from "./Button.module.scss";

interface ButtonProps {
  kind?: boolean;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export default function Button({ kind, children, onClick }: ButtonProps) {
  return kind === false ? (
    <button
      className={`${classes.button} ${classes.explore}`}
      onClick={onClick}
    >
      {children}
    </button>
  ) : (
    <button className={classes.button} onClick={onClick}>
      {children}
    </button>
  );
}
