import { Globe, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedInIcon } from './BrandIcons'
import { profile } from '../../data/portfolio'

const socialLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: profile.links.linkedin,
    external: true,
    Icon: LinkedInIcon,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: profile.links.github,
    external: true,
    Icon: GithubIcon,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${profile.email}`,
    external: false,
    Icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    href: profile.phoneHref,
    external: false,
    Icon: Phone,
  },
  {
    id: 'company',
    label: 'NovaroX Digital Company website',
    href: profile.company.url,
    external: true,
    Icon: Globe,
  },
]

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`}>
      {socialLinks.map(({ id, label, href, external, Icon }) => (
        <a
          key={id}
          href={href}
          className="social-circle"
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
