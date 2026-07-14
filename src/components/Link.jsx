import { useRouter } from "../hooks/useRouter.jsx";

export function Link({ href, children, ...restOfProps }) {

  const { currentPath, navigateTo } = useRouter()
  const handleClick = (event) => {
    event.preventDefault();

    navigateTo(href)
  };

  return (
    <a className={currentPath === href ? "a-disabled" : ""} href={href} onClick={handleClick} {...restOfProps}>
      {children}
    </a>
  )
}
