import React from 'react'
import { Platform } from 'react-native'
import type { EmbeddedFrameProps } from './EmbeddedFrame.types'

let Impl: React.ComponentType<EmbeddedFrameProps>

if (Platform.OS === 'web') {
  Impl = require('./EmbeddedFrame.web').EmbeddedFrame
} else {
  Impl = require('./EmbeddedFrame.native').EmbeddedFrame
}

export const EmbeddedFrame = (props: EmbeddedFrameProps) => {
  return <Impl {...props} />
}