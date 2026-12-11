"use client";

export function WalletIllustration() {
  return (
    <svg
      width="84"
      height="84"
      viewBox="0 0 84 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_0_18px_rgba(34,197,94,.28)]"
    >
      <defs>
        <linearGradient id="walletGradient" x1="0" y1="0" x2="84" y2="84">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
      </defs>

      {/* Wallet Body */}
      <rect
        x="14"
        y="24"
        width="56"
        height="38"
        rx="10"
        stroke="url(#walletGradient)"
        strokeWidth="2.5"
        fill="rgba(34,197,94,.03)"
      />

      {/* Top Flap */}
      <rect
        x="22"
        y="16"
        width="40"
        height="14"
        rx="6"
        stroke="url(#walletGradient)"
        strokeWidth="2.5"
      />

      {/* Pocket */}
      <rect
        x="46"
        y="36"
        width="24"
        height="14"
        rx="7"
        stroke="url(#walletGradient)"
        strokeWidth="2.5"
      />

      {/* Coin */}
      <circle cx="56" cy="43" r="2.5" fill="#6EE7B7" />
    </svg>
  );
}
