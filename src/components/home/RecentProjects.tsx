import React from 'react';
import { Calendar, MapPin, ArrowRight, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProjectStatusBadge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const RecentProjects: React.FC = () => {
  const { 
    projects, 
    language, 
    t, 
    setCurrentPage, 
    setSelectedProjectId, 
    setIsDonationModalOpen 
  } = useApp();

  // Filter ongoing and recent completed projects
  const recentList = projects
    .filter(p => p.status === 'ongoing' || p.status === 'completed')
    .slice(0, 3);

  const handleOpenDetails = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('projects');
  };

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
              {language === 'bn' ? 'কার্যক্রম ও প্রকল্প' : 'Our Active Interventions'}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
              {t.recentProjectsTitle}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-2xl">
              {t.recentProjectsSubtitle}
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={() => setCurrentPage('projects')}
            className="shrink-0 self-start md:self-auto"
          >
            {t.viewAllProjects}
          </Button>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentList.map((project) => {
            const isBangla = language === 'bn';
            const title = isBangla ? project.titleBn : project.title;
            const desc = isBangla ? project.shortDescriptionBn : project.shortDescription;
            const location = isBangla ? project.locationBn : project.location;
            const progress = Math.min(100, Math.round((project.raisedAmount / project.targetAmount) * 100));

            return (
              <div
                key={project.id}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image & Badge */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={project.image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <ProjectStatusBadge status={project.status} isBangla={isBangla} />
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#F4A261]" />
                    <span>{location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-[#087F5B]" />
                      <span>{project.startDate}</span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#087F5B] transition-colors line-clamp-2">
                      {title}
                    </h3>

                    <p className="text-sm text-gray-600 mt-2 line-clamp-3 leading-relaxed">
                      {desc}
                    </p>
                  </div>

                  {/* Fund Progress */}
                  <div className="pt-2 border-t border-gray-100">
                    <div className="flex justify-between text-xs text-gray-600 font-medium mb-1.5">
                      <span>{t.raised}: ৳{project.raisedAmount.toLocaleString()}</span>
                      <span className="font-bold text-[#087F5B]">{progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#087F5B] to-[#2ecc71] rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      onClick={() => handleOpenDetails(project.id)}
                    >
                      {t.viewDetails}
                    </Button>
                    <button
                      onClick={() => {
                        setSelectedProjectId(project.id);
                        setIsDonationModalOpen(true);
                      }}
                      className="p-2 rounded-xl bg-[#087F5B]/10 hover:bg-[#087F5B] text-[#087F5B] hover:text-white transition-colors cursor-pointer"
                      title={t.donateToThisProject}
                    >
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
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
