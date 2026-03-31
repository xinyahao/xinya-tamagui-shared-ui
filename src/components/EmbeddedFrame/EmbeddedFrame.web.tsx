import React, { useEffect, useMemo, useRef } from 'react'
import type { EmbeddedFrameProps } from './EmbeddedFrame.types'

export function EmbeddedFrame({
  url,
  title = 'embedded-frame',
  style,
  onMessage,
}: EmbeddedFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)

  useEffect(() => {
    if (!onMessage) return

    const handler = (event: MessageEvent) => {
      onMessage(event.data)
    }

    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [onMessage])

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
