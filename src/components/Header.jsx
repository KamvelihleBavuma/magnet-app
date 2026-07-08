import { FaShieldAlt } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-maroon text-white p-4 shadow-md flex items-center">
      <div className="flex items-center space-x-3">
        {/* Security Icon */}
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          <FaShieldAlt className="text-maroon text-xl" />
        </div>
        <h1 className="text-xl font-bold">MAGNET</h1>
      </div>
    </header>
  );
}
