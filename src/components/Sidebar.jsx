import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="bg-gray-100 w-64 min-h-screen p-4 border-r border-gray-200">
      <nav className="flex flex-col space-y-2">
        <Link to="/" className="hover:bg-gray-200 rounded p-2">
          Dashboard
        </Link>
        <Link to="/tasks" className="hover:bg-gray-200 rounded p-2">
          Tasks
        </Link>
        <Link to="/settings" className="hover:bg-gray-200 rounded p-2">
          Settings
        </Link>
      </nav>
    </aside>
  );
}