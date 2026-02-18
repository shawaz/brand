"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ImageCard } from "@/components/ui/ImageCard";

interface Item {
  id: string;
  title: string;
  imageSrc: string;
}

interface DraggableGridProps {
  initialItems: Item[];
}

function SortableItem({ item }: { item: Item }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.8 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <ImageCard
        title={item.title}
        imageSrc={item.imageSrc}
        className="cursor-grab active:cursor-grabbing bg-card hover:bg-accent/50"
      />
    </div>
  );
}

export function DraggableGrid({ initialItems }: DraggableGridProps) {
  const [items, setItems] = useState(initialItems);
  const [mounted, setMounted] = useState(false);

  // Fix hydration mismatch by only rendering DndContext on client
  useState(() => {
    setMounted(true);
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over?.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  if (!mounted) {
      return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {items.map((item) => (
             <ImageCard key={item.id} title={item.title} imageSrc={item.imageSrc} className="bg-card hover:bg-accent/50" />
          ))}
          <div className="flex items-center justify-center rounded-xl bg-card border border-border h-24 text-muted-foreground text-sm hover:bg-accent/50 cursor-pointer transition-colors">
            + New page
          </div>
        </div>
      )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {items.map((item) => (
            <SortableItem key={item.id} item={item} />
          ))}
          <div className="flex items-center justify-center rounded-xl bg-card border border-border h-24 text-muted-foreground text-sm hover:bg-accent/50 cursor-pointer transition-colors">
            + New page
          </div>
        </div>
      </SortableContext>
    </DndContext>
  );
}
