import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Simple & Intuitive",
    description: "Create, edit, and manage your tasks with an easy-to-use interface designed for productivity.",
    gradientFrom: "from-blue-500",
    gradientTo: "to-blue-600",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Secure & Private",
    description: "Your data is protected with secure authentication. Only you can access your personal tasks.",
    gradientFrom: "from-indigo-500",
    gradientTo: "to-indigo-600",
  },
  {
    icon: (
      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast & Responsive",
    description: "Lightning-fast performance and seamless experience across all your devices.",
    gradientFrom: "from-purple-500",
    gradientTo: "to-purple-600",
  },
];

export default function FeaturesSection() {
  return (
    <div className="mt-24 max-w-6xl mx-auto w-full px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fadeIn">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            gradientFrom={feature.gradientFrom}
            gradientTo={feature.gradientTo}
          />
        ))}
      </div>
    </div>
  );
}
