"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import axios from "axios";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MapPin,
  UserRound,
} from "lucide-react";

import { userService } from "@/api/services/user.service";
import { useAuthStore } from "@/store/auth/auth.store";
import { mapProfileToAuthUser } from "@/lib/auth/auth-user";

import {
  customerOnboardingSchema,
  type CustomerOnboardingValues,
} from "../schemas/customer-onboarding.schema";

type OnboardingStep = "personal" | "location";

export default function CustomerOnboardingForm() {
  const router = useRouter();

  const [step, setStep] = useState<OnboardingStep>("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<CustomerOnboardingValues>({
    resolver: zodResolver(customerOnboardingSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      country: "Nigeria",
      state: "",
      city: "",
      area: "",
    },
  });

  async function continueToLocation() {
    const valid = await trigger(["firstName", "lastName", "phone"]);

    if (valid) {
      setSubmitError(null);
      setStep("location");
    }
  }

  async function onSubmit(data: CustomerOnboardingValues) {
    let personalDetailsWereSaved = false;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await userService.updateMyProfile({
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        phone: data.phone.trim(),
      });

      personalDetailsWereSaved = true;

      const updatedProfile = await userService.updateMyLocation({
        country: data.country.trim(),
        state: data.state.trim(),
        city: data.city.trim(),
        area: data.area.trim(),
        latitude: null,
        longitude: null,
      });

      const authState = useAuthStore.getState();
      const accessToken = authState.accessToken;

      if (accessToken) {
        const mappedUser = mapProfileToAuthUser(updatedProfile, accessToken);

        const currentUser = useAuthStore.getState().user;

        if (currentUser?.userId === mappedUser.userId) {
          useAuthStore.getState().setUser({
            ...mappedUser,
            activeWorkspace: currentUser.activeWorkspace,
          });
        }
      }

      router.replace("/home");
      router.refresh();
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        setSubmitError(
          "Your account profile is still being prepared. Please wait a moment and try again. Your sign-in session is safe.",
        );
      } else if (personalDetailsWereSaved) {
        setSubmitError(
          "Your personal details were saved, but your location could not be saved. Please try again.",
        );
      } else if (axios.isAxiosError(error)) {
        setSubmitError(
          "We couldn't save your information. Please check your details and try again.",
        );
      } else {
        setSubmitError(
          "Something went wrong while saving your information. Please try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClassName =
    "w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400";

  const labelClassName = "mb-2 block text-sm font-medium text-slate-300";

  return (
    <div className="w-full">
      <div className="mb-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
            {step === "personal" ? (
              <UserRound size={21} />
            ) : (
              <MapPin size={21} />
            )}
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
              Customer setup
            </p>
            <h2 className="text-xl font-semibold text-white">
              {step === "personal"
                ? "Tell us about yourself"
                : "Where are you located?"}
            </h2>
          </div>
        </div>

        <div className="flex gap-2">
          <div className="h-1 flex-1 rounded-full bg-emerald-400" />
          <div
            className={`h-1 flex-1 rounded-full ${
              step === "location" ? "bg-emerald-400" : "bg-white/10"
            }`}
          />
        </div>

        <p className="mt-3 text-sm text-slate-400">
          Step {step === "personal" ? "1" : "2"} of 2
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {step === "personal" ? (
          <motion.div
            key="personal"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            <div>
              <label htmlFor="firstName" className={labelClassName}>
                First name
              </label>
              <input
                id="firstName"
                {...register("firstName")}
                placeholder="Enter your first name"
                autoComplete="given-name"
                className={inputClassName}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className={labelClassName}>
                Last name
              </label>
              <input
                id="lastName"
                {...register("lastName")}
                placeholder="Enter your last name"
                autoComplete="family-name"
                className={inputClassName}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className={labelClassName}>
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                {...register("phone")}
                placeholder="+234 800 000 0000"
                autoComplete="tel"
                className={inputClassName}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={continueToLocation}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 font-semibold text-[#03140f] transition hover:bg-emerald-300"
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="location"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            <div>
              <label htmlFor="country" className={labelClassName}>
                Country
              </label>
              <input
                id="country"
                {...register("country")}
                autoComplete="country-name"
                className={inputClassName}
              />
              {errors.country && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.country.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="state" className={labelClassName}>
                State
              </label>
              <input
                id="state"
                {...register("state")}
                placeholder="e.g. Lagos"
                autoComplete="address-level1"
                className={inputClassName}
              />
              {errors.state && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.state.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="city" className={labelClassName}>
                City
              </label>
              <input
                id="city"
                {...register("city")}
                placeholder="e.g. Ikeja"
                autoComplete="address-level2"
                className={inputClassName}
              />
              {errors.city && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.city.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="area" className={labelClassName}>
                Area or neighbourhood
              </label>
              <input
                id="area"
                {...register("area")}
                placeholder="e.g. Allen Avenue"
                autoComplete="street-address"
                className={inputClassName}
              />
              {errors.area && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.area.message}
                </p>
              )}
            </div>

            <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-3">
              <p className="text-xs leading-5 text-slate-400">
                Your location helps us connect you with professionals who serve
                your area. You can enter it manually; GPS coordinates are not
                required.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
              >
                {submitError}
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setSubmitError(null);
                  setStep("personal");
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex flex-[1.5] items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3.5 font-semibold text-[#03140f] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Complete setup
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </div>
  );
}
