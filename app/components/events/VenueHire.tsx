"use client";

import Link from "next/link";
import Reveal from "./Reveal";
import LangToggle from "@/app/components/i18n/LangToggle";
import { useLang } from "@/app/components/i18n/useLang";
import styles from "./venue.module.css";
import {
  RATE_YEAR,
  spaces,
  priceGroups,
  occasions,
  practical,
  admissionIncludes,
  generalConditions,
  cancellation,
  paymentTerms,
  gallery,
  films,
  heroFilm,
  ui,
  formatISK,
} from "@/lib/venue";

export default function VenueHire() {
  const [lang] = useLang();
  const t = (s: { en: string; is: string }) => s[lang];
  const isk = (n: number | null) => formatISK(n, lang);

  // One full-bleed row of photos; placed between sections to spread them down the page.
  const photoBand = (band: 1 | 2) => (
    <section className={styles.gallerySection} aria-label={t(ui.galleryLabel)}>
      <div className={styles.gallery}>
        {gallery
          .filter((g) => g.band === band)
          .map((g, i) => (
            <Reveal
              key={g.src}
              delay={i * 80}
              className={`${styles.galleryItem} ${g.wide ? styles.galleryWide : ""}`}
            >
              <img src={g.src} alt={t(g.alt)} loading="lazy" />
            </Reveal>
          ))}
      </div>
    </section>
  );

  return (
    <div className={styles.venue} lang={lang}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroMedia} aria-hidden="true">
          <video
            className={styles.heroVideo}
            // Seated dinner along the hull — the headline, literally.
            // Previously venue-1.mp4 (now in the film strip below).
            src={heroFilm.src}
            poster={heroFilm.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className={styles.heroShade} />
        </div>

        <LangToggle className={styles.langToggle} />

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{t(ui.heroEyebrow)}</p>
          <h1 className={styles.heroHeadline}>
            {t(ui.heroLine1)}<br />
            {t(ui.heroLine2)}<em>{t(ui.heroEm)}</em>
          </h1>
          <p className={styles.heroLead}>{t(ui.heroLead)}</p>
          <div className={styles.heroCtas}>
            <Link href="/groups/request" className={styles.btnPrimary}>
              {t(ui.planEvent)}
            </Link>
            <a href="#prices" className={styles.btnGhost}>
              {t(ui.seePrices)}
            </a>
          </div>
        </div>

        <dl className={styles.heroStats}>
          <div><dt>{t(ui.statSeated)}</dt><dd>140</dd></div>
          <div><dt>{t(ui.statAirport)}</dt><dd>11 min</dd></div>
          <div><dt>{t(ui.statShip)}</dt><dd>{lang === "is" ? "22,5 m" : "22.5 m"}</dd></div>
          <div><dt>{t(ui.statFees)}</dt><dd>{t(ui.statFeesValue)}</dd></div>
        </dl>
      </section>

      {/* ── Film strip ── */}
      <section className={styles.films} aria-label={t(ui.galleryLabel)}>
        {films.map((f, i) => (
          <Reveal key={f.src} delay={i * 120} className={styles.film}>
            <video src={f.src} autoPlay muted loop playsInline preload="metadata" aria-label={t(f.caption)} />
            <p className={styles.filmCaption}>{t(f.caption)}</p>
          </Reveal>
        ))}
      </section>

      {/* ── Occasions ── */}
      <section className={styles.block}>
        <Reveal>
          <p className={styles.sectionLabel}>{t(ui.occasionsLabel)}</p>
          <h2 className={styles.sectionHeadline}>
            {t(ui.occasionsHead)}<em>{t(ui.occasionsEm)}</em>
          </h2>
        </Reveal>
        <div className={styles.occasionGrid}>
          {occasions.map((o, i) => (
            <Reveal key={o.title.en} delay={i * 90} className={styles.occasion}>
              <span className={styles.occasionIndex}>0{i + 1}</span>
              <h3 className={styles.occasionTitle}>{t(o.title)}</h3>
              <p className={styles.occasionBody}>{t(o.body)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {photoBand(1)}

      {/* ── Spaces ── */}
      <section className={styles.block} id="spaces">
        <Reveal>
          <p className={styles.sectionLabel}>{t(ui.spacesLabel)}</p>
          <h2 className={styles.sectionHeadline}>
            {t(ui.spacesHead)}<em>{t(ui.spacesEm)}</em>
          </h2>
        </Reveal>

        {spaces.map((space, i) => (
          <article
            key={space.id}
            id={space.id}
            className={`${styles.space} ${i % 2 === 1 ? styles.spaceFlip : ""}`}
          >
            <Reveal className={styles.spaceVisual}>
              {space.image ? (
                <img
                  src={space.image.src}
                  alt={t(space.image.alt)}
                  className={`${styles.spaceImg} ${space.image.landscape ? styles.spaceImgLandscape : ""}`}
                  loading="lazy"
                />
              ) : (
                <div className={styles.spacePanel}>
                  {space.specs.map((s) => (
                    <div key={s.label.en} className={styles.panelSpec}>
                      <span className={styles.panelValue}>{s.value}</span>
                      <span className={styles.panelLabel}>{t(s.label)}</span>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal className={styles.spaceText} delay={120}>
              <p className={styles.spaceEpithet}>{t(space.epithet)}</p>
              <h3 className={styles.spaceName}>{space.name}</h3>
              <p className={styles.spaceDesc}>{t(space.description)}</p>

              {space.image && (
                <dl className={styles.spaceSpecs}>
                  {space.specs.map((s) => (
                    <div key={s.label.en}>
                      <dd>{s.value}</dd>
                      <dt>{t(s.label)}</dt>
                    </div>
                  ))}
                </dl>
              )}

              <ul className={styles.hireList}>
                {space.hire.map((h) => (
                  <li key={h.name.en}>
                    <div>
                      <p className={styles.hireName}>{t(h.name)}</p>
                      {h.detail && <p className={styles.hireDetail}>{t(h.detail)}</p>}
                    </div>
                    <span className={styles.hirePrice}>{isk(h.price)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </section>

      {photoBand(2)}

      {/* Previous single gallery block (photos + videos in one grid), replaced by
          photoBand(1 | 2) and the film strip under the hero:
      <section className={styles.gallerySection} aria-label={t(ui.galleryLabel)}>
        <div className={styles.gallery}>
          {gallery.map((g, i) => (
            <Reveal
              key={g.src}
              delay={(i % 3) * 80}
              className={`${styles.galleryItem} ${g.wide ? styles.galleryWide : ""}`}
            >
              {g.video ? (
                <video src={g.src} autoPlay muted loop playsInline preload="none" aria-label={t(g.alt)} />
              ) : (
                <img src={g.src} alt={t(g.alt)} loading="lazy" />
              )}
            </Reveal>
          ))}
      */}
          {/* venue-2.mp4 left out — portrait and too dark to read at tile size.
          {["/events/venue/venue-1.mp4", "/events/venue/venue-2.mp4"].map((src) => (
            <Reveal key={src} className={styles.galleryItem}>
              <video src={src} autoPlay muted loop playsInline preload="none" aria-hidden="true" />
            </Reveal>
          ))}
          */}
          {/* hero.mp4 (40th-birthday clip) replaced by christmas-buffet.mp4, now in the gallery data.
          <Reveal className={`${styles.galleryItem} ${styles.galleryWide}`}>
            <video src="/events/venue/hero.mp4" autoPlay muted loop playsInline preload="none" aria-hidden="true" />
          </Reveal>
          */}

      {/* ── Prices ── */}
      <section className={styles.block} id="prices">
        <Reveal>
          <p className={styles.sectionLabel}>{t(ui.rateLabel)}</p>
          <h2 className={styles.sectionHeadline}>
            {t(ui.pricesHead)}<em>{t(ui.pricesEm)}</em>
          </h2>
          <p className={styles.priceIntro}>{t(ui.priceIntro)}</p>
        </Reveal>

        <div className={styles.priceGrid}>
          <Reveal className={styles.priceCard}>
            <h3 className={styles.priceTitle}>{t(ui.venueHire)}</h3>
            <p className={styles.priceNote}>{t(ui.venueHireNote)}</p>
            {spaces.map((space) => (
              <div key={space.id} className={styles.priceSub}>
                <p className={styles.priceSubTitle}>
                  {space.name} <span>· {t(space.epithet)}</span>
                </p>
                <table className={styles.priceTable}>
                  <tbody>
                    {space.hire.map((h) => (
                      <tr key={h.name.en}>
                        <th scope="row">
                          {t(h.name)}
                          {h.detail && <span>{t(h.detail)}</span>}
                        </th>
                        <td>{isk(h.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </Reveal>

          {priceGroups.map((group, i) => (
            <Reveal key={group.id} className={styles.priceCard} delay={(i + 1) * 100}>
              <h3 className={styles.priceTitle}>{t(group.title)}</h3>
              <p className={styles.priceNote}>{t(group.note)}</p>
              <table className={styles.priceTable}>
                <thead>
                  <tr>
                    <th scope="col">{t(group.unit)}</th>
                    <th scope="col">{RATE_YEAR}</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => (
                    <tr key={row.name.en}>
                      <th scope="row">
                        {t(row.name)}
                        {row.detail && <span>{t(row.detail)}</span>}
                      </th>
                      <td>{isk(row.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Practical ── */}
      <section className={styles.block}>
        <Reveal>
          <p className={styles.sectionLabel}>{t(ui.practicalLabel)}</p>
        </Reveal>
        <dl className={styles.practical}>
          {practical.map((p, i) => (
            <Reveal key={p.label.en} delay={i * 80}>
              <dt>{t(p.label)}</dt>
              <dd>{t(p.value)}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ── Terms ── */}
      <section className={styles.block} id="terms">
        <Reveal>
          <p className={styles.sectionLabel}>{t(ui.termsLabel)}</p>
        </Reveal>
        <div className={styles.terms}>
          <details>
            <summary>{t(ui.termsAdmission)}</summary>
            <ul>{admissionIncludes.map((s) => <li key={s.en}>{t(s)}</li>)}</ul>
          </details>
          <details>
            <summary>{t(ui.termsGeneral)}</summary>
            <ul>{generalConditions.map((s) => <li key={s.en}>{t(s)}</li>)}</ul>
          </details>
          <details>
            <summary>{t(ui.termsCancel)}</summary>
            <dl className={styles.cancel}>
              {cancellation.map((c) => (
                <div key={c.label.en}>
                  <dt>{t(c.label)}</dt>
                  <dd>{t(c.value)}</dd>
                </div>
              ))}
            </dl>
          </details>
          <details>
            <summary>{t(ui.termsPayment)}</summary>
            <ul>{paymentTerms.map((s) => <li key={s.en}>{t(s)}</li>)}</ul>
          </details>
        </div>
      </section>

      {/* ── Enquire ── */}
      <section className={styles.cta}>
        <Reveal>
          <h2 className={styles.ctaHeadline}>
            {t(ui.ctaHead)}<em>{t(ui.ctaEm)}</em>
          </h2>
          <p className={styles.ctaCopy}>{t(ui.ctaCopy)}</p>
          <div className={styles.heroCtas}>
            <Link href="/groups/request" className={styles.btnPrimary}>
              {t(ui.sendEnquiry)}
            </Link>
            <a href="mailto:info@vikingworld.is" className={styles.btnGhost}>
              info@vikingworld.is
            </a>
            <a href="tel:+3544222000" className={styles.btnGhost}>
              +354 422 2000
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
