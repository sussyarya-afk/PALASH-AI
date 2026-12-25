export interface StoryChapter {
  id: string;
  number: string;
  label: string;
  title: string;
  highlight?: string;
  eyebrow?: string;
  description: string;
  start: number; // 0..1
  end: number;   // 0..1
  align: 'left' | 'center' | 'bottom-left';
  isOpening?: boolean;
  isClosing?: boolean;
}
