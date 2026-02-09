# Carousel Images

Add your carousel images to this folder. The carousel currently expects these images:

1. **carousel-1.jpg** - First slide image (Soins Capillaires)
2. **carousel-2.jpg** - Second slide image (Beauté & Bien-être)
3. **carousel-3.jpg** - Third slide image (Coiffure Personnalisée)

## Image Requirements

- **Format**: JPG or PNG
- **Recommended Size**: 1920x500px (or maintain 16:5 aspect ratio)
- **Optimization**: Compress images for web performance

## Customizing the Carousel

To add more slides or change slide titles, edit `src/app/hero/hero.component.ts` and modify the `slides` array:

```typescript
slides = [
  { id: 1, image: 'carousel-1.jpg', title: 'Your Title', subtitle: 'Your Subtitle' },
  { id: 2, image: 'carousel-2.jpg', title: 'Your Title', subtitle: 'Your Subtitle' },
  { id: 3, image: 'carousel-3.jpg', title: 'Your Title', subtitle: 'Your Subtitle' }
];
```

## Features

- ✅ Auto-rotating carousel (5 second intervals)
- ✅ Previous/Next buttons
- ✅ Dot indicators
- ✅ Smooth fade transitions
- ✅ Responsive design
- ✅ Keyboard accessible
