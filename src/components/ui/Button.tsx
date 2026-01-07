import clsx from "clsx";
import { HTMLAttributes } from "react";

function Button({ children, className }: HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={clsx(
        "uppercase whitespace-nowrap bg-primary py-3 font-semibold px-9 inline rounded-3xl text-black",
        className
      )}
    >
      {children}
    </button>
  );
}

export default Button;
