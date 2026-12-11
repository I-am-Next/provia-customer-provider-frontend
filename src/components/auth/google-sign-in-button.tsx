"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

type GoogleCredentialResponse = {
  credential: string;
};

type GoogleButtonOptions = {
  type: "standard";
  theme: "outline" | "filled_blue" | "filled_black";
  size: "large" | "medium" | "small";
  text: "signin_with" | "signup_with" | "continue_with";
  shape: "rectangular" | "pill" | "circle" | "square";
  width: number;
  logo_alignment: "left" | "center";
};

type GoogleIdentityServices = {
  accounts: {
    id: {
      initialize: (configuration: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        auto_select?: boolean;
        cancel_on_tap_outside?: boolean;
      }) => void;
      renderButton: (
        element: HTMLElement,
        options: GoogleButtonOptions,
      ) => void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentityServices;
  }
}

type GoogleSignInButtonProps = {
  onCredential: (idToken: string) => void | Promise<void>;
  text?: GoogleButtonOptions["text"];
  disabled?: boolean;
};

const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

export function GoogleSignInButton({
  onCredential,
  text = "continue_with",
  disabled = false,
}: GoogleSignInButtonProps) {
  const buttonContainerRef = useRef<HTMLDivElement>(null);
  const credentialHandlerRef = useRef(onCredential);

  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    credentialHandlerRef.current = onCredential;
  }, [onCredential]);

  const handleCredential = useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response.credential) {
        setError("Google did not return an identity token. Please try again.");
        return;
      }

      setError(null);
      setProcessing(true);

      try {
        await credentialHandlerRef.current(response.credential);
      } catch (credentialError) {
        console.error(
          "Google authentication callback failed.",
          credentialError,
        );

        setError(
          credentialError instanceof Error
            ? credentialError.message
            : "Google sign-in failed. Please try again.",
        );
      } finally {
        setProcessing(false);
      }
    },
    [],
  );

  useEffect(() => {
    if (!scriptLoaded || !clientId || !window.google) {
      return;
    }

    const container = buttonContainerRef.current;

    if (!container) {
      return;
    }

    let resizeFrame: number | undefined;

    const renderGoogleButton = () => {
      const width = Math.floor(container.getBoundingClientRect().width);

      if (width <= 0 || !window.google) {
        return;
      }

      container.innerHTML = "";

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => {
          void handleCredential(response);
        },
        auto_select: false,
        cancel_on_tap_outside: true,
      });

      window.google.accounts.id.renderButton(container, {
        type: "standard",
        theme: "outline",
        size: "large",
        text,
        shape: "rectangular",
        width,
        logo_alignment: "left",
      });
    };

    const scheduleRender = () => {
      if (resizeFrame !== undefined) {
        cancelAnimationFrame(resizeFrame);
      }

      resizeFrame = requestAnimationFrame(renderGoogleButton);
    };

    renderGoogleButton();

    const observer = new ResizeObserver(scheduleRender);
    observer.observe(container);

    return () => {
      observer.disconnect();

      if (resizeFrame !== undefined) {
        cancelAnimationFrame(resizeFrame);
      }

      container.innerHTML = "";
    };
  }, [scriptLoaded, clientId, handleCredential, text]);

  if (!clientId) {
    return (
      <p
        role="alert"
        className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-center text-xs text-amber-200"
      >
        Google Sign-In is not configured. Please contact support.
      </p>
    );
  }

  return (
    <div className="relative w-full">
      <Script
        src={GOOGLE_SCRIPT_URL}
        strategy="afterInteractive"
        onReady={() => setScriptLoaded(true)}
        onError={() => {
          setError("Unable to load Google Sign-In. Please refresh the page.");
        }}
      />

      <div
        className={`w-full overflow-hidden rounded-xl transition-opacity duration-200 ${
          disabled || processing ? "pointer-events-none opacity-50" : ""
        }`}
      >
        <div
          ref={buttonContainerRef}
          className="flex w-full justify-center"
          aria-busy={processing}
        />
      </div>

      {processing && (
        <p className="mt-2 text-center text-xs text-emerald-300">
          Connecting your Google account...
        </p>
      )}

      {error && (
        <p role="alert" className="mt-2 text-center text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
