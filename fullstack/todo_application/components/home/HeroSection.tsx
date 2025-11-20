import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="text-center max-w-5xl mx-auto">
      <div className="animate-fadeIn">
        <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
          ✨ Your Personal Task Manager
        </div>
        <h1 className="text-6xl sm:text-7xl font-bold text-gray-900 mb-6 tracking-tight">
          Stay <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Organized</span>,
          <br />Stay Productive
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
          Manage your tasks effortlessly with our beautiful and intuitive todo application.
          Sign in to get started and take control of your day.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/signin"
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Sign In →
          </Link>
          <Link
            href="/signup"
            className="w-full sm:w-auto bg-white text-gray-900 px-10 py-4 rounded-xl hover:bg-gray-50 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl border-2 border-gray-200 transform hover:scale-105"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
