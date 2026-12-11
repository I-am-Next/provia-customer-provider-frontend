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
  BriefcaseBusiness,
  CheckCircle2,
  Loader2,
  UserRound,
} from "lucide-react";

import { providerService } from "@/api/services/provider.service";
import { useProviderOnboardingCategories } from "../hooks/use-provider-onboarding-categories";
import {
  providerOnboardingSchema,
  type ProviderOnboardingValues,
} from "../schemas/provider-onboarding.schema";
import ProviderActivationPending from "./provider-activation-pending";

type OnboardingStep = "identity" | "professional";

export default function ProviderOnboardingForm() {
  const router = useRouter();

  const [step, setStep] = useState<OnboardingStep>("identity");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [profileCreated, setProfileCreated] = useState(false);
  const [showActivationPending, setShowActivationPending] = useState(false);
  const {
    data: categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    refetch: refetchCategories,
  } = useProviderOnboardingCategories();

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProviderOnboardingValues>({
    resolver: zodResolver(providerOnboardingSchema),
    mode: "onTouched",
    defaultValues: {
      providerType: "INDIVIDUAL",
      firstName: "",
      lastName: "",
      displayName: "",
      businessName: "",
      category: "",
      phone: "",
      description: "",
      yearsOfExperience: 0,
    },
  });

  const providerType = watch("providerType");
  const selectedCategory = watch("category");

  async function continueToProfessionalDetails() {
    const fields =
      providerType === "INDIVIDUAL"
        ? (["providerType", "firstName", "lastName", "displayName"] as const)
        : (["providerType", "businessName", "displayName"] as const);

    const valid = await trigger([...fields]);

    if (valid) {
      setSubmitError(null);
      setStep("professional");
    }
  }

  async function onSubmit(data: ProviderOnboardingValues) {
    setIsSubmitting(true);
    setSubmitError(null);

    let providerProfileExists = profileCreated;

    try {
      if (!providerProfileExists) {
        await providerService.createProviderProfile({
          providerType: data.providerType,
          firstName:
            data.providerType === "INDIVIDUAL" ? data.firstName?.trim() : null,
          lastName:
            data.providerType === "INDIVIDUAL" ? data.lastName?.trim() : null,
          displayName: data.displayName.trim(),
          businessName: data.businessName?.trim() || null,
          category: data.category,
        });

        providerProfileExists = true;
        setProfileCreated(true);
      }

      await providerService.updateProfileDetails({
        phone: data.phone.trim(),
        description: data.description.trim() || null,
        yearsOfExperience: data.yearsOfExperience,
      });

      setShowActivationPending(true);
    } catch (error) {
      console.error("Provider onboarding submission failed.", error);

      setSubmitError(
        providerProfileExists
          ? "Your provider profile was created, but some professional details could not be saved. Submit again to retry those details."
          : "We couldn't complete your provider profile. Please check your information and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  if (showActivationPending) {
    return <ProviderActivationPending />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="w-full"
    >
      <header className="mb-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
          {step === "identity" ? (
            <UserRound size={23} />
          ) : (
            <BriefcaseBusiness size={23} />
          )}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Provider registration
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-white">
          {step === "identity"
            ? "Build your provider identity"
            : "Tell customers about your work"}
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {step === "identity"
            ? "Choose how you want to offer your professional services on Provia."
            : "Add your professional information so customers can understand what you offer."}
        </p>
      </header>

      <div className="mb-8">
        <div className="mb-2 flex justify-between text-xs text-slate-400">
          <span>Profile setup</span>
          <span>Step {step === "identity" ? "1" : "2"} of 2</span>
        </div>

        <div className="flex gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-emerald-400" />
          <div
            className={`h-1.5 flex-1 rounded-full ${
              step === "professional" ? "bg-emerald-400" : "bg-white/10"
            }`}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {step === "identity" ? (
          <motion.div
            key="identity"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            <div>
              <p className="mb-3 text-sm font-medium text-slate-300">
                What type of provider are you?
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setValue("providerType", "INDIVIDUAL", {
                      shouldValidate: true,
                    })
                  }
                  className={`rounded-2xl border p-4 text-left transition ${
                    providerType === "INDIVIDUAL"
                      ? "border-emerald-400 bg-emerald-400/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <UserRound
                    size={21}
                    className={
                      providerType === "INDIVIDUAL"
                        ? "text-emerald-400"
                        : "text-slate-400"
                    }
                  />
                  <p className="mt-3 text-sm font-semibold text-white">
                    Individual
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    I work independently
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setValue("providerType", "BUSINESS", {
                      shouldValidate: true,
                    })
                  }
                  className={`rounded-2xl border p-4 text-left transition ${
                    providerType === "BUSINESS"
                      ? "border-emerald-400 bg-emerald-400/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20"
                  }`}
                >
                  <BriefcaseBusiness
                    size={21}
                    className={
                      providerType === "BUSINESS"
                        ? "text-emerald-400"
                        : "text-slate-400"
                    }
                  />
                  <p className="mt-3 text-sm font-semibold text-white">
                    Business
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    I represent a business
                  </p>
                </button>
              </div>
            </div>

            {providerType === "INDIVIDUAL" ? (
              <>
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    {...register("firstName")}
                    autoComplete="given-name"
                    placeholder="Your first name"
                    className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-medium text-slate-300"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    {...register("lastName")}
                    autoComplete="family-name"
                    placeholder="Your last name"
                    className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div>
                <label
                  htmlFor="businessName"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Registered or trading business name
                </label>
                <input
                  id="businessName"
                  {...register("businessName")}
                  placeholder="Your business name"
                  className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
                />
                {errors.businessName && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.businessName.message}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="displayName"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Public display name
              </label>
              <input
                id="displayName"
                {...register("displayName")}
                placeholder={
                  providerType === "INDIVIDUAL"
                    ? "e.g. Chinedu's Professional Services"
                    : "e.g. BrightSpark Solutions"
                }
                className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />
              <p className="mt-1 text-xs text-slate-500">
                This is the name customers will see on your provider profile.
              </p>
              {errors.displayName && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.displayName.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={continueToProfessionalDetails}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 font-semibold text-[#03140f] transition hover:bg-emerald-300"
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="professional"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >
            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Main service category
              </label>

              {categoriesLoading ? (
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-400">
                  <Loader2 size={16} className="animate-spin" />
                  Loading service categories...
                </div>
              ) : categoriesError ? (
                <div className="rounded-xl border border-red-400/20 bg-red-400/5 p-3">
                  <p className="text-sm text-red-300">
                    We couldn't load service categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => void refetchCategories()}
                    className="mt-2 text-sm font-semibold text-emerald-400"
                  >
                    Try again
                  </button>
                </div>
              ) : (
                <select
                  id="category"
                  {...register("category")}
                  className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none focus:border-emerald-400"
                >
                  <option value="" className="bg-[#09231c]">
                    Select your category
                  </option>
                  {categories?.map((category) => (
                    <option
                      key={category.id}
                      value={category.name}
                      className="bg-[#09231c]"
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
              )}

              {errors.category && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.category.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Business or contact phone
              </label>
              <input
                id="phone"
                type="tel"
                {...register("phone")}
                autoComplete="tel"
                placeholder="+234 800 000 0000"
                className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="yearsOfExperience"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Years of experience
              </label>
              <input
                id="yearsOfExperience"
                type="number"
                min={0}
                max={60}
                {...register("yearsOfExperience", {
                  valueAsNumber: true,
                })}
                className="w-full rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none focus:border-emerald-400"
              />
              {errors.yearsOfExperience && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.yearsOfExperience.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Professional description
              </label>
              <textarea
                id="description"
                {...register("description")}
                rows={5}
                maxLength={2000}
                placeholder="Describe your experience, the work you do, and what customers can expect..."
                className="w-full resize-y rounded-xl border border-emerald-900/60 bg-[#09231c] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-emerald-400"
              />
              <p className="mt-1 text-xs text-slate-500">
                Maximum 2,000 characters.
              </p>
              {errors.description && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.description.message}
                </p>
              )}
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
                  setStep("identity");
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 font-medium text-slate-300 transition hover:bg-white/10 disabled:opacity-50"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  categoriesLoading ||
                  categoriesError ||
                  !categories?.length ||
                  !selectedCategory
                }
                className="flex flex-[1.5] items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3.5 font-semibold text-[#03140f] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={18} />
                    Create provider profile
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}
