import React, { useState } from 'react';
import { Users, Mail, Phone, Calendar, Heart, Sparkles, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';

export const MembersView: React.FC = () => {
  const { 
    members, 
    language, 
    t, 
    setIsVolunteerModalOpen 
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<string>('all');

  const filteredMembers = members.filter(m => {
    if (selectedRole === 'all') return true;
    return m.role === selectedRole;
  });

  const roles = [
    { id: 'all', label: t.allRoles },
    { id: 'executive', label: t.executiveBoard },
    { id: 'advisor', label: t.advisors },
    { id: 'coordinator', label: t.coordinators },
    { id: 'volunteer', label: t.volunteers },
  ];

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#087F5B] uppercase mb-2">
            <Users className="w-4 h-4" />
            <span>{language === 'bn' ? 'আমাদের পরিবার' : 'Humanitarian Family'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            {t.membersSectionTitle}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mt-2">
            {t.membersSectionSubtitle}
          </p>
        </div>

        {/* Role Filters & Join CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200/80 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRole(r.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  selectedRole === r.id
                    ? 'bg-[#087F5B] text-white shadow-xs'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <Button
            variant="accent"
            size="sm"
            icon={<Heart className="w-4 h-4 fill-white" />}
            onClick={() => setIsVolunteerModalOpen(true)}
            className="shrink-0"
          >
            {t.joinOurTeam}
          </Button>
        </div>

        {/* Members Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => {
            const isBangla = language === 'bn';
            const name = isBangla ? member.nameBn : member.name;
            const designation = isBangla ? member.designationBn : member.designation;
            const bio = isBangla ? member.bioBn : member.bio;

            return (
              <div
                key={member.id}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Photo & Role Tag */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#D8F3DC] shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <img
                        src={member.image}
                        alt={name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#087F5B] bg-[#D8F3DC] px-2 py-0.5 rounded-md">
                        {member.role}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-1 leading-snug group-hover:text-[#087F5B] transition-colors">
                        {name}
                      </h3>
                      <p className="text-xs font-medium text-gray-500 mt-0.5">
                        {designation}
                      </p>
                    </div>
                  </div>

                  {/* Biography */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-4">
                    {bio}
                  </p>
                </div>

                {/* Footer Meta */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'যোগদান:' : 'Joined:'} {member.joinDate}</span>
                  </div>

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-gray-400 hover:text-[#087F5B] transition-colors"
                      title={member.email}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Join Volunteer Banner at bottom */}
        <div className="bg-gradient-to-r from-[#087F5B] to-[#066549] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              {t.joinTeamTitle}
            </h3>
            <p className="text-emerald-100 text-sm max-w-xl">
              {t.joinTeamDesc}
            </p>
          </div>
          <Button
            variant="accent"
            size="lg"
            icon={<Sparkles className="w-5 h-5" />}
            onClick={() => setIsVolunteerModalOpen(true)}
            className="shrink-0 shadow-lg"
          >
            {t.applyNow}
          </Button>
        </div>

      </div>
    </div>
  );
};
