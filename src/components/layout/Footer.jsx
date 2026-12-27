import { ArrowUpRight } from 'lucide-react'
import SocialLinks from '../ui/SocialLinks'
import { navItems, profile } from '../../data/portfolio'

const roles = ['Web Developer', 'Computer Science Student', 'CFO at NovaroX Digital Company']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-deep">
      <div
        className="pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-shell footer-shell relative">
        <div className="footer-top">
          <div className="footer-identity">
            <a href="#home" className="brand footer-brand" aria-label="Muhammad Aashir — back to top">
              <span className="brand-mark" aria-hidden="true">
                MA
              </span>
              <span className="footer-brand-name">Muhammad Aashir</span>
            </a>
            <ul className="footer-roles" aria-label="Roles">
              {roles.map((role) => (
                <li key={role} className="footer-role">
                  {role}
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-nav-list">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-heading">Social Media</h2>
            <SocialLinks className="footer-social" />
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {year} Muhammad Aashir. All Rights Reserved.</p>
          <div className="footer-credit-right">
            <a
              href={profile.company.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-powered-link"
              aria-label="Powered by NovaroX Digital Company — visit www.novaroxdigital.com (opens in a new tab)"
            >
              <span className="footer-powered-url" aria-hidden="true">
                www.novaroxdigital.com <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="footer-powered">
                Powered by <span className="footer-powered-brand">NovaroX Digital Company</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
