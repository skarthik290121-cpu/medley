function CoachCard({ photo, name, title, experience, specialties }) {
  return (
    <div className="coach-card">

      {/* IMAGE (THIS WAS MISSING IN YOUR CODE) */}
      <img
        src={photo}
        alt={name}
        style={{
          width: "100%",
          height: "300px",
          objectFit: "cover",
          display: "block"
        }}
      />

      <div style={{ padding: "1rem" }}>
        <h3>{name}</h3>
        <p>{title}</p>
        <p>{experience}</p>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center" }}>
          {specialties?.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

    </div>
  );
}

export default CoachCard;