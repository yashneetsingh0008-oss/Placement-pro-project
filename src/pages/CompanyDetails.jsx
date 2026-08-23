import { useParams, Link } from 'react-router-dom';
import { companies } from '../data/companies';
import '../styles/companies.css';

function CompanyDetails() {
  const { companyId } = useParams();
  const company = companies.find((c) => c.id === Number(companyId));

  if (!company) {
    return (
      <section className="company-detail-page">
        <p>Company not found.</p>
        <Link to="/companies">Back to companies</Link>
      </section>
    );
  }

  return (
    <section className="company-detail-page" aria-label={`${company.name} preparation details`}>
      <Link to="/companies" className="back-link">&larr; Back to companies</Link>
      <h2>{company.name}</h2>
      <span className={`badge badge--${company.difficulty.toLowerCase()}`}>{company.difficulty}</span>
      <div className="company-detail">
        <p><strong>Aptitude:</strong> {company.aptitude}</p>
        <p><strong>Coding:</strong> {company.coding}</p>
        <p><strong>Technical:</strong> {company.technical}</p>
        <p><strong>HR:</strong> {company.hr}</p>
      </div>
    </section>
  );
}

export default CompanyDetails;