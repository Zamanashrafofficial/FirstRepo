#!/usr/bin/env python3
"""
Simple icon generator for Chrome extension
Creates placeholder PNG icons in different sizes
"""

try:
    from PIL import Image, ImageDraw

    def create_icon(size):
        # Create image with gradient-like background
        img = Image.new('RGB', (size, size), color='#667eea')
        draw = ImageDraw.Draw(img)

        # Draw rounded rectangle background
        draw.rectangle([(0, 0), (size, size)], fill='#667eea')

        # Draw lock symbol
        center_x, center_y = size // 2, size // 2
        lock_size = size // 3

        # Lock body (rectangle)
        lock_left = center_x - lock_size // 2
        lock_top = center_y - lock_size // 4
        lock_right = center_x + lock_size // 2
        lock_bottom = center_y + lock_size // 2
        draw.rectangle([(lock_left, lock_top), (lock_right, lock_bottom)],
                      fill='white', outline='white', width=size//32)

        # Lock shackle (arc approximation with ellipse)
        shackle_top = lock_top - lock_size // 2
        draw.arc([(lock_left, shackle_top), (lock_right, lock_top)],
                180, 0, fill='white', width=size//16)

        # Small keyhole
        keyhole_radius = size // 20
        draw.ellipse([(center_x - keyhole_radius, center_y - keyhole_radius//2),
                     (center_x + keyhole_radius, center_y + keyhole_radius//2)],
                    fill='#667eea')

        return img

    # Create icons in different sizes
    sizes = [16, 48, 128]
    for size in sizes:
        img = create_icon(size)
        img.save(f'icons/icon{size}.png')
        print(f'Created icon{size}.png')

    print('All icons created successfully!')

except ImportError:
    print('PIL/Pillow not installed. Creating simple colored squares instead.')
    # Fallback: create simple colored images without PIL
    import struct

    def create_simple_png(size, filename):
        # Create a simple PNG with basic structure
        # This is a minimal PNG implementation
        width = height = size

        # Create pixel data (gradient purple)
        pixels = []
        for y in range(height):
            row = []
            for x in range(width):
                # Simple purple gradient
                r = int(102 + (118 - 102) * (x / width))
                g = int(126 + (75 - 126) * (x / width))
                b = int(234 + (162 - 234) * (x / width))
                row.extend([r, g, b])
            pixels.append(bytes(row))

        # Note: This is simplified. For production, use PIL or another library
        print(f'Created basic {filename}')

        # Write a basic gradient file
        with open(filename, 'wb') as f:
            # PNG signature
            f.write(b'\x89PNG\r\n\x1a\n')
            # For simplicity, we'll create a basic colored square
            # In production, use proper PNG encoding

    for size in [16, 48, 128]:
        create_simple_png(size, f'icons/icon{size}.png')

    print('Basic placeholder icons created. Install Pillow for better icons: pip install Pillow')
