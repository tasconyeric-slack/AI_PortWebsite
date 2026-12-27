import Image from "next/image";
import { profile, tr } from "@/content/site";
import type { Locale } from "@/content/i18n";
import { Container, externalProps } from "./shared";
function mailtoHref(email: string, subject: string, body: string) {
  const enc = (v: string) => encodeURIComponent(v.replace(/\r?\n/g, "\r\n"));
  return `mailto:${email}?subject=${enc(subject)}&body=${enc(body)}`;
}

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0 text-accent"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.978 0 1.778-.773 1.778-1.729V1.729C24 .774 23.203 0 22.225 0z" />
    </svg>
  );
}

export function Contact({ locale }: { locale: Locale }) {
  const t = tr(locale);
  const c = {
    file: t("邮件预览", "Email preview"),
    to: t("收件人", "To"),
    subjectLabel: t("主题", "Subject"),
    subject: t("聊聊潜在的合作机会", "A possible opportunity"),
    body: t(
      "你好，\n看了你的作品，想和你聊聊我们团队正在做的事。你近期什么时候方便？",
      "Hi,\nI enjoyed your work and would like to tell you about our team. When would be a good time to talk?",
    ),
    caption: t("打开后可编辑草稿", "Edit the draft before sending"),
    send: t("在邮件应用中打开", "Open in email app"),
  };
  const mailto = mailtoHref(profile.email, c.subject, c.body);
  const groups = [
    [
      ["rednote", t("小红书", "Rednote"), ""],
      ["shopee", t("虾皮 Shopee", "Shopee"), ""],
    ],
    [
      [
        "pku",
        t("北京大学", "Peking University"),
        t("金融学学士", "Bachelor’s in Finance"),
      ],
      [
        "thu",
        t("清华大学", "Tsinghua University"),
        t("金融硕士", "Master’s in Finance"),
      ],
    ],
  ];
  return (
    <footer id="contact">
      <Container className="about">
        <div>
          <h2 className="type-h3">{t("关于我", "About me")}</h2>
          {groups.map((g, k) => (
            <section key={k}>
              <h3 className="type-label">
                {k ? t("教育", "Education") : t("实习", "Internships")}
              </h3>
              <div className="orgs">
                {g.map(([logo, name, degree]) => (
                  <div key={logo}>
                    <Image
                      width={46}
                      height={46}
                      alt=""
                      src={"/logos/" + logo + ".webp"}
                    />
                    <div>
                      <strong>{name}</strong>
                      {degree && <small>{degree}</small>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
          <a
            className="link inline-flex items-center gap-2"
            href={profile.linkedin}
            {...externalProps(profile.linkedin)}
          >
            <LinkedInIcon /> LinkedIn ↗
          </a>
        </div>
        <figure
          aria-labelledby="composer-title"
          className="composer-card overflow-hidden rounded-[var(--radius-md)] border border-line-strong bg-surface"
        >
          <figcaption
            id="composer-title"
            className="flex items-center justify-between gap-4 bg-panel px-5 py-3.5 text-sm font-bold text-panel-ink md:px-6"
          >
            {c.file}
          </figcaption>
          <dl className="text-[0.9375rem]">
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 border-b border-line px-5 py-3 md:px-6">
              <dt className="text-muted">{c.to}</dt>
              <dd className="min-w-0 break-all font-mono text-sm leading-6">
                {profile.email}
              </dd>
            </div>
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 border-b border-line px-5 py-3 md:px-6">
              <dt className="text-muted">{c.subjectLabel}</dt>
              <dd className="min-w-0 break-words font-semibold">{c.subject}</dd>
            </div>
          </dl>
          <div className="px-5 py-4 md:px-6">
            <p className="whitespace-pre-line text-[0.9375rem] leading-relaxed text-ink/85">
              {c.body}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
              <span className="text-sm text-muted">{c.caption}</span>
              <a href={mailto} className="btn btn-primary">
                {c.send}
              </a>
            </div>
          </div>
        </figure>
      </Container>
    </footer>
  );
}
