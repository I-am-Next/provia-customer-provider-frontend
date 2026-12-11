import { Wrench } from "lucide-react";

export function HeroSection() {
  return (
    <>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center pt-16">
        
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-cyan-400 shadow-2xl shadow-cyan-500/30">
          <Wrench className="h-10 w-10 text-black" />
        </div>

        <h1 className="mt-5 text-4xl font-bold">
          Quick Jobs
        </h1>

        <div className="mt-24 px-4 text-center">
          
          <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
            Find the right pro for any project.
          </h2>

          <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-white/70">
            Connect with trusted local professionals in minutes.
            Fast bookings, secure payments, verified providers.
          </p>
        </div>
      </div>
    </>
  );
}