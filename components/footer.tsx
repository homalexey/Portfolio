import { otherResumes, profile, resumes, socials } from "@/content/profile";
import { BtnLink, TextLink } from "./common";
import { CopyEmail } from "./media";

export function Footer() {
  return (
    <footer id="contact" className="dark mt-auto bg-background text-foreground">
      <div className="wrap py-16 md:py-24">
        <p className="eyebrow text-brand">Контакты</p>
        <h2 className="display mt-4 max-w-3xl text-4xl md:text-6xl">Обсудим вашу вакансию или проект?</h2>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block font-heading text-2xl break-all underline decoration-brand decoration-2 underline-offset-8 hover:text-brand md:text-4xl">
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <BtnLink href={`mailto:${profile.email}`} size="xl">Написать письмо</BtnLink>
          <BtnLink href={profile.telegram} size="xl">Написать в Telegram</BtnLink>
          <CopyEmail email={profile.email} />
        </div>
        <div className="mt-16 grid gap-10 border-t pt-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-muted-foreground">Резюме</p>
            <ul className="mt-4 space-y-3">
              {Object.values(resumes).map((r) => (
                <li key={r.href}><TextLink href={r.href}>{r.label} на hh.ru</TextLink></li>
              ))}
              <li><TextLink href={otherResumes[1].href}>{otherResumes[1].label}</TextLink></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Где ещё меня найти</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {socials.map((s) => (
                <li key={s.href}><TextLink href={s.href}>{s.label}</TextLink></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
