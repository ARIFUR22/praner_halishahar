import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  LogOut, 
  LayoutDashboard, 
  FolderKanban, 
  Droplet, 
  Users, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Search, 
  DollarSign, 
  Building,
  Save,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button } from '../ui/Button';
import { Project, BloodDonor, Member, BloodGroup, ProjectStatus } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    language, 
    t, 
    isAdminLoggedIn, 
    adminEmail,
    adminLogin, 
    adminLogout, 
    projects, 
    addProject, 
    updateProject, 
    deleteProject, 
    donors, 
    registerDonor, 
    updateDonor, 
    deleteDonor, 
    members, 
    addMember, 
    updateMember, 
    deleteMember, 
    settings, 
    updateSettings, 
    donations, 
    addAdminDonation,
    verifyDonation,
    deleteDonation,
    donationAccounts,
    updateDonationAccounts
  } = useApp();

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active admin tab
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'donors' | 'members' | 'donations' | 'settings'>('overview');

  // Modal / Form state for Projects
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projectForm, setProjectForm] = useState<Partial<Project>>({
    title: '',
    titleBn: '',
    shortDescription: '',
    shortDescriptionBn: '',
    fullDescription: '',
    fullDescriptionBn: '',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1000&q=80',
    status: 'ongoing',
    category: 'education',
    startDate: new Date().toISOString().split('T')[0],
    location: 'Dhaka, Bangladesh',
    locationBn: 'ঢাকা, বাংলাদেশ',
    targetAmount: 200000,
    raisedAmount: 0,
  });

  // Modal / Form state for Donors
  const [isAddingDonor, setIsAddingDonor] = useState(false);
  const [editingDonor, setEditingDonor] = useState<BloodDonor | null>(null);
  const [donorForm, setDonorForm] = useState<Partial<BloodDonor>>({
    fullName: '',
    fullNameBn: '',
    phone: '',
    bloodGroup: 'O+',
    district: 'Dhaka',
    upazila: '',
    isAvailable: true,
  });

  // Modal / Form state for Members
  const [isAddingMember, setIsAddingMember] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [memberForm, setMemberForm] = useState<Partial<Member>>({
    name: '',
    nameBn: '',
    designation: '',
    designationBn: '',
    role: 'volunteer',
    bio: '',
    bioBn: '',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    joinDate: new Date().toISOString().split('T')[0],
  });

  // Website Settings Form state
  const [settingsForm, setSettingsForm] = useState(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Accounts Form state
  const [accountsForm, setAccountsForm] = useState(donationAccounts);

  // Modal / Form state for Donation Slips
  const [isAddingDonation, setIsAddingDonation] = useState(false);
  const [donationForm, setDonationForm] = useState({
    donorName: '',
    donorPhone: '',
    amount: '',
    method: 'bKash',
    transactionId: '',
    projectId: '',
    status: 'verified' as 'pending' | 'verified' | 'rejected',
    isAnonymous: false,
    date: new Date().toISOString().split('T')[0],
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    const result = await adminLogin(email, password);
    setIsLoggingIn(false);
    if (!result.ok) {
      setLoginError(
        result.error ||
          (language === 'bn'
            ? 'ভুল ইমেইল বা পাসওয়ার্ড। অনুগ্রহ করে পুনরায় চেষ্টা করুন।'
            : 'Invalid email or password. Please try again.')
      );
    } else {
      setPassword('');
    }
  };

  // If not logged in, render the secure Admin Login screen
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#087F5B]/10 text-[#087F5B] flex items-center justify-center mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {t.adminLogin}
            </h2>
            <p className="text-xs text-gray-500">
              {t.adminLoginDesc}
            </p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.emailAddress}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arif@gamil.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {t.password}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#087F5B] bg-white"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              size="lg"
              disabled={isLoggingIn}
              icon={<Lock className="w-4 h-4" />}
            >
              {isLoggingIn
                ? language === 'bn'
                  ? 'যাচাই করা হচ্ছে...'
                  : 'Verifying...'
                : t.loginButton}
            </Button>
          </form>

          {/* Demo Hint */}
          <div className="pt-2 text-center">
            <span className="text-[11px] text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 block">
              {t.demoCredentialsHint}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Admin Logged In Portal
  return (
    <div className="py-8 bg-slate-100 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Admin Top Bar */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#087F5B] text-white flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                {language === 'bn' ? 'ফাউন্ডেশন প্রশাসনিক নিয়ন্ত্রণ কেন্দ্র' : 'Foundation Administrative Portal'}
              </h1>
              <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {language === 'bn'
                  ? `সক্রিয় অ্যাডমিন সেশন${adminEmail ? ` (${adminEmail})` : ''}`
                  : `Active Admin Session${adminEmail ? ` (${adminEmail})` : ''}`}
              </span>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            icon={<LogOut className="w-4 h-4 text-red-500" />}
            onClick={adminLogout}
            className="hover:border-red-300 hover:text-red-600 shrink-0"
          >
            {t.logoutButton}
          </Button>
        </div>

        {/* Admin Tabs Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-gray-200/80 shadow-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'overview' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>{t.dashboardTab}</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'projects' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            <span>{t.manageProjectsTab} ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('donors')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'donors' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Droplet className="w-4 h-4 text-red-500" />
            <span>{t.manageDonorsTab} ({donors.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('members')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'members' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{t.manageMembersTab} ({members.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('donations')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'donations' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>{t.manageDonationsTab} ({donations.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'settings' ? 'bg-[#087F5B] text-white shadow-xs' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>{t.siteSettingsTab}</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <span className="text-xs font-semibold text-gray-500 uppercase">Total Projects</span>
                <div className="text-3xl font-black text-gray-900 mt-1">{projects.length}</div>
                <div className="text-xs text-emerald-700 mt-1">
                  {projects.filter(p => p.status === 'ongoing').length} Ongoing, {projects.filter(p => p.status === 'upcoming').length} Upcoming
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <span className="text-xs font-semibold text-gray-500 uppercase">Blood Donors</span>
                <div className="text-3xl font-black text-red-600 mt-1">{donors.length}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {donors.filter(d => d.isAvailable).length} Available for immediate call
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <span className="text-xs font-semibold text-gray-500 uppercase">Foundation Members</span>
                <div className="text-3xl font-black text-gray-900 mt-1">{members.length}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {members.filter(m => m.role === 'executive').length} Executive Board
                </div>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <span className="text-xs font-semibold text-gray-500 uppercase">Donation Slips</span>
                <div className="text-3xl font-black text-[#087F5B] mt-1">{donations.length}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {donations.filter(d => d.status === 'pending').length} Pending verification
                </div>
              </div>
            </div>

            {/* Recent Slips */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs">
              <h3 className="text-base font-bold text-gray-900 mb-4">
                Recent Donation Submissions
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                    <tr>
                      <th className="p-3">Donor Name</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Method</th>
                      <th className="p-3">TrxID</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {donations.slice(0, 5).map((d) => (
                      <tr key={d.id} className="hover:bg-gray-50">
                        <td className="p-3 font-semibold text-gray-900">{d.donorName}</td>
                        <td className="p-3 font-bold text-[#087F5B]">৳{d.amount.toLocaleString()}</td>
                        <td className="p-3">{d.method}</td>
                        <td className="p-3 font-mono text-gray-700">{d.transactionId}</td>
                        <td className="p-3 text-gray-500">{d.date}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                            d.status === 'verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {d.status}
                          </span>
                        </td>
                        <td className="p-3">
                          {d.status === 'pending' && (
                            <button
                              onClick={() => verifyDonation(d.id, 'verified')}
                              className="px-2 py-1 bg-emerald-600 text-white rounded-md text-[10px] font-bold hover:bg-emerald-700"
                            >
                              Verify
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS MANAGEMENT */}
        {activeTab === 'projects' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t.manageProjectsTab}</h3>
                <p className="text-xs text-gray-500">Create, edit, change status, and update target amounts.</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setEditingProject(null);
                  setIsAddingProject(!isAddingProject);
                }}
              >
                {isAddingProject ? t.cancel : t.addNewProject}
              </Button>
            </div>

            {/* Add / Edit Project Form */}
            {(isAddingProject || editingProject) && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h4 className="font-bold text-sm text-gray-900">
                  {editingProject ? 'Edit Project' : 'Create New Project'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Title (English) *</label>
                    <input
                      type="text"
                      value={projectForm.title || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Title (বাংলা) *</label>
                    <input
                      type="text"
                      value={projectForm.titleBn || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, titleBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Status</label>
                    <select
                      value={projectForm.status || 'ongoing'}
                      onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as ProjectStatus })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="ongoing">Ongoing</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Target Amount (BDT)</label>
                    <input
                      type="number"
                      value={projectForm.targetAmount || 0}
                      onChange={(e) => setProjectForm({ ...projectForm, targetAmount: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Raised Amount (BDT)</label>
                    <input
                      type="number"
                      value={projectForm.raisedAmount || 0}
                      onChange={(e) => setProjectForm({ ...projectForm, raisedAmount: parseFloat(e.target.value) })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Image URL</label>
                  <input
                    type="url"
                    value={projectForm.image || ''}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Short Description (EN)</label>
                    <textarea
                      rows={2}
                      value={projectForm.shortDescription || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, shortDescription: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Short Description (বাংলা)</label>
                    <textarea
                      rows={2}
                      value={projectForm.shortDescriptionBn || ''}
                      onChange={(e) => setProjectForm({ ...projectForm, shortDescriptionBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      if (!projectForm.title || !projectForm.titleBn) return;
                      if (editingProject) {
                        updateProject({ ...editingProject, ...projectForm } as Project);
                        setEditingProject(null);
                      } else {
                        const newP: Project = {
                          ...(projectForm as Project),
                          id: 'proj-' + Date.now(),
                          slug: (projectForm.title || 'project').toLowerCase().replace(/\s+/g, '-'),
                          fullDescription: projectForm.shortDescription || '',
                          fullDescriptionBn: projectForm.shortDescriptionBn || '',
                        };
                        addProject(newP);
                        setIsAddingProject(false);
                      }
                    }}
                  >
                    {t.saveChanges}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setIsAddingProject(false);
                      setEditingProject(null);
                    }}
                  >
                    {t.cancel}
                  </Button>
                </div>
              </div>
            )}

            {/* Projects Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3">Project</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Raised / Goal</th>
                    <th className="p-3">Date</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="p-3 font-semibold text-gray-900 max-w-xs truncate">{p.title}</td>
                      <td className="p-3">
                        <span className="capitalize font-semibold text-gray-700">{p.status}</span>
                      </td>
                      <td className="p-3 font-mono">৳{p.raisedAmount.toLocaleString()} / ৳{p.targetAmount.toLocaleString()}</td>
                      <td className="p-3 text-gray-500">{p.startDate}</td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingProject(p);
                            setProjectForm(p);
                          }}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Edit"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: BLOOD DONORS MANAGEMENT */}
        {activeTab === 'donors' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t.manageDonorsTab}</h3>
                <p className="text-xs text-gray-500">Unmasked donor phone numbers, verify, add, or toggle availability.</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setEditingDonor(null);
                  setIsAddingDonor(!isAddingDonor);
                }}
              >
                {isAddingDonor ? t.cancel : t.addNewDonor}
              </Button>
            </div>

            {/* Add / Edit Donor Form */}
            {(isAddingDonor || editingDonor) && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h4 className="font-bold text-sm text-gray-900">
                  {editingDonor ? 'Edit Donor' : 'Add Blood Donor'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={donorForm.fullName || ''}
                      onChange={(e) => setDonorForm({ ...donorForm, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={donorForm.phone || ''}
                      onChange={(e) => setDonorForm({ ...donorForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Blood Group</label>
                    <select
                      value={donorForm.bloodGroup || 'O+'}
                      onChange={(e) => setDonorForm({ ...donorForm, bloodGroup: e.target.value as BloodGroup })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">District</label>
                    <input
                      type="text"
                      value={donorForm.district || ''}
                      onChange={(e) => setDonorForm({ ...donorForm, district: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Upazila / Area</label>
                    <input
                      type="text"
                      value={donorForm.upazila || ''}
                      onChange={(e) => setDonorForm({ ...donorForm, upazila: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      if (!donorForm.fullName || !donorForm.phone) return;
                      if (editingDonor) {
                        updateDonor({ ...editingDonor, ...donorForm } as BloodDonor);
                        setEditingDonor(null);
                      } else {
                        registerDonor({
                          fullName: donorForm.fullName!,
                          phone: donorForm.phone!,
                          bloodGroup: donorForm.bloodGroup as BloodGroup,
                          district: donorForm.district || 'Dhaka',
                          upazila: donorForm.upazila || 'Sadar',
                          isAvailable: true,
                          consentAgreed: true,
                        });
                        setIsAddingDonor(false);
                      }
                    }}
                  >
                    {t.saveChanges}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setIsAddingDonor(false);
                      setEditingDonor(null);
                    }}
                  >
                    {t.cancel}
                  </Button>
                </div>
              </div>
            )}

            {/* Donors Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">Blood Group</th>
                    <th className="p-3">Phone (Unmasked)</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Available</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {donors.map((d) => (
                    <tr key={d.id} className="hover:bg-gray-50">
                      <td className="p-3 font-semibold text-gray-900">{d.fullName}</td>
                      <td className="p-3 font-black text-red-600">{d.bloodGroup}</td>
                      <td className="p-3 font-mono font-bold text-gray-800">{d.phone}</td>
                      <td className="p-3 text-gray-600">{d.upazila}, {d.district}</td>
                      <td className="p-3">
                        <button
                          onClick={() => updateDonor({ ...d, isAvailable: !d.isAvailable })}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            d.isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {d.isAvailable ? 'Ready' : 'Resting'}
                        </button>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => deleteDonor(d.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: MEMBERS MANAGEMENT */}
        {activeTab === 'members' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t.manageMembersTab}</h3>
                <p className="text-xs text-gray-500">Manage executive officers, advisors, coordinators, and volunteers.</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => {
                  setEditingMember(null);
                  setIsAddingMember(!isAddingMember);
                }}
              >
                {isAddingMember ? t.cancel : t.addNewMember}
              </Button>
            </div>

            {/* Add / Edit Member Form */}
            {(isAddingMember || editingMember) && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h4 className="font-bold text-sm text-gray-900">
                  {editingMember ? 'Edit Member' : 'Add Foundation Member'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Name (English)</label>
                    <input
                      type="text"
                      value={memberForm.name || ''}
                      onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Name (বাংলা)</label>
                    <input
                      type="text"
                      value={memberForm.nameBn || ''}
                      onChange={(e) => setMemberForm({ ...memberForm, nameBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Designation (English)</label>
                    <input
                      type="text"
                      value={memberForm.designation || ''}
                      onChange={(e) => setMemberForm({ ...memberForm, designation: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Designation (বাংলা)</label>
                    <input
                      type="text"
                      value={memberForm.designationBn || ''}
                      onChange={(e) => setMemberForm({ ...memberForm, designationBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Role / Department</label>
                    <select
                      value={memberForm.role || 'volunteer'}
                      onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value as any })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      <option value="executive">Executive Board</option>
                      <option value="advisor">Advisor</option>
                      <option value="coordinator">Coordinator</option>
                      <option value="volunteer">Volunteer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Photo URL</label>
                  <input
                    type="url"
                    value={memberForm.image || ''}
                    onChange={(e) => setMemberForm({ ...memberForm, image: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      if (!memberForm.name) return;
                      if (editingMember) {
                        updateMember({ ...editingMember, ...memberForm } as Member);
                        setEditingMember(null);
                      } else {
                        const newM: Member = {
                          ...(memberForm as Member),
                          id: 'mem-' + Date.now(),
                          nameBn: memberForm.nameBn || memberForm.name!,
                          designationBn: memberForm.designationBn || memberForm.designation || 'Member',
                          bio: memberForm.bio || 'Dedicated community worker.',
                          bioBn: memberForm.bioBn || 'মানবতার সেবায় নিবেদিত কর্মী।',
                        };
                        addMember(newM);
                        setIsAddingMember(false);
                      }
                    }}
                  >
                    {t.saveChanges}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setIsAddingMember(false);
                      setEditingMember(null);
                    }}
                  >
                    {t.cancel}
                  </Button>
                </div>
              </div>
            )}

            {/* Members Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3">Member</th>
                    <th className="p-3">Designation</th>
                    <th className="p-3">Role</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {members.map((m) => (
                    <tr key={m.id} className="hover:bg-gray-50">
                      <td className="p-3 flex items-center gap-2">
                        <img src={m.image} alt={m.name} className="w-7 h-7 rounded-full object-cover" />
                        <span className="font-semibold text-gray-900">{m.name}</span>
                      </td>
                      <td className="p-3 text-gray-700">{m.designation}</td>
                      <td className="p-3 uppercase text-[10px] font-bold text-[#087F5B]">{m.role}</td>
                      <td className="p-3 text-right space-x-2">
                        <button
                          onClick={() => deleteMember(m.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: DONATIONS MANAGEMENT */}
        {activeTab === 'donations' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t.manageDonationsTab}</h3>
                <p className="text-xs text-gray-500">Add, verify, or remove donation slips and reconcile payments.</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setIsAddingDonation(!isAddingDonation)}
              >
                {isAddingDonation ? t.cancel : (language === 'bn' ? 'নতুন অনুদান স্লিপ যোগ করুন' : 'Add Donation Slip')}
              </Button>
            </div>

            {/* Add Donation Slip Form */}
            {isAddingDonation && (
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-4">
                <h4 className="font-bold text-sm text-gray-900">
                  {language === 'bn' ? 'নতুন অনুদান স্লিপ যোগ করুন' : 'Add New Donation Slip'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Donor Name *</label>
                    <input
                      type="text"
                      value={donationForm.donorName}
                      onChange={(e) => setDonationForm({ ...donationForm, donorName: e.target.value })}
                      placeholder="e.g. Karim Uddin"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone *</label>
                    <input
                      type="text"
                      value={donationForm.donorPhone}
                      onChange={(e) => setDonationForm({ ...donationForm, donorPhone: e.target.value })}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Amount (BDT) *</label>
                    <input
                      type="number"
                      min="1"
                      value={donationForm.amount}
                      onChange={(e) => setDonationForm({ ...donationForm, amount: e.target.value })}
                      placeholder="1000"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Method</label>
                    <select
                      value={donationForm.method}
                      onChange={(e) => setDonationForm({ ...donationForm, method: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      <option value="bKash">bKash</option>
                      <option value="Nagad">Nagad</option>
                      <option value="Rocket">Rocket</option>
                      <option value="Bank">Bank</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">TrxID / Reference *</label>
                    <input
                      type="text"
                      value={donationForm.transactionId}
                      onChange={(e) => setDonationForm({ ...donationForm, transactionId: e.target.value })}
                      placeholder="e.g. BK9A77X2M1"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Target Project</label>
                    <select
                      value={donationForm.projectId}
                      onChange={(e) => setDonationForm({ ...donationForm, projectId: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      <option value="">General Fund</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Status</label>
                    <select
                      value={donationForm.status}
                      onChange={(e) => setDonationForm({ ...donationForm, status: e.target.value as 'pending' | 'verified' | 'rejected' })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                    >
                      <option value="verified">Verified</option>
                      <option value="pending">Pending</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      const numericAmount = parseFloat(donationForm.amount);
                      if (!donationForm.donorName.trim() || !donationForm.transactionId.trim() || isNaN(numericAmount) || numericAmount <= 0) {
                        return;
                      }
                      const targetProj = projects.find((p) => p.id === donationForm.projectId);
                      addAdminDonation({
                        donorName: donationForm.donorName.trim(),
                        donorPhone: donationForm.donorPhone.trim() || 'N/A',
                        amount: numericAmount,
                        method: donationForm.method,
                        transactionId: donationForm.transactionId.trim().toUpperCase(),
                        projectId: donationForm.projectId || undefined,
                        projectTitle: targetProj ? targetProj.title : 'General Fund',
                        isAnonymous: donationForm.isAnonymous,
                        status: donationForm.status,
                        date: donationForm.date || new Date().toISOString().split('T')[0],
                      });
                      setDonationForm({
                        donorName: '',
                        donorPhone: '',
                        amount: '',
                        method: 'bKash',
                        transactionId: '',
                        projectId: '',
                        status: 'verified',
                        isAnonymous: false,
                        date: new Date().toISOString().split('T')[0],
                      });
                      setIsAddingDonation(false);
                    }}
                  >
                    {t.saveChanges}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsAddingDonation(false)}
                  >
                    {t.cancel}
                  </Button>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                  <tr>
                    <th className="p-3">Donor Name</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Method</th>
                    <th className="p-3">TrxID</th>
                    <th className="p-3">Target Project</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {donations.map((d) => (
                    <tr key={d.id} className="hover:bg-gray-50">
                      <td className="p-3 font-semibold text-gray-900">{d.donorName}</td>
                      <td className="p-3 font-mono">{d.donorPhone}</td>
                      <td className="p-3 font-bold text-[#087F5B]">৳{d.amount.toLocaleString()}</td>
                      <td className="p-3">{d.method}</td>
                      <td className="p-3 font-mono font-bold text-gray-800">{d.transactionId}</td>
                      <td className="p-3 text-gray-600 max-w-xs truncate">{d.projectTitle || 'General'}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                          d.status === 'verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : d.status === 'rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {d.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          {d.status === 'pending' && (
                            <>
                              <button
                                onClick={() => verifyDonation(d.id, 'verified')}
                                className="px-2 py-1 bg-emerald-600 text-white rounded-md font-bold hover:bg-emerald-700 cursor-pointer"
                                title="Approve"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => verifyDonation(d.id, 'rejected')}
                                className="px-2 py-1 bg-amber-600 text-white rounded-md font-bold hover:bg-amber-700 cursor-pointer"
                                title="Reject"
                              >
                                Reject
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => deleteDonation(d.id)}
                            className="text-red-600 hover:text-red-800 p-1 cursor-pointer"
                            title="Delete Donation Slip"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {donations.length === 0 && (
                    <tr>
                      <td colSpan={8} className="p-6 text-center text-gray-500">
                        {language === 'bn' ? 'কোনো অনুদান স্লিপ পাওয়া যায়নি।' : 'No donation slips found.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: WEBSITE SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{t.siteSettingsTab}</h3>
                <p className="text-xs text-gray-500">Update foundation name, slogan, hotlines, and manual donation account numbers.</p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={<Save className="w-4 h-4" />}
                onClick={() => {
                  updateSettings(settingsForm);
                  updateDonationAccounts(accountsForm);
                  setSettingsSaved(true);
                  setTimeout(() => setSettingsSaved(false), 2500);
                }}
              >
                {t.saveChanges}
              </Button>
            </div>

            {settingsSaved && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Settings updated successfully!</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Foundation Name (English)</label>
                <input
                  type="text"
                  value={settingsForm.foundationName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, foundationName: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Foundation Name (বাংলা)</label>
                <input
                  type="text"
                  value={settingsForm.foundationNameBn}
                  onChange={(e) => setSettingsForm({ ...settingsForm, foundationNameBn: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Logo Image URL</label>
              <input
                type="text"
                value={settingsForm.logoUrl || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                placeholder="/assets/aistudio/praner_halishahar_pic_aecb8731.jpg"
                className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">24/7 Emergency Hotline</label>
                <input
                  type="text"
                  value={settingsForm.emergencyHotline}
                  onChange={(e) => setSettingsForm({ ...settingsForm, emergencyHotline: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">General Office Phone</label>
                <input
                  type="text"
                  value={settingsForm.phone}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Official Email</label>
                <input
                  type="email"
                  value={settingsForm.email}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-gray-300 bg-white"
                />
              </div>
            </div>

            {/* Donation Accounts configuration */}
            <div className="pt-4 border-t border-gray-100">
              <h4 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-[#087F5B]" />
                <span>Donation Account Numbers & Payment Gateways</span>
              </h4>

              <div className="space-y-3">
                {accountsForm.map((acc, idx) => (
                  <div key={acc.id} className="p-3 bg-gray-50 rounded-xl border border-gray-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <span className="text-xs font-bold text-gray-700 block">{acc.name}</span>
                      <span className="text-[11px] text-gray-500">{acc.accountType}</span>
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase font-bold">Number</label>
                      <input
                        type="text"
                        value={acc.accountNumber}
                        onChange={(e) => {
                          const updated = [...accountsForm];
                          updated[idx] = { ...updated[idx], accountNumber: e.target.value };
                          setAccountsForm(updated);
                        }}
                        className="w-full px-2 py-1 text-xs rounded-lg border border-gray-300 bg-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 uppercase font-bold">Instructions (EN)</label>
                      <input
                        type="text"
                        value={acc.instructions}
                        onChange={(e) => {
                          const updated = [...accountsForm];
                          updated[idx] = { ...updated[idx], instructions: e.target.value };
                          setAccountsForm(updated);
                        }}
                        className="w-full px-2 py-1 text-xs rounded-lg border border-gray-300 bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
