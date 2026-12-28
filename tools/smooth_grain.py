"""Smooth the rough paper grain on a painted game piece.
Keeps outlines, faces, keyholes, small dots and the see-through edge. Never changes the size or position.

Usage:  python3 smooth_grain.py in.png out.png [strength]
Strength: 9 is what was tested on the luggage room (6 = lighter, 12 = stronger).
Needs:  pip install opencv-python numpy
Always write to a NEW file and keep the original.
"""
import sys

import cv2
import numpy as np


def smooth(bgr, strength=9, keep=1.5):
    flat = cv2.fastNlMeansDenoisingColored(bgr, None, strength, strength, 5, 15).astype(np.float32)
    lost = bgr.astype(np.float32) - flat
    # give back everything that is bigger than the grain (dots, flowers, soft shading)
    return (flat + cv2.GaussianBlur(lost, (0, 0), keep)).clip(0, 255).astype(np.uint8)


def fill_clear(bgr, alpha):
    """Copy the nearest painted colour under the see-through area, so the edge gets no halo."""
    clear = (alpha < 8).astype(np.uint8)
    if not clear.any() or clear.all():
        return bgr
    _, label = cv2.distanceTransformWithLabels(clear, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    colour = np.zeros((label.max() + 1, 3), np.uint8)
    painted = clear == 0
    colour[label[painted]] = bgr[painted]
    out = bgr.copy()
    out[~painted] = colour[label[~painted]]
    return out


def main():
    if len(sys.argv) < 3 or sys.argv[1] == sys.argv[2]:
        sys.exit(__doc__)
    img = cv2.imread(sys.argv[1], cv2.IMREAD_UNCHANGED)
    if img is None or img.ndim != 3 or img.dtype != np.uint8:
        sys.exit("Could not read a normal colour picture from " + sys.argv[1])
    strength = float(sys.argv[3]) if len(sys.argv) > 3 else 9
    if img.shape[2] == 4:
        alpha = img[..., 3]
        out = np.dstack([smooth(fill_clear(img[..., :3], alpha), strength), alpha])
    else:
        out = smooth(img, strength)
    if not cv2.imwrite(sys.argv[2], out):
        sys.exit("Could not write " + sys.argv[2])
    print("Saved", sys.argv[2], f"{out.shape[1]}x{out.shape[0]}")


if __name__ == "__main__":
    main()
