import { getMovements } from '@/lib/api';
import { MovementsList } from '@/components/public/MovementsList';

export const dynamic = 'force-dynamic';

export default async function MovementsPage() {
  const movements = await getMovements();

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3 text-4xl font-serif text-neutral-900">Movements</h1>
          <p className="text-neutral-600 max-w-2xl text-lg">
            Explore the artistic movements that have shaped Minnesota's visual arts over the decades
          </p>
        </div>
      </div>

      <MovementsList initialMovements={movements} />
    </div>
  );
}
