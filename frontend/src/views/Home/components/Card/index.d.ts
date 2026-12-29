import type { ReactNode } from "react";

export interface CardItem {
  index: string;
  title: string;
  accent: string;
  description: string;
  tags: string[];
  preview: ReactNode;
  imageUrl: string;
}

export interface CardProps {
  item: CardItem;
}
