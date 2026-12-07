import { Tag } from '../ui/Tag';
import { profile } from '../../data/profile';

/** Reusable expertise tag cluster. Rendered within the About section. */
export function Expertise() {
  return (
    <div>
      <p className="eyebrow mb-4 text-sm text-pink">Expertise</p>
      <ul className="flex flex-wrap gap-2">
        {profile.expertise.map((item) => (
          <li key={item.id}>
            <Tag tone="light">{item.label}</Tag>
          </li>
        ))}
      </ul>
    </div>
  );
}
