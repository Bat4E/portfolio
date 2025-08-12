import { NavLink, Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="debug sticky top-0 z-10 bg-gray-900">
      <div className="debug relative z-10 flex items-center justify-between gap-2 px-4">
        <div className="debug text-white">Logo</div>

        <nav className="debug z-10 flex gap-4 px-4 shadow-md">
          {/* NavLink makes it easy to show active states */}

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "debug font-semibold text-blue-500 underline"
                : "debug text-white hover:text-blue-500"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "debug font-semibold text-blue-500 underline"
                : "debug text-white hover:text-blue-500"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive
                ? "debug font-semibold text-blue-500 underline"
                : "debug text-white hover:text-blue-500"
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "debug font-semibold text-blue-500 underline"
                : "debug text-white hover:text-blue-500"
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
