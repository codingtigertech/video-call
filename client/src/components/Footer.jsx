import { social } from "@/data";

const Footer = () => {
  return (
    <footer
      className="flex items-center justify-between max-lg:flex-col-reverse max-lg:gap-5 text-text-secondary p-5 lg:px-10 border-t-2 
      border-border"
    >
      <p>&copy; 2026 Aethercast. All rights reserved.</p>

      <div className="flex items-center gap-7">
        {social.map(({ icon, id, link }) => {
          const Icon = icon;

          return (
            <a
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 hover:text-accent-hover transition-app"
            >
              <Icon className="w-5 h-5 lg:w-6 lg:h-6" />
            </a>
          );
        })}
      </div>
    </footer>
  );
};

export default Footer;