import { useState } from "react";
import logo from "../assets/wsu-logo.jpg"; // import the logo image

export default function LoginForm() {
  const [studentNumber, setStudentNumber] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with Student Number: ${studentNumber}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-lg px-12 pt-8 pb-10 space-y-6 border border-gray-200 w-full max-w-2xl"
    >
      {/* University Logo Image */}
      <div className="flex justify-center mb-4">
        <div className="w-64 h-32 rounded-lg border-2 border-maroon overflow-hidden bg-white">
          <img
            src={logo}
            alt="Walter Sisulu University Logo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-maroon mb-1">Login</h2>
        <p className="text-sm text-gray-600">Enter your credentials</p>
      </div>

      {/* Student Number */}
      <div>
        <label className="flex items-center text-gray-700 text-sm font-semibold mb-2 space-x-2">
          <span role="img" aria-label="student">
            🎓
          </span>
          <span>Student Number</span>
        </label>
        <input
          type="text"
          value={studentNumber}
          onChange={(e) => setStudentNumber(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-teal"
          placeholder="Enter your student number"
          required
        />
      </div>

      {/* Password */}
      <div>
        <label className="flex items-center text-gray-700 text-sm font-semibold mb-2 space-x-2">
          <span role="img" aria-label="lock">
            🔒
          </span>
          <span>Password</span>
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-teal"
          placeholder="Enter your password"
          required
        />
      </div>

      {/* Login Button */}
      <button
        type="submit"
        className="w-full bg-maroon hover:bg-terracotta text-white font-bold py-2 px-4 rounded flex items-center justify-center space-x-2 focus:outline-none focus:ring"
      >
        <span>Login</span>
        <span>→</span>
      </button>

      {/* OR Separator */}
      <div className="flex items-center my-4">
        <hr className="flex-grow border-gray-300" />
        <span className="px-2 text-gray-500 text-sm">OR</span>
        <hr className="flex-grow border-gray-300" />
      </div>

      {/* Sign Up Button */}
      <button
        type="button"
        className="w-full bg-ochre hover:bg-rose text-white font-bold py-2 px-4 rounded flex items-center justify-center space-x-2 focus:outline-none focus:ring"
      >
        <span>Sign Up</span>
        <span>👤</span>
      </button>

      {/* Links */}
      <div className="flex flex-col items-center space-y-2 mt-4">
        <button
          type="button"
          className="text-sm text-teal hover:underline focus:outline-none bg-transparent border-none cursor-pointer"
        >
          Forgot Password?
        </button>
        <button
          type="button"
          className="text-sm text-teal hover:underline focus:outline-none bg-transparent border-none cursor-pointer"
        >
          Contact Security
        </button>
      </div>
    </form>
  );
}
