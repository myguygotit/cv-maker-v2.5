import { CvData } from '../../../(lib)/types';
import { motion } from 'framer-motion';

interface TemplateProps {
  data: CvData;
}

const ProfessionalTemplate = ({ data }: TemplateProps) => {
  return (
    <motion.div
      className="p-8 bg-card text-card-foreground shadow-lg rounded-lg font-serif"
      layout
      transition={{ duration: 0.3 }}
    >
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-primary">{data.personalInfo.name}</h1>
        <p className="text-xl text-foreground">{data.personalInfo.title}</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-primary border-b-2 border-primary pb-2 mb-4">
          Summary
        </h2>
        <p className="text-foreground/80">{data.summary}</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary border-b-2 border-primary pb-2 mb-4">
          Work Experience
        </h2>
        <div className="space-y-6">
          {data.experience.map((job) => (
            <div key={job.id}>
              <h3 className="text-lg font-bold">{job.jobTitle}</h3>
              <p className="text-md font-semibold text-foreground">{job.company}</p>
              <ul className="list-disc list-inside mt-2 text-foreground/80">
                {job.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default ProfessionalTemplate;
