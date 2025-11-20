"use client";

import { AuthCard } from "@/components/ui/AuthCard";
import { FormInput } from "@/components/ui/FormInput";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { AuthFooter } from "@/components/ui/AuthFooter";
import { useSignup } from "@/hooks/useSignup";
import { usePasswordStrength } from "@/hooks/usePasswordStrength";

export default function SignUp() {
  const { name, setName, email, setEmail, password, setPassword, error, isLoading, handleSubmit } = useSignup();
  const { strength, calculateStrength } = usePasswordStrength();

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    calculateStrength(newPassword);
  };

  return (
    <AuthCard
      title="Create Account"
      subtitle="Join us and start organizing your tasks"
      iconBgColor="from-purple-500 to-pink-600"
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
            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
          />
        </svg>
      }
    >
      <ErrorAlert message={error} />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormInput
          label="Full Name"
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          disabled={isLoading}
          focusColor="focus:ring-purple-500"
        />

        <FormInput
          label="Email Address"
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={isLoading}
          focusColor="focus:ring-purple-500"
        />

        <PasswordInput
          label="Password"
          id="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Create a strong password"
          disabled={isLoading}
          required
          minLength={6}
          helperText="Minimum 6 characters"
          focusColor="focus:ring-purple-500"
          showStrength={true}
          strengthValue={strength}
        />

        <SubmitButton
          isLoading={isLoading}
          loadingText="Creating account..."
          text="Create Account"
          gradientFrom="from-purple-600"
          gradientTo="to-pink-600"
        />
      </form>

      <AuthFooter
        text="Already have an account?"
        linkText="Sign in"
        linkHref="/signin"
        gradientFrom="from-purple-600"
        gradientTo="to-pink-600"
      />
    </AuthCard>
  );
}
