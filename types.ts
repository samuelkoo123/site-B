
export interface NavItem {
  label: string;
  path: string;
}

export interface SermonInfo {
  id: string;
  title: string;
  speaker: string;
  date: string;
  thumbnail: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
