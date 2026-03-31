import React from 'react'
import { Text, YStack, type YStackProps } from 'tamagui'

export interface InfoCardProps extends YStackProps {
  title: string
  children?: React.ReactNode
}

export function InfoCard({ title, children, ...rest }: InfoCardProps) {
  return (
    <YStack
      backgroundColor="$cardBg"
      borderRadius="$6"
      borderWidth={1}
      borderColor="$borderColor"
      padding="$4"
      gap="$3"
      {...rest}
    >
      <Text fontSize="$7" fontWeight="700">
        {title}
      </Text>
      {children}
    </YStack>
  )
}
