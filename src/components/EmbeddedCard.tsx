import React from 'react'
import { Text, YStack, type YStackProps } from 'tamagui'
import { EmbeddedFrame, type EmbeddedFrameProps } from './EmbeddedFrame'

export interface EmbeddedCardProps
  extends Omit<EmbeddedFrameProps, 'style'>,
    YStackProps {
  heading?: string
  frameHeight?: number
}

export function EmbeddedCard({
  heading = 'Embedded content',
  frameHeight = 480,
  url,
  title,
  allowedOrigins,
  onMessage,
  injectedJavaScript,
  ...rest
}: EmbeddedCardProps) {
  return (
    <YStack gap="$3" {...rest}>
      <Text fontSize="$7" fontWeight="700">
        {heading}
      </Text>

      <YStack
        height={frameHeight}
        overflow="hidden"
        borderRadius="$6"
        borderWidth={1}
        borderColor="$borderColor"
      >
        <EmbeddedFrame
          url={url}
          title={title}
          allowedOrigins={allowedOrigins}
          onMessage={onMessage}
          injectedJavaScript={injectedJavaScript}
        />
      </YStack>
    </YStack>
  )
}
