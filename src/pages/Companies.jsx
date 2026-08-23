import { Link } from 'react-router-dom';
import CompanyCard from '../components/CompanyCard';
import { companies } from '../data/companies';
import '../styles/companies.css';

function Companies() {
  return (
    <section className="companies" aria-label="Company preparation">
      <h2>Company Preparation</h2>
      <div className="companies__grid">
        {companies.map((company) => (
          <Link key={company.id} to={`/companies/${company.id}`} className="company-card-link">
            <CompanyCard company={company} />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Companies;