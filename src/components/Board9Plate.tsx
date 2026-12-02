import { DetailTeaser } from './DetailTeaser.tsx'

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

/** Figma frame `9` (node 1:996) is 15143×5135. The export caps the long edge
 * at 4096, so this is the full unaltered frame at 4096×1389. */
const board9PlateSize = { width: 4096, height: 1389 }

export function Board9Plate() {
  return (
    <img
      className="b8-plate"
      src={asset('board-9/board-9-plate.png')}
      width={board9PlateSize.width}
      height={board9PlateSize.height}
      alt="Hardware feasibility board covering detail output, technology reference, stretchable headband and wristband refinement, and the Arduino test."
      decoding="async"
      fetchPriority="high"
      draggable={false}
    />
  )
}

export function Board9Prompt() {
  return (
    <DetailTeaser
      image="board-9/hardware-teaser.webp"
      width={3749}
      height={2069}
      alt="Hardware test collage: a circular LED ring around an Arduino and breadboards, with two angled views marked in orange."
      dialogLabel="Hardware Feasibility Test"
      buttonLabel="see technic details"
      dialogClassName="b9-fit"
      prefetch="board-9/board-9-plate.png"
    >
      <Board9Plate />
    </DetailTeaser>
  )
}
