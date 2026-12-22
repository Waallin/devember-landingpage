import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import profilePicture from "@/assets/devember/profilepicture.png";
import insynskollenIcon from "@/assets/insynskollen/icon.png";
import kudooIcon from "@/assets/kudoo/icon.png";
import { projects } from "@/lib/content";
import {
  CONTACT_MAILTO,
  EMAIL,
  LINKEDIN,
  apps,
  background,
  contact,
  firstStep,
  footer,
  hero,
  mail,
  notes,
  process,
  reflect,
  sections,
  type Section,
} from "@/lib/startsida";
import { Explain, Note } from "./Explain";
import { InView } from "./InView";
import { LiveList } from "./LiveList";
import { StartHeader } from "./StartHeader";
import { Timeline } from "./Timeline";
import { visuals } from "./Visuals";

const appIcons = [kudooIcon, insynskollenIcon];
const appLinks = [projects[1].stores[0].href, projects[0].stores[0].href];

// Ett ord i rubriken får accentfärgen: ordet som bär budskapet.
function Accent({ text, word }: { text: string; word?: string }) {
  const i = word ? text.indexOf(word) : -1;
  if (!word || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="sp-accent">{word}</span>
      {text.slice(i + word.length)}
    </>
  );
}

function Arrow() {
  return (
    <span className="dv-arrow" aria-hidden="true">
      →
    </span>
  );
}

