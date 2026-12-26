"""Paint the builder's test corner. Original art, made only of shapes drawn here.

    python3 tests/fixtures/test-corner/paint.py

The rooms are plain numbered boxes on purpose. They prove that the parts fit
together at 4608 x 3072. They are not the rooms of any real scene.
"""
import json
import math
import pathlib
import random
import subprocess
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from slice import cuts, slice_room  # noqa: E402

FOLDER = 'tests/fixtures/test-corner'
W, H, S = 4608, 3072, 4
INK = (107, 58, 30)
random.seed(3)
layers = {}

# x, y, width, height and wall colour. The sizes are those of the Scene 3 plan.
ROOMS = [
    ('a', 1420, 90, 1500, 540, '#cfe6f2'), ('b', 60, 420, 1300, 520, '#f3cdd0'), ('c', 60, 980, 1300, 560, '#d9cdea'),
    ('d', 1420, 680, 1500, 860, '#f8d9bb'), ('e', 2980, 420, 1530, 520, '#d3e6c8'), ('f', 2980, 980, 1530, 560, '#f7e3a6'),
    ('g', 0, 1590, 3040, 410, '#ecd9b4'), ('h', 3080, 1590, 1480, 410, '#c7dfae'), ('i', 900, 2370, 1480, 670, '#ead7a0'),
    ('j', 2420, 2440, 2150, 560, '#b4c3dd'), ('k', 0, 2370, 860, 702, '#bfe0de')]


def rgb(text):
    return tuple(int(text[i:i + 2], 16) for i in (1, 3, 5))


def mix(a, b, k):
    return tuple(round(x + (y - x) * k) for x, y in zip(a, b))


class Sheet:
    """Drawn four times too large, then made smaller, for a soft pencil edge."""

    def __init__(self, w, h):
        self.size = (w, h)
        self.image = Image.new('RGBA', (w * S, h * S))
        self.pen = ImageDraw.Draw(self.image)

    def blob(self, points, fill, line=5):
        """A closed, rounded shape through these points."""
        n, curve = len(points), []
        for i in range(n):
            p0, p1, p2, p3 = (points[(i + k) % n] for k in (-1, 0, 1, 2))
            for t in (j / 14 for j in range(14)):
                curve.append(tuple(S * .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
                                   for a, b, c, d in zip(p0, p1, p2, p3)))
        self.pen.polygon(curve, fill=fill)
        if line:
            self.pen.line(curve + curve[:2], fill=INK, width=line * S, joint='curve')

    def oval(self, x, y, rx, ry, fill, line=5):
        self.pen.ellipse([(x - rx) * S, (y - ry) * S, (x + rx) * S, (y + ry) * S], fill=fill, outline=INK if line else None, width=line * S)

    def box(self, x, y, w, h, fill, r=10, line=5):
        self.pen.rounded_rectangle([x * S, y * S, (x + w) * S, (y + h) * S], r * S, fill=fill, outline=INK if line else None, width=line * S)

    def line(self, points, width=5, fill=INK):
        self.pen.line([(x * S, y * S) for x, y in points], fill=fill, width=width * S, joint='curve')

    def done(self):
        return grain(self.image.resize(self.size, Image.LANCZOS))


def grain(image, much=6):
    """The same paper everywhere."""
    noise = Image.effect_noise(image.size, much * 2).filter(ImageFilter.GaussianBlur(.6))
    lift = Image.merge('RGB', [noise] * 3)
    if image.mode == 'RGBA':
        flat = ImageChops.add(image.convert('RGB'), lift, 1, -128)
        flat.putalpha(image.getchannel('A'))
        return flat
    return ImageChops.add(image, lift, 1, -128)


def save(image, name):
    file = f'{FOLDER}/{name}.webp'
    image.save(ROOT / file, quality=84, method=6)
    return {'file': file, 'width': image.width, 'height': image.height}


# -- Guests. Every limb is its own picture and the body behind it is whole. ----
# Points are pixels of one 220 x 260 sheet. The feet stand at (110, 250).
FUR = {'bunny': '#f5e3d0', 'bear': '#b98355', 'cat': '#f0b26b', 'mouse': '#c9c0bd', 'pig': '#f4b7b2', 'frog': '#a9cf7d'}
COAT = {'bunny': '#e9787a', 'bear': '#6f9ec4', 'cat': '#77b28c', 'mouse': '#e8b44c', 'pig': '#8d7bb8', 'frog': '#d98a4e'}
guests = {}


def crop(sheet):
    image = sheet.done()
    left, top, right, bottom = image.getbbox()
    return image.crop((left, top, right, bottom)), left, top


