#!/usr/bin/env python3
import json
import os
import math
from PIL import Image, ImageDraw, ImageFont

def make_dirs(path):
    os.makedirs(path, exist_ok=True)

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(root, 'docs/scene-17-autumn-orchard-barn/scene-17-data.json')) as f:
    plan = json.load(f)

art_root = os.path.join(root, 'scenes/autumn-orchard-barn/art')
scene_root = os.path.join(root, 'scenes/autumn-orchard-barn')
make_dirs(art_root)

# Palette - warm autumn orchard colors
c_cream = (255, 246, 222)
c_wood = (120, 63, 28)
c_amber = (245, 166, 35)
c_red = (212, 63, 40)
c_pumpkin = (235, 120, 30)
c_gold = (245, 200, 60)
c_leaf_green = (95, 140, 50)
c_shadow = (70, 40, 20, 110)

def draw_shadow(w, h):
    # Soft warm radial contact shadow
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    steps = 10
    for i in range(steps):
        alpha = int(120 * (1 - i / steps) ** 1.5)
        rx = (w / 2 - 2) * (1 - i * 0.08)
        ry = (h / 2 - 2) * (1 - i * 0.08)
        bbox = [w / 2 - rx, h / 2 - ry, w / 2 + rx, h / 2 + ry]
        draw.ellipse(bbox, fill=(65, 38, 18, alpha))
    return img

