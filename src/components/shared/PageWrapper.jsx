import './PageWrapper.css';

export default function PageWrapper({ 
  children, 
  title, 
  subtitle,
  className = '' 
}) {
  return (
    <main className={`page-wrapper ${className}`}>
      {title && (
        <header className="page-header">
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </header>
      )}
      <div className="page-content">
        {children}
      </div>
    </main>
  );
}
