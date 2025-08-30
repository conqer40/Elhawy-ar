// This file is used to add A-Frame's custom elements to JSX's IntrinsicElements
// This prevents TypeScript errors when using A-Frame tags in TSX files.

// FIX: Removed `export {}` to ensure these type declarations are applied globally, making TypeScript aware of A-Frame's custom HTML tags.
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any;
      'a-marker': any;
      'a-entity': any;
      'a-camera': any;
      'a-image': any;
      'a-plane': any;
      'a-text': any;
      'a-box': any;
    }
  }
}
