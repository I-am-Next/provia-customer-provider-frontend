export type ProviderSearchService = {
  providerServiceId: string;
  serviceItemId: string;
  serviceName: string | null;
  categoryId: string;
  categoryName: string | null;
  price: number | null;
  active: boolean;
};

export type ProviderSearchItem = {
  providerId: string;
  providerName: string;
  description: string | null;
  yearsOfExperience: number | null;

  location: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  countryCode: string | null;
  postalCode: string | null;
  landmark: string | null;

  latitude: number | null;
  longitude: number | null;

  rating: number | null;
  reviewCount: number;
  verified: boolean;

  profilePhotoMediaId: string | null;
  startingPrice: number | null;

  services: ProviderSearchService[];
};

export type ProviderSearchPage = {
  content: ProviderSearchItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export type ProviderSearchParams = {
  query?: string;
  categoryId?: string;
  serviceItemId?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  verified?: boolean;
  active?: boolean;
  city?: string;
  state?: string;
  country?: string;
  countryCode?: string;
  page?: number;
  size?: number;
  sort?: string;
};
