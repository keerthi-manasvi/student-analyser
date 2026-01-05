import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';

export default function Notifications() {
  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: async () => (await api.get('/notifications')).data
  });
  return (
    <div className="container mt-4">
      <h1 className="mb-2">Notifications</h1>
      <ul className="list-group">
        {(data ?? []).map((n) => (
          <li key={n.id} className="list-group-item">
            <div className="small text-muted">{n.type}</div>
            <div>{n.payload?.message}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
