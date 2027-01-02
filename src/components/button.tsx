import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function CartoonButton({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      {...props}
      className={twMerge(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-4 border-black bg-white px-4 py-2 text-center font-extrabold text-black shadow-[4px_4px_0px_0px_#000] transition-all duration-150 ease-in-out hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
        className
      )}
    />
  );
}

export function Button({
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      {...props}
      className={twMerge(
        "inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-base px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90",
        className
      )}
    />
  );
}
