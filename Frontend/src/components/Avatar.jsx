import { initials } from "../utils/helpers";

export default function Avatar({ name, size = 34 }) {
  return (
    <span className="avatar" title={name} style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {initials(name)}
    </span>
  );
}
