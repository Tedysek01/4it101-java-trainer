'use client';

import { useState, useEffect } from 'react';
import { Exercise } from '@/lib/types';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

interface SortableItemProps {
  id: string;
  text: string;
  isCorrect: boolean | null;
}

function SortableItem({ id, text, isCorrect }: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 p-3 rounded-lg border-2 mb-2 select-none transition-colors
        ${isDragging ? 'opacity-50' : ''}
        ${
          isCorrect === true
            ? 'border-green-600 bg-green-950/30'
            : isCorrect === false
              ? 'border-red-600 bg-red-950/30'
              : 'border-gray-700 bg-gray-900 hover:border-gray-500'
        }`}
    >
      <button
        className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-gray-300 touch-none"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-5 h-5" />
      </button>
      <code className="text-sm text-gray-200 font-mono">{text}</code>
    </div>
  );
}

interface OrderCodeProps {
  exercise: Exercise;
  onSubmit: (order: string[]) => void;
  isCorrect: boolean | null;
}

export default function OrderCode({
  exercise,
  onSubmit,
  isCorrect,
}: OrderCodeProps) {
  // Shuffle on mount
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    if (exercise.codeLines) {
      const shuffled = [...exercise.codeLines].sort(() => Math.random() - 0.5);
      setItems(shuffled);
    }
  }, [exercise.id, exercise.codeLines]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((item) => item.id === active.id);
        const newIndex = prev.findIndex((item) => item.id === over.id);
        return arrayMove(prev, oldIndex, newIndex);
      });
    }
  };

  const handleSubmit = () => {
    onSubmit(items.map((item) => item.id));
  };

  return (
    <div>
      <p className="text-sm text-gray-400 mb-3">
        Přetahuj řádky do správného pořadí:
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          {items.map((item) => (
            <SortableItem
              key={item.id}
              id={item.id}
              text={item.text}
              isCorrect={isCorrect}
            />
          ))}
        </SortableContext>
      </DndContext>

      <button
        onClick={handleSubmit}
        className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
      >
        Zkontrolovat pořadí
      </button>
    </div>
  );
}
