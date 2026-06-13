function Card({ title, value, subtitle, icon, variant = 'default' }) {
  return (
    <div className={`stat-card stat-card--${variant}`}>
      <div className="stat-card__content">
        <p className="stat-card__title">{title}</p>
        <h3 className="stat-card__value">{value}</h3>
        {subtitle && <p className="stat-card__subtitle">{subtitle}</p>}
      </div>
      {icon && <div className="stat-card__icon">{icon}</div>}
    </div>
  );
}

export default Card;
