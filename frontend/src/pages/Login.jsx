export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6 sm:p-8">
        {/* Logo / Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-semibold text-blue-600 text-center">
            FundedIndia
          </h1>
        </div>

        {/* Heading */}
        <h2 className="text-center text-2xl mb-6 font-semibold">
          Sign in to your account
        </h2>

        {/* Form */}
        <form className="space-y-4">
          {/* Email */}
          <div>
            <label className="text-sm text-black-600 font-medium">
              Email address
            </label>
            <input
              type="email"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-500/50 hover:shadow-md shadow-indigo-400/30 transition duration-300"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-black-600 font-medium">
              Password
            </label>
            <input
              type="password"
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border-gray-500/50 hover:shadow-md shadow-indigo-400/30 transition duration-300"
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm font-medium">
            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember Me
            </label>

            <a href="#" className="text-blue-600 hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 my-2">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full border py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-sky-200 border-gray-400/50 transition duration-300 font-medium"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm mt-6 font-medium">
          Ready to trade?{" "}
          <a href="#" className="text-blue-600 hover:underline font-medium">
            Create your account
          </a>
        </p>
      </div>
    </div>
  );
}