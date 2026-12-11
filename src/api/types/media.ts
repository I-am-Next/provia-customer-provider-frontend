export type PublicMedia = {
  mediaId: string;
  contentType: string;
  size: number;
  url: string;
  uploadedAt: string;
};

export type MediaGallery = {
  content: PublicMedia[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type MediaVisibility = "PUBLIC" | "PRIVATE";

export type MediaFileResponse = {
  mediaId: string;
  originalFilename: string;
  contentType: string;
  size: number;
  mediaType: string;
  visibility: MediaVisibility;
  url: string | null;
  uploadedAt: string;
};

export type MediaApiResponse<T> = {
  success: boolean;
  data: T;
  error: {
    code?: string;
    message?: string;
  } | null;
};
