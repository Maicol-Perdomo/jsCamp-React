import { createElement } from "react"
import { useRouter } from "../hooks/useRouter.jsx"

export function Route({ path, component: Component }) {
  const { currentPath } = useRouter()

  const isMatch = path === "*" || currentPath === path

  if (!isMatch) return null

  return createElement(Component)
}