def draw_card(w, h, bg_color, border_color, text, subtext=""):
    img = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    # rounded rect
    margin = 4
    draw.rounded_rectangle([margin, margin, w - margin, h - margin], radius=max(8, min(w, h) // 10), fill=bg_color, outline=border_color, width=3)
    # text
    try:
        font = ImageFont.load_default()
    except Exception:
        font = None
    
    # draw simple label
    words = text.split()
    line1 = " ".join(words[:len(words)//2]) if len(words) > 3 else text
    line2 = " ".join(words[len(words)//2:]) if len(words) > 3 else ""
    
    draw.text((w/2, h/2 - 8 if line2 else h/2), line1, fill=border_color, anchor="mm", font=font)
    if line2:
        draw.text((w/2, h/2 + 8), line2, fill=border_color, anchor="mm", font=font)
    if subtext:
        draw.text((w/2, h - margin - 8), subtext, fill=border_color, anchor="mm", font=font)
    return img

# 1. Floor background (barn.webp) - 2304x1536
print("Generating floor background...")
make_dirs(os.path.join(art_root, 'floor'))
floor_img = Image.new('RGBA', (2304, 1536), (248, 235, 210, 255))
floor_draw = ImageDraw.Draw(floor_img)
# Sky gradient at top
for y in range(400):
    alpha = int(255 * (1 - y / 400))
    floor_draw.line([(0, y), (2304, y)], fill=(225, 240, 250, alpha))
# Warm grassy orchard floor
floor_draw.rectangle([0, 400, 2304, 1536], fill=(220, 205, 175, 255))
# Draw subtle place regions
floor_draw.rectangle([780, 0, 1540, 760], fill=(235, 180, 160, 180)) # Big red barn
floor_draw.rectangle([780, 760, 1540, 1536], fill=(240, 210, 170, 200)) # Cider press shed
floor_draw.rectangle([1540, 0, 2304, 760], fill=(245, 190, 140, 180)) # Pumpkin patch
floor_draw.rectangle([1540, 760, 2304, 1536], fill=(240, 215, 180, 200)) # Hayloft & picnic
floor_draw.rectangle([0, 0, 780, 760], fill=(215, 215, 170, 180)) # Orchard rows

# Decorative text labels on ground
try:
    font = ImageFont.load_default()
except Exception:
    font = None
floor_draw.text((390, 380), "Orchard Rows", fill=(120, 70, 30, 120), anchor="mm", font=font)
floor_draw.text((1160, 380), "The Big Red Barn", fill=(140, 40, 30, 120), anchor="mm", font=font)
floor_draw.text((1160, 1148), "Cider Press Shed", fill=(130, 80, 30, 120), anchor="mm", font=font)
floor_draw.text((1922, 380), "Pumpkin Patch", fill=(160, 80, 20, 120), anchor="mm", font=font)
floor_draw.text((1922, 1148), "Hayloft & Picnic Tables", fill=(120, 70, 30, 120), anchor="mm", font=font)
floor_img.save(os.path.join(art_root, 'floor/barn.webp'), 'WEBP', quality=90)

# 2. Postcard (postcard.webp) - 1536x1024
print("Generating postcard...")
post_img = Image.new('RGBA', (1536, 1024), (255, 248, 232, 255))
post_draw = ImageDraw.Draw(post_img)
post_draw.rectangle([20, 20, 1516, 1004], outline=(150, 80, 35), width=8)
post_draw.rectangle([40, 40, 1496, 984], fill=(255, 240, 210, 255))
# Headline
post_draw.text((768, 280), "Sweet apple harvest for all!", fill=(160, 45, 25), anchor="mm", font=font)
post_draw.text((768, 380), "Autumn Orchard Barn", fill=(120, 70, 30), anchor="mm", font=font)
post_draw.text((768, 480), "Crisp autumn breezes and happy harvest friends.", fill=(110, 65, 30), anchor="mm", font=font)
post_draw.text((768, 520), "Autumn Orchard Barn glows with cozy harvest cheer.", fill=(110, 65, 30), anchor="mm", font=font)
post_draw.text((768, 700), "Pip and Rusty raise warm cider mugs!", fill=(140, 50, 30), anchor="mm", font=font)
post_img.save(os.path.join(scene_root, 'postcard.webp'), 'WEBP', quality=90)

# 3. Pip
print("Generating Pip assets...")
make_dirs(os.path.join(art_root, 'pip'))
draw_card(300, 450, (255, 250, 240), (220, 50, 70), "Pip", "Strawberry Hood").save(os.path.join(art_root, 'pip/pip.webp'), 'WEBP')
draw_card(300, 450, (255, 245, 230), (220, 50, 70), "Pip", "Raises Spiced Cider").save(os.path.join(art_root, 'pip/pip-cider-mug.webp'), 'WEBP')
draw_card(80, 80, (240, 200, 150), (140, 60, 20), "Mug").save(os.path.join(art_root, 'pip/prop-cider-mug.webp'), 'WEBP')
draw_card(180, 140, (250, 210, 90), (160, 110, 20), "Suitcase").save(os.path.join(art_root, 'pip/pip-suitcase.webp'), 'WEBP')
draw_shadow(260, 60).save(os.path.join(art_root, 'pip/shadow.webp'), 'WEBP')

# 4. Rusty the Fox Cub
print("Generating Rusty assets...")
make_dirs(os.path.join(art_root, 'rusty'))
draw_card(240, 270, (255, 220, 190), (210, 75, 25), "Rusty", "Fox Cub").save(os.path.join(art_root, 'rusty/rusty-fox.webp'), 'WEBP')
draw_card(240, 270, (255, 215, 180), (210, 75, 25), "Rusty", "Harvest Dance").save(os.path.join(art_root, 'rusty/rusty-dance.webp'), 'WEBP')
draw_card(90, 90, (220, 150, 90), (130, 65, 20), "Cider Jug").save(os.path.join(art_root, 'rusty/prop-cider-jug.webp'), 'WEBP')
draw_card(240, 120, (210, 70, 50), (130, 30, 20), "Plaid Blanket").save(os.path.join(art_root, 'rusty/blanket.webp'), 'WEBP')
draw_shadow(220, 55).save(os.path.join(art_root, 'rusty/shadow.webp'), 'WEBP')

# 5. Apple Press Music Mill (toy)
print("Generating Apple Press Music Mill toy assets...")
make_dirs(os.path.join(art_root, 'mill'))
draw_card(440, 480, (230, 190, 140), (130, 75, 30), "Apple Press", "Music Mill Body").save(os.path.join(art_root, 'mill/press-body.webp'), 'WEBP')
draw_card(160, 240, (245, 185, 80), (150, 90, 20), "Cider Bells").save(os.path.join(art_root, 'mill/press-bells.webp'), 'WEBP')
draw_card(200, 200, (190, 130, 80), (110, 60, 20), "Shutters", "Closed").save(os.path.join(art_root, 'mill/press-shutters-closed.webp'), 'WEBP')
draw_card(260, 200, (210, 150, 90), (110, 60, 20), "Shutters", "Open").save(os.path.join(art_root, 'mill/press-shutters-open.webp'), 'WEBP')
draw_card(200, 200, (220, 160, 80), (140, 80, 20), "Press Wheel", "Spinning").save(os.path.join(art_root, 'mill/press-wheel-spin.webp'), 'WEBP')
draw_card(260, 220, (255, 245, 190), (230, 180, 40), "Harvest Sparkles").save(os.path.join(art_root, 'mill/press-sparkles.webp'), 'WEBP')

carousel_scenes = [
    ("scene-bear-press", "Bear Cub Press"),
    ("scene-rabbit-pie", "Rabbit Rolling Dough"),
    ("scene-hedgehog-apples", "Hedgehog Rolling Apples"),
    ("scene-frog-cider", "Frog Cider Toast"),
    ("scene-owl-perch", "Owl Lantern Swing"),
    ("scene-fox-cider-jug", "Fox Cider Clink")
]
for sc_id, sc_name in carousel_scenes:
    draw_card(240, 200, (255, 235, 205), (160, 70, 30), sc_name).save(os.path.join(art_root, f'mill/{sc_id}.webp'), 'WEBP')

# 6. Maple Canopy
print("Generating Maple Canopy assets...")
make_dirs(os.path.join(art_root, 'maple-canopy'))
draw_card(360, 300, (240, 160, 60), (160, 80, 20), "Autumn Maple Canopy").save(os.path.join(art_root, 'maple-canopy/maple-normal.webp'), 'WEBP')
draw_card(460, 400, (255, 210, 90), (220, 130, 20), "Warm Amber Glow").save(os.path.join(art_root, 'maple-canopy/maple-glow.webp'), 'WEBP')
draw_card(300, 350, (255, 240, 150), (240, 170, 30), "Golden Leaf Sparkles").save(os.path.join(art_root, 'maple-canopy/maple-sparkles.webp'), 'WEBP')

# 7. Hidden Extras
print("Generating Hidden Extras...")
make_dirs(os.path.join(art_root, 'sleepy-cricket'))
draw_card(110, 90, (240, 210, 170), (100, 130, 50), "Field Cricket", "in apple").save(os.path.join(art_root, 'sleepy-cricket/sleepy-field-cricket.webp'), 'WEBP')
draw_shadow(100, 30).save(os.path.join(art_root, 'sleepy-cricket/shadow.webp'), 'WEBP')

make_dirs(os.path.join(art_root, 'fuzzy-caterpillar'))
draw_card(120, 100, (245, 190, 130), (180, 80, 30), "Caterpillar", "on warm brick").save(os.path.join(art_root, 'fuzzy-caterpillar/fuzzy-harvest-caterpillar.webp'), 'WEBP')
draw_shadow(110, 35).save(os.path.join(art_root, 'fuzzy-caterpillar/shadow.webp'), 'WEBP')

# 8. 45 Guests
print("Generating 45 Guests...")
for g in plan['guests']:
    gid = g['id']
    gdir = os.path.join(art_root, gid)
    make_dirs(gdir)
    w = round(g['width'] * 2)
    h = round(g['height'] * 2)
    sw = round(w * 0.95)
    sh = round(sw * 0.20)
    draw_card(w, h, (255, 242, 220), (140, 75, 30), g['animal']).save(os.path.join(gdir, f'{gid}.webp'), 'WEBP')
    draw_shadow(sw, sh).save(os.path.join(gdir, 'shadow.webp'), 'WEBP')

# 9. 15 Finds
print("Generating 15 Finds...")
make_dirs(os.path.join(art_root, 'finds'))
for f in plan['finds']:
    fid = f['id']
    fname = f['name']
    dim = f['size'] * 2
    draw_card(dim, dim, (255, 235, 190), (180, 60, 20), fname).save(os.path.join(art_root, f'finds/{fid}.webp'), 'WEBP')

# 10. Small icons (15 finds + apple-blossom-pin)
print("Generating Small Icons...")
make_dirs(os.path.join(art_root, 'small'))
for f in plan['finds']:
    fid = f['id']
    fname = f['name']
    dim = f['size'] * 2
    draw_card(dim, dim, (255, 235, 190), (180, 60, 20), fname).save(os.path.join(art_root, f'small/{fid}.webp'), 'WEBP')
draw_card(80, 80, (255, 210, 210), (210, 50, 60), "Apple Blossom Pin").save(os.path.join(art_root, 'small/apple-blossom-pin.webp'), 'WEBP')

print("All stand-in art files successfully created!")
