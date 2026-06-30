export default function FacilityCard({ icon, title, description }) {
  return (
    <article className="facility-card">
      <div className="facility-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
