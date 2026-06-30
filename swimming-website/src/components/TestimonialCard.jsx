export default function TestimonialCard({ quote, name, role }) {
  return (
    <article className="testimonial-card">
      <p className="testimonial-quote">“{quote}”</p>
      <div className="testimonial-meta">
        <strong>{name}</strong>
        <span>{role}</span>
      </div>
    </article>
  );
}
