import React from 'react'
import { StyleSheet } from 'react-native'
import WebView from 'react-native-webview'
import type { EmbeddedFrameProps } from './EmbeddedFrame.types'

export function EmbeddedFrame({
  url,
  style,
  allowedOrigins,
  onMessage,
  injectedJavaScript,
}: EmbeddedFrameProps) {
  const originWhitelist = React.useMemo(() => {
    if (allowedOrigins && allowedOrigins.length > 0) {
      return allowedOrigins
    }
    try {
      return [new URL(url).origin]
    } catch {
      return ['https://*', 'http://*']
    }
  }, [allowedOrigins, url])

  return (
    <WebView
      source={{ uri: url }}
      style={StyleSheet.flatten([styles.webview, style])}
      originWhitelist={originWhitelist}
      javaScriptEnabled
      domStorageEnabled
      injectedJavaScript={injectedJavaScript}
      onMessage={(event) => {
        onMessage?.(event.nativeEvent.data)
      }}
    />
  )
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
  },
})
