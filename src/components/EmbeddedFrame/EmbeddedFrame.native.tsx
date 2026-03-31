import React from 'react'
import { StyleSheet } from 'react-native'
import WebView from 'react-native-webview'
import type { EmbeddedFrameProps } from './EmbeddedFrame.types'

export function EmbeddedFrame({
  url,
  style,
  onMessage,
  injectedJavaScript,
}: EmbeddedFrameProps) {
  return (
    <WebView
      source={{ uri: url }}
      style={StyleSheet.flatten([styles.webview, style])}
      originWhitelist={['*']}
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
