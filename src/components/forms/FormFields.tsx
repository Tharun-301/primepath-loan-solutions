import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { CircleAlert } from 'lucide-react';

const inputBase =
  'mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base text-navy-950 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-3';
const ok = 'border-navy-200 focus:border-navy-600 focus:ring-sky-200';
const bad = 'border-red-500 focus:border-red-600 focus:ring-red-100';

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
}

/** Label, hint and error message wiring shared by every field. */
function FieldShell({ id, label, required, hint, error, children }: FieldShellProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden="true">
            {' '}
            *
          </span>
        ) : (
          <span className="font-normal text-slate-500"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type BaseProps = { id: string; label: string; required?: boolean; hint?: ReactNode; error?: string };

export function TextField({ id, label, required, hint, error, className = '', ...rest }: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
      <input
        id={id}
        name={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${inputBase} ${error ? bad : ok} ${className}`}
        {...rest}
      />
    </FieldShell>
  );
}

export function SelectField({
  id,
  label,
  required,
  hint,
  error,
  children,
  ...rest
}: BaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
      <select
        id={id}
        name={id}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${inputBase} ${error ? bad : ok} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232f5592' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
        {...rest}
      >
        {children}
      </select>
    </FieldShell>
  );
}

export function TextAreaField({
  id,
  label,
  required,
  hint,
  error,
  ...rest
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} required={required} hint={hint} error={error}>
      <textarea
        id={id}
        name={id}
        rows={4}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${inputBase} ${error ? bad : ok} resize-y`}
        {...rest}
      />
    </FieldShell>
  );
}

export function RadioCards<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string; hint: string }[];
  value: T | '';
  onChange: (v: T) => void;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-sm font-semibold text-navy-900">
        {legend}
        <span className="text-red-600" aria-hidden="true">
          {' '}
          *
        </span>
      </legend>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {options.map((o) => {
          const checked = value === o.value;
          return (
            <label
              key={o.value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-sky-200 ${
                checked ? 'border-navy-700 bg-navy-50' : error ? 'border-red-500' : 'border-navy-200 hover:border-navy-400'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                required
                checked={checked}
                onChange={() => onChange(o.value)}
                aria-invalid={error ? true : undefined}
                className="mt-1 h-4 w-4 accent-navy-800"
              />
              <span>
                <span className="block text-sm font-semibold text-navy-900">{o.label}</span>
                <span className="block text-xs text-slate-500">{o.hint}</span>
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-start gap-1.5 text-sm text-red-700">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </fieldset>
  );
}

export function CheckboxField({
  id,
  checked,
  onChange,
  error,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-5 w-5 shrink-0 rounded accent-navy-800"
        />
        <label htmlFor={id} className="text-sm leading-relaxed text-slate-700">
          {children}
          <span className="text-red-600" aria-hidden="true">
            {' '}
            *
          </span>
        </label>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 ml-8 flex items-start gap-1.5 text-sm text-red-700">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Summary shown at the top of a form after a failed submit. It receives focus on submit, which makes
 * screen readers read it once. It is deliberately NOT a live region, so it doesn't interrupt on every keystroke.
 */
export function ErrorSummary({
  errors,
  refCallback,
}: {
  errors: [field: string, message: string][];
  refCallback: (el: HTMLDivElement | null) => void;
}) {
  if (!errors.length) return null;
  return (
    <div
      ref={refCallback}
      tabIndex={-1}
      aria-labelledby="error-summary-title"
      className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 focus:outline-none focus-visible:ring-3 focus-visible:ring-red-200"
    >
      <p id="error-summary-title" className="font-semibold">
        Please fix {errors.length === 1 ? 'this' : `these ${errors.length}`} before continuing:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {errors.map(([field, message]) => (
          <li key={field}>{message}</li>
        ))}
      </ul>
    </div>
  );
}
