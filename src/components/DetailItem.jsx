function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <dt className="detail-label">{label}</dt>
      <dd className="detail-value">{value}</dd>
    </div>
  );
}

export default DetailItem;