// Bevisen: egna appar som går att ladda ner.
function Apps() {
  return (
    <ul className="sp-apps">
      {apps.map((app, index) => (
        <li key={app.name}>
          <a className="sp-app" href={appLinks[index]} target="_blank" rel="noreferrer">
            <Image className="sp-app__icon" src={appIcons[index]} alt="" width={56} height={56} />
            <span className="sp-app__text">
              <span className="sp-app__name" translate="no">
                {app.name}
              </span>
              <span className="sp-app__desc">{app.text}</span>
            </span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

function QuestionSection({ section, index }: { section: Section; index: number }) {
  const Visual = visuals[section.id];
  const flip = index % 2 === 0;
  return (
    <section
      className={`sp-q${flip ? " sp-q--flip" : ""}`}
      id={section.id}
      aria-labelledby={`${section.id}-q`}
    >
      <div className="dv-container sp-q__grid">
        <div className="sp-q__copy">
          <p className="sp-label">{section.label}</p>
          {index === 1 ? <Note n={6} pos="up">{notes.sections}</Note> : null}
          <h2 className="sp-q__question" id={`${section.id}-q`}>
            <Accent text={section.question} word={section.accent} />
          </h2>
          <p className="sp-q__text">{section.answer}</p>
          <LiveList className="sp-points" items={section.points} />
          {section.id === "appar" ? <Apps /> : null}
          {index === 1 ? <Note n={7}>{notes.visual}</Note> : null}
        </div>
        {Visual ? <Visual /> : null}
      </div>
    </section>
  );
}

// En stilla tankeställare mellan hjälten och sektionerna. Ska inte ta plats.
function ReflectSection() {
  return (
    <section className="sp-reflect" id={reflect.id} aria-labelledby={`${reflect.id}-q`}>
      <div className="dv-container sp-reflect__grid">
        <h2 id={`${reflect.id}-q`}>{reflect.question}</h2>
        <div>
          <ul>
            {reflect.questions.map((question) => (
              <li key={question.text}>
                <Accent text={question.text} word={question.accent} />
              </li>
            ))}
          </ul>
          <p>
            {reflect.closing} <a href="#kontakt">{reflect.closingText}</a>
          </p>
        </div>
      </div>
    </section>
  );
}

function StepsSection({ section }: { section: typeof process }) {
  const Visual = visuals[section.id];
  return (
    <section className="sp-q sp-q--flip" id={section.id} aria-labelledby={`${section.id}-q`}>
      <div className="dv-container sp-q__grid">
        <div className="sp-q__copy">
          <p className="sp-label">{section.label}</p>
          <h2 className="sp-q__question" id={`${section.id}-q`}>
            <Accent text={section.question} word={section.accent} />
          </h2>
          <p className="sp-q__text">{section.answer}</p>
          <LiveList
            ordered
            className="sp-steps"
            items={section.steps.map((step) => (
              <Fragment key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Fragment>
            ))}
          />
          <p className="sp-steps__closing">{section.closing}</p>
        </div>
        <Visual />
      </div>
    </section>
  );
}

export function Startsida() {
  return (
    <div className="dv-base">
      <a className="dv-skip" href="#innehall">
        Hoppa till innehållet
      </a>
      <StartHeader />
      <main id="top">
        <section className="sp-hero" id="innehall">
          <div className="sp-hero__bg" aria-hidden="true" />
          <div className="dv-container sp-hero__grid">
            <div className="sp-hero__copy">
              <Note n={1} pos="side">{notes.question}</Note>
              <h1 className="sp-hero__question" aria-label={hero.question}>
                <span className="sp-hero__lead" aria-hidden="true">
                {hero.questionLead.split(" ").map((word, i) => (
                  <span className="sp-word" key={`questionLead-${i}`} style={{ "--w": i + 0 } as CSSProperties}>
                    {word}{" "}
                  </span>
                ))}
                </span>
                <span className="sp-hero__main" aria-hidden="true">
                {hero.questionMain.split(" ").map((word, i, arr) => (
                  <span className={`sp-word${i === arr.length - 1 ? " sp-accent" : ""}`} key={`questionMain-${i}`} style={{ "--w": i + 2 } as CSSProperties}>
                    {word}{" "}
                  </span>
                ))}
                </span>
              </h1>
              <Note n={2} pos="side">{notes.accent}</Note>
              <p className="sp-hero__answer sp-rise" style={{ "--w": 5 } as CSSProperties}>
                {hero.answer}
              </p>
              <div className="sp-actions sp-rise" style={{ "--w": 6 } as CSSProperties}>
                <a className="dv-btn sp-btn-lg" href={CONTACT_MAILTO}>
                  {hero.cta} <Arrow />
                </a>
                <a className="dv-btn dv-btn--quiet sp-btn-lg" href={`#${sections[0].id}`}>
                  {hero.secondary} <Arrow />
                </a>
              </div>
              <Note n={3}>{notes.cta}</Note>
            </div>
            <figure className="sp-hero__photo sp-rise" style={{ "--w": 4 } as CSSProperties}>
              <div className="sp-hero__frame">
                <Image
                  src={profilePicture}
                  alt="Viktor Wallin"
                  priority
                  placeholder="blur"
                  sizes="(max-width: 959px) 210px, 420px"
                />
              </div>
              <figcaption>
                <span className="sp-hero__name">{hero.name}</span>
                <span className="sp-hero__role">{hero.role}</span>
                <Note n={4}>{notes.photo}</Note>
              </figcaption>
            </figure>
          </div>
          <div className="dv-container sp-hero__notes">
            <Note n={5}>{notes.tools}</Note>
          </div>
          <div className="dv-container sp-hero__tools sp-rise" style={{ "--w": 8 } as CSSProperties}>
            <p className="sp-hero__tools-label">{hero.skillsLabel}</p>
            <ul>
              {hero.skills.map((skill) => (
                <li key={skill.label}>
                  <a href={skill.href}>
                    {skill.outcome} <span>{skill.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Explain label={hero.explain} labelOn={hero.explainOn} />
          </div>
        </section>

        <div className="sp-qlist">
          <ReflectSection />
          {sections.map((section, index) => (
            <QuestionSection key={section.id} section={section} index={index + 1} />
          ))}
          <StepsSection section={process} />
        </div>

        <section className="sp-section sp-bg sp-band" id="bakgrund" aria-labelledby="bakgrund-title">
          <div className="dv-container sp-bg__grid">
            <div className="sp-bg__head">
              <p className="sp-label">{background.label}</p>
              <h2 className="sp-q__question" id="bakgrund-title">
                <Accent text={background.title} word={background.accent} />
              </h2>
              <p className="sp-q__text">{background.text}</p>
              <div className="sp-tools">
                <p className="sp-label">{background.toolsLabel}</p>
                <ul>
                  {background.tools.map((tool) => (
                    <li key={tool} translate="no">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <Note n={8}>{notes.background}</Note>
            </div>
            <Timeline steps={background.steps} />
          </div>
        </section>

        <StepsSection section={firstStep} />

        <section className="sp-section" id="kontakt" aria-labelledby="kontakt-title">
          <div className="dv-container">
            <div className="sp-contact">
              <div className="sp-contact__copy">
                <h2 className="sp-contact__question" id="kontakt-title">
                  {contact.question}
                </h2>
                <p className="sp-contact__text">{contact.text}</p>
                <div className="sp-actions">
                  <a className="dv-btn sp-btn-lg" href={CONTACT_MAILTO}>
                    {contact.cta} <Arrow />
                  </a>
                  <a className="dv-btn dv-btn--quiet sp-btn-lg" href={LINKEDIN} target="_blank" rel="noreferrer">
                    {contact.linkedin} <Arrow />
                  </a>
                </div>
                <Note n={9}>{notes.contact}</Note>
              </div>
              <a className="sp-mail" href={CONTACT_MAILTO} aria-label={`Mejla ${EMAIL}`}>
                <InView className="sp-mail__sheet">
                  <span className="sp-mail__row">
                    <span>Till</span> {EMAIL}
                  </span>
                  <span className="sp-mail__row">
                    <span>Ämne</span> {mail.subject}
                  </span>
                  <span className="sp-mail__body">
                    <span className="sp-mail__line">{mail.greeting}</span>
                    {mail.lines.map((line, i) => (
                      <span className="sp-mail__line" key={line.gap} style={{ "--i": i + 1 } as CSSProperties}>
                        {line.text} <span className="sp-mail__gap">{line.gap}</span>
                      </span>
                    ))}
                  </span>
                </InView>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="dv-footer">
        <div className="dv-container dv-footer__inner">
          <span>{footer.left}</span>
          <span>{footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
