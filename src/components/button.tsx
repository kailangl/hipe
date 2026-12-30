import { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export function CartoonButton(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={twMerge(
        "flex justify-items-center items-center text-center gap-1 p-1 bg-white text-black font-extrabold  rounded-xl border-4 border-black shadow-[4px_4px_0px_0px_#000] hover:shadow-[2px_2px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-150 ease-in-out cursor-pointer",
        props.className,
      )}
    />
  );
}

export function Button(props: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={twMerge(
        "flex items-center gap-1 bg-base rounded-md px-2 py-1 cursor-pointer",
        props.className,
      )}
    />
  );
}

import Link from "next/link";
import type { ChangeEvent, ReactNode } from "react";
import { ChevronDown, LoaderCircle } from "lucide-react";
import Image from "next/image";

type ButtonProps = {
  label: string;
  href?: string;
  variant?:
    | "default"
    | "link"
    | "loading"
    | "red"
    | "secondary"
    | "citrus"
    | "bubblegum"
    | "outline"
    | "ghost";
  disabled?: boolean;
  onClick?: () => void;
};

type InputProps = {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: string;
  icon?: ReactNode;
  className?: string;
};

type SelectProps = {
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  options: Array<{ label: string; value: string }>;
  placeholder?: string;
  className?: string;
};

type DemoCardProps = {
  title?: string;
  description?: string;
};

type BigCardProps = {
  title?: string;
  description?: string;
  children?: ReactNode;
};

type PageShellProps = {
  children?: ReactNode;
  title?: string;
  subtitle?: string;
};

type SwitchProps = {
  enabled?: boolean;
  label?: string;
};

type CheckboxProps = {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
};

type LoadingWidgetProps = {
  label?: string;
  description?: string;
};

export function ButtonN({
  label,
  href,
  variant = "default",
  disabled = false,
  onClick,
}: ButtonProps) {
  const baseClasses =
    "inline-flex min-h-12 w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-zinc-950 sm:w-auto";

  const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
    default:
      "border-2 border-zinc-200 bg-white text-zinc-700 hover:border-violet-300 hover:bg-violet-50 focus:ring-violet-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-violet-500 dark:hover:bg-zinc-800 dark:focus:ring-violet-700",
    link: "bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-[0_10px_30px_-12px_rgba(124,58,237,0.55)] hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-400 focus:ring-violet-400 dark:shadow-[0_10px_30px_-12px_rgba(124,58,237,0.75)] dark:focus:ring-violet-600",
    loading:
      "cursor-wait border-2 border-zinc-200 bg-zinc-100 text-zinc-500 focus:ring-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:focus:ring-zinc-600",
    red: "border-2 border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300 hover:bg-rose-100 focus:ring-rose-300 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300 dark:hover:border-rose-700 dark:hover:bg-rose-900 dark:focus:ring-rose-800",
    secondary:
      "bg-teal-400 text-zinc-900 shadow-sm hover:bg-teal-300 focus:ring-teal-300 dark:bg-teal-500 dark:text-zinc-950 dark:hover:bg-teal-400 dark:focus:ring-teal-700",
    citrus:
      "bg-amber-400 text-zinc-900 shadow-sm hover:bg-amber-300 focus:ring-amber-300 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 dark:focus:ring-amber-700",
    bubblegum:
      "bg-pink-500 text-white shadow-[0_10px_30px_-12px_rgba(236,72,153,0.55)] hover:bg-pink-400 focus:ring-pink-300 dark:bg-pink-600 dark:hover:bg-pink-500 dark:focus:ring-pink-800",
    outline:
      "border-2 border-zinc-900 bg-transparent text-zinc-900 hover:bg-zinc-900 hover:text-white focus:ring-zinc-400 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-zinc-900 dark:focus:ring-zinc-500",
    ghost:
      "border-2 border-transparent bg-transparent text-zinc-600 hover:bg-zinc-100 focus:ring-zinc-300 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:focus:ring-zinc-600",
  };

  const stateClasses = disabled ? "pointer-events-none opacity-60" : "";
  const isLoading = variant === "loading";
  const content = (
    <>
      {isLoading ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : null}
      {label}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses[variant]} ${stateClasses}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${stateClasses}`}
    >
      {content}
    </button>
  );
}

export function Input({
  label,
  placeholder = "Digite algo",
  value,
  onChange,
  type = "text",
  icon,
  className = "",
}: InputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <div className={twMerge(`flex w-full flex-col gap-2`, className)}>
      {label ? (
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </span>
      ) : null}
      <div className="flex items-center rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-sm transition-all duration-200 focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-200 dark:border-zinc-700 dark:bg-zinc-900 dark:focus-within:border-roxo dark:focus-within:ring-roxo/50">
        {icon ? (
          <span className="mr-3 text-zinc-400 dark:text-zinc-500">{icon}</span>
        ) : null}
        <input
          type={type}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-zinc-700 outline-none placeholder:text-zinc-400 dark:text-zinc-200 dark:placeholder:text-zinc-600"
        />
      </div>
    </div>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  placeholder = "Selecione",
  className = "",
}: SelectProps) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange?.(event.target.value);
  };

  return (
    <label className={`flex w-full flex-col gap-2 ${className}`}>
      {label ? (
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {label}
        </span>
      ) : null}
      <div className="relative">
        <select
          value={value}
          onChange={handleChange}
          className="w-full appearance-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 pr-10 text-sm text-zinc-700 shadow-sm outline-none transition-all duration-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-200 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:focus:border-violet-500 dark:focus:ring-violet-900/50"
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
      </div>
    </label>
  );
}

export function Checkbox({
  label = "Selecionado",
  checked = true,
  disabled = false,
}: CheckboxProps) {
  return (
    <label
      className={`flex items-center gap-2 text-sm ${
        disabled
          ? "text-zinc-400 dark:text-zinc-600"
          : "text-zinc-700 dark:text-zinc-300"
      }`}
    >
      <span className="relative flex items-center">
        <input
          type="checkbox"
          defaultChecked={checked}
          disabled={disabled}
          className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-zinc-300 bg-white transition-all checked:border-violet-600 checked:bg-violet-600 dark:border-zinc-600 dark:bg-zinc-900 dark:checked:border-violet-500 dark:checked:bg-violet-500"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 transition-opacity peer-checked:opacity-100">
          ✓
        </span>
      </span>
      <span>{label}</span>
    </label>
  );
}

export function Switch({ enabled = true, label = "Ativo" }: SwitchProps) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-sm text-zinc-600 dark:text-zinc-400">{label}</span>
      <button
        type="button"
        aria-pressed={enabled}
        className={`relative inline-flex h-7 w-12 items-center rounded-full border shadow-inner transition-colors ${
          enabled
            ? "border-zinc-200 bg-gradient-to-r from-violet-600 to-fuchsia-500 dark:border-zinc-700"
            : "border-zinc-200 bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-700"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform dark:bg-zinc-200 ${
            enabled ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </label>
  );
}

