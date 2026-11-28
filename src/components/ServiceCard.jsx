export default function ServiceCard({ icon: Icon, title, onSelect }) {
  return (
    <button
      type="button"
      className="service-card"
      onClick={onSelect}
    >
      <div className="service-icon-wrap" aria-hidden="true">
        <Icon size={27} strokeWidth={1.65} />
      </div>
      <h3 className="service-title">{title}</h3>
    </button>
  );
}
