import React from 'react'
import { Text, YStack } from 'tamagui'
import {
  AppButton,
  EmbeddedCard,
  InfoCard,
  SharedUIProvider,
  StatusBadge,
} from '../../src'

export default function App() {
  return (
    <SharedUIProvider>
      <YStack flex={1} padding="$4" gap="$4">
        <InfoCard title="Mobile example">
          <Text>This example renders the embedded content with WebView.</Text>
          <StatusBadge label="ready" />
        </InfoCard>

        <EmbeddedCard
          flex={1}
          frameHeight={500}
          heading="Embedded page"
          url="https://example.com"
          onMessage={(message) => console.log('webview message', message)}
        />

        <AppButton onPress={() => console.log('clicked')}>Tap me</AppButton>
      </YStack>
    </SharedUIProvider>
  )
}
