import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { FormErrors } from '../utils/validation';

/**
 * Small form helper: holds values, validates on submit, re-validates live after the
 * first submit attempt, and moves focus to the error summary when validation fails.
 * Values live only in React state (memory) — never in localStorage.
 */
export function useValidatedForm<T extends object>(
  initial: T,
  validate: (v: T) => FormErrors<T>,
  onValid: (v: T) => void,
) {
  const [values, setValues] = useState<T>(initial);
  const [attempted, setAttempted] = useState(false);
  const summaryRef = useRef<HTMLDivElement | null>(null);

  const errors: FormErrors<T> = attempted ? validate(values) : {};

  const set = useCallback(<K extends keyof T>(key: K, value: T[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  // Incremented on every failed submit; the effect below then focuses the (now rendered) error summary
  // so screen readers announce the problems.
  const [failedSubmits, setFailedSubmits] = useState(0);
  useEffect(() => {
    if (failedSubmits > 0) summaryRef.current?.focus();
  }, [failedSubmits]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const found = validate(values);
    if (Object.keys(found).length) {
      setFailedSubmits((n) => n + 1);
      return;
    }
    onValid(values);
  };

  const reset = () => {
    setValues(initial);
    setAttempted(false);
    setFailedSubmits(0);
  };

  return {
    values,
    set,
    errors,
    errorList: Object.entries(errors).filter(([, m]) => Boolean(m)) as [string, string][],
    handleSubmit,
    reset,
    summaryRef: (el: HTMLDivElement | null) => {
      summaryRef.current = el;
    },
  };
}
