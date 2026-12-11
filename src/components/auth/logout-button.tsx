"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowRight,
  LoaderCircle,
  LogOut,
  ShieldCheck,
  X,
} from "lucide-react";

import { authService } from "@/api/services/auth.service";
import { useAuthStore } from "@/store/auth/auth.store";

export default function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const refreshToken = useAuthStore((state) => state.refreshToken);
  const logout = useAuthStore((state) => state.logout);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      // Revoke the current device's refresh token.
      // This does not log the user out of other devices.
      if (refreshToken) {
        await authService.logout(refreshToken);
      }
    } catch (error) {
      // Local logout must still happen if the server is unavailable.
      console.error("Server logout failed. Clearing the local session.", error);
    } finally {
      // Clear authentication state.
      logout();

      // Remove authenticated data from the React Query cache.
      queryClient.clear();

      // Prevent the user from returning to a protected page.
      router.replace("/login");
      router.refresh();
    }
  }

  return (
    <>
      <section className="mt-7 overflow-hidden rounded-[22px] border border-[#593B35] bg-[#241C19]">
        <div className="border-b border-white/[0.06] px-4 py-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C68C7F]">
            Session
          </p>

          <h2 className="mt-1.5 text-[14px] font-semibold text-[#F0E5E1]">
            Account access
          </h2>

          <p className="mt-1 text-[10px] leading-5 text-[#B39B93]">
            Sign out of your Provia account on this device.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="group flex w-full items-center gap-3 px-4 py-4 text-left transition hover:bg-[#3A2421]/60"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#75463E]/50 bg-[#472923] text-[#E7A99A]">
            <LogOut size={19} />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold text-[#F0C6BB]">
              Log out
            </span>

            <span className="mt-1 block text-[10px] text-[#B39B93]">
              End your current Provia session
            </span>
          </span>

          <ArrowRight
            size={16}
            className="shrink-0 text-[#B98A7F] transition group-hover:translate-x-1"
          />
        </button>
      </section>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isLoggingOut) {
              setConfirmOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-dialog-title"
            aria-describedby="logout-dialog-description"
            className="w-full max-w-[390px] overflow-hidden rounded-[24px] border border-[#315743] bg-[#09241D] shadow-[0_25px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-start justify-between gap-3 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#75463E]/50 bg-[#472923] text-[#E7A99A]">
                <LogOut size={21} />
              </span>

              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                disabled={isLoggingOut}
                aria-label="Close confirmation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#9BB1A2] transition hover:bg-white/[0.06] disabled:opacity-40"
              >
                <X size={17} />
              </button>
            </div>

            <div className="px-5 pb-5">
              <h3
                id="logout-dialog-title"
                className="text-[18px] font-bold text-[#EDF3EE]"
              >
                Log out of Provia?
              </h3>

              <p
                id="logout-dialog-description"
                className="mt-2 text-[12px] leading-6 text-[#A0B7A8]"
              >
                You will be signed out of your current session. You can sign
                back in anytime with your email and password.
              </p>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#28513E] bg-[#071F18] p-3">
                <ShieldCheck
                  size={15}
                  className="mt-0.5 shrink-0 text-[#91BEA0]"
                />

                <p className="text-[10px] leading-5 text-[#9BB5A4]">
                  Your account and profile information will remain safe. Only
                  this device's session will be ended.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  disabled={isLoggingOut}
                  className="flex h-11 items-center justify-center rounded-xl border border-[#315743] bg-[#102D23] px-3 text-[11px] font-semibold text-[#C5D8CA] transition hover:bg-[#173B2D] disabled:opacity-50"
                >
                  Stay signed in
                </button>

                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  disabled={isLoggingOut}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#A94438] px-3 text-[11px] font-semibold text-white transition hover:bg-[#BC5143] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoggingOut ? (
                    <>
                      <LoaderCircle size={15} className="animate-spin" />
                      Signing out
                    </>
                  ) : (
                    <>
                      <LogOut size={15} />
                      Yes, log out
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