def guest(kind):
    fur, coat = rgb(FUR[kind]), rgb(COAT[kind])
    pale, dark = mix(fur, (255, 255, 255), .5), mix(coat, INK, .18)
    parts = []

    tail = Sheet(220, 260)
    if kind == 'cat':
        tail.blob([(150, 226), (182, 218), (194, 190), (190, 160), (204, 158), (212, 192), (198, 226), (160, 244)], fur)
    elif kind == 'mouse':
        tail.blob([(148, 228), (180, 226), (204, 206), (212, 210), (188, 238), (150, 242)], pale)
    else:
        tail.oval(166, 214, 24, 20, pale)
    parts.append(('tail', tail))

    if kind in ('bunny', 'mouse', 'cat', 'bear', 'pig'):
        ear = Sheet(220, 260)
        if kind == 'bunny':
            ear.blob([(70, 76), (58, 40), (62, 10), (78, 6), (94, 36), (98, 76)], fur)
            ear.blob([(76, 64), (68, 38), (72, 20), (80, 22), (86, 44), (88, 64)], rgb('#f3b3b0'), 0)
        elif kind == 'cat':
            ear.blob([(56, 82), (54, 44), (62, 34), (98, 62), (94, 82)], fur)
        else:
            ear.oval(64, 62, 24 if kind == 'mouse' else 18, 24 if kind == 'mouse' else 18, fur)
        parts.append(('ear', ear))

    # The whole body. Nothing is missing under the arm, the ear or the tail.
    body = Sheet(220, 260)
    for x in (84, 136):
        body.oval(x, 240, 22, 12, fur)
    body.blob([(66, 148), (110, 132), (154, 148), (168, 200), (152, 240), (110, 246), (68, 240), (52, 200)], coat)
    body.line([(110, 140), (110, 240)], 3, dark)
    for y in (172, 200, 226):
        body.oval(110, y, 4, 4, rgb('#ffe9b8'), 2)
    if kind == 'bunny':
        body.blob([(122, 76), (126, 36), (142, 6), (158, 10), (162, 40), (150, 76)], fur)
        body.blob([(132, 64), (134, 44), (142, 22), (150, 22), (152, 38), (144, 64)], rgb('#f3b3b0'), 0)
    elif kind == 'cat':
        body.blob([(126, 82), (122, 62), (158, 34), (166, 44), (164, 82)], fur)
    elif kind == 'frog':
        for x in (78, 142):
            body.oval(x, 56, 21, 21, fur)
            body.oval(x, 54, 9, 11, rgb('#fffaf0'), 2)
            body.oval(x, 56, 5, 7, rgb('#3a2013'), 0)
    else:
        big = 24 if kind == 'mouse' else 18
        body.oval(156, 62, big, big, fur)
    body.blob([(48, 108), (62, 70), (110, 54), (158, 70), (172, 108), (156, 142), (110, 154), (64, 142)], fur)
    if kind != 'frog':
        for x in (84, 136):
            body.oval(x, 102, 6, 8, rgb('#3a2013'), 0)
            body.oval(x - 2, 99, 2, 2, (255, 255, 255), 0)
    for x in (66, 154):
        body.oval(x, 120, 11, 7, rgb('#f29a92'), 0)
    if kind == 'pig':
        body.oval(110, 118, 17, 12, rgb('#ee9d98'), 4)
        for x in (104, 116):
            body.oval(x, 118, 3, 4, INK, 0)
    elif kind in ('bear', 'mouse'):
        body.oval(110, 120, 20, 14, pale, 0)
        body.oval(110, 113, 7, 5, INK, 0)
    elif kind != 'frog':
        body.oval(110, 113, 5, 4, rgb('#c96a5f'), 0)
    body.line([(98, 126), (104, 132), (110, 128), (116, 132), (122, 126)] if kind != 'frog' else [(84, 118), (98, 128), (122, 128), (136, 118)], 4)
    parts.append(('body', body))

    # Painted a little too long at the shoulder. The game bends it there.
    arm = Sheet(220, 260)
    arm.oval(38, 212, 14, 14, fur)
    arm.blob([(74, 146), (90, 158), (86, 178), (62, 204), (42, 214), (30, 202), (44, 176), (58, 152)], coat)
    parts.append(('arm', arm))

    guests[kind] = []
    for name, sheet in parts:
        image, x, y = crop(sheet)
        guests[kind].append({'id': name, 'x': x, 'y': y, **save(image, f'{kind}-{name}')})
        layers.setdefault('pictures', {})[f'{kind}-{name}'] = (image, x, y)


