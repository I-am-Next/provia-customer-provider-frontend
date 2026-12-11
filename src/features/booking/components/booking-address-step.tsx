"use client";

import { MapPin } from "lucide-react";
import BookingSection from "./booking-section";

export type BookingAddressValues = {
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

type Props = {
  address: BookingAddressValues;
  onChange: (field: keyof BookingAddressValues, value: string) => void;
  errors?: Partial<Record<keyof BookingAddressValues, string>>;
};

const fields: {
  name: keyof BookingAddressValues;
  label: string;
  placeholder: string;
  required?: boolean;
}[] = [
  {
    name: "addressLine1",
    label: "Street address",
    placeholder: "House number and street",
    required: true,
  },
  {
    name: "addressLine2",
    label: "Apartment, suite or landmark",
    placeholder: "Optional additional address details",
  },
  {
    name: "city",
    label: "City",
    placeholder: "Your city",
    required: true,
  },
  {
    name: "state",
    label: "State",
    placeholder: "Your state",
  },
  {
    name: "postalCode",
    label: "Postal code",
    placeholder: "Postal code",
  },
  {
    name: "country",
    label: "Country",
    placeholder: "Country",
    required: true,
  },
];

const inputClass =
  "w-full rounded-xl border border-[#24513D] bg-[#041A13] px-4 py-3.5 text-sm text-[#EDF7F0] outline-none transition placeholder:text-[#607D6E] focus:border-[#20D99B] focus:ring-1 focus:ring-[#20D99B]/20";

export default function BookingAddressStep({
  address,
  onChange,
  errors,
}: Props) {
  return (
    <BookingSection
      title="Where is the work needed?"
      description="Provide the location where the professional should carry out the service."
    >
      <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#174735] bg-[#041A13] p-3.5">
        <MapPin size={17} className="shrink-0 text-[#20D99B]" />
        <p className="text-[11px] leading-5 text-[#91AA9B]">
          Enter the service location accurately so the professional can find
          you.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={
              field.name === "addressLine1" || field.name === "addressLine2"
                ? "sm:col-span-2"
                : ""
            }
          >
            <label
              htmlFor={`booking-${field.name}`}
              className="mb-2 block text-xs font-semibold text-[#DDECE2]"
            >
              {field.label}
              {field.required && <span className="ml-1 text-red-400">*</span>}
            </label>

            <input
              id={`booking-${field.name}`}
              type="text"
              value={address[field.name]}
              onChange={(event) => onChange(field.name, event.target.value)}
              placeholder={field.placeholder}
              maxLength={255}
              className={inputClass}
            />

            {errors?.[field.name] && (
              <p className="mt-2 text-xs text-red-400">{errors[field.name]}</p>
            )}
          </div>
        ))}
      </div>
    </BookingSection>
  );
}
