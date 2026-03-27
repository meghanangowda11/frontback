function SchemeCard({ scheme }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px"
    }}>
      <h3>{scheme.name}</h3>
      <p><b>Category:</b> {scheme.category}</p>
      <p><b>Eligibility:</b> {scheme.eligibility}</p>
      <p><b>Benefits:</b> {scheme.benefits}</p>
    </div>
  );
}

export default SchemeCard;