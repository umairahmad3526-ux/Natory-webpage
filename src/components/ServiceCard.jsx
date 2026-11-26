export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <article className="service-card">
      <div className="service-icon-wrap" aria-hidden="true">
        <Icon size={26} strokeWidth={1.85} />
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-description">{description}</p>
    </article>
  );
}
