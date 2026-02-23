'use client';

import { useParams } from 'next/navigation';
import ExerciseShell from '@/components/ExerciseShell';

export default function ExercisePage() {
  const params = useParams();
  const id = Number(params.id);

  if (isNaN(id)) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-gray-400">Neplatne ID cviceni</p>
      </div>
    );
  }

  return <ExerciseShell exerciseId={id} />;
}
