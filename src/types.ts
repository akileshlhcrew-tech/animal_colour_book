export type PageType = 
  | 'front-cover'
  | 'ownership'
  | 'instructions'
  | 'animal'
  | 'favourite-animal'
  | 'draw-animal'
  | 'back-cover';

export interface BookPage {
  pageNumber: number;
  type: PageType;
  title: string;
  subtitle?: string;
  animalId?: string;
  animalName?: string;
}

export interface AnimalDefinition {
  id: string;
  name: string;
  pageNumber: number;
  category: 'Wild' | 'Farm' | 'Safari' | 'Forest' | 'Pets' | 'Australian' | 'Jungle';
  description: string;
  funFact: string;
  sound: string;
  svgPaths: AnimalSvgPart[];
}

export interface AnimalSvgPart {
  id: string;
  name: string;
  d?: string;
  cx?: number;
  cy?: number;
  r?: number;
  rx?: number;
  ry?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  points?: string;
  type: 'path' | 'circle' | 'ellipse' | 'rect' | 'polygon';
  defaultFill?: string;
  isBlackFill?: boolean; // For pupils, nose tips
  isDetailLine?: boolean; // For whiskers, smile
}

export type ToolMode = 'fill' | 'crayon' | 'pencil' | 'marker' | 'eraser';

export interface ColorHistoryState {
  pageNumber: number;
  fills: Record<string, string>;
  strokes: Array<{
    points: Array<{ x: number; y: number }>;
    color: string;
    size: number;
    tool: ToolMode;
  }>;
}
