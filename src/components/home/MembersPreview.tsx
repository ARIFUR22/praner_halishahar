import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const MembersPreview: React.FC = () => {
  const { members, language, t, setCurrentPage } = useApp();

  // Preview first 4 members (executive leaders and key coordinators)
  const previewMembers = members.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase mb-2">
              <span className="w-2 h-2 rounded-full bg-[#087F5B]" />
              {language === 'bn' ? 'আমাদের পরিচালনা পরিষদ' : 'Leadership & Team'}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
              {t.membersSectionTitle}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mt-2 max-w-2xl">
              {t.membersSectionSubtitle}
            </p>
          </div>

          <Button
            variant="outline"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={() => setCurrentPage('members')}
            className="shrink-0 self-start md:self-auto"
          >
            {t.viewAllMembers}
          </Button>
        </div>

        {/* Member Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewMembers.map((member) => {
            const isBangla = language === 'bn';
            const name = isBangla ? member.nameBn : member.name;
            const designation = isBangla ? member.designationBn : member.designation;
            const bio = isBangla ? member.bioBn : member.bio;

            return (
              <div 
                key={member.id}
                className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xs hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center justify-between group hover:-translate-y-1"
              >
                <div className="flex flex-col items-center">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#D8F3DC] mb-4 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={member.image}
                      alt={name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="text-base font-bold text-gray-900 group-hover:text-[#087F5B] transition-colors">
                    {name}
                  </h3>

                  <span className="text-xs font-semibold text-[#087F5B] bg-[#D8F3DC]/60 px-2.5 py-0.5 rounded-full mt-1.5 mb-3">
                    {designation}
                  </span>

                  <p className="text-xs text-gray-500 line-clamp-3 leading-relaxed">
                    {bio}
                  </p>
                </div>

                {member.email && (
                  <div className="mt-4 pt-4 border-t border-gray-100 w-full flex justify-center">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-gray-400 hover:text-[#087F5B] transition-colors"
                      title={member.email}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
