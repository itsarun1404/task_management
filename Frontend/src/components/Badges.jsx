const slug = (s) => String(s).toLowerCase().replace(/\s+/g, "-");

export const PriorityBadge = ({ value }) => <span className={`badge badge--${slug(value)}`}>{value}</span>;
export const StatusBadge = ({ value }) => <span className={`badge badge--status-${slug(value)}`}>{value}</span>;
