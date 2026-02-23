export const FooterLinks = ({ title, links }: { title: string, links: { label: string, href: string }[] }) => (
  <div className="space-y-6">
    <h4 className="text-white font-bold text-lg">{title}</h4>
    <ul className="space-y-4">
      {links.map((link, i) => (
        <li key={i}>
          <a href={link.href} className="text-slate-400 hover:text-accent-red text-sm transition-colors">
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);