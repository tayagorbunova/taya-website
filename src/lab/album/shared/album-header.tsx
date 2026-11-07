import { contact, person, skills } from "@/lab/shared/resume";
import "./album.css";

export function AlbumHeader() {
  return (
    <header className="alb-header">
      <h1 className="alb-header__name">{person.name}</h1>
      <div className="alb-header__lede">
        <p className="alb-header__role">{person.role}</p>
        <p className="alb-header__intro">{person.intro}</p>
        <p className="alb-header__skills">{skills.join(" / ")}</p>
      </div>
    </header>
  );
}

export function AlbumContact() {
  return (
    <div className="alb-contact">
      <a className="alb-contact__email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <p className="alb-contact__links">
        {contact.links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </p>
    </div>
  );
}
