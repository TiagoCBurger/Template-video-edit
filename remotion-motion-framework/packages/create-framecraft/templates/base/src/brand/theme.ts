import { brandTokens } from './tokens'

/**
 * Tema padrão do projeto.
 * Para criar variações (light mode, high-contrast, etc.),
 * crie novos objetos ThemeVars sobrescrevendo apenas as vars necessárias.
 */
export const defaultTheme = brandTokens

/**
 * Exemplo de como criar um tema alternativo:
 *
 * export const lightTheme: ThemeVars = {
 *   ...brandTokens,
 *   '--color-surface': '#ffffff',
 *   '--color-surface-elevated': '#f1f5f9',
 *   '--color-on-surface': '#0f172a',
 *   '--color-on-surface-muted': '#64748b',
 *   '--color-border': 'rgba(0,0,0,0.08)',
 * }
 */