export function DemoCard({
  title = "Card bonito",
  description = "Uma demonstração simples de card com controles visuais.",
}: DemoCardProps) {
  return (
    <div className="rounded-[24px] border border-zinc-200 bg-zinc-50 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
          {title}
        </h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-3 py-3 dark:border-zinc-800 dark:bg-zinc-950">
        <Checkbox label="Selecionado" />
        <Switch enabled={true} label="Ativo" />
      </div>
    </div>
  );
}

export function BigCard({
  title = "Preview do componente",
  description = "Uma caixa grande e bonita para mostrar a UI com destaque.",
  children,
}: BigCardProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="h-1.5 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400" />
      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-500">
            Review preview
          </p>
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">
            {title}
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        </div>

        <div className="rounded-[20px] border border-zinc-200 bg-white p-5 shadow-inner dark:border-zinc-800 dark:bg-zinc-950">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LoadingWidget({
  label = "Carregando...",
  description = "Só um instante, estamos preparando tudo.",
}: LoadingWidgetProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <div className="h-2.5 w-2.5 rounded-full bg-teal-400" />
      </div>

      <div className="flex flex-col items-center justify-center gap-4 px-6 py-10 text-center">
        <Image
          src="/gif_loading.gif"
          alt="Loading animation"
          width={120}
          height={120}
          unoptimized
          className="mb-4 rounded-xl invert dark:invert-0"
        />

        <div>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {label}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            {description}
          </p>
        </div>

        <div className="flex w-full max-w-[180px] gap-1.5">
          <span className="h-1.5 flex-1 animate-pulse rounded-full bg-violet-500/70" />
          <span className="h-1.5 flex-1 animate-pulse rounded-full bg-fuchsia-500/70 [animation-delay:150ms]" />
          <span className="h-1.5 flex-1 animate-pulse rounded-full bg-amber-400/70 [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}

export function PageShell({
  children,
  title = "Preview do componente",
  subtitle = "Uma coleção simples de componentes para testar visualmente.",
}: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-zinc-950">
      <main className="w-full max-w-3xl rounded-[32px] border border-zinc-200 bg-white p-8 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.18)] dark:border-zinc-800 dark:bg-zinc-900 sm:p-10">
        <div className="mb-8 space-y-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rotate-6 rounded-sm bg-violet-600" />
            <span className="h-2.5 w-2.5 -rotate-3 rounded-sm bg-pink-500" />
            <span className="h-2.5 w-2.5 rotate-12 rounded-sm bg-amber-400" />
            <span className="h-2.5 w-2.5 -rotate-6 rounded-sm bg-teal-400" />
          </div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-500">
            Preview do componente
          </p>
          <h1 className="text-3xl font-semibold text-zinc-900 dark:text-white">
            {title}
          </h1>
          <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        </div>

        <div className="space-y-8">{children}</div>
      </main>
    </div>
  );
}
