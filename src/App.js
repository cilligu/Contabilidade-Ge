import React, { useEffect, useState, useCallback } from 'react';
import { slides } from './slides';

function Slide({ slide }) {
  switch (slide.layout) {
    case 'title':
      return (
        <div className="slide slide-title">
          <h1>{slide.title}</h1>
          <p className="subtitle">{slide.subtitle}</p>
          {slide.footer && <p className="footer">{slide.footer}</p>}
        </div>
      );

    case 'columns':
      return (
        <div className="slide">
          <h2>{slide.title}</h2>
          <div className="columns">
            {slide.columns.map((col) => (
              <div className="column" key={col.heading}>
                <h3>{col.heading}</h3>
                <ul>
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case 'cards':
      return (
        <div className="slide">
          <h2>{slide.title}</h2>
          {slide.intro && <p className="intro">{slide.intro}</p>}
          <div className="cards">
            {slide.cards.map((card) => (
              <div className="card" key={card.heading}>
                <h3>{card.heading}</h3>
                <p>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'table':
      return (
        <div className="slide">
          <h2>{slide.title}</h2>
          {slide.intro && <p className="intro">{slide.intro}</p>}
          <table className="simulacao">
            <tbody>
              {slide.rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'bullets':
    default:
      return (
        <div className="slide">
          <h2>{slide.title}</h2>
          {slide.intro && <p className="intro">{slide.intro}</p>}
          {slide.items && (
            <ul>
              {slide.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {slide.note && <p className="note">{slide.note}</p>}
        </div>
      );
  }
}

export default function App() {
  const [index, setIndex] = useState(0);
  const total = slides.length;

  const next = useCallback(() => setIndex((i) => Math.min(i + 1, total - 1)), [total]);
  const prev = useCallback(() => setIndex((i) => Math.max(i - 1, 0)), []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') next();
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') prev();
      if (e.key === 'Home') setIndex(0);
      if (e.key === 'End') setIndex(total - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, total]);

  return (
    <main className="deck">
      <Slide slide={slides[index]} />

      <nav className="controls" aria-label="Navegação dos slides">
        <button onClick={prev} disabled={index === 0} aria-label="Slide anterior">
          ←
        </button>
        <span className="counter">
          {index + 1} / {total}
        </span>
        <button onClick={next} disabled={index === total - 1} aria-label="Próximo slide">
          →
        </button>
      </nav>
    </main>
  );
}
