import React, { useState } from 'react';
import { 
  FolderKanban, 
  Calendar, 
  MapPin, 
  Search, 
  Filter, 
  Heart, 
  ArrowLeft,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProjectStatusBadge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { DonationSection } from './DonationSection';
import { Project, ProjectStatus } from '../../types';

export const ProjectsView: React.FC = () => {
  const { 
    projects, 
    language, 
    t, 
    selectedProjectId, 
    setSelectedProjectId,
    setIsDonationModalOpen
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<'all' | ProjectStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Find active project if one is selected for details
  const activeProject = projects.find(p => p.id === selectedProjectId);

  // Filter projects
  const filteredProjects = projects.filter(p => {
    const matchesStatus = activeFilter === 'all' || p.status === activeFilter;
    const title = language === 'bn' ? p.titleBn : p.title;
    const desc = language === 'bn' ? p.shortDescriptionBn : p.shortDescription;
    const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // If a project is selected, show its full dedicated view
  if (activeProject) {
    const isBangla = language === 'bn';
    const title = isBangla ? activeProject.titleBn : activeProject.title;
    const fullDesc = isBangla ? activeProject.fullDescriptionBn : activeProject.fullDescription;
    const location = isBangla ? activeProject.locationBn : activeProject.location;
    const progress = Math.min(100, Math.round((activeProject.raisedAmount / activeProject.targetAmount) * 100));

    return (
      <div className="py-12 bg-white min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Back button */}
          <button
            onClick={() => setSelectedProjectId(null)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#087F5B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'bn' ? 'সকল প্রকল্পে ফিরে যান' : 'Back to All Projects'}</span>
          </button>

          {/* Project Hero Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <ProjectStatusBadge status={activeProject.status} isBangla={isBangla} />
              <span className="text-xs text-gray-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#087F5B]" />
                {activeProject.startDate} {activeProject.endDate ? `— ${activeProject.endDate}` : ''}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#F4A261]" />
                {location}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              {title}
            </h1>
          </div>

          {/* Project Featured Image */}
          <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 max-h-[480px]">
            <img
              src={activeProject.image}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Project Progress & Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Description */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {language === 'bn' ? 'প্রকল্পের বিস্তারিত বিবরণ' : 'Project Overview & Objectives'}
                </h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {fullDesc}
                </p>
              </div>

              {/* Impact Highlights */}
              <div className="bg-emerald-50/60 border border-emerald-100 rounded-2xl p-5 space-y-3">
                <h4 className="font-bold text-sm text-[#087F5B] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'bn' ? 'কার্যক্রমের আওতাভুক্ত সুবিধা' : 'Direct Project Deliverables'}</span>
                </h4>
                <ul className="text-xs sm:text-sm text-gray-700 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#087F5B] mt-1.5 shrink-0" />
                    <span>{language === 'bn' ? 'সরাসরি সরেজমিনে মাঠপর্যায়ের সার্ভে সম্পন্ন করে সাহায্য প্রদান।' : 'Direct on-site field surveys ensuring zero misuse of donated funds.'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#087F5B] mt-1.5 shrink-0" />
                    <span>{language === 'bn' ? 'প্রতিটি অনুদানের স্বচ্ছ হিসাব ও ভাউচার সংরক্ষণ।' : 'Complete transparency and receipts maintained for community auditing.'}</span>
                  </li>
                </ul>
              </div>

              {/* Progress Summary Card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs text-gray-500 uppercase font-semibold block">
                      {t.raised}
                    </span>
                    <span className="text-2xl font-black text-[#087F5B]">
                      ৳{activeProject.raisedAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-500 uppercase font-semibold block">
                      {t.goal}
                    </span>
                    <span className="text-lg font-bold text-gray-700">
                      ৳{activeProject.targetAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#087F5B] to-[#2ecc71] rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="text-right text-xs font-bold text-[#087F5B]">
                  {progress}% {language === 'bn' ? 'লক্ষ্যমাত্রা অর্জিত' : 'Funded'}
                </div>
              </div>

            </div>

            {/* Right Donation Section */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  <span>{language === 'bn' ? 'এই প্রকল্পে সরাসরি দান করুন' : 'Support This Initiative'}</span>
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  {language === 'bn' 
                    ? 'নিচের যেকোন পেমেন্ট নম্বরে অনুদান পাঠান ও ফরম পূরণ করে জানান।' 
                    : 'Use our verified accounts to make an impact immediately.'}
                </p>

                <DonationSection 
                  projectId={activeProject.id}
                  projectTitle={title}
                  onSuccess={() => setSelectedProjectId(null)}
                />
              </div>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // Projects Grid View
  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase mb-2">
            <FolderKanban className="w-4 h-4" />
            <span>{language === 'bn' ? 'আমাদের সামাজিক উদ্যোগসমূহ' : 'Humanitarian Projects'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            {language === 'bn' ? 'চলমান, আসন্ন ও সম্পন্ন প্রকল্পসমূহ' : 'Ongoing, Upcoming & Completed Initiatives'}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            {language === 'bn' 
              ? 'সুবিধাবঞ্চিত মানুষের কল্যাণে পরিচালিত আমাদের সকল কার্যক্রম এক নজরে দেখুন।' 
              : 'Browse all foundation humanitarian efforts, track progress, or support a specific campaign.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {(['all', 'ongoing', 'upcoming', 'completed'] as const).map((status) => {
              const isActive = activeFilter === status;
              const labels = {
                all: t.allProjects,
                ongoing: t.ongoing,
                upcoming: t.upcoming,
                completed: t.completed,
              };

              return (
                <button
                  key={status}
                  onClick={() => setActiveFilter(status)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#087F5B] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {labels[status]}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={language === 'bn' ? 'প্রকল্পের নাম দিয়ে খুঁজুন...' : 'Search projects...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
            />
          </div>

        </div>

        {/* Projects Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8">
            <p className="text-gray-500 text-sm">
              {language === 'bn' ? 'কোনো প্রকল্প খুঁজে পাওয়া যায়নি।' : 'No projects found matching your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const isBangla = language === 'bn';
              const title = isBangla ? project.titleBn : project.title;
              const desc = isBangla ? project.shortDescriptionBn : project.shortDescription;
              const location = isBangla ? project.locationBn : project.location;
              const progress = Math.min(100, Math.round((project.raisedAmount / project.targetAmount) * 100));

              return (
                <div
                  key={project.id}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Image & Badges */}
                    <div className="relative h-52 overflow-hidden bg-gray-100">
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
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="w-3.5 h-3.5 text-[#087F5B]" />
                        <span>{project.startDate}</span>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#087F5B] transition-colors line-clamp-2">
                        {title}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>

                  {/* Fund Progress & Action Buttons */}
                  <div className="p-6 pt-0 space-y-4">
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex justify-between text-xs text-gray-600 font-medium mb-1.5">
                        <span>{t.raised}: ৳{project.raisedAmount.toLocaleString()}</span>
                        <span className="font-bold text-[#087F5B]">{progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[#087F5B] to-[#2ecc71] rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        onClick={() => setSelectedProjectId(project.id)}
                      >
                        {t.viewDetails}
                      </Button>
                      <button
                        onClick={() => {
                          setSelectedProjectId(project.id);
                          setIsDonationModalOpen(true);
                        }}
                        className="p-2 rounded-xl bg-[#F4A261]/15 hover:bg-[#F4A261] text-[#E76F51] hover:text-white transition-colors cursor-pointer"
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
        )}

      </div>
    </div>
  );
};
