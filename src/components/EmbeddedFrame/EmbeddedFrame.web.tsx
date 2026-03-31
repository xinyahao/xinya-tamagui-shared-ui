import React, { useEffect, useMemo, useRef } from 'react'
import type { EmbeddedFrameProps } from './EmbeddedFrame.types'

export function EmbeddedFrame({
  url,
  title = 'embedded-frame',
  style,
  allowedOrigins,
  onMessage,
}: EmbeddedFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const expectedOrigin = useMemo(() => {
    try {
      return new URL(url).origin
    } catch {
      return null
    }
  }, [url])
  const originAllowList = useMemo(
    () =>
      allowedOrigins && allowedOrigins.length > 0
        ? allowedOrigins
        : expectedOrigin
          ? [expectedOrigin]
          : null,
    [allowedOrigins, expectedOrigin]
  )

  useEffect(() => {
    if (!onMessage) return

    const handler = (event: MessageEvent) => {
      if (originAllowList && !originAllowList.includes(event.origin)) {
        return
      }
      onMessage(event.data)
    }

    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [onMessage, originAllowList])

  const mergedStyle = useMemo<React.CSSProperties>(
    () => ({
      width: '100%',
      height: '100%',
      border: 'none',
      ...(style ?? {}),
    }),
    [style]
  )

  return <iframe ref={iframeRef} src={url} title={title} style={mergedStyle} />
}
