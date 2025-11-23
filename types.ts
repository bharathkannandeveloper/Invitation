export interface StoryMilestone {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: 'heart' | 'ring' | 'map' | 'stars' | 'coffee';
}

export interface EventDetail {
  id: number;
  title: string;
  time: string;
  location: string;
  icon: 'music' | 'camera' | 'cheers' | 'rings';
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
}