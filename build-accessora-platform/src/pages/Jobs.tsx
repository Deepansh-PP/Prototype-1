import { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import {
  Briefcase, Search, Star, Clock, Building2,
  ThumbsUp, ThumbsDown, Bookmark, Eye, EyeOff,
  Mic, FileText, ChevronRight, Users, TrendingUp,
  Shield, Zap, MessageCircle, Play, DollarSign,
  CheckCircle2, ArrowRight, ExternalLink
} from 'lucide-react';

const jobs = [
  {
    id: 1, company: 'Infosys', role: 'Junior Software Developer',
    location: 'Bangalore (Remote)', salary: '₹4-6 LPA', match: 94,
    skills: { match: 90, experience: 85, accessibility: 98 },
    accessibilityScore: 5, remote: true, verified: true,
    accommodations: ['Screen reader support', 'Flexible hours', 'Assistive tech budget ₹50K', 'Remote work'],
    posted: '2 days ago', applicants: 45, description: 'Build accessible web applications using React and Node.js. Strong focus on inclusive design practices.',
    tags: ['React', 'Node.js', 'TypeScript', 'Accessibility']
  },
  {
    id: 2, company: 'Wipro', role: 'Content Writer & Editor',
    location: 'Hyderabad (Hybrid)', salary: '₹3.5-5 LPA', match: 88,
    skills: { match: 92, experience: 78, accessibility: 90 },
    accessibilityScore: 4, remote: false, verified: true,
    accommodations: ['ISL interpreter', 'Flexible hours', 'Accessible office', 'Voice-to-text tools'],
    posted: '1 day ago', applicants: 32, description: 'Create engaging content for digital platforms. Edit and proofread marketing materials for accessibility compliance.',
    tags: ['Writing', 'Editing', 'SEO', 'Marketing']
  },
  {
    id: 3, company: 'HDFC Bank', role: 'Data Analyst',
    location: 'Mumbai (On-site)', salary: '₹5-8 LPA', match: 82,
    skills: { match: 85, experience: 72, accessibility: 88 },
    accessibilityScore: 4, remote: false, verified: true,
    accommodations: ['Wheelchair accessible', 'Reserved parking', 'Ergonomic setup', 'Extended breaks'],
    posted: '3 days ago', applicants: 67, description: 'Analyze financial data, build dashboards, and derive actionable insights. Strong Excel and SQL skills required.',
    tags: ['Excel', 'SQL', 'Python', 'Analytics']
  },
  {
    id: 4, company: 'TCS', role: 'Customer Support Associate',
    location: 'Chennai (Remote)', salary: '₹2.5-3.5 LPA', match: 78,
    skills: { match: 88, experience: 65, accessibility: 82 },
    accessibilityScore: 5, remote: true, verified: true,
    accommodations: ['Full remote', 'Screen magnification', 'Chat-based support option', 'Flexible schedule'],
    posted: '5 days ago', applicants: 89, description: 'Provide exceptional customer support via chat, email, and phone. Training provided on all accessibility tools.',
    tags: ['Customer Service', 'Communication', 'Problem Solving']
  },
  {
    id: 5, company: 'Accenture', role: 'Accessibility Testing Engineer',
    location: 'Pune (Hybrid)', salary: '₹6-9 LPA', match: 91,
    skills: { match: 95, experience: 80, accessibility: 100 },
    accessibilityScore: 5, remote: false, verified: true,
    accommodations: ['Full accessibility audit', 'Assistive tech', 'Remote days', 'Mentorship program'],
    posted: '4 days ago', applicants: 23, description: 'Test web and mobile applications for WCAG compliance. Advocate for accessibility in product development.',
    tags: ['Testing', 'WCAG', 'Screen Readers', 'Accessibility']
  },
];

const applicationStages = [
  { label: 'Applied', count: 3, color: 'bg-primary' },
  { label: 'Under Review', count: 2, color: 'bg-warning' },
  { label: 'Interview', count: 1, color: 'bg-accent' },
  { label: 'Offer', count: 0, color: 'bg-success' },
];

export default function Jobs() {
  const { settings } = useAccessibility();
  const isDark = settings.darkMode;
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';
  const bgMuted = isDark ? 'bg-gray-800' : 'bg-gray-50';

  const [activeTab, setActiveTab] = useState<'matching' | 'resume' | 'applications' | 'career'>('matching');
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [savedJobs, setSavedJobs] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedJob, setExpandedJob] = useState<number | null>(null);

  const filteredJobs = jobs.filter(job =>
    job.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-secondary-light p-8 text-white">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h1 className="text-3xl font-bold mb-2 relative z-10">Inclusive Job Portal</h1>
        <p className="text-lg opacity-90 max-w-2xl relative z-10" style={{ lineHeight: '1.8' }}>
          Bias-free AI job matching with verified accessible employers. Your skills matter, nothing else.
        </p>
      </section>

      {/* Anonymous Mode Toggle */}
      <div className={`${bgCard} rounded-2xl border ${borderColor} p-5 flex items-center justify-between flex-wrap gap-4`}>
        <div className="flex items-center gap-4">
          {anonymousMode ? <EyeOff className="w-6 h-6 text-primary" /> : <Eye className="w-6 h-6 text-primary" />}
          <div>
            <p className={`font-bold ${textPrimary}`}>Anonymous Profile Mode</p>
            <p className={`text-sm ${textSecondary}`}>
              {anonymousMode
                ? 'Your name, photo, gender, and age are hidden from employers until interview stage.'
                : 'Employers can see your full profile. Toggle for anonymous matching.'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setAnonymousMode(!anonymousMode)}
          className={`w-16 h-9 rounded-full transition-colors relative shrink-0 ${anonymousMode ? 'bg-primary' : isDark ? 'bg-gray-600' : 'bg-gray-300'}`}
          role="switch"
          aria-checked={anonymousMode}
          aria-label="Toggle anonymous profile mode"
        >
          <span className={`absolute top-1.5 w-6 h-6 rounded-full bg-white transition-transform shadow ${anonymousMode ? 'translate-x-8' : 'translate-x-1.5'}`} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Job portal sections">
        {[
          { id: 'matching' as const, label: 'Job Matching', icon: Zap },
          { id: 'resume' as const, label: 'Resume Builder', icon: FileText },
          { id: 'applications' as const, label: 'Applications', icon: Briefcase },
          { id: 'career' as const, label: 'Career Growth', icon: TrendingUp },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                activeTab === tab.id
                  ? 'bg-secondary text-white'
                  : `${bgCard} ${textPrimary} border ${borderColor} hover:border-secondary`
              }`}
            >
              <Icon className="w-5 h-5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Job Matching Tab */}
      {activeTab === 'matching' && (
        <div className="space-y-5">
          {/* Search */}
          <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${borderColor} ${bgCard} focus-within:border-secondary transition-colors`}>
            <Search className={`w-5 h-5 ${textSecondary}`} />
            <input
              type="search"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search jobs by role, company, or skill..."
              className={`flex-1 bg-transparent outline-none text-lg ${textPrimary}`}
              aria-label="Search jobs"
            />
            <button className="p-2 rounded-lg bg-secondary/10 text-secondary" aria-label="Voice search">
              <Mic className="w-5 h-5" />
            </button>
          </div>

          {/* Bias Audit Notice */}
          <div className={`p-4 rounded-xl ${bgMuted} border-l-4 border-l-success flex items-start gap-3`}>
            <Shield className="w-5 h-5 text-success shrink-0 mt-0.5" />
            <div>
              <p className={`text-sm font-semibold ${textPrimary}`}>AI Bias Audit: All Clear ✓</p>
              <p className={`text-xs ${textSecondary}`}>
                Last audited 2 hours ago. Demographic parity: 99.2%. No discrimination detected across gender, age, or disability type.
              </p>
            </div>
          </div>

          {/* Job Cards */}
          {filteredJobs.map(job => {
            const isSaved = savedJobs.includes(job.id);
            const isExpanded = expandedJob === job.id;
            return (
              <article key={job.id} className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden card-hover`}>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-bold shrink-0 ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        {job.company[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className={`text-xl font-bold ${textPrimary}`}>{job.role}</h4>
                          {job.verified && (
                            <span className="px-2 py-0.5 rounded-full bg-success/20 text-success text-xs font-bold flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Verified
                            </span>
                          )}
                        </div>
                        <p className={`${textSecondary}`}>{job.company} · {job.location}</p>
                      </div>
                    </div>
                    <div className="text-center shrink-0">
                      <div className={`text-2xl font-bold ${
                        job.match >= 90 ? 'text-success' : job.match >= 80 ? 'text-accent' : 'text-warning'
                      }`}>
                        {job.match}%
                      </div>
                      <p className={`text-xs ${textSecondary}`}>Match</p>
                    </div>
                  </div>

                  <p className={`${textSecondary} mb-3`}>{job.description}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {job.tags.map(tag => (
                      <span key={tag} className={`px-3 py-1 rounded-lg text-sm font-medium ${isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={`flex items-center gap-4 text-sm ${textSecondary} flex-wrap`}>
                    <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> {job.salary}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.posted}</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {job.applicants} applicants</span>
                    <span className="flex items-center gap-1">
                      {Array.from({ length: job.accessibilityScore }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-warning fill-warning" />
                      ))}
                      <span className="ml-1">Accessibility</span>
                    </span>
                    {job.remote && <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">Remote</span>}
                  </div>

                  {/* Match Breakdown */}
                  <button
                    onClick={() => setExpandedJob(isExpanded ? null : job.id)}
                    className={`mt-3 text-sm font-semibold text-primary flex items-center gap-1`}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? 'Hide Details' : 'Why this match?'} <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className={`mt-4 p-4 rounded-xl ${bgMuted} space-y-4`}>
                      <h5 className={`font-bold ${textPrimary}`}>Match Breakdown</h5>
                      {Object.entries(job.skills).map(([key, value]) => (
                        <div key={key}>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-sm capitalize ${textSecondary}`}>{key === 'match' ? 'Skills' : key === 'accessibility' ? 'Accessibility Fit' : 'Experience'}</span>
                            <span className={`text-sm font-bold ${textPrimary}`}>{value}%</span>
                          </div>
                          <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                            <div className={`h-2 rounded-full ${value >= 90 ? 'bg-success' : value >= 75 ? 'bg-accent' : 'bg-warning'}`} style={{ width: `${value}%` }} />
                          </div>
                        </div>
                      ))}
                      <div>
                        <h5 className={`font-bold mb-2 ${textPrimary}`}>Accommodations Offered</h5>
                        <div className="flex flex-wrap gap-2">
                          {job.accommodations.map(acc => (
                            <span key={acc} className="px-3 py-1 rounded-lg bg-accent/20 text-accent text-sm font-medium flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> {acc}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textPrimary} font-semibold text-sm flex items-center gap-1`}>
                          <Building2 className="w-4 h-4" /> View Accessibility Report
                        </button>
                        <button className="text-sm font-semibold text-secondary flex items-center gap-1">
                          Was this match fair? <MessageCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className={`p-4 border-t ${borderColor} flex gap-3 flex-wrap`}>
                  <button className="flex-1 min-w-[140px] px-6 py-3 rounded-xl bg-success text-white font-bold text-lg flex items-center justify-center gap-2 hover:bg-success/90 transition-colors">
                    <ThumbsUp className="w-5 h-5" /> Interested
                  </button>
                  <button className="px-6 py-3 rounded-xl bg-error/10 text-error font-semibold flex items-center gap-2 hover:bg-error/20 transition-colors">
                    <ThumbsDown className="w-5 h-5" /> Not Relevant
                  </button>
                  <button
                    onClick={() => setSavedJobs(prev => isSaved ? prev.filter(id => id !== job.id) : [...prev, job.id])}
                    className={`px-4 py-3 rounded-xl border ${borderColor} transition-colors ${isSaved ? 'bg-secondary/10 text-secondary border-secondary' : `${textSecondary} hover:text-secondary`}`}
                    aria-label={isSaved ? 'Remove from saved' : 'Save for later'}
                    aria-pressed={isSaved}
                  >
                    <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-secondary' : ''}`} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Resume Builder Tab */}
      {activeTab === 'resume' && (
        <div className="space-y-6">
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary} flex items-center gap-3`}>
              <FileText className="w-7 h-7 text-secondary" /> Voice-Based Resume Builder
            </h3>

            {/* Voice Recording */}
            <div className={`p-6 rounded-2xl ${bgMuted} mb-6 text-center`}>
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-secondary/20 flex items-center justify-center">
                <Mic className="w-10 h-10 text-secondary" />
              </div>
              <h4 className={`text-xl font-bold mb-2 ${textPrimary}`}>Record My Story</h4>
              <p className={`${textSecondary} mb-4 max-w-lg mx-auto`}>
                Speak for 3 minutes about your skills, experience, and goals.
                Our AI will transcribe and structure it into a professional resume.
              </p>
              <button className="px-8 py-4 rounded-xl bg-secondary text-white font-bold text-lg hover:bg-secondary-light transition-colors flex items-center gap-3 mx-auto">
                <Mic className="w-6 h-6" /> Start Recording
              </button>
            </div>

            {/* Resume Sections */}
            <div className="space-y-4">
              {['Personal Summary', 'Work Experience', 'Education', 'Skills', 'Certifications'].map((section, i) => (
                <div key={i} className={`p-4 rounded-xl ${bgMuted} flex items-center justify-between`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <span className={`font-bold text-sm ${textPrimary}`}>{i + 1}</span>
                    </div>
                    <span className={`font-semibold ${textPrimary}`}>{section}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-lg bg-secondary/10 text-secondary font-semibold text-sm">Edit</button>
                    <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textSecondary} font-semibold text-sm flex items-center gap-1`}>
                      <Zap className="w-3 h-3" /> Improve
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <button className="px-6 py-3 rounded-xl bg-primary text-white font-semibold flex items-center gap-2">
                <Play className="w-5 h-5" /> Play Back My Resume
              </button>
              <button className={`px-6 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                <ExternalLink className="w-5 h-5" /> Export PDF
              </button>
              <button className={`px-6 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                <ExternalLink className="w-5 h-5" /> Export Word
              </button>
            </div>

            <div className={`mt-4 p-4 rounded-xl border-l-4 border-l-warning ${bgMuted}`}>
              <p className={`text-sm ${textSecondary}`}>
                <Shield className="w-4 h-4 inline mr-1 text-warning" />
                <strong>Bias Check:</strong> Our AI reviews your resume for unconscious disability signaling. You always have the final say.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Applications Tab */}
      {activeTab === 'applications' && (
        <div className="space-y-6">
          {/* Pipeline */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary}`}>Application Pipeline</h3>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {applicationStages.map((stage, i) => (
                <div key={i} className={`p-4 rounded-xl ${bgMuted} text-center`}>
                  <div className={`w-8 h-8 rounded-full ${stage.color} mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm`}>
                    {stage.count}
                  </div>
                  <p className={`text-sm font-semibold ${textPrimary}`}>{stage.label}</p>
                </div>
              ))}
            </div>

            {/* Active Applications */}
            <div className="space-y-3">
              {[
                { company: 'Infosys', role: 'Junior Developer', stage: 'Interview', date: 'Dec 20', color: 'text-accent' },
                { company: 'Wipro', role: 'Content Writer', stage: 'Under Review', date: 'Dec 18', color: 'text-warning' },
                { company: 'TCS', role: 'Support Associate', stage: 'Applied', date: 'Dec 15', color: 'text-primary' },
              ].map((app, i) => (
                <div key={i} className={`p-4 rounded-xl ${bgMuted} flex items-center justify-between gap-4 flex-wrap`}>
                  <div>
                    <p className={`font-bold ${textPrimary}`}>{app.role}</p>
                    <p className={`text-sm ${textSecondary}`}>{app.company} · Applied {app.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${app.color}`}>{app.stage}</span>
                    {app.stage === 'Interview' && (
                      <button className="px-4 py-2 rounded-lg bg-accent text-white font-semibold text-sm flex items-center gap-1">
                        Request Accommodation <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                    <button className={`px-4 py-2 rounded-lg border ${borderColor} text-error font-semibold text-sm`}>
                      Withdraw
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Career Growth Tab */}
      {activeTab === 'career' && (
        <div className="space-y-6">
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary} flex items-center gap-3`}>
              <TrendingUp className="w-7 h-7 text-accent" /> Career Growth
            </h3>

            {/* Mentorship */}
            <div className={`p-6 rounded-2xl ${bgMuted} mb-6`}>
              <h4 className={`text-xl font-bold mb-3 ${textPrimary}`}>🤝 Mentorship Program</h4>
              <p className={`${textSecondary} mb-4`}>
                Connect with senior PwD professionals who understand your journey.
                Video chat with built-in ISL interpreter available.
              </p>
              <button className="px-6 py-3 rounded-xl bg-accent text-white font-bold flex items-center gap-2 hover:bg-accent-light transition-colors">
                <Users className="w-5 h-5" /> Find a Mentor
              </button>
            </div>

            {/* Salary Benchmarking */}
            <div className={`p-6 rounded-2xl ${bgMuted} mb-6`}>
              <h4 className={`text-xl font-bold mb-3 ${textPrimary}`}>💰 Salary Benchmarking</h4>
              <p className={`${textSecondary} mb-4`}>Anonymous data by role, experience, and location — ensuring fair pay equity.</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { role: 'Junior Developer', range: '₹3.5-6 LPA', median: '₹4.8 LPA' },
                  { role: 'Content Writer', range: '₹2.5-5 LPA', median: '₹3.5 LPA' },
                  { role: 'Data Analyst', range: '₹4-8 LPA', median: '₹5.5 LPA' },
                ].map((salary, i) => (
                  <div key={i} className={`p-4 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-white'}`}>
                    <p className={`font-semibold ${textPrimary} text-sm`}>{salary.role}</p>
                    <p className="text-lg font-bold text-success">{salary.median}</p>
                    <p className={`text-xs ${textSecondary}`}>Range: {salary.range}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Suggestions */}
            <div className={`p-6 rounded-2xl border-l-4 border-l-secondary ${bgMuted}`}>
              <h4 className={`text-lg font-bold mb-3 ${textPrimary}`}>📈 Skill Development Suggestions</h4>
              <p className={`${textSecondary} mb-3`}>Jobs you're viewing frequently require these skills:</p>
              <div className="flex flex-wrap gap-2">
                {['TypeScript', 'Python', 'SQL', 'Figma', 'Data Visualization'].map(skill => (
                  <button key={skill} className="px-4 py-2 rounded-lg bg-secondary/10 text-secondary font-semibold text-sm flex items-center gap-1 hover:bg-secondary/20">
                    {skill} <ArrowRight className="w-3 h-3" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
