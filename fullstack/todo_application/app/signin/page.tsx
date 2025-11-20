"use client";

import { AuthCard } from "@/components/ui/AuthCard";
import { FormInput } from "@/components/ui/FormInput";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { AuthFooter } from "@/components/ui/AuthFooter";
import { useSignin } from "@/hooks/useSignin";

export default function SignIn() {
  const { email, setEmail, password, setPassword, error, isLoading, handleSubmit } = useSignin();

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to continue to your todos"
      iconBgColor="from-blue-500 to-indigo-600"
      icon={
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
          />
        </svg>
      }
    >
      <ErrorAlert message={error} />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormInput
          label="Email Address"
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={isLoading}
        />

        <PasswordInput
          label="Password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          disabled={isLoading}
          required
        />

        <SubmitButton
          isLoading={isLoading}
          loadingText="Signing in..."
          text="Sign In"
        />
      </form>

      <AuthFooter
        text="Don't have an account?"
        linkText="Sign up"
        linkHref="/signup"
      />
    </AuthCard>
  );
}
