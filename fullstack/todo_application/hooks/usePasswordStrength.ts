import { useState } from "react";

export function usePasswordStrength() {
  const [strength, setStrength] = useState(0);

  const calculateStrength = (password: string) => {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    const finalScore = Math.min(score, 4);
    setStrength(finalScore);
    return finalScore;
  };

  return { strength, calculateStrength };
}
