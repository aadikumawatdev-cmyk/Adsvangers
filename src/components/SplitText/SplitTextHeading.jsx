import { useEffect, useRef, useState } from 'react'
import './SplitTextHeading.css'

export default function SplitTextHeading({
  as: Tag = 'h1',
  text,
  className = '',
  id,
  delayStep = 42,
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  let charIndex = 0
  const words = text.split(' ')

  return (
    <Tag
      ref={ref}
      id={id}
      className={`split-text ${visible ? 'is-visible' : ''} ${className}`}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="split-text__word" aria-hidden="true">
          {word.split('').map((char) => {
            const delay = `${charIndex * delayStep}ms`
            charIndex += 1
            return (
              <span key={charIndex} className="split-text__mask">
                <span
                  className="split-text__char"
                  style={{ animationDelay: delay }}
                >
                  {char}
                </span>
              </span>
            )
          })}
          {wIdx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  )
}
