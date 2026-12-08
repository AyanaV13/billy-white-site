// AccordionSection.jsx: handles opening and closing only
export default function Accordion({ id, title, isOpen, onToggle, children }) {
  return (
    <section className="accordion-section">
      <button
        className="accordion-title"
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={() => onToggle(id)}
      >
        {title}
      </button>
      {isOpen && (
        <div id={`${id}-panel`} className="accordion-panel">
          {children}
        </div>
      )}
    </section>
  );
}