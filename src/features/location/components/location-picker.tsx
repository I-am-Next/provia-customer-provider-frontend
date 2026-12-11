"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, LocateFixed, MapPin } from "lucide-react";

import type {
  PreferredLocation,
  LocationCoordinates,
} from "@/api/types/location";
import type { UserProfile } from "@/api/types/user";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useCurrentLocation } from "../hooks/use-current-location";
import { useSavePreferredLocation } from "../hooks/use-save-preferred-location";
import { geocodingService } from "../services/geocoding.service";

type LocationPickerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: UserProfile | undefined;
};

type LocationForm = PreferredLocation;

const emptyLocation: LocationForm = {
  country: "Nigeria",
  state: "",
  city: "",
  area: "",
  latitude: null,
  longitude: null,
};

function hasPreferredLocation(user: UserProfile | undefined): boolean {
  return Boolean(
    user?.country?.trim() &&
    user?.state?.trim() &&
    user?.city?.trim() &&
    user?.area?.trim(),
  );
}

function getSavedLocation(user: UserProfile | undefined): LocationForm {
  return {
    country: user?.country ?? "Nigeria",
    state: user?.state ?? "",
    city: user?.city ?? "",
    area: user?.area ?? "",
    latitude: user?.latitude ?? null,
    longitude: user?.longitude ?? null,
  };
}

