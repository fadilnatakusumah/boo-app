import clsx from "clsx";
import { HTMLAttributes } from "react";

function Card({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "mb-6 p-4.5 rounded-3xl bg-black shadow-light",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
