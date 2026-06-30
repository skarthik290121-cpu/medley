export default function ProgramCard({ title, description, highlight }) {
  return (
    <article className="feature-card">
      <div className="feature-card-top">
        <span className="feature-badge">Training</span>
        <h3>{title}</h3>
      </div>
      <p>{description}</p>
      <p className="feature-highlight">{highlight}</p>
    </article>
  );
}
