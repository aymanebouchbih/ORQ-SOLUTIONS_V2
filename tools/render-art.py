"""Generate the original orbital study used throughout the site."""
from math import cos, sin, pi
from pathlib import Path
from PIL import Image, ImageDraw

output = Path('public/images')
output.mkdir(parents=True, exist_ok=True)

def render(name, turns, scale, tilt):
    image = Image.new('RGBA', (1200, 1200))
    draw = ImageDraw.Draw(image)
    for strand in range(38):
        phase = 2 * pi * strand / 38
        points = []
        for step in range(421):
            t = 2 * pi * step / 420
            wave = turns * t + phase
            radius = 2.04 + 0.74 * cos(wave)
            x = radius * cos(t)
            y = radius * sin(t)
            z = 0.83 * sin(wave)
            if name == 'ai':
                x *= 1 + 0.15 * cos(3 * t)
                y *= 1 - 0.15 * cos(3 * t)
                z += 0.35 * sin(3 * t)
            elif name == 'software':
                x = radius * abs(cos(t)) ** 0.54 * (1 if cos(t) >= 0 else -1)
                y = radius * abs(sin(t)) ** 0.54 * (1 if sin(t) >= 0 else -1)
            elif name == 'transformation':
                x *= 1 + 0.27 * sin(2 * t)
                y *= 1 - 0.27 * sin(2 * t)
                z += 0.72 * sin(2 * t)
            elif name == 'data':
                radius += 0.34 * cos(8 * t)
                x = radius * cos(t)
                y = radius * sin(t)
                z *= 0.46
            projected = y * cos(tilt) - z * sin(tilt)
            rotated_x = 0.83 * x + 0.56 * projected
            rotated_y = -0.56 * x + 0.83 * projected
            depth = y * sin(tilt) + z * cos(tilt)
            points.append(((600 + scale * rotated_x, 600 + scale * rotated_y), depth))
        for (a, depth), (b, _) in zip(points, points[1:]):
            light = max(0, min(1, (depth + 2.45) / 4.9))
            color = tuple(round(d + (l-d)*light) for d,l in zip((101,88,245), (180,170,255)))
            draw.line((a,b), fill=(*color, round(65 + 180*light)), width=2 if light < 0.55 else 3)
    image.resize((390, 390), Image.Resampling.LANCZOS).save(
        output / f'{name}-mobile.webp', quality=76, alpha_quality=66, method=6
    )
    image.resize((780, 780), Image.Resampling.LANCZOS).save(
        output / f'{name}.webp', quality=83, alpha_quality=72, method=6
    )

for study in [('orbit',3,191,0.92),('ai',5,180,0.54),('software',0,190,0.93),('transformation',2,184,0.8),('data',8,186,0.39)]:
    render(*study)
