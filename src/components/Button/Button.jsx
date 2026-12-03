import { ArrowRightIcon } from '../Icons/Icons'
import './Button.css'

export default function Button({
  children,
  href = '#',
  onClick,
  className = '',
  showArrow = true,
}) {
  const classes = `ui-button ${className}`.trim()

  const handleClick = (event) => {
    if (href === '#') {
      event.preventDefault()
    }
    if (onClick) {
      onClick(event)
    }
  }

  return (
    <a href={href} className={classes} onClick={handleClick}>
      <span>{children}</span>
      {showArrow && <ArrowRightIcon className="ui-button__arrow" />}
    </a>
  )
}