# -- Hiding places: closed, open and a front that hides whoever is inside. ------
def boxes(kind, colour):
    coat, inside = rgb(colour), mix(rgb(colour), (60, 30, 20), .55)
    out = []
    for state in ('closed', 'open', 'front'):
        s = Sheet(150, 150)
        if kind == 'gift':
            if state != 'closed':
                s.box(22, 62, 106, 78, inside if state == 'open' else coat)
            if state == 'closed':
                s.box(20, 58, 110, 84, coat)
                s.box(12, 40, 126, 30, mix(coat, (255, 255, 255), .25))
                s.box(66, 40, 18, 100, rgb('#fff0c4'), 3, 4)
                s.blob([(75, 40), (48, 34), (44, 14), (62, 14)], rgb('#fff0c4'), 4)
                s.blob([(75, 40), (102, 34), (106, 14), (88, 14)], rgb('#fff0c4'), 4)
            elif state == 'open':
                s.box(6, 6, 34, 90, mix(coat, (255, 255, 255), .25))
            else:
                s.box(20, 82, 110, 60, coat)
                s.box(66, 82, 18, 60, rgb('#fff0c4'), 3, 4)
        else:
            if state == 'closed':
                s.blob([(24, 78), (75, 44), (126, 78), (118, 92), (32, 92)], rgb('#f6e7c9'))
            elif state == 'open':
                s.oval(75, 84, 56, 16, inside)
            else:
                s.blob([(18, 86), (75, 98), (132, 86), (120, 136), (75, 144), (30, 136)], coat)
                for y in (108, 122):
                    s.line([(27, y), (75, y + 8), (123, y)], 3, mix(coat, INK, .4))
        # Every state shares one sheet, so they always line up.
        out.append({'id': state, 'x': 0, 'y': 0, **save(s.done(), f'{kind}-{state}')})
        layers['pictures'][f'{kind}-{state}'] = (Image.open(ROOT / out[-1]['file']), 0, 0)
    layers[kind] = out


# -- Thirty small finds: ten stars, ten balls and ten mice in coloured hats. ----
COLOURS = [('red', '#e25b52'), ('orange', '#f2933e'), ('yellow', '#f7cf4a'), ('lime', '#b5d34f'), ('green', '#5fae6b'),
           ('teal', '#4fb0ab'), ('blue', '#5a8fd0'), ('purple', '#9573c4'), ('pink', '#f08fb1'), ('white', '#fbf5e6')]


def small():
    out = []
    for name, text in COLOURS:
        colour = rgb(text)
        star = Sheet(100, 100)
        points = [(50 + (44 if i % 2 == 0 else 22) * math.sin(i * math.pi / 5), 52 - (44 if i % 2 == 0 else 22) * math.cos(i * math.pi / 5)) for i in range(10)]
        star.pen.polygon([(x * S, y * S) for x, y in points], fill=colour)
        star.line(points + points[:2], 5)
        ball = Sheet(100, 100)
        ball.oval(50, 50, 42, 42, colour)
        ball.blob([(12, 42), (50, 54), (88, 42), (90, 58), (50, 72), (10, 58)], mix(colour, (255, 255, 255), .55), 3)
        ball.oval(34, 28, 8, 6, (255, 255, 255), 0)
        mouse = Sheet(100, 100)
        for x in (22, 78):
            mouse.oval(x, 42, 17, 17, rgb(FUR['mouse']), 4)
        mouse.oval(50, 62, 36, 32, rgb(FUR['mouse']), 4)
        for x in (38, 62):
            mouse.oval(x, 60, 4, 5, rgb('#3a2013'), 0)
        mouse.oval(50, 72, 5, 4, rgb('#e2857e'), 0)
        mouse.blob([(26, 38), (50, 4), (74, 38), (50, 44)], colour, 4)
        for kind, sheet in (('star', star), ('ball', ball), ('mouse', mouse)):
            out.append({'id': f'{name}-{kind}', 'x': 0, 'y': 0, **save(sheet.done(), f'find-{name}-{kind}')})
    # Faces of the four guests in the story, for the paper tag.
    for who, kind in (('hop-bunny', 'bunny'), ('nap-bear', 'bear'), ('tea-cat', 'cat'), ('flag-frog', 'frog')):
        face = Image.new('RGBA', (220, 260))
        for part in guests[kind]:
            picture, x, y = layers['pictures'][f"{kind}-{part['id']}"]
            face.alpha_composite(picture, (x, y))
        face = face.crop((20, 0, 200, 180)).resize((120, 120), Image.LANCZOS)
        out.append({'id': who, 'x': 0, 'y': 0, **save(face, 'face-' + kind)})
    layers['small'] = out


