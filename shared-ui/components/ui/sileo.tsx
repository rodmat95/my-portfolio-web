'use client'

import React from 'react'
import { useTheme } from 'next-themes'
import { Toaster as SileoToaster, sileo } from 'sileo'
import type { SileoOptions } from 'sileo'
import 'sileo/styles.css'

type ToasterProps = React.ComponentProps<typeof SileoToaster>

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  // Sileo renders inverted contrast by default (theme="dark" renders a white toast, theme="light" renders a black toast).
  // We map it so dark mode gets a sleek dark toast and light mode gets a clean light toast.
  const sileoTheme = mounted
    ? (resolvedTheme === 'dark' ? 'light' : 'dark')
    : 'system'

  return (
    <SileoToaster
      theme={sileoTheme}
      position="top-center"
      offset={{ top: 80 }}
      {...props}
    />
  )
}

const toast = {
  show: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.show({ description: input, ...options })
    }
    return sileo.show({ ...input, ...options })
  },
  success: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.success({ description: input, ...options })
    }
    return sileo.success({ ...input, ...options })
  },
  error: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.error({ description: input, ...options })
    }
    return sileo.error({ ...input, ...options })
  },
  info: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.info({ description: input, ...options })
    }
    return sileo.info({ ...input, ...options })
  },
  warning: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.warning({ description: input, ...options })
    }
    return sileo.warning({ ...input, ...options })
  },
  action: (input: string | SileoOptions, options?: SileoOptions) => {
    if (typeof input === 'string') {
      return sileo.action({ description: input, ...options })
    }
    return sileo.action({ ...input, ...options })
  },
  promise: <T,>(
    promise: Promise<T> | (() => Promise<T>),
    opts: {
      loading: SileoOptions
      success: SileoOptions | ((data: T) => SileoOptions)
      error: SileoOptions | ((err: unknown) => SileoOptions)
      action?: SileoOptions | ((data: T) => SileoOptions)
      position?: SileoOptions['position']
    }
  ) => {
    return sileo.promise(promise, opts as any)
  },
  dismiss: (id: string) => sileo.dismiss(id),
  clear: (position?: SileoOptions['position']) => sileo.clear(position)
}

export { Toaster, toast }
