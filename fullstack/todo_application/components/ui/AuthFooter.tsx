import Link from "next/link";

interface AuthFooterProps {
  text: string;
  linkText: string;
  linkHref: string;
  gradientFrom?: string;
  gradientTo?: string;
}

export function AuthFooter({
  text,
  linkText,
  linkHref,
  gradientFrom = "from-blue-600",
  gradientTo = "to-indigo-600",
}: AuthFooterProps) {
  return (
    <div className="mt-8 text-center">
      <p className="text-gray-600">
        {text}{" "}
        <Link
          href={linkHref}
          className={`font-semibold text-transparent bg-clip-text bg-gradient-to-r ${gradientFrom} ${gradientTo} hover:${gradientFrom.replace(
            "from-",
            "from-"
          ).replace("600", "700")} hover:${gradientTo.replace("to-", "to-").replace(
            "600",
            "700"
          )} transition-all`}
        >
          {linkText}
        </Link>
      </p>
    </div>
  );
}
