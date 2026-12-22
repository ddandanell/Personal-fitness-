import { useEffect, useRef, useState } from 'react'
import { responsiveSource } from './EditorialPhoto'

type WellnessImageProps = {
  src: string
  alt: string
  width: number
  height: number
  sizes?: string
  eager?: boolean
  className?: string
}

/** Photo frame with a warm-stone shimmer that cross-fades into the loaded image. */
export function WellnessImage({ src, alt, width, height, sizes, eager = false, className = '' }: WellnessImageProps) {
  const [loaded, setLoaded] = useState(false)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const image = imageRef.current
    setLoaded(Boolean(image?.complete && image.naturalWidth > 0))
  }, [src])

  return (
    <span className={'wellness-image' + (loaded ? ' is-loaded' : '') + (className ? ' ' + className : '')}>
      <span className="wellness-image-shimmer" aria-hidden="true" />
      <img
        ref={imageRef}
        src={src}
        srcSet={responsiveSource(src)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
      />
    </span>
  )
}
