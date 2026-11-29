import { Image as SanityImageComponent, type ImageProps } from 'next-sanity/image'

interface SanityImageProps extends Omit<ImageProps, 'src'> {
  src: any
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET

if (!projectId) throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID')
if (!dataset) throw new Error('Missing NEXT_PUBLIC_SANITY_DATASET')

export function SanityImage({ src, ...props }: SanityImageProps) {
  if (!src || !src.asset) {
    return <div className="bg-gray-300 rounded" style={{aspectRatio: props.width && props.height ? `${props.width}/${props.height}` : '1'}} />
  }

  return (
    <SanityImageComponent
      src={src}
      projectId={projectId}
      dataset={dataset}
      {...props}
    />
  )
}
