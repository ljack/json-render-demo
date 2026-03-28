"use client";

import { useState } from "react";
import { defineRegistry, useBoundProp, useFieldValidation } from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import type { ShadcnProps } from "@json-render/shadcn/catalog";
import type { BaseComponentProps } from "@json-render/react";
import { catalog } from "./catalog";
import { actionHandlers } from "./actions";

// Responsive form field layout: inline on md+, stacked on mobile
function FormField({
  label,
  htmlFor,
  error,
  children,
}: {
  label?: string;
  htmlFor?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(100px,_0.4fr)_1fr] gap-x-4 gap-y-1.5 items-start">
      {label ? (
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-[var(--foreground)] md:text-right md:pt-2 select-none"
        >
          {label}
        </label>
      ) : (
        <div className="hidden md:block" />
      )}
      <div className="space-y-1.5">
        {children}
        {error && (
          <p className="text-xs text-[var(--destructive)]">{error}</p>
        )}
      </div>
    </div>
  );
}

const formComponents = {
  Input: ({
    props,
    bindings,
    emit,
  }: BaseComponentProps<ShadcnProps<"Input">>) => {
    const [boundValue, setBoundValue] = useBoundProp(props.value, bindings?.value);
    const [localValue, setLocalValue] = useState("");
    const isBound = !!bindings?.value;
    const value = isBound ? (boundValue ?? "") : localValue;
    const setValue = isBound ? setBoundValue : setLocalValue;
    const validateOn = props.validateOn ?? "blur";
    const hasValidation = !!(bindings?.value && props.checks?.length);
    const { errors, validate } = useFieldValidation(
      bindings?.value ?? "",
      hasValidation ? { checks: props.checks ?? [], validateOn } : undefined
    );

    return (
      <FormField label={props.label} htmlFor={props.name} error={errors[0]}>
        <input
          id={props.name ?? undefined}
          name={props.name ?? undefined}
          type={props.type ?? "text"}
          placeholder={props.placeholder ?? ""}
          value={String(value)}
          onChange={(e) => {
            setValue(e.target.value);
            if (hasValidation && validateOn === "change") validate();
          }}
          onKeyDown={(e) => { if (e.key === "Enter") emit("submit"); }}
          onFocus={() => emit("focus")}
          onBlur={() => {
            if (hasValidation && validateOn === "blur") validate();
            emit("blur");
          }}
          className="h-9 w-full rounded-md border border-[var(--input)] bg-transparent px-3 py-1 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-[var(--muted-foreground)] focus-visible:border-[var(--ring)] focus-visible:ring-[var(--ring)]/50 focus-visible:ring-[3px] disabled:opacity-50"
        />
      </FormField>
    );
  },

  Textarea: ({
    props,
    bindings,
  }: BaseComponentProps<ShadcnProps<"Textarea">>) => {
    const [boundValue, setBoundValue] = useBoundProp(props.value, bindings?.value);
    const [localValue, setLocalValue] = useState("");
    const isBound = !!bindings?.value;
    const value = isBound ? (boundValue ?? "") : localValue;
    const setValue = isBound ? setBoundValue : setLocalValue;
    const validateOn = props.validateOn ?? "blur";
    const hasValidation = !!(bindings?.value && props.checks?.length);
    const { errors, validate } = useFieldValidation(
      bindings?.value ?? "",
      hasValidation ? { checks: props.checks ?? [], validateOn } : undefined
    );

    return (
      <FormField label={props.label} htmlFor={props.name} error={errors[0]}>
        <textarea
          id={props.name ?? undefined}
          name={props.name ?? undefined}
          placeholder={props.placeholder ?? ""}
          rows={props.rows ?? 3}
          value={String(value)}
          onChange={(e) => {
            setValue(e.target.value);
            if (hasValidation && validateOn === "change") validate();
          }}
          onBlur={() => {
            if (hasValidation && validateOn === "blur") validate();
          }}
          className="w-full rounded-md border border-[var(--input)] bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] outline-none placeholder:text-[var(--muted-foreground)] focus-visible:border-[var(--ring)] focus-visible:ring-[var(--ring)]/50 focus-visible:ring-[3px] disabled:opacity-50 resize-y"
        />
      </FormField>
    );
  },

  Select: ({
    props,
    bindings,
    emit,
  }: BaseComponentProps<ShadcnProps<"Select">>) => {
    const [boundValue, setBoundValue] = useBoundProp(props.value, bindings?.value);
    const [localValue, setLocalValue] = useState("");
    const isBound = !!bindings?.value;
    const value = isBound ? (boundValue ?? "") : localValue;
    const setValue = isBound ? setBoundValue : setLocalValue;
    const rawOptions = props.options ?? [];
    const options = rawOptions.map((opt) => typeof opt === "string" ? opt : String(opt ?? ""));
    const validateOn = props.validateOn ?? "change";
    const hasValidation = !!(bindings?.value && props.checks?.length);
    const { errors, validate } = useFieldValidation(
      bindings?.value ?? "",
      hasValidation ? { checks: props.checks ?? [], validateOn } : undefined
    );

    return (
      <FormField label={props.label} htmlFor={props.name} error={errors[0]}>
        <select
          id={props.name ?? undefined}
          name={props.name ?? undefined}
          value={String(value)}
          onChange={(e) => {
            setValue(e.target.value);
            if (hasValidation && validateOn === "change") validate();
            emit("change");
          }}
          className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--background)] px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-[var(--ring)] focus-visible:ring-[var(--ring)]/50 focus-visible:ring-[3px] disabled:opacity-50"
        >
          {props.placeholder && (
            <option value="" disabled>{props.placeholder}</option>
          )}
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </FormField>
    );
  },

  Checkbox: ({
    props,
    bindings,
    emit,
  }: BaseComponentProps<ShadcnProps<"Checkbox">>) => {
    const [boundValue, setBoundValue] = useBoundProp(props.checked, bindings?.checked);
    const [localValue, setLocalValue] = useState(false);
    const isBound = !!bindings?.checked;
    const checked = isBound ? !!boundValue : localValue;
    const setChecked = isBound
      ? (v: boolean) => setBoundValue(v)
      : setLocalValue;

    return (
      <div className="grid grid-cols-1 md:grid-cols-[minmax(100px,_0.4fr)_1fr] gap-x-4 gap-y-1.5 items-center">
        <div className="hidden md:block" />
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => {
              setChecked(e.target.checked);
              emit("change");
            }}
            className="h-4 w-4 rounded border-[var(--input)] accent-[var(--primary)]"
          />
          <span className="text-sm">{props.label}</span>
        </label>
      </div>
    );
  },

  Switch: ({
    props,
    bindings,
    emit,
  }: BaseComponentProps<ShadcnProps<"Switch">>) => {
    const [boundValue, setBoundValue] = useBoundProp(props.checked, bindings?.checked);
    const [localValue, setLocalValue] = useState(false);
    const isBound = !!bindings?.checked;
    const checked = isBound ? !!boundValue : localValue;
    const setChecked = isBound
      ? (v: boolean) => setBoundValue(v)
      : setLocalValue;

    return (
      <div className="grid grid-cols-1 md:grid-cols-[minmax(100px,_0.4fr)_1fr] gap-x-4 gap-y-1.5 items-center">
        <label className="text-sm font-medium text-[var(--foreground)] md:text-right select-none">
          {props.label}
        </label>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => {
            setChecked(!checked);
            emit("change");
          }}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors ${
            checked ? "bg-[var(--primary)]" : "bg-[var(--input)]"
          }`}
        >
          <span
            className={`pointer-events-none block h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
              checked ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    );
  },
};

export const { registry } = defineRegistry(catalog, {
  components: {
    ...shadcnComponents,
    ...formComponents,
  } as unknown as Parameters<
    typeof defineRegistry<typeof catalog>
  >[1]["components"],
  actions: actionHandlers,
});
