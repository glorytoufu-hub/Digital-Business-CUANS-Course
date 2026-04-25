export type CourseCategory = 
  | 'Digital Marketing' 
  | 'Influencer' 
  | 'Streamer' 
  | 'Business Analyst' 
  | 'Startup' 
  | 'Remote Work';

export interface Course {
  id: string;
  title: string;
  category: CourseCategory;
  price: number; // 0 for free
  rating: number;
  students: number;
  image: string;
  instructor: string;
  level: 'Pemula' | 'Menengah' | 'Lanjutan';
  duration: string;
}

export type NavItem = {
  label: string;
  path: string;
};
