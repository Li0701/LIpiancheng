export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  image?: string;
  koreanName?: string;
  tags?: string[];
  type?: 'TRANSPORT' | 'FLIGHT' | 'SHUTTLE' | 'LATE NIGHT SNACK' | '景點' | '住宿' | '美食與購物' | '聚會' | '美食';
  isHighlight?: boolean;
  options?: { name: string; description: string; koreanName: string }[];
  details?: string[];
}

export interface DayData {
  id: number;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  weather?: {
    temp: string;
    condition: string;
    icon: string;
  };
  highlights: string[];
  timeline: ItineraryItem[];
  reminders?: string[];
}
