import type {
  GeocodedLocation,
  LocationCoordinates,
} from "@/api/types/location";

interface NominatimResponse {
  address?: {
    country?: string;
    state?: string;
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    suburb?: string;
    neighbourhood?: string;
    city_district?: string;
    county?: string;
  };
}

export const geocodingService = {
  async reverseGeocode(
    coordinates: LocationCoordinates,
  ): Promise<GeocodedLocation> {
    const params = new URLSearchParams({
      format: "jsonv2",
      addressdetails: "1",
      "accept-language": "en",
      lat: String(coordinates.latitude),
      lon: String(coordinates.longitude),
    });

    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error("Unable to resolve your current address.");
    }

    const result = (await response.json()) as NominatimResponse;
    const address = result.address;

    if (!address) {
      throw new Error("No readable address was found for your location.");
    }

    const city =
      address.city ??
      address.town ??
      address.village ??
      address.municipality ??
      address.county ??
      "";

    const area =
      address.suburb ?? address.neighbourhood ?? address.city_district ?? "";

    return {
      country: address.country ?? "",
      state: address.state ?? "",
      city,
      area,
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
    };
  },
};