# -- Travellers -------------------------------------------------------------------
def engine(name, colour, wagons, flip):
    coat, w = rgb(colour), 300 + 250 * wagons
    body = Sheet(w, 220)
    for i in range(wagons):
        x = 10 + 250 * i
        body.line([(x + 230, 168), (x + 262, 168)], 10)
        body.box(x, 60, 236, 124, mix(coat, (255, 255, 255), .35 if i % 2 else .15), 18, 5)
        body.box(x - 4, 48, 244, 22, mix(coat, INK, .25), 10, 5)
        for k in range(3):
            body.box(x + 18 + 70 * k, 84, 54, 50, rgb('#fff3cf'), 10, 4)
    x = 10 + 250 * wagons
    body.box(x, 24, 116, 160, coat, 16, 5)
    body.box(x + 22, 46, 70, 56, rgb('#fff3cf'), 10, 4)
    body.box(x + 104, 84, 166, 100, mix(coat, (255, 255, 255), .15), 44, 5)
    body.box(x + 196, 42, 34, 52, mix(coat, INK, .3), 8, 5)
    body.box(x + 186, 32, 54, 18, rgb('#f7cf4a'), 8, 4)
    image = body.done()
    wheel = Sheet(60, 60)
    wheel.oval(30, 30, 27, 27, rgb('#7b4b33'))
    wheel.oval(30, 30, 9, 9, rgb('#f7cf4a'), 3)
    for i in range(6):
        a = i * math.pi / 3
        wheel.line([(30 + 11 * math.cos(a), 30 + 11 * math.sin(a)), (30 + 22 * math.cos(a), 30 + 22 * math.sin(a))], 4, rgb('#e8c9a0'))
    centres = [55 + 250 * i + d for i in range(wagons) for d in (0, 140)] + [x + 50, x + 210]
    if flip:
        image = image.transpose(Image.FLIP_LEFT_RIGHT)
        centres = [w - c for c in centres]
    entry = save(image, name)
    round_one = save(wheel.done(), 'wheel')
    layers[name] = {'width': w, 'height': 230, 'layers': [{'id': 'body', 'x': 0, 'y': 0, **entry}] +
                    [{'id': f'wheel-{i + 1}', 'x': c - 30, 'y': 166, **round_one} for i, c in enumerate(centres)]}


def balloon():
    s = Sheet(170, 260)
    s.line([(48, 146), (64, 212)], 3)
    s.line([(122, 146), (106, 212)], 3)
    s.blob([(85, 8), (150, 40), (158, 96), (118, 150), (52, 150), (12, 96), (20, 40)], rgb('#f08fb1'))
    s.blob([(85, 8), (108, 60), (100, 150), (70, 150), (62, 60)], rgb('#fff0c4'), 4)
    s.box(56, 208, 58, 42, rgb('#c98f55'), 10)
    layers['balloon'] = {'width': 170, 'height': 260, 'layers': [{'id': 'body', 'x': 0, 'y': 0, **save(s.done(), 'balloon')}]}


# -- The world -----------------------------------------------------------------------
def room(w, h, colour, first, widest):
    wall = rgb(colour)
    image = Image.new('RGB', (w * 2, h * 2), wall)
    pen = ImageDraw.Draw(image)
    floor = h - 96
    for x in range(0, w, 74):
        pen.rectangle([x * 2, 0, (x + 37) * 2, floor * 2], fill=mix(wall, (255, 255, 255), .28))
    pen.rectangle([0, floor * 2, w * 2, h * 2], fill=mix(wall, (150, 96, 52), .42))
    for x in range(-60, w, 120):
        pen.line([(x + 60) * 2, floor * 2, x * 2, h * 2], fill=mix(wall, INK, .4), width=4)
    pen.line([0, floor * 2, w * 2, floor * 2], fill=INK, width=8)
    font = ImageFont.load_default(170)
    for n, (left, right) in enumerate(cuts(w, widest)):
        middle = (left + right) / 2
        pen.rounded_rectangle([(middle - 86) * 2, 40, (middle + 86) * 2, 40 + 250], 36, fill=mix(wall, (255, 255, 255), .6), outline=INK, width=8)
        pen.text((middle * 2, 162), str(first + n), font=font, fill=mix(wall, INK, .75), anchor='mm')
        for k in range(3):
            x, y = left + 60 + k * (right - left - 120) / 2, 172 + (k % 2) * 34
            pen.ellipse([(x - 24) * 2, (y - 24) * 2, (x + 24) * 2, (y + 24) * 2], fill=mix(wall, rgb(COLOURS[(first + n + k * 3) % 10][1]), .55), outline=INK, width=6)
    pen.rectangle([0, 0, w * 2 - 1, h * 2 - 1], outline=INK, width=12)
    return grain(image.resize((w, h), Image.LANCZOS))


