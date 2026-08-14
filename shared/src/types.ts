export interface Entry {
  id: string;
  date: string;
  title?: string;
  content?: string;
  images: EntryImage[];
  audio?: EntryAudio;
  media: EntryMedia[];
  createdAt: string;
  updatedAt: string;
}

export interface EntryImage {
  id: string;
  url: string;
  filename: string;
  caption?: string;
  order: number;
}

export interface EntryAudio {
  id: string;
  url: string;
  filename: string;
  title?: string;
  artist?: string;
}

export interface EntryMedia {
  id: string;
  type: 'tweet' | 'tiktok' | 'youtube' | 'link';
  url: string;
  title?: string;
  description?: string;
  order: number;
}

export interface CreateEntryRequest {
  date: string;
  title?: string;
  content?: string;
  media?: Omit<EntryMedia, 'id'>[];
}

export interface UpdateEntryRequest extends Partial<CreateEntryRequest> {
  id: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