export function LocationPicker({
  open,
  onOpenChange,
  user,
}: LocationPickerProps) {
  const [form, setForm] = useState<LocationForm>(emptyLocation);
  const [geocoding, setGeocoding] = useState(false);
  const [geocodingError, setGeocodingError] = useState<string | null>(null);

  const autoDetectionAttempted = useRef(false);

  const {
    coordinates,
    status: locationStatus,
    error: locationError,
    detectLocation,
  } = useCurrentLocation();

  const detectLocationRef = useRef(detectLocation);

  const saveLocation = useSavePreferredLocation();
  const { reset: resetSaveLocation } = saveLocation;

  // Keep the latest detection function without retriggering effects.
  useEffect(() => {
    detectLocationRef.current = detectLocation;
  }, [detectLocation]);

  // Populate the form whenever the picker opens.
  useEffect(() => {
    if (!open) {
      return;
    }

    setForm(getSavedLocation(user));
    setGeocodingError(null);
    resetSaveLocation();
  }, [open, user, resetSaveLocation]);

  // Automatically detect location for customers without a saved location.
  useEffect(() => {
    if (!open || !user || autoDetectionAttempted.current) {
      return;
    }

    if (!hasPreferredLocation(user)) {
      autoDetectionAttempted.current = true;
      detectLocationRef.current();
    }
  }, [open, user]);

  // Resolve detected GPS coordinates into a readable address.
  useEffect(() => {
    if (!open || !coordinates || locationStatus !== "success") {
      return;
    }

    let cancelled = false;

    async function resolveAddress(coords: LocationCoordinates) {
      setGeocoding(true);
      setGeocodingError(null);

      try {
        const result = await geocodingService.reverseGeocode(coords);

        if (!cancelled) {
          setForm(result);
        }
      } catch (error) {
        if (!cancelled) {
          setForm((current) => ({
            ...current,
            latitude: coords.latitude,
            longitude: coords.longitude,
          }));

          setGeocodingError(
            error instanceof Error
              ? error.message
              : "Unable to resolve your address. Please enter it manually.",
          );
        }
      } finally {
        if (!cancelled) {
          setGeocoding(false);
        }
      }
    }

    void resolveAddress(coordinates);

    return () => {
      cancelled = true;
    };
  }, [open, coordinates, locationStatus]);

  function updateField(field: keyof LocationForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    saveLocation.mutate(form, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  }

  const isSaving = saveLocation.isPending;

  const isDetecting = locationStatus === "detecting" || geocoding;

  const canSave = Boolean(
    form.country.trim() &&
    form.state.trim() &&
    form.city.trim() &&
    form.area.trim(),
  );

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        showCloseButton
        className="
          max-h-[90dvh] w-full overflow-y-auto
          rounded-t-3xl border-white/10
          bg-[#0b1422] text-white

          sm:!inset-x-auto
          sm:!left-1/2
          sm:!right-auto
          sm:!top-1/2
          sm:!bottom-auto
          sm:!h-auto
          sm:!w-[calc(100vw-2rem)]
          sm:!max-w-[480px]
          sm:!-translate-x-1/2
          sm:!-translate-y-1/2
          sm:!rounded-2xl
          sm:!border
        "
      >
        <SheetHeader className="px-5 pt-6">
          <SheetTitle className="text-xl font-bold text-white">
            Your service location
          </SheetTitle>

          <SheetDescription className="text-slate-400">
            Choose where you usually need services. You can change this whenever
            you want.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-5 px-5 pb-6">
          <button
            type="button"
            onClick={detectLocation}
            disabled={isDetecting}
            className="
              flex w-full items-center justify-center gap-2
              rounded-xl border border-emerald-400/30
              bg-emerald-400/10 px-4 py-3
              text-sm font-semibold text-emerald-300
              transition hover:bg-emerald-400/15
              disabled:cursor-not-allowed disabled:opacity-60
            "
          >
            {isDetecting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LocateFixed className="h-4 w-4" />
            )}

            {isDetecting
              ? geocoding
                ? "Finding your address..."
                : "Detecting your location..."
              : "Use my current location"}
          </button>

          {locationError && (
            <p role="alert" className="text-sm text-amber-300">
              {locationError}
            </p>
          )}

          {geocodingError && (
            <p role="alert" className="text-sm text-amber-300">
              {geocodingError}
            </p>
          )}

          {coordinates && locationStatus === "success" && (
            <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-3">
              <p className="text-xs leading-5 text-emerald-300">
                Your device coordinates have been detected. Confirm or correct
                the address below before saving.
              </p>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <LocationField
                label="Country"
                value={form.country}
                onChange={(value) => updateField("country", value)}
                required
              />

              <LocationField
                label="State"
                value={form.state}
                onChange={(value) => updateField("state", value)}
                required
              />

              <LocationField
                label="City"
                value={form.city}
                onChange={(value) => updateField("city", value)}
                required
              />

              <LocationField
                label="Area / Neighbourhood"
                value={form.area}
                onChange={(value) => updateField("area", value)}
                required
              />
            </div>

            {saveLocation.isError && (
              <p role="alert" className="text-sm text-red-400">
                {saveLocation.error instanceof Error
                  ? saveLocation.error.message
                  : "Unable to save your location. Please try again."}
              </p>
            )}

            <button
              type="submit"
              disabled={!canSave || isSaving || isDetecting}
              className="
                flex w-full items-center justify-center gap-2
                rounded-xl bg-emerald-400 px-4 py-3
                text-sm font-bold text-[#06121f]
                transition hover:bg-emerald-300
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}

              {isSaving ? "Saving location..." : "Save preferred location"}
            </button>
          </form>

          <p className="flex items-start gap-2 text-xs leading-5 text-slate-500">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Your preferred service location is not automatically changed when
            your device moves.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

type LocationFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
};

function LocationField({
  label,
  value,
  onChange,
  required = false,
}: LocationFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-300">
        {label}
        {required && <span className="ml-1 text-emerald-400">*</span>}
      </span>

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        maxLength={120}
        placeholder={`Enter ${label.toLowerCase()}`}
        className="
          h-11 w-full rounded-xl border border-white/10
          bg-[#101d2d] px-3 text-sm text-white outline-none
          placeholder:text-slate-600
          focus:border-emerald-400/50 focus:ring-2
          focus:ring-emerald-400/10
        "
      />
    </label>
  );
}
