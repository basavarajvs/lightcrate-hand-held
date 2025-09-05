import React, { ReactNode } from "react"
import { View, StyleSheet, ViewProps, TouchableOpacity, TouchableOpacityProps } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Text, TextProps } from "./Text"
import type { TxKeyPath } from "@/i18n"
import type { ThemedStyle } from "@/theme/context"

interface BaseCardProps extends ViewProps {
  /**
   * One of the different types of text presets.
   */
  preset?: "default" | "reversed"
  /**
   * Vertical alignment modifier.
   */
  verticalAlignment?: "top" | "center" | "space-between" | "force-footer-bottom"
  /**
   * Text which is looked up via i18n for heading.
   */
  headingTx?: TxKeyPath
  /**
   * The heading text to display if not using `headingTx`.
   */
  headingText?: string
  /**
   * Optional heading options to pass to i18n. Useful for interpolation
   * as well as explicitly setting locale or translation fallbacks.
   */
  headingTxOptions?: TextProps["txOptions"]
  /**
   * Style overrides for heading text.
   */
  headingStyle?: TextProps["style"]
  /**
   * Text which is looked up via i18n for content.
   */
  contentTx?: TxKeyPath
  /**
   * The content text to display if not using `contentTx`.
   */
  contentText?: string
  /**
   * Optional content options to pass to i18n. Useful for interpolation
   * as well as explicitly setting locale or translation fallbacks.
   */
  contentTxOptions?: TextProps["txOptions"]
  /**
   * Style overrides for content text.
   */
  contentStyle?: TextProps["style"]
  /**
   * Text which is looked up via i18n for footer.
   */
  footerTx?: TxKeyPath
  /**
   * The footer text to display if not using `footerTx`.
   */
  footerText?: string
  /**
   * Optional footer options to pass to i18n. Useful for interpolation
   * as well as explicitly setting locale or translation fallbacks.
   */
  footerTxOptions?: TextProps["txOptions"]
  /**
   * Style overrides for footer text.
   */
  footerStyle?: TextProps["style"]
  /**
   * Heading component override.
   */
  HeadingComponent?: ReactNode
  /**
   * Content component override.
   */
  ContentComponent?: ReactNode
  /**
   * Footer component override.
   */
  FooterComponent?: ReactNode
  /**
   * Right component.
   */
  RightComponent?: ReactNode
  /**
   * Left component.
   */
  LeftComponent?: ReactNode
  /**
   * Children components.
   */
  children?: ReactNode
  /**
   * Content text as a string.
   */
  content?: string
}

interface CardPressableProps extends BaseCardProps, TouchableOpacityProps {
  onPress: TouchableOpacityProps["onPress"]
}

interface CardViewProps extends BaseCardProps, ViewProps {
  onPress?: never
}

type CardProps = CardPressableProps | CardViewProps

export function Card(props: CardProps) {
  const {
    preset = "default",
    verticalAlignment = "top",
    headingTx,
    headingText,
    headingTxOptions,
    headingStyle: headingStyleOverride,
    contentTx,
    contentText,
    contentTxOptions,
    contentStyle: contentStyleOverride,
    footerTx,
    footerText,
    footerTxOptions,
    footerStyle: footerStyleOverride,
    HeadingComponent,
    ContentComponent,
    FooterComponent,
    RightComponent,
    LeftComponent,
    children,
    content,
    style: styleOverride,
    ...rest
  } = props

  const { theme } = useAppTheme()

  const isReversed = preset === "reversed"
  const $textColor = isReversed ? theme.colors?.onPrimary : theme.colors?.onSurface
  const $headingColor = isReversed ? theme.colors?.onPrimary : theme.colors?.onSurface
  const $contentColor = isReversed ? theme.colors?.onPrimary : theme.colors?.onSurfaceVariant
  const $footerColor = isReversed ? theme.colors?.onPrimary : theme.colors?.onSurfaceVariant
  const $backgroundColor = isReversed ? theme.colors?.secondary : theme.colors?.surface
  const $borderColor = isReversed ? theme.colors?.secondary : theme.colors?.outline

  const isHeadingPresent = !!(HeadingComponent || headingTx || headingText)
  const isContentPresent = !!(ContentComponent || contentTx || contentText || content)
  const isFooterPresent = !!(FooterComponent || footerTx || footerText)

  const contentLayoutStyle = [
    $contentContainerStyle,
    verticalAlignment === "top" && $topContentContainer,
    verticalAlignment === "center" && $centerContentContainer,
    verticalAlignment === "space-between" && $spaceBetweenContentContainer,
    verticalAlignment === "force-footer-bottom" && $forceFooterBottomContentContainer,
  ]

  const cardContent = (
    <>
      {LeftComponent}
      
      <View style={$contentWrapper}>
        <View style={contentLayoutStyle}>
          {isHeadingPresent && (
            <View>
              {HeadingComponent || (
                <Text
                  weight="bold"
                  size="md"
                  text={headingText}
                  tx={headingTx}
                  txOptions={headingTxOptions}
                  style={[$headingStyle, { color: $headingColor }, headingStyleOverride]}
                />
              )}
            </View>
          )}

          {isContentPresent && (
            <View style={$contentWrapper}>
              {ContentComponent || (
                <Text
                  weight="normal"
                  size="sm"
                  text={contentText || content}
                  tx={contentTx}
                  txOptions={contentTxOptions}
                  style={[$contentStyle, { color: $contentColor }, contentStyleOverride]}
                />
              )}
            </View>
          )}

          {isFooterPresent && (
            <View>
              {FooterComponent || (
                <Text
                  weight="normal"
                  size="xs"
                  text={footerText}
                  tx={footerTx}
                  txOptions={footerTxOptions}
                  style={[$footerStyle, { color: $footerColor }, footerStyleOverride]}
                />
              )}
            </View>
          )}
        </View>

        {children}
      </View>

      {RightComponent}
    </>
  )

  const cardStyle = [
    $cardStyle,
    { 
      backgroundColor: $backgroundColor,
      borderColor: $borderColor,
    },
    styleOverride,
  ]

  if ("onPress" in props && props.onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        {...rest}
      >
        {cardContent}
      </TouchableOpacity>
    )
  }

  return (
    <View
      style={cardStyle}
      {...rest}
    >
      {cardContent}
    </View>
  )
}

const $cardStyle = {
  borderRadius: 12,
  padding: 24,
  marginBottom: 24,
  borderWidth: 1,
  elevation: 2,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  flexDirection: "row" as const,
  alignItems: "stretch" as const,
}

const $contentWrapper = {
  flex: 1,
  alignSelf: "flex-start" as const,
}

const $contentContainerStyle = {
  flex: 1,
  justifyContent: "flex-start" as const,
}

const $topContentContainer = {
  justifyContent: "flex-start" as const,
}

const $centerContentContainer = {
  justifyContent: "center" as const,
}

const $spaceBetweenContentContainer = {
  justifyContent: "space-between" as const,
}

const $forceFooterBottomContentContainer = {
  justifyContent: "space-between" as const,
}

const $headingStyle = {
  marginBottom: 12,
}

const $contentStyle = {
  marginBottom: 12,
}

const $footerStyle = {}