import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import Table from '../components/Table';

export default function Results() {
  const { data } = useQuery({
    queryKey: ['results'],
    queryFn: async () => (await api.get('/results')).data
  });
  return (
    <div className="container mt-4">
      <h1 className="mb-2">Results</h1>
      <Table rows={data ?? []} />
    </div>
  );
}
