
export type Category = 'Jobs' | 'AdmitCards' | 'Results' | 'AnswerKeys' | 'Syllabus';

export interface Listing {
  id: string;
  category: Category;
  title: string;
  organization: string;
  totalPosts?: number;
  lastDate?: string;
  releaseDate: string;
  description: string;
  applyLink: string;
  pdfLink: string;
  isNew: boolean;
  state?: string;
  qualification?: string[];
  jobType?: 'Central' | 'State';
}

export interface SearchFilters {
  query: string;
  category: Category | 'All';
  jobType: 'All' | 'Central' | 'State';
  qualification: string;
}

export type Theme = 'light' | 'dark';
