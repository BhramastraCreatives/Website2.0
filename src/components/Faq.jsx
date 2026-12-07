import './Faq.css';

// Question-and-answer list built on <details>, so it works before JavaScript
// loads and every answer is in the page HTML for search engines.
export default function Faq({ items, headingLevel = 3 }) {
  const Q = `h${headingLevel}`;
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary>
            <Q className="faq__q">{item.q}</Q>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <div className="faq__a">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
