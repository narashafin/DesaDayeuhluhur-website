import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BackLink({ to = '/', children = 'Beranda' }) {
  return (
    <Link className="back-link" to={to}>
      <ArrowLeft size={17} aria-hidden="true" />
      {children}
    </Link>
  );
}
