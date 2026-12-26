"""Cut one painted room into upright parts, so a big world can load near the player.

    python3 scripts/slice.py room.png scenes/<world>/<room> [widest part, 520]

Saves ground-1.webp, ground-2.webp and so on, and prints the layer entries for
layers.js. The room is painted at the size it is shown. Its artboard is twice as
large, so guests can be painted twice as sharp. Needs Python with Pillow.
"""
import math
import pathlib
import sys

from PIL import Image

OVERLAP = 2  # Neighbours share two pixels, so no seam can show between them.


def cuts(width, widest=520):
    count = math.ceil(width / widest)
    edges = [round(width * i / count) for i in range(count + 1)]
    return [(a, min(width, b + OVERLAP)) for a, b in zip(edges, edges[1:])]


def slice_room(room, folder, name='ground', widest=520, quality=82):
    folder = pathlib.Path(folder)
    folder.mkdir(parents=True, exist_ok=True)
    layers = []
    for n, (left, right) in enumerate(cuts(room.width, widest), 1):
        file = folder / f'{name}-{n}.webp'
        room.crop((left, 0, right, room.height)).convert('RGB').save(file, quality=quality, method=6)
        layers.append({'id': 'ground', 'file': file.as_posix(), 'x': 2 * left, 'y': 0,
                       'width': 2 * (right - left), 'height': 2 * room.height, 'detail': .5, 'ground': True})
    return layers


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    for layer in slice_room(Image.open(sys.argv[1]), sys.argv[2], widest=int(sys.argv[3]) if len(sys.argv) > 3 else 520):
        print(layer)
