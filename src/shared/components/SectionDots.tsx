interface SectionDotsProps {
  activeCount?: 1 | 2 | 3
  activeIndex?: number
  total?: number
  onDotClick?: (index: number) => void
}

export function SectionDots({
  activeCount = 2,
  activeIndex,
  total = 3,
  onDotClick,
}: SectionDotsProps) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden={!onDotClick}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive =
          activeIndex !== undefined ? index === activeIndex : index < activeCount

        if (onDotClick) {
          return (
            <button
              key={index}
              type="button"
              onClick={() => onDotClick(index)}
              aria-label={`Scroll to section ${index + 1}`}
              className={
                isActive
                  ? 'size-1.5 rounded-full bg-[#141414] transition-colors'
                  : 'size-1.5 rounded-full bg-[#C9C6BF] transition-colors hover:bg-[#9E9B94]'
              }
            />
          )
        }

        return (
          <span
            key={index}
            className={
              isActive
                ? 'size-1.5 rounded-full bg-[#141414]'
                : 'size-1.5 rounded-full bg-[#C9C6BF]'
            }
          />
        )
      })}
    </span>
  )
}
