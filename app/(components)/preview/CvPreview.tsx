'use client';

import { useCv } from '../../(context)/CvContext';
import CasualTemplate from './templates/CasualTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';

const CvPreview = () => {
  const { cvData, editorMode } = useCv();

  return (
    <div className="sticky top-8">
      <div id="cv-preview-container">
        {editorMode === 'casual' ? (
          <CasualTemplate data={cvData} />
        ) : (
          <ProfessionalTemplate data={cvData} />
        )}
      </div>
    </div>
  );
};

export default CvPreview;
