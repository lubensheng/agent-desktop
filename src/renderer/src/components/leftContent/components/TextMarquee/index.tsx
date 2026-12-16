import { useRef, useState } from "react"

interface ViewProps {
  text: string;
}

function TextMarquee(props: ViewProps) {
  const { text } = props;
  const wrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isHover, setIsHover] = useState(false);
  const [needScroll] = useState(false);
  const [duration] = useState(0);
  const [gap] = useState(0);
  return (
    <div
      ref={wrapRef}
      className="text-marquee-wrap"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <span
        ref={contentRef}
        className="text-marquee-content"
        style={{
          transition: needScroll && isHover ? `transform ${duration}ms linear` : 'none',
          transform:
            needScroll && isHover
              ? `translateX(calc(-100% + ${wrapRef.current?.clientWidth ?? 0}px + ${gap}px))`
              : 'translateX(0)'
        }}
      >
        {text}
      </span>
    </div>
  )
}

export default TextMarquee
