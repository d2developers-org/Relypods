import { Link } from 'react-router-dom';
import ArrowIcon from './ArrowIcon';

export default function PageBanner({ backTo, backLabel, title, lead, sublead, children }) {
  return (
    <section className="page-banner" aria-labelledby="page-heading">
      <div className="container page-banner-inner">
        <Link to={backTo} className="breadcrumb-link">
          <ArrowIcon direction="left" className="breadcrumb-arrow" />
          <span>{backLabel}</span>
        </Link>
        <h1 id="page-heading">{title}</h1>
        <p className="page-lead">{lead}</p>
        {sublead ? <p className="page-sublead">{sublead}</p> : null}
        {children}
      </div>
    </section>
  );
}
