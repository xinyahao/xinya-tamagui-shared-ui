import React from 'react'
import { Text, XStack } from 'tamagui'

export type StatusTone = 'success' | 'warning' | 'danger'

export interface StatusBadgeProps {
  label: string
  tone?: StatusTone
}

const toneMap: Record<StatusTone, string> = {
  success: '$success',
  warning: '$warning',
  danger: '$danger',
}

export function StatusBadge({ label, tone = 'success' }: StatusBadgeProps) {
  return (
    <XStack
      alignItems="center"
      alignSelf="flex-start"
      backgroundColor={toneMap[tone]}
      borderRadius="$12"
      paddingHorizontal="$3"
      paddingVertical="$2"
    >
      <Text color="white" fontSize="$3" fontWeight="600">
        {label}
      </Text>
    </XStack>
  )
}
