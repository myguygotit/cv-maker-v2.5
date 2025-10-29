'use client';

import { useCv } from '../../../(context)/CvContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, MotionCard } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import { GripVertical, Plus, Sparkles, Trash2 } from 'lucide-react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import toast from 'react-hot-toast';
import { useState } from 'react';

const SortableExperienceItem = ({ item }: { item: any }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const { updateExperience, removeExperience } = useCv();
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleRewrite = async (text: string, index: number) => {
    setIsLoadingAi(true);
    toast.loading('Optimizing with AI...');

    try {
      const response = await fetch('/api/ai/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error('AI optimization failed');

      const data = await response.json();
      const newDescription = [...item.description];
      newDescription[index] = data.optimizedText;
      updateExperience(item.id, { description: newDescription });

      toast.dismiss();
      toast.success('Bullet point optimized!');
    } catch (error) {
      toast.dismiss();
      toast.error('Failed to optimize.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="p-4 border rounded-lg space-y-4 bg-card">
      <div className="flex items-start justify-between">
        <div className="flex-grow grid grid-cols-2 gap-4">
          <Input
            placeholder="Job Title"
            value={item.jobTitle}
            onChange={(e) => updateExperience(item.id, { jobTitle: e.target.value })}
          />
          <Input
            placeholder="Company"
            value={item.company}
            onChange={(e) => updateExperience(item.id, { company: e.target.value })}
          />
        </div>
        <div className="flex items-center ml-4">
          <Button variant="ghost" size="icon" onClick={() => removeExperience(item.id)} className="text-red-500 hover:text-red-700">
            <Trash2 className="h-4 w-4" />
          </Button>
          <div {...listeners} className="cursor-grab p-2">
            <GripVertical className="h-5 w-5 text-secondary-foreground" />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {item.description.map((point: string, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <Input
              className="flex-grow"
              value={point}
              onChange={(e) => {
                const newDescription = [...item.description];
                newDescription[index] = e.target.value;
                updateExperience(item.id, { description: newDescription });
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleRewrite(point, index)}
              disabled={isLoadingAi}
              className="text-primary"
            >
              <Sparkles className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const { cvData, addExperience, reorderExperience } = useCv();
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = cvData.experience.findIndex((item) => item.id === active.id);
      const newIndex = cvData.experience.findIndex((item) => item.id === over.id);
      reorderExperience(oldIndex, newIndex);
    }
  };

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <CardHeader>
        <CardTitle>Work Experience</CardTitle>
        <CardDescription>Detail your professional history. Drag to reorder.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={cvData.experience} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {cvData.experience.map((item) => (
                <SortableExperienceItem key={item.id} item={item} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
        <Button onClick={addExperience} className="w-full">
          <Plus className="mr-2 h-4 w-4" /> Add Experience
        </Button>
      </CardContent>
    </MotionCard>
  );
};

export default ExperienceSection;
