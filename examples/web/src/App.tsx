import React from 'react'
import { Text, YStack } from 'tamagui'
import {
  AppButton,
  EmbeddedCard,
  InfoCard,
  SharedUIProvider,
  StatusBadge,
} from '../../../src'

export default function App() {
  return (
    <SharedUIProvider>
      <YStack padding="$4" gap="$4" minHeight="100vh">
        <InfoCard title="Web example">
          <Text>This example renders the embedded content with iframe.</Text>
          <StatusBadge label="ready" />
        </InfoCard>

        <EmbeddedCard
          heading="Embedded page"
          url="https://example.com"
          onMessage={(message: unknown) => console.log('iframe message', message)}
        />

        <AppButton onPress={() => alert('clicked')}>Click me</AppButton>
      </YStack>
    </SharedUIProvider>
  )
}
