import React from 'react'
import { Button, type ButtonProps } from 'tamagui'

export type AppButtonProps = ButtonProps

export function AppButton(props: AppButtonProps) {
  return (
    <Button
      backgroundColor="$brandPrimary"
      color="white"
      borderRadius="$6"
      pressStyle={{ opacity: 0.85 }}
      {...props}
    />
  )
}
