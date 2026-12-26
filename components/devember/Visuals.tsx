import type { CSSProperties } from "react";
import Image from "next/image";
import kudooMeal from "@/assets/kudoo/app-meal.png";
import kudooProgress from "@/assets/kudoo/app-progress.png";
import kudooToday from "@/assets/kudoo/app-today.png";
import { InView } from "./InView";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/* Konvertera: tratten, läckan hittas och täpps */
const funnel = [
  { label: "Besök", from: 100, to: 100 },
  { label: "Produktsida", from: 64, to: 70 },
  { label: "Kassa i mobilen", from: 22, to: 46 },
  { label: "Köp", from: 12, to: 32 },
];

function VisualKonvertera() {
  return (
    <InView className="sp-vis sp-vis--konv" label="En tratt från besök till köp. Ledtråden finns i kassan på mobilen, och när den är åtgärdad köper fler">
      <div className="sp-funnel">
        {funnel.map((row, i) => (
          <div className="sp-funnel__row" key={row.label} style={{ "--from": `${row.from}%`, "--to": `${row.to}%`, "--i": i } as Vars}>
            <span className="sp-funnel__label">{row.label}</span>
            <span className="sp-funnel__track">
              <span className="sp-funnel__bar" />
              {row.label === "Kassa i mobilen" ? <span className="sp-funnel__leak" /> : null}
            </span>
          </div>
        ))}
      </div>
      <div className="sp-status">
        <span className="dv-badge sp-status__a">Ledtråd hittad</span>
        <span className="dv-badge dv-badge--moss sp-status__b">Åtgärdad</span>
      </div>
    </InView>
  );
}

/* Behålla: kunden går runt och kommer tillbaka */
const loop = [
  { label: "Köp", angle: -90 },
  { label: "Välkommen", angle: 0 },
  { label: "Tips", angle: 90 },
  { label: "Dags igen?", angle: 180 },
];

function VisualBehalla() {
  return (
    <InView className="sp-vis sp-vis--behalla" label="En cirkel från köp via välkomstmejl, tips och frågan Dags igen? tillbaka till nytt köp">
      <div className="sp-loop">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <circle className="sp-loop__track" cx="150" cy="150" r="110" />
          <circle className="sp-loop__trail" cx="150" cy="150" r="110" />
          <g className="sp-loop__orbit">
            <circle className="sp-loop__dot" cx="150" cy="40" r="9" />
          </g>
        </svg>
        {loop.map((node, i) => (
          <span
            key={node.label}
            className="sp-loop__node"
            style={{ "--a": `${node.angle}deg`, "--i": i } as Vars}
          >
            {node.label}
          </span>
        ))}
        <span className="sp-loop__center">
          Kommer
          <br />
          tillbaka
        </span>
      </div>
    </InView>
  );
}

/* Hemsida: sidan bygger sig själv, på datorn och i mobilen */
function MiniSite({ phone = false }: { phone?: boolean }) {
  return (
    <div className={phone ? "sp-site sp-site--phone" : "sp-site"}>
      {phone ? <span className="sp-site__notch" /> : (
        <div className="sp-site__bar">
          <i /><i /><i />
          <span className="sp-site__url">dittforetag.se</span>
        </div>
      )}
      <div className="sp-site__body">
        <span className="sp-b sp-b--nav" style={{ "--i": 0 } as Vars} />
        <span className="sp-b sp-b--h" style={{ "--i": 1 } as Vars} />
        <span className="sp-b sp-b--stars" style={{ "--i": 6 } as Vars}>★★★★★</span>
        <span className="sp-b sp-b--t" style={{ "--i": 2 } as Vars} />
        <span className="sp-b sp-b--btn" style={{ "--i": 4 } as Vars}>Kontakta oss</span>
        <span className="sp-b sp-b--cards" style={{ "--i": 5 } as Vars}>
          <i /><i />{phone ? null : <i />}
        </span>
      </div>
    </div>
  );
}

function VisualHemsida() {
  return (
    <InView className="sp-vis sp-vis--hemsida" label="En hemsida på datorn och i mobilen. Omdömena ligger först längst ner, och flyttas sedan upp under rubriken">
      <div className="sp-devices">
        <MiniSite />
        <MiniSite phone />
      </div>
      <div className="sp-status">
        <span className="dv-badge sp-status__a">Syns för sent</span>
        <span className="dv-badge dv-badge--moss sp-status__b">Syns direkt</span>
      </div>
    </InView>
  );
}

