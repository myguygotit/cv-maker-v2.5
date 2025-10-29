'use client';

import { useCv } from '../../../(context)/CvContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, MotionCard } from '../ui/Card';
import { Textarea } from '../ui/Textarea';
import { motion } from 'framer-motion';

const SummarySection = () => {
  const { cvData, updateCvData } = useCv();

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateCvData({ summary: e.target.value });
  };

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <CardHeader>
        <CardTitle>Summary</CardTitle>
        <CardDescription>
          Provide a brief overview of your professional background.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="e.g., A passionate and creative front-end developer..."
          value={cvData.summary}
          onChange={handleChange}
          rows={5}
        />
      </CardContent>
    </MotionCard>
  );
};

export default SummarySection;
