export interface CartOrderProps {
  title: string
  titleId: string
  stepId: string
  nextStep: string
  isActive?: boolean
  extraAttrs: Record<string, string | boolean>
}
