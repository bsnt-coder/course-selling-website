import { Link } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin, FiYoutube } from "react-icons/fi";

const columns = [
  {
    title: "Learn",
    links: [
      { to: "/courses", label: "All Courses" },
      { to: "/courses?category=web", label: "Web Development" },
      { to: "/courses?category=data", label: "Data Science" },
      { to: "/courses?category=mobile", label: "Mobile Development" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Us" },
      { to: "/contact", label: "Contact" },
      { to: "/careers", label: "Careers" },
      { to: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { to: "/help", label: "Help Center" },
      { to: "/terms", label: "Terms of Service" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/refund", label: "Refund Policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white font-bold">
              C
            </span>
            <span className="text-lg font-bold text-gray-900">CodeCart</span>
          </div>
          <p className="mt-3 text-sm text-gray-600">
            Learn programming from industry experts. Build real projects, ship real code.
          </p>
          <div className="mt-4 flex gap-3 text-gray-500">
            <a href="#" aria-label="Twitter" className="hover:text-brand-600"><FiTwitter /></a>
            <a href="#" aria-label="GitHub" className="hover:text-brand-600"><FiGithub /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-brand-600"><FiLinkedin /></a>
            <a href="#" aria-label="YouTube" className="hover:text-brand-600"><FiYoutube /></a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-gray-900">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-600 hover:text-brand-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} CodeCart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
