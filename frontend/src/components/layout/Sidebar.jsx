import { NavLink } from "react-router-dom"

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-800"
    }`

  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5">
      <h1 className="text-2xl font-bold mb-10">
        AI Dashboard
      </h1>

      <ul className="space-y-3">
        <li>
          <NavLink to="/" className={linkClass}>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/history" className={linkClass}>
            History
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings" className={linkClass}>
            Settings
          </NavLink>
        </li>
      </ul>
    </div>
  )
}