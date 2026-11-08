import React from 'react';
import { Calendar, Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProjectStatusBadge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const UpcomingProjects: React.FC = () => {
  const { 
    projects, 
    language, 
    t, 
    setSelectedProjectId, 
    setIsDonationModalOpen,
    setCurrentPage 
  } = useApp();

  const upcomingList = projects.filter(p => p.status === 'upcoming');

  if (upcomingList.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#F4A261] uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-[#F4A261]" />
            {language === 'bn' ? 'আসন্ন কর্মসূচি' : 'Future Roadmaps'}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
            {t.upcomingProjectsTitle}
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            {t.upcomingProjectsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {upcomingList.map((project) => {
            const isBangla = language === 'bn';
            const title = isBangla ? project.titleBn : project.title;
            const desc = isBangla ? project.shortDescriptionBn : project.shortDescription;
            const dateText = project.expectedDate || project.startDate;

            return (
              <div 
                key={project.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row group"
              >
                <div className="sm:w-5/12 relative overflow-hidden bg-gray-100 shrink-0">
                  <img
                    src={project.image}
                    alt={title}
                    className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <ProjectStatusBadge status="upcoming" isBangla={isBangla} />
                  </div>
                </div>

                <div className="p-6 sm:w-7/12 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg w-fit mb-2.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'প্রত্যাশিত সময়:' : 'Expected:'} {dateText}</span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-[#087F5B] transition-colors line-clamp-2">
                      {title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-3">
                      {desc}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <Button
                      variant="accent"
                      size="sm"
                      fullWidth
                      icon={<Heart className="w-4 h-4 fill-white" />}
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setIsDonationModalOpen(true);
                      }}
                    >
                      {t.donateToThisProject}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setCurrentPage('projects');
                      }}
                      className="shrink-0 text-xs"
                    >
                      {t.viewDetails}
                    </Button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
