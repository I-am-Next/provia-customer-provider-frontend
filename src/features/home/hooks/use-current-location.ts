"use client";

import { useState } from "react";

import type { LocationCoordinates } from "@/api/types/location";

type LocationStatus = "idle" | "detecting" | "success" | "error";

export function useCurrentLocation() {
  const [coordinates, setCoordinates] = useState<LocationCoordinates | null>(
    null,
  );

  const [status, setStatus] = useState<LocationStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  function detectLocation() {
    if (!navigator.geolocation) {
      setStatus("error");
      setError("Your browser does not support location detection.");
      return;
    }

    setStatus("detecting");
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const result = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        setCoordinates(result);
        setStatus("success");
      },
      (locationError) => {
        setStatus("error");

        switch (locationError.code) {
          case locationError.PERMISSION_DENIED:
            setError(
              "Location permission was denied. You can enter your location manually.",
            );
            break;

          case locationError.POSITION_UNAVAILABLE:
            setError("Your current location could not be determined.");
            break;

          case locationError.TIMEOUT:
            setError("Location detection timed out. Please try again.");
            break;

          default:
            setError("Unable to detect your location.");
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      },
    );
  }

  return {
    coordinates,
    status,
    error,
    detectLocation,
  };
}
