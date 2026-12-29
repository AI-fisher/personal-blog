export interface Lesson {
  id: string;
  date: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  path: string;
  sourceUrl: string;
}

export interface Category {
  name: string;
  count: number;
}

export interface Tag extends Category {
  isMain: boolean;
}
