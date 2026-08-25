import Link from "next/link";
import { COMPANY } from "@/lib/constants";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/" className="text-3xl font-extrabold text-brand-900">
          {COMPANY.name}
        </Link>
      </div>
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-100 p-8">
        {children}
      </div>
    </div>
  );
}
