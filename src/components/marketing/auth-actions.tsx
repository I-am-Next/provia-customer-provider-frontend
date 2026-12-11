import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AuthActions() {
  return (
    <div className="space-y-4">
      
      <Link href="/register">
        <Button className="w-full">
          Create Account
        </Button>
      </Link>

      <Link href="/login">
        <Button
          variant="secondary"
          className="w-full"
        >
          Sign In
        </Button>
      </Link>
    </div>
  );
}