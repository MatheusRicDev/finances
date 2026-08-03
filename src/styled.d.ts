import 'styled-components'
import type { ThemeColors } from './types'

declare module 'styled-components' {
  export interface DefaultTheme extends ThemeColors {}
}
