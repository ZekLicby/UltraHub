import { useId, type ComponentPropsWithRef } from 'react'
import styles from './Textarea.module.css'

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  label: string
  helperText?: string
  error?: boolean | string
  success?: boolean
  fullWidth?: boolean
}

export function Textarea({
  label,
  helperText,
  error,
  success,
  fullWidth,
  id,
  className,
  ...rest
}: TextareaProps) {
  const autoId = useId()
  const textareaId = id ?? autoId
  const message = typeof error === 'string' ? error : helperText
  const helperId = message ? `${textareaId}-helper` : undefined

  return (
    <div
      className={[styles.field, className].filter(Boolean).join(' ')}
      data-full-width={fullWidth || undefined}
      data-invalid={error ? '' : undefined}
      data-valid={success ? '' : undefined}
      data-disabled={rest.disabled || undefined}
    >
      <label className={styles.label} htmlFor={textareaId}>
        {label}
      </label>
      <textarea
        id={textareaId}
        className={styles.control}
        aria-invalid={error ? true : undefined}
        aria-describedby={helperId}
        {...rest}
      />
      {message && (
        <span id={helperId} className={styles.helper}>
          {message}
        </span>
      )}
    </div>
  )
}
