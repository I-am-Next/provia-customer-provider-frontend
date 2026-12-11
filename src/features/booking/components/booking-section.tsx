import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

export default function BookingSection({
  title,
  description,
  children,
}: Props) {
  return (
    <section className="rounded-[22px] border border-[#174735] bg-[#061E17] p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-bold tracking-tight text-[#EDF7F0] sm:text-xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-xs leading-6 text-[#91AA9B] sm:text-sm">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
