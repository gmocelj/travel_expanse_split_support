import type { ReactNode } from 'react'

interface FieldProps {
  id: string
  label: string
  /** Text appended to the label: "required" / "optional" in the page language. */
  mark: string
  error?: string
  hint?: string
  children: ReactNode
}

/** Props that tie an input to its error and hint text. */
export function describedBy(id: string, error: string | undefined, hint: string | undefined) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ')
  return {
    id,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': ids || undefined,
  }
}

/** A labelled form row: label (with required/optional in text), input, hint, inline error. */
export function Field({ id, label, mark, error, hint, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} <span className="font-normal text-muted-foreground">({mark})</span>
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive-foreground">
          {error}
        </p>
      )}
    </div>
  )
}