def main():
    for kind in FUR:
        guest(kind)
    boxes('gift', '#e8787a')
    boxes('basket', '#d6a262')
    small()
    engine('red-engine', '#dd6155', 2, False)
    engine('blue-engine', '#6a97c9', 3, True)
    balloon()
    teapot = Sheet(150, 120)
    teapot.blob([(112, 60), (138, 34), (146, 40), (126, 88)], rgb('#8fc4c0'))
    teapot.blob([(20, 74), (36, 40), (75, 28), (114, 40), (126, 74), (106, 108), (42, 108)], rgb('#8fc4c0'))
    teapot.oval(75, 26, 9, 8, rgb('#f7cf4a'), 4)
    layers['teapot'] = {'id': 'teapot', 'x': 0, 'y': 0, **save(teapot.done(), 'teapot')}
    layers['pictures']['teapot'] = (Image.open(ROOT / layers['teapot']['file']), 0, 0)
    shadow = Image.new('RGBA', (180, 40))
    ImageDraw.Draw(shadow).ellipse([4, 4, 176, 36], fill=(96, 40, 19, 52))
    layers['shadow'] = {'id': 'shadow', 'x': 0, 'y': 0, **save(shadow, 'shadow')}
    layers['pictures']['shadow'] = (shadow, 0, 0)

    # Sky, ground and the two tracks are only in the small picture of the whole.
    world = Image.new('RGB', (W, H), rgb('#bfe0ea'))
    pen = ImageDraw.Draw(world)
    pen.rectangle([0, 1560, W, H], fill=rgb('#bcd09a'))
    for y in (2230, 2366):
        pen.rectangle([0, y - 34, W, y + 20], fill=rgb('#d8bd94'))
        for x in range(0, W, 64):
            pen.rectangle([x, y - 22, x + 30, y + 14], fill=rgb('#a87850'))
        pen.line([0, y, W, y], fill=INK, width=8)
    rooms, first = {}, 1
    for letter, x, y, w, h, colour in ROOMS:
        widest = 900 if letter == 'k' else 520
        picture = room(w, h, colour, first, widest)
        rooms[letter] = slice_room(picture, ROOT / FOLDER, f'room-{letter}', widest)
        for layer in rooms[letter]:
            layer['file'] = str(pathlib.Path(layer['file']).relative_to(ROOT))
        world.paste(picture, (x, y))
        first += len(rooms[letter])
    layers['rooms'] = rooms
    layers.pop('pictures')
    (HERE / 'layers.js').write_text(
        "// Written by paint.py. Layers of the builder's test corner, back to front.\n"
        'const cornerArt = ' + json.dumps({**layers, 'guests': guests}) + ';\n')
    whole(world)


def whole(world):
    """The small picture of everything, with every guest and closed lid at rest."""
    code = '''const fs = require('fs'), vm = require('vm'), sets = {}, out = [];
const box = vm.createContext({addLayers: (id, set) => {sets[id] = set}, addScene: data => {box.data = data}});
for (const name of ['layers.js','scene.js']) vm.runInContext(fs.readFileSync(process.argv[1]+'/'+name,'utf8'),box);
for (const piece of box.data.pieces) if (!piece.travels) for (const layer of sets[piece.layers].layers) {
  const lid = (piece.finds||[]).some(find => find.cover?.open===layer.id);
  if (!layer.ground && !lid) out.push([layer.file,...[piece.x+layer.x*piece.scale,piece.y+layer.y*piece.scale,layer.width*piece.scale,layer.height*piece.scale].map(Math.round)]);
}
console.log(JSON.stringify(out));'''
    seen = {}
    for file, x, y, w, h in json.loads(subprocess.run(['node', '-e', code, str(HERE)], check=True, capture_output=True, text=True).stdout):
        if (file, w, h) not in seen:
            seen[file, w, h] = Image.open(ROOT / file).convert('RGBA').resize((w, h), Image.LANCZOS)
        world.paste(seen[file, w, h], (x, y), seen[file, w, h])
    world.resize((1920, 1280), Image.LANCZOS).save(HERE / 'whole.webp', quality=84, method=6)


if __name__ == '__main__':
    main()
