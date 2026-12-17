import { useId } from 'react'
import campaign from '../assets/bloom.webp'
import { canvas, layers, type LayerName } from '../assets/layers'

export function CampaignImage({ name }: { name: LayerName }) {
  const id = useId()
  const { box, path } = layers[name]
  return (
    <svg viewBox={box.join(' ')} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={id}><path d={path} /></clipPath>
      </defs>
      <image href={campaign} width={canvas} height={canvas} clipPath={`url(#${id})`} />
    </svg>
  )
}
