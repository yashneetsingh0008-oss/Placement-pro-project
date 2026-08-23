function CompanyCard({ company }) {
  return (
    <div className="company-card">
      <h3>{company.name}</h3>
      <span className={`badge badge--${company.difficulty.toLowerCase()}`}>{company.difficulty}</span>
    </div>
  );
}

export default CompanyCard;