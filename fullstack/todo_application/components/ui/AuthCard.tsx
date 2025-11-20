import Link from "next/link";
import { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  iconBgColor?: string;
  children: ReactNode;
}

export function AuthCard({
  title,
  subtitle,
  icon,
  iconBgColor = "from-blue-500 to-indigo-600",
  children,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-12">
      <div className="w-full max-w-md animate-scaleIn">
        {/* Back to Home Link */}
        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Home
        </Link>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${iconBgColor} rounded-2xl mb-4 shadow-lg`}
            >
              {icon}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            <p className="text-gray-600">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
