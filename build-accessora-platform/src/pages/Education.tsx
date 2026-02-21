import { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import {
  Search, Filter, Play, Bookmark, Star, Clock,
  Volume2, Hand, ChevronDown, Mic,
  Award, Target, TrendingUp, Users, Zap, Heart,
  AlertCircle, MessageCircle, GraduationCap, FileText
} from 'lucide-react';

const allCourses = [
  {
    id: 1, title: 'Web Development with React', instructor: 'Dr. Anil Kumar',
    duration: '12 weeks', level: 'Intermediate', rating: 4.8, students: 3420,
    isl: true, lang: 'Hindi', disability: ['visual', 'hearing', 'motor'],
    progress: 68, image: '💻', description: 'Build modern web applications with React, TypeScript, and accessibility best practices.',
    tags: ['Programming', 'Web', 'React']
  },
  {
    id: 2, title: 'Digital Marketing Fundamentals', instructor: 'Priya Sharma',
    duration: '8 weeks', level: 'Beginner', rating: 4.6, students: 5890,
    isl: true, lang: 'English', disability: ['visual', 'hearing', 'motor', 'cognitive'],
    progress: 42, image: '📱', description: 'Learn SEO, social media marketing, content creation, and analytics from scratch.',
    tags: ['Marketing', 'Digital', 'Social Media']
  },
  {
    id: 3, title: 'Data Entry & Advanced Excel', instructor: 'Rajesh Iyer',
    duration: '6 weeks', level: 'Beginner', rating: 4.9, students: 8200,
    isl: false, lang: 'Tamil', disability: ['hearing', 'motor'],
    progress: 91, image: '📊', description: 'Master spreadsheet skills, data management, pivot tables, and macros.',
    tags: ['Data', 'Excel', 'Office']
  },
  {
    id: 4, title: 'Graphic Design with Canva', instructor: 'Meera Patel',
    duration: '4 weeks', level: 'Beginner', rating: 4.7, students: 4500,
    isl: true, lang: 'Gujarati', disability: ['hearing', 'motor', 'cognitive'],
    progress: 0, image: '🎨', description: 'Create stunning graphics, presentations, and social media content.',
    tags: ['Design', 'Creative', 'Canva']
  },
  {
    id: 5, title: 'Python Programming', instructor: 'Dr. Sunita Devi',
    duration: '16 weeks', level: 'Intermediate', rating: 4.8, students: 6700,
    isl: true, lang: 'Hindi', disability: ['visual', 'hearing', 'motor'],
    progress: 15, image: '🐍', description: 'Learn Python for data science, automation, and web development.',
    tags: ['Programming', 'Python', 'Data Science']
  },
  {
    id: 6, title: 'Communication Skills', instructor: 'Arjun Menon',
    duration: '3 weeks', level: 'Beginner', rating: 4.5, students: 12000,
    isl: true, lang: 'Malayalam', disability: ['visual', 'motor', 'cognitive'],
    progress: 0, image: '🗣️', description: 'Build confidence in speaking, writing, and professional communication.',
    tags: ['Soft Skills', 'Communication', 'Professional']
  },
];

const languages = ['All', 'English', 'Hindi', 'Tamil', 'Telugu', 'Marathi', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia'];
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Education() {
  const { settings } = useAccessibility();
  const isDark = settings.darkMode;
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';
  const bgMuted = isDark ? 'bg-gray-800' : 'bg-gray-50';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [islOnly, setIslOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [savedCourses, setSavedCourses] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<'discover' | 'mypath' | 'assessments'>('discover');

  const filteredCourses = allCourses.filter(course => {
    const matchSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchLang = selectedLang === 'All' || course.lang === selectedLang;
    const matchLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchIsl = !islOnly || course.isl;
    return matchSearch && matchLang && matchLevel && matchIsl;
  });

  const myCourses = allCourses.filter(c => c.progress > 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-light p-8 text-white">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h1 className="text-3xl font-bold mb-2 relative z-10">Smart Education Hub</h1>
        <p className="text-lg opacity-90 max-w-2xl relative z-10" style={{ lineHeight: '1.8' }}>
          AI-powered courses with ISL support in 12+ languages. Learn at your pace, your way.
        </p>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Education sections">
        {[
          { id: 'discover' as const, label: 'Discover Courses', icon: Search },
          { id: 'mypath' as const, label: 'My Learning Path', icon: Target },
          { id: 'assessments' as const, label: 'Assessments & Certificates', icon: Award },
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
                  ? 'bg-primary text-white'
                  : `${bgCard} ${textPrimary} border ${borderColor} hover:border-primary`
              }`}
            >
              <Icon className="w-5 h-5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Discover Tab */}
      {activeTab === 'discover' && (
        <div className="space-y-6">
          {/* Search & Filters */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-5`}>
            <div className="flex gap-3 mb-4 flex-wrap">
              <div className={`flex-1 min-w-[280px] flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${borderColor} focus-within:border-primary transition-colors ${bgMuted}`}>
                <Search className={`w-5 h-5 ${textSecondary} shrink-0`} />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search courses, skills, topics..."
                  className={`flex-1 bg-transparent outline-none text-lg ${textPrimary}`}
                  aria-label="Search courses"
                />
                <button className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors" aria-label="Search by voice">
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-5 py-3 rounded-xl border-2 ${borderColor} ${textPrimary} font-semibold flex items-center gap-2 hover:border-primary transition-colors`}
                aria-expanded={showFilters}
                aria-controls="filter-panel"
              >
                <Filter className="w-5 h-5" /> Filters
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {showFilters && (
              <div id="filter-panel" className={`p-5 rounded-xl ${bgMuted} space-y-5`} role="region" aria-label="Course filters">
                {/* ISL Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Hand className="w-5 h-5 text-accent" />
                    <span className={`font-semibold ${textPrimary}`}>ISL Video Available Only</span>
                  </div>
                  <button
                    onClick={() => setIslOnly(!islOnly)}
                    className={`w-14 h-8 rounded-full transition-colors relative ${islOnly ? 'bg-accent' : isDark ? 'bg-gray-600' : 'bg-gray-300'}`}
                    role="switch"
                    aria-checked={islOnly}
                    aria-label="Show only courses with ISL video support"
                  >
                    <span className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-transform shadow ${islOnly ? 'translate-x-7' : 'translate-x-1'}`} />
                  </button>
                </div>

                {/* Language */}
                <div>
                  <p className={`font-semibold mb-3 ${textPrimary}`}>Language</p>
                  <div className="flex flex-wrap gap-2">
                    {languages.map(lang => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLang(lang)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          selectedLang === lang
                            ? 'bg-primary text-white'
                            : `${isDark ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-700'} hover:bg-primary/10`
                        }`}
                        aria-pressed={selectedLang === lang}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Level */}
                <div>
                  <p className={`font-semibold mb-3 ${textPrimary}`}>Skill Level</p>
                  <div className="flex flex-wrap gap-2">
                    {levels.map(level => (
                      <button
                        key={level}
                        onClick={() => setSelectedLevel(level)}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          selectedLevel === level
                            ? 'bg-primary text-white'
                            : `${isDark ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-700'} hover:bg-primary/10`
                        }`}
                        aria-pressed={selectedLevel === level}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { setSelectedLang('All'); setSelectedLevel('All'); setIslOnly(false); setSearchQuery(''); }}
                  className={`text-sm font-semibold ${textSecondary} hover:text-primary`}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* AI Recommendation */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-5 border-l-4 border-l-accent`}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className={`font-bold text-lg ${textPrimary}`}>AI Recommendation</h3>
                <p className={`${textSecondary} mb-3`}>
                  Based on your profile and career goals, we recommend "Python Programming" to bridge your data analysis skill gap.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 rounded-lg bg-accent text-white font-semibold text-sm">Start This Course</button>
                  <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textPrimary} font-semibold text-sm`}>Why This Course?</button>
                </div>
              </div>
            </div>
          </div>

          {/* Course Grid */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredCourses.map(course => {
              const isSaved = savedCourses.includes(course.id);
              return (
                <article
                  key={course.id}
                  className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden card-hover`}
                  aria-label={`Course: ${course.title}`}
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-4xl" role="img" aria-label={course.title}>{course.image}</div>
                      <div className="flex gap-2">
                        {course.isl && (
                          <span className="px-2 py-1 rounded-lg bg-accent/20 text-accent text-xs font-bold flex items-center gap-1" aria-label="ISL video available">
                            <Hand className="w-3 h-3" /> ISL
                          </span>
                        )}
                        <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                          course.level === 'Beginner' ? 'bg-success/20 text-success' :
                          course.level === 'Intermediate' ? 'bg-warning/20 text-warning' :
                          'bg-error/20 text-error'
                        }`}>
                          {course.level}
                        </span>
                      </div>
                    </div>

                    <h4 className={`text-lg font-bold mb-1 ${textPrimary}`}>{course.title}</h4>
                    <p className={`text-sm ${textSecondary} mb-3`}>{course.description}</p>

                    <div className={`flex items-center gap-4 text-sm ${textSecondary} mb-3`}>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.students.toLocaleString()}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-warning fill-warning" /> {course.rating}</span>
                    </div>

                    <p className={`text-sm ${textSecondary} mb-1`}>
                      By {course.instructor} · {course.lang}
                    </p>

                    {course.progress > 0 && (
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-semibold ${textSecondary}`}>Progress</span>
                          <span className={`text-xs font-bold ${textPrimary}`}>{course.progress}%</span>
                        </div>
                        <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                          <div className="h-2 rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${course.progress}%` }} />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className={`p-4 border-t ${borderColor} flex gap-2 flex-wrap`}>
                    <button className="flex-1 px-4 py-3 rounded-xl bg-primary text-white font-semibold flex items-center justify-center gap-2 hover:bg-primary-light transition-colors">
                      <Play className="w-4 h-4" /> {course.progress > 0 ? 'Continue' : 'Start Learning'}
                    </button>
                    {course.isl && (
                      <button className="px-4 py-3 rounded-xl bg-accent/10 text-accent font-semibold flex items-center gap-2 hover:bg-accent/20 transition-colors" aria-label={`Preview ${course.title} in ISL`}>
                        <Hand className="w-4 h-4" /> ISL
                      </button>
                    )}
                    <button
                      onClick={() => setSavedCourses(prev => isSaved ? prev.filter(id => id !== course.id) : [...prev, course.id])}
                      className={`px-3 py-3 rounded-xl border ${borderColor} transition-colors ${isSaved ? 'bg-primary/10 text-primary border-primary' : `${textSecondary} hover:text-primary`}`}
                      aria-label={isSaved ? `Remove ${course.title} from path` : `Add ${course.title} to path`}
                      aria-pressed={isSaved}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-primary' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className={`text-center py-16 ${bgCard} rounded-2xl border ${borderColor}`}>
              <Search className={`w-12 h-12 mx-auto mb-4 ${textSecondary}`} />
              <p className={`text-xl font-semibold ${textPrimary} mb-2`}>No courses found</p>
              <p className={textSecondary}>Try adjusting your filters or search terms.</p>
              <button
                onClick={() => { setSelectedLang('All'); setSelectedLevel('All'); setIslOnly(false); setSearchQuery(''); }}
                className="mt-4 px-6 py-3 rounded-xl bg-primary text-white font-semibold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* My Learning Path Tab */}
      {activeTab === 'mypath' && (
        <div className="space-y-6">
          {/* Progress Overview */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary} flex items-center gap-3`}>
              <Target className="w-7 h-7 text-primary" /> My Learning Journey
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div className={`p-4 rounded-xl ${bgMuted} text-center`}>
                <p className={`text-3xl font-bold ${textPrimary}`}>{myCourses.length}</p>
                <p className={`text-sm ${textSecondary}`}>Active Courses</p>
              </div>
              <div className={`p-4 rounded-xl ${bgMuted} text-center`}>
                <p className="text-3xl font-bold text-success">1</p>
                <p className={`text-sm ${textSecondary}`}>Near Completion</p>
              </div>
              <div className={`p-4 rounded-xl ${bgMuted} text-center`}>
                <p className="text-3xl font-bold text-accent">24h</p>
                <p className={`text-sm ${textSecondary}`}>Total Learning Time</p>
              </div>
            </div>

            {myCourses.map(course => (
              <div key={course.id} className={`p-4 rounded-xl ${bgMuted} mb-3 flex items-center gap-4`}>
                <div className="text-3xl">{course.image}</div>
                <div className="flex-1">
                  <p className={`font-bold ${textPrimary}`}>{course.title}</p>
                  <p className={`text-sm ${textSecondary}`}>{course.instructor} · {course.lang}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className={`flex-1 h-2 rounded-full max-w-xs ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${course.progress}%` }} />
                    </div>
                    <span className={`text-sm font-bold ${textPrimary}`}>{course.progress}%</span>
                  </div>
                </div>
                <button className="px-5 py-3 rounded-xl bg-primary text-white font-semibold flex items-center gap-2">
                  <Play className="w-4 h-4" /> Continue
                </button>
              </div>
            ))}
          </div>

          {/* Skill Gap Analysis */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-xl font-bold mb-4 ${textPrimary} flex items-center gap-3`}>
              <TrendingUp className="w-6 h-6 text-accent" /> Skill Gap Analysis
            </h3>
            <p className={`${textSecondary} mb-4`}>Upload your resume and set a career goal. Our AI will analyze gaps and create a custom curriculum.</p>
            <div className={`p-6 rounded-xl border-2 border-dashed ${borderColor} text-center mb-4`}>
              <FileText className={`w-10 h-10 mx-auto mb-3 ${textSecondary}`} />
              <p className={`font-semibold ${textPrimary} mb-2`}>Upload Resume / CV</p>
              <p className={`text-sm ${textSecondary} mb-3`}>PDF, Word, or plain text. Voice dictation also available.</p>
              <div className="flex justify-center gap-3">
                <button className="px-5 py-3 rounded-xl bg-primary text-white font-semibold">Upload File</button>
                <button className={`px-5 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                  <Mic className="w-4 h-4" /> Voice Dictation
                </button>
              </div>
            </div>
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-lg">
              <Zap className="w-5 h-5 inline mr-2" /> Generate My Learning Roadmap
            </button>
          </div>

          {/* Help Section */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6 border-l-4 border-l-warning`}>
            <h3 className={`text-xl font-bold mb-3 ${textPrimary}`}>Need Help?</h3>
            <p className={`${textSecondary} mb-4`}>Our support team and mentor network are here for you.</p>
            <div className="flex flex-wrap gap-3">
              <button className="px-5 py-3 rounded-xl bg-warning text-white font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5" /> I'm Struggling — Help Me
              </button>
              <button className={`px-5 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                <MessageCircle className="w-5 h-5" /> Adjust Difficulty
              </button>
            </div>
            <p className={`text-sm mt-3 ${textSecondary}`}>
              <Heart className="w-4 h-4 inline mr-1 text-error" /> A human mentor will connect with you within 2 hours.
            </p>
          </div>
        </div>
      )}

      {/* Assessments Tab */}
      {activeTab === 'assessments' && (
        <div className="space-y-6">
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary} flex items-center gap-3`}>
              <GraduationCap className="w-7 h-7 text-primary" /> Assessments & Certification
            </h3>

            {/* Accessible Quiz Features */}
            <div className={`p-5 rounded-xl ${bgMuted} mb-6`}>
              <h4 className={`font-bold mb-3 ${textPrimary}`}>Our Assessments Are Fully Accessible</h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { icon: Volume2, text: 'Screen reader optimized with ARIA live regions' },
                  { icon: Clock, text: 'Extended time: 1.5x or 2x standard' },
                  { icon: Hand, text: 'ISL video question format available' },
                  { icon: FileText, text: 'Large print PDF alternative' },
                ].map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-accent shrink-0" />
                      <span className={`text-sm ${textSecondary}`}>{feature.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Available Assessments */}
            <h4 className={`font-bold mb-4 ${textPrimary}`}>Ready for Assessment</h4>
            <div className="space-y-3 mb-6">
              {[
                { course: 'Data Entry & Advanced Excel', status: 'ready', score: null },
                { course: 'Digital Marketing Fundamentals', status: 'in-progress', score: null },
              ].map((assessment, i) => (
                <div key={i} className={`p-4 rounded-xl ${bgMuted} flex items-center justify-between gap-4`}>
                  <div>
                    <p className={`font-semibold ${textPrimary}`}>{assessment.course}</p>
                    <p className={`text-sm ${textSecondary}`}>
                      {assessment.status === 'ready' ? '✅ Course complete — ready for final assessment' : '📖 Complete remaining modules first'}
                    </p>
                  </div>
                  <button
                    className={`px-5 py-3 rounded-xl font-semibold shrink-0 ${
                      assessment.status === 'ready'
                        ? 'bg-success text-white hover:bg-success/90'
                        : `border ${borderColor} ${textSecondary}`
                    } transition-colors`}
                    disabled={assessment.status !== 'ready'}
                    aria-disabled={assessment.status !== 'ready'}
                  >
                    {assessment.status === 'ready' ? 'Take Assessment' : 'Not Ready'}
                  </button>
                </div>
              ))}
            </div>

            {/* Certificates */}
            <h4 className={`font-bold mb-4 ${textPrimary}`}>My Certificates</h4>
            <div className={`p-6 rounded-xl ${bgMuted} text-center`}>
              <Award className={`w-12 h-12 mx-auto mb-3 ${textSecondary}`} />
              <p className={`font-semibold ${textPrimary} mb-2`}>Complete a course assessment to earn certificates</p>
              <p className={`text-sm ${textSecondary}`}>
                Digital + print-ready, with QR code linking to verified credentials
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