/* Övertyga: invändningarna runt köpknappen försvinner en i taget */
const objections = [
  { text: "Är det värt pengarna?", x: 4, y: 16 },
  { text: "Vad händer sen?", x: 60, y: 17 },
  { text: "Vad får jag?", x: 60, y: 83 },
  { text: "Vad kostar frakten?", x: 4, y: 83 },
];

function VisualOvertyga() {
  return (
    <InView className="sp-vis sp-vis--overtyga" label="En kassa omgiven av kundens frågor. De får svar en i taget, sist frågan om frakten, som nu ingår">
      <div className="sp-checkout">
        <span className="sp-checkout__title">Kassa</span>
        <span className="sp-checkout__item">
          <i />
          <span>
            <b />
            <b />
          </span>
        </span>
        <span className="sp-checkout__ship">
          Frakt
          <span>
            <em>Tillkommer</em>
            <strong>Ingår</strong>
          </span>
        </span>
        <span className="sp-checkout__sum">
          <b />
          <b />
        </span>
        <span className="sp-buy">Slutför köp</span>
      </div>
      {objections.map((o, i) => (
        <span key={o.text} className="sp-doubt" style={{ "--x": `${o.x}%`, "--y": `${o.y}%`, "--i": i } as Vars}>
          {o.text}
        </span>
      ))}
      <div className="sp-status">
        <span className="dv-badge sp-status__a">4 frågetecken</span>
        <span className="dv-badge dv-badge--moss sp-status__b">Redo att köpa</span>
      </div>
    </InView>
  );
}

/* Appar: riktiga skärmar från Kudoo */
function VisualAppar() {
  return (
    <InView className="sp-vis sp-vis--appar" label="Från idé till App Store: tre skärmar från appen Kudoo">
      {[
        { key: "left", src: kudooProgress },
        { key: "right", src: kudooMeal },
        { key: "mid", src: kudooToday },
      ].map((screen) => (
        <span className={`sp-phone sp-phone--${screen.key}`} key={screen.key}>
          <Image src={screen.src} alt="" sizes="240px" />
        </span>
      ))}
      <div className="sp-status">
        <span className="dv-badge sp-status__a">Bara en idé</span>
        <span className="dv-badge dv-badge--moss sp-status__b">Ute i App Store</span>
      </div>
    </InView>
  );
}

/* Så jobbar jag: B vinner, blir nya A och ett nytt B tar vid. Stannar mitt i ett test. */
function VisualTest() {
  return (
    <InView className="sp-vis sp-vis--ab" label="Två versioner testas mot varandra. Den som vinner blir kvar och möter sedan en ny version">
      <span className="dv-badge dv-badge--moss sp-ab__status">Test igång</span>
      <div className="sp-ab">
        {["a", "b", "c"].map((v) => (
          <div className={`sp-ab__card sp-ab__card--${v}`} key={v}>
            <span className="sp-ab__tag">
              <span>{v === "a" ? "A" : "B"}</span>
              {v === "b" ? <span className="sp-ab__tag-next">A</span> : null}
            </span>
            <span className="sp-ab__page">
              <i />
              <i />
              <i />
              <b />
            </span>
            <span className="sp-ab__meter">
              <span>Kontakter</span>
              <span className="sp-ab__track">
                <span className="sp-ab__fill" />
              </span>
            </span>
          </div>
        ))}
      </div>
    </InView>
  );
}

/* Första steget: samtalet, rapporten med det som bromsar, och den första förbättringen */
function VisualStart() {
  return (
    <InView className="sp-vis sp-vis--start" label="En rapport med tre saker som bromsar köpet. Den första är åtgärdad">
      <div className="sp-report">
        <span className="sp-report__title">Din rapport</span>
        {[0, 1, 2].map((i) => (
          <span className="sp-report__row" key={i} style={{ "--i": i } as Vars}>
            <i />
            <span>
              <b />
              <b />
            </span>
          </span>
        ))}
      </div>
      <span className="sp-say sp-say--you">Vi borde sälja mer.</span>
      <span className="sp-say sp-say--me">Visa mig, så tittar jag.</span>
    </InView>
  );
}

export const visuals: Record<string, () => React.JSX.Element> = {
  growth: VisualKonvertera,
  saljpsykologi: VisualOvertyga,
  onboarding: VisualBehalla,
  webb: VisualHemsida,
  appar: VisualAppar,
  "sa-jobbar-jag": VisualTest,
  "forsta-steget": VisualStart,
};
