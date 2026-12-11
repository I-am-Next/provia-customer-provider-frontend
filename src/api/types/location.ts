export interface PreferredLocation {
  country: string;
  state: string;
  city: string;
  area: string;
  latitude: number | null;
  longitude: number | null;
}

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface GeocodedLocation extends PreferredLocation {}

export interface UserLocationUpdateRequest extends PreferredLocation {}
