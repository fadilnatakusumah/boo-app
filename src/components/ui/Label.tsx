import clsx from "clsx";
import { HTMLAttributes } from "react";

function Label({ className, ...props }: HTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={clsx(
        "rounded-3xl px-2 py-1 text-xs shadow-[0_0_5px_rgba(255,255,255,0.3)]",
        className
      )}
      {...props}
    >
      {props.children}
    </label>
  );
}

export default Label;
