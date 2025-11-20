import React from 'react';

export interface Lesson {
  id: string;
  title: string;
  content: React.ReactNode;
  duration: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export enum AspectRatio {
  Square = "1:1",
  Portrait2_3 = "2:3",
  Landscape3_2 = "3:2",
  Portrait3_4 = "3:4",
  Landscape4_3 = "4:3",
  Portrait9_16 = "9:16",
  Landscape16_9 = "16:9",
  Ultrawide21_9 = "21:9"
}

export enum ImageSize {
  Size1K = "1K",
  Size2K = "2K",
  Size4K = "4K"
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  aspectRatio: AspectRatio;
  size: ImageSize;
  timestamp: number;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey(): Promise<boolean>;
    openSelectKey(): Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}
