'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowDown, ArrowUp, Flag, Menu, X } from 'lucide-react';
import { driverStandings, races } from '@/lib/races';

function RaceTitle({ title }: { title: string }) {
  const separatorIndex = title.indexOf('、');
  if (separatorIndex === -1) return <h2 className="single-line"><span>{title}</span></h2>;
  return <h2><span>{title.slice(0, separatorIndex + 1)}</span><br /><span>{title.slice(separatorIndex + 1)}</span></h2>;
}

export default function SeasonStory() {
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-round]');
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.round));
    }, { threshold: [0.35, 0.6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  const progress = active ? Math.round((active / races.length) * 100) : 0;
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="ページ先頭へ"><i /> F1 / 2025</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="race-menu">{menuOpen ? <X size={19} /> : <Menu size={19} />}<span>{menuOpen ? 'CLOSE' : 'INDEX'}</span></button>
      </header>
      <aside className="progress-rail" aria-label="シーズン進行状況"><span className="progress-round">{active ? String(active).padStart(2, '0') : '00'}</span><div className="progress-track"><i style={{ height: `${progress}%` }} /></div><span className="progress-total">24</span></aside>
      <nav id="race-menu" className={`race-menu ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <p className="menu-label">THE 2025 CALENDAR</p>
        <div className="menu-grid">{races.map((race) => <a key={race.slug} href={`#round-${String(race.round).padStart(2, '0')}`} onClick={() => setMenuOpen(false)}><span>{String(race.round).padStart(2, '0')}</span>{race.city}</a>)}</div>
      </nav>
      <section className="hero" id="top" aria-labelledby="season-title">
        {/* oxlint-disable-next-line next/no-img-element -- Vite static site with locally optimized imagery */}
        <img className="hero-image" src={`${import.meta.env.BASE_URL}images/hero-f1-2025.jpg`} alt="2025年日本GP決勝を走るマックス・フェルスタッペンのF1マシン" />
        <div className="hero-shade" /><div className="hero-topline"><span>THE STORY OF A SEASON</span><span>24 RACES · 2025</span></div>
        <div className="hero-copy"><p className="eyebrow">FORMULA ONE / SEASON ARCHIVE</p><h1 id="season-title">速度は、<br />物語になる。</h1><p className="lead">2025年。24の都市、24の週末。<br />栄光と沈黙が交差した、一年の記録。</p><a className="start-link" href="#prologue">物語を読む <ArrowDown size={16} aria-hidden="true" /></a></div>
        <span className="hero-number" aria-hidden="true">25</span>
      </section>
      <section className="prologue" id="prologue"><p className="section-kicker">PROLOGUE</p><p className="prologue-copy"><span>王者の時代は続くのか。</span><br /><span>それとも、新しい名前が刻まれるのか。</span></p><p className="prologue-note">75周年を迎えたF1。春の雨から砂漠の夜まで、答えは一周ごとに形を変えた。これは結果の一覧ではない。音と光、その間に生まれた決断を辿る、24章のシーズンストーリー。</p></section>
      <div className="race-list">
        {races.map((race, index) => <article className={`race-section ${index % 2 ? 'align-right' : ''}`} id={`round-${String(race.round).padStart(2, '0')}`} data-round={race.round} key={race.slug}>
          {/* oxlint-disable-next-line next/no-img-element -- Vite static site with locally optimized imagery */}
          <img className="race-image" src={race.image} alt={race.imageAlt} loading={race.round > 2 ? 'lazy' : 'eager'} style={{ objectPosition: race.imagePosition, '--mobile-position': race.imagePositionMobile } as CSSProperties} /><div className="race-shade" style={{ opacity: Math.min(1, race.imageOverlay + .3) }} /><span className="round-ghost" aria-hidden="true">{String(race.round).padStart(2, '0')}</span>
          <div className="race-content"><p className="eyebrow"><Flag size={13} aria-hidden="true" /> ROUND {String(race.round).padStart(2, '0')} · {race.date}</p><RaceTitle title={race.title} /><p className="race-place">{race.city} · {race.country}</p>
            <ol className="podium" aria-label={`${race.city}グランプリ上位3名`}>{race.podium.map((driver, place) => <li key={driver}><span>0{place + 1}</span>{driver}</li>)}</ol>
            <p className="race-story">{race.story}</p><p className="photo-credit">PHOTO: <a href={race.imageSourceUrl} target="_blank" rel="noreferrer">{race.imageAuthor}</a> / Wikimedia Commons · <a href={race.imageLicenseUrl} target="_blank" rel="noreferrer">{race.imageLicense}</a></p></div>
        </article>)}
      </div>
      <section className="finale" aria-labelledby="champion-title"><div className="finale-copy"><p className="eyebrow">2025 WORLD CHAMPION</p><h2 id="champion-title">LANDO<br />NORRIS</h2><p className="champion-points"><strong>423</strong> POINTS <span>2 POINTS CLEAR</span></p><p>24戦を終え、頂点に残った差はわずか二点。ランド・ノリスはマックス・フェルスタッペンとオスカー・ピアストリとの最終戦決着を制し、F1史上35人目の世界王者となった。</p></div>
        <div className="standings" aria-label="2025年ドライバーズランキング上位10名"><div className="standings-head"><span>POS</span><span>DRIVER / TEAM</span><span>PTS</span></div>{driverStandings.map(([pos, driver, team, points]) => <div className="standing-row" key={pos}><span>{pos}</span><span><b>{driver}</b><small>{team}</small></span><strong>{points}</strong></div>)}</div>
      </section>
      <footer><div><p className="footer-mark">F1 / 2025</p><p>速度は、物語になる。</p></div><div className="footer-copy"><p>レース結果・順位の出典：<a href="https://www.formula1.com/en/results/2025/races" target="_blank" rel="noreferrer">Formula 1 Official Results</a></p><p>写真：Wikimedia Commonsの自由ライセンス作品。作者・原典・ライセンスは各章に記載。メイン写真：<a href="https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Red_Bull_-_Max_Verstappen_-_Race.jpg" target="_blank" rel="noreferrer">Liauzh</a>（<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>）。</p><p>本サイトは非公式のファン制作物であり、Formula 1各社・チームとは関係ありません。</p></div><a className="back-top" href="#top"><ArrowUp size={17} /> TOP</a></footer>
    </main>
  );
}
