import { canvas, layers, type LayerName } from '../assets/layers'
import { CampaignImage } from './CampaignImage'

// Displacement is relative to the photograph. Depth also controls cursor parallax.
const scene: [LayerName, number, number, number][] = [
  ['petalFar', 9, -114, -0.35],
  ['leaf', 20, -65, 0.65],
  ['dropRight', 39, -122, 1.05],
  ['dropSmall', -74, -34, 0.9],
  ['petal', -16, -22, 1.2],
  ['drop', 9, -49, -0.65],
  ['cleanser', 7, 56, -0.25],
  ['cream', -30, -27, -0.5],
  ['serum', 0, 0, 0.5],
  ['petalLight', -46, 66, 1.45],
  ['leafSmall', -30, 32, 0.8],
  ['dropLow', -47, -3, 1.2],
  ['dropTiny', 14, 34, 0.9],
]

export function StillLife({ explore }: { explore: () => void }) {
  return (
    <div className="artwork">
      <div className="stage">
        <div className="composition">
          <div className="ground-shadow" />
          {scene.map(([name, dx, dy, depth]) => {
            const [x, y, w] = layers[name].box
            return (
              <div className={`layer layer-${name}`} key={name} data-depth={depth}
                style={{ left: percent(x + dx), top: percent(y + dy), width: percent(w) }}>
                <div data-float={name}>
                  <CampaignImage name={name} />
                </div>
              </div>
            )
          })}
        </div>
        <button type="button" className="art-link" onClick={explore}
          aria-label="View Petal Cleanser, Bloom Serum and Dew Cream" aria-haspopup="dialog" />
      </div>
    </div>
  )
}

function percent(value: number) {
  return `${(value / canvas) * 100}%`
}
