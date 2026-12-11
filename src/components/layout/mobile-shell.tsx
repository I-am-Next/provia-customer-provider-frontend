import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function MobileShell({
  children,
}: Props) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col border-x border-white/10 bg-black">
      {children}
    </div>
  );
}