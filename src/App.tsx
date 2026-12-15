import { ThemeSwitcher } from "@/components/theme-switcher";

import "./patterns";
import { useState, type ReactNode } from "react";
import { getBit, mapBits, shrink } from "@/lib/UBigInt64";
import { getRandomPattern } from "./patterns";
import { randomItem } from "@/lib/utils";

function App() {
  const [placedTiles, setPlacedTiles] = useState(0n);
  const [hoveredTiles, setHoveredTiles] = useState(0n);
  const [shakingTiles, setShakingTiles] = useState(0n);
  const [removedTiles, setRemovedTiles] = useState(0n);
  const [tileColors, setTileColors] = useState(
    Array.from<string>({ length: 64 }).fill(""),
  );

  const [pieces, setPieces] = useState([
    getRandomPattern(),
    getRandomPattern(),
    getRandomPattern(),
  ]);

  return (
    <>
      <header className="flex items-center justify-between px-8 py-4">
        <h1 className="text-2xl font-bold tracking-wide">Block Blast</h1>
        <ThemeSwitcher />
      </header>
      <main className="flex w-3/4 max-w-150 flex-col items-center justify-center">
        <div
          data-slot="board"
          className="grid aspect-square w-full grid-cols-8 grid-rows-8 border"
        >
          {Array.from({ length: 64 }).map((_, i) => (
            <Tile
              key={"board-tile-" + i}
              placed={!!getBit(placedTiles, i)}
              hovered={!!getBit(hoveredTiles, i)}
              shaking={!!getBit(shakingTiles, i)}
              removed={!!getBit(removedTiles, i)}
              color={tileColors[i]}
            />
          ))}
        </div>
        <div data-slot="tray" className="grid grid-cols-3">
          {pieces.map((piece, pi) => {
            const color = randomItem(colors);
            return (
              <div data-slot="piece" key={"piece-" + pi}>
                {mapBits(shrink(piece), (bit, bi) => (
                  <Tile
                    key={"piece-tile-" + bi}
                    placed={!!bit}
                    hovered={false}
                    shaking={false}
                    removed={false}
                    color={color}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
}

export default App;

/**
 * An individual square on the board or a piece
 */
const Tile = ({
  placed,
  hovered,
  shaking,
  removed,
  color,
}: {
  placed: boolean;
  hovered: boolean;
  shaking: boolean;
  removed: boolean;
  color: string;
}): ReactNode => (
  <span
    data-placed={placed || undefined}
    data-hovered={hovered || undefined}
    data-shaking={shaking || undefined}
    data-removed={removed || undefined}
    style={{
      "--bg": color,
    }}
    className="border bg-(--bg) [data-hovered]:opacity-50 [data-removed]:bg-transparent [data-shaking]:animate-spin"
  >
    &nbsp;
  </span>
);

type PieceProps = {
  pattern: bigint;
  color: string;
  onPlace: () => void;
  onHover: () => void;
};

const colors = [
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
  "cyan",
];
