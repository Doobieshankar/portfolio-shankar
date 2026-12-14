import { LinkedinIcon } from "lucide-react";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";
import { contactData } from "@/data/contactData";

const icons = { GitHub: SiGithub, LinkedIn: LinkedinIcon, Instagram: SiInstagram };

const Socials = ({ className = "" }) => (
  <div className={`flex items-center gap-1 ${className}`}>
    {contactData.socials.map(({ name, link }) => {
      const Icon = icons[name];
      return (
        <a
          key={name}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          className="rounded-full p-2.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          {Icon ? <Icon className="size-[18px]" /> : name}
        </a>
      );
    })}
  </div>
);

export default Socials;
