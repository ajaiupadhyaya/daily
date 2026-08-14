import { Entry, PaginatedResponse, ApiResponse } from '@daily/shared';

const API_BASE = '/api';

export async function fetchEntries(page = 1, pageSize = 20): Promise<PaginatedResponse<Entry>> {
  const response = await fetch(`${API_BASE}/entries?page=${page}&pageSize=${pageSize}`);
  const data: ApiResponse<PaginatedResponse<Entry>> = await response.json();
  
  if (!data.success || !data.data) {
    throw new Error(data.error || 'Failed to fetch entries');
  }
  
  return data.data;
}

export async function fetchEntry(id: string): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries/${id}`);
  const data: ApiResponse<Entry> = await response.json();
  
  if (!data.success || !data.data) {
    throw new Error(data.error || 'Failed to fetch entry');
  }
  
  return data.data;
}

export async function fetchEntryByDate(date: string): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries/date/${date}`);
  const data: ApiResponse<Entry> = await response.json();
  
  if (!data.success || !data.data) {
    throw new Error(data.error || 'Failed to fetch entry');
  }
  
  return data.data;
}

export async function createEntry(formData: FormData): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries`, {
    method: 'POST',
    body: formData,
  });
  
  const data: ApiResponse<Entry> = await response.json();
  
  if (!data.success || !data.data) {
    throw new Error(data.error || 'Failed to create entry');
  }
  
  return data.data;
}

export async function updateEntry(id: string, formData: FormData): Promise<Entry> {
  const response = await fetch(`${API_BASE}/entries/${id}`, {
    method: 'PUT',
    body: formData,
  });
  
  const data: ApiResponse<Entry> = await response.json();
  
  if (!data.success || !data.data) {
    throw new Error(data.error || 'Failed to update entry');
  }
  
  return data.data;
}

export async function deleteEntry(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/entries/${id}`, {
    method: 'DELETE',
  });
  
  const data: ApiResponse<any> = await response.json();
  
  if (!data.success) {
    throw new Error(data.error || 'Failed to delete entry');
  }
}

export async function deleteImage(entryId: string, imageId: string): Promise<void> {
  const response = await fetch(`${API_BASE}/entries/${entryId}/images/${imageId}`, {
    method: 'DELETE',
  });
  
  const data: ApiResponse<any> = await response.json();
  
  if (!data.success) {
    throw new Error(data.error || 'Failed to delete image');
  }
}

export async function deleteAudio(entryId: string): Promise<void> {
  const response = await fetch(`${API_BASE}/entries/${entryId}/audio`, {
    method: 'DELETE',
  });
  
  const data: ApiResponse<any> = await response.json();
  
  if (!data.success) {
    throw new Error(data.error || 'Failed to delete audio');
  }
}

export async function deleteMedia(entryId: string, mediaId: string): Promise<void> {
  const response = await fetch(`${API_BASE}/entries/${entryId}/media/${mediaId}`, {
    method: 'DELETE',
  });
  
  const data: ApiResponse<any> = await response.json();
  
  if (!data.success) {
    throw new Error(data.error || 'Failed to delete media');
  }
}
