export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <h1 className="text-xl font-semibold">Hi, John Doe</h1>
      <div className="space-x-4">
        <button className="text-gray-600 hover:text-blue-600">Profile</button>
        <button className="text-gray-600 hover:text-blue-600">Logout</button>
      </div>
    </nav>
  );
}
