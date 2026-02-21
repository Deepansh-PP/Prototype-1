import { useAccessibility } from '../contexts/AccessibilityContext';
import {
  BookOpen, Briefcase, MapPin, TrendingUp, Users, Award,
  ArrowRight, Bell, Star, Clock, Target, Zap, Heart,
  GraduationCap, Navigation, ChevronRight, Shield
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { settings } = useAccessibility();
  const isDark = settings.darkMode;
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';

  const stats = [
    { label: 'Active Learners', value: '2.4M', change: '+18%', icon: GraduationCap, color: 'from-primary to-primary-light' },
    { label: 'Jobs Matched', value: '847K', change: '+24%', icon: Briefcase, color: 'from-secondary to-secondary-light' },
    { label: 'Routes Planned', value: '1.2M', change: '+31%', icon: Navigation, color: 'from-accent to-accent-light' },
    { label: 'Lives Impacted', value: '4.1M', change: '+22%', icon: Heart, color: 'from-error to-pink-400' },
  ];

  const notifications = [
    { type: 'education', text: 'New ISL-supported course: "Data Science Fundamentals" is now available', time: '2h ago', icon: BookOpen },
    { type: 'job', text: 'TCS matched your profile — 92% compatibility score', time: '4h ago', icon: Briefcase },
    { type: 'travel', text: 'Lift at Rajiv Chowk Metro is now operational', time: '6h ago', icon: MapPin },
    { type: 'scheme', text: 'You may be eligible for NHFDC Skill Development Grant', time: '1d ago', icon: Shield },
  ];

  const courses = [
    { title: 'Web Development with React', progress: 68, isl: true, lang: 'Hindi', level: 'Intermediate' },
    { title: 'Digital Marketing Basics', progress: 42, isl: true, lang: 'English', level: 'Beginner' },
    { title: 'Data Entry & Excel', progress: 91, isl: false, lang: 'Tamil', level: 'Beginner' },
  ];

  const jobMatches = [
    { company: 'Infosys', role: 'Junior Developer', match: 94, accessibility: 5, remote: true },
    { company: 'Wipro', role: 'Content Writer', match: 88, accessibility: 4, remote: true },
    { company: 'HDFC Bank', role: 'Data Analyst', match: 82, accessibility: 4, remote: false },
  ];

  const schemes = [
    { name: 'PMGDISHA Digital Literacy', status: 'Eligible', action: 'Apply Now' },
    { name: 'NHFDC Skill Development', status: 'Eligible', action: 'Apply Now' },
    { name: 'State Disability Pension', status: 'Check Eligibility', action: 'Check' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-light to-accent p-8 md:p-12 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Welcome back, Priya! 👋
          </h1>
          <p className="text-xl opacity-90 mb-6 max-w-2xl" style={{ lineHeight: '1.8' }}>
            Your accessibility profile is optimized. Continue your learning journey,
            explore new opportunities, or plan an accessible route.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('education')}
              className="px-6 py-3 rounded-xl bg-white text-primary font-bold text-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
              aria-label="Continue learning in the Education Hub"
            >
              <BookOpen className="w-5 h-5" /> Continue Learning
            </button>
            <button
              onClick={() => onNavigate('jobs')}
              className="px-6 py-3 rounded-xl bg-white/20 text-white font-bold text-lg hover:bg-white/30 transition-colors flex items-center gap-2 backdrop-blur-sm"
              aria-label="View job matches"
            >
              <Briefcase className="w-5 h-5" /> View Job Matches
            </button>
            <button
              onClick={() => onNavigate('travel')}
              className="px-6 py-3 rounded-xl bg-white/20 text-white font-bold text-lg hover:bg-white/30 transition-colors flex items-center gap-2 backdrop-blur-sm"
              aria-label="Plan an accessible route"
            >
              <MapPin className="w-5 h-5" /> Plan Route
            </button>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section aria-label="Platform impact statistics">
        <h2 className={`text-2xl font-bold mb-5 ${textPrimary}`}>Platform Impact</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className={`${bgCard} rounded-2xl p-5 border ${borderColor} card-hover`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className={`text-2xl font-bold ${textPrimary}`}>{stat.value}</p>
                <p className={`text-sm ${textSecondary}`}>{stat.label}</p>
                <p className="text-sm text-success font-semibold flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> {stat.change} this month
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Three Pillars Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Education Pillar */}
        <section className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden`} aria-label="Education Hub Summary">
          <div className="p-5 border-b border-primary/20 bg-gradient-to-r from-primary/10 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${textPrimary}`}>Education Hub</h3>
              </div>
              <button
                onClick={() => onNavigate('education')}
                className="text-primary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                aria-label="View all courses in Education Hub"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-primary" />
              <span className={`font-semibold ${textPrimary}`}>My Learning Journey</span>
            </div>
            {courses.map((course, i) => (
              <div key={i} className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-2">
                  <p className={`font-medium text-sm ${textPrimary}`}>{course.title}</p>
                  {course.isl && (
                    <span className="px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs font-bold">ISL</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className={`flex-1 h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className={`text-sm font-bold ${textPrimary}`}>{course.progress}%</span>
                </div>
              </div>
            ))}
            <button
              onClick={() => onNavigate('education')}
              className="w-full py-3 rounded-xl border-2 border-dashed border-primary/30 text-primary font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" /> Generate My Learning Roadmap
            </button>
          </div>
        </section>

        {/* Jobs Pillar */}
        <section className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden`} aria-label="Job Portal Summary">
          <div className="p-5 border-b border-secondary/20 bg-gradient-to-r from-secondary/10 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${textPrimary}`}>Job Portal</h3>
              </div>
              <button
                onClick={() => onNavigate('jobs')}
                className="text-secondary font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                aria-label="View all job matches"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-secondary" />
              <span className={`font-semibold ${textPrimary}`}>Top Matches for You</span>
            </div>
            {jobMatches.map((job, i) => (
              <div key={i} className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <p className={`font-medium text-sm ${textPrimary}`}>{job.role}</p>
                    <p className={`text-sm ${textSecondary}`}>{job.company}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-success/20 text-success text-sm font-bold">
                    {job.match}%
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex">
                    {Array.from({ length: job.accessibility }).map((_, si) => (
                      <Star key={si} className="w-3 h-3 text-warning fill-warning" />
                    ))}
                  </div>
                  <span className={`text-xs ${textSecondary}`}>Accessibility</span>
                  {job.remote && <span className="ml-auto px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-bold">Remote</span>}
                </div>
              </div>
            ))}
            <button
              onClick={() => onNavigate('jobs')}
              className="w-full py-3 rounded-xl border-2 border-dashed border-secondary/30 text-secondary font-semibold hover:bg-secondary/5 transition-colors flex items-center justify-center gap-2"
            >
              <Users className="w-5 h-5" /> Find a Mentor
            </button>
          </div>
        </section>

        {/* Transport Pillar */}
        <section className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden`} aria-label="Transport Navigator Summary">
          <div className="p-5 border-b border-accent/20 bg-gradient-to-r from-accent/10 to-transparent">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${textPrimary}`}>Transport</h3>
              </div>
              <button
                onClick={() => onNavigate('travel')}
                className="text-accent font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                aria-label="Open Transport Navigator"
              >
                View All <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <button
              onClick={() => onNavigate('travel')}
              className={`w-full p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} text-left hover:shadow-md transition-shadow`}
            >
              <div className="flex items-center gap-3 mb-3">
                <Navigation className="w-5 h-5 text-accent" />
                <span className={`font-semibold ${textPrimary}`}>Quick Route</span>
              </div>
              <div className={`flex items-center gap-2 text-sm ${textSecondary}`}>
                <span>🏠 Home</span>
                <ArrowRight className="w-4 h-4" />
                <span>🏢 Office</span>
              </div>
              <p className={`text-xs mt-2 ${textSecondary}`}>
                ♿ Most accessible: Metro + Auto — 45 min
              </p>
            </button>

            <div className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <p className={`font-medium text-sm mb-2 ${textPrimary}`}>Nearby Infrastructure</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-success" />
                  <span className={`text-sm ${textSecondary}`}>Rajiv Chowk Lift — Working</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-error" />
                  <span className={`text-sm ${textSecondary}`}>AIIMS Escalator — Out of Order</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-success" />
                  <span className={`text-sm ${textSecondary}`}>Kashmere Gate Ramp — Working</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('travel')}
              className="w-full py-3 rounded-xl border-2 border-dashed border-accent/30 text-accent font-semibold hover:bg-accent/5 transition-colors flex items-center justify-center gap-2"
            >
              <MapPin className="w-5 h-5" /> Plan Accessible Route
            </button>
          </div>
        </section>
      </div>

      {/* Notifications & Schemes */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <section className={`${bgCard} rounded-2xl border ${borderColor} p-5`} aria-label="Recent notifications">
          <div className="flex items-center justify-between mb-5">
            <h3 className={`text-xl font-bold ${textPrimary} flex items-center gap-2`}>
              <Bell className="w-5 h-5" /> Notifications
            </h3>
            <button className="text-primary font-semibold text-sm">Mark all read</button>
          </div>
          <div className="space-y-3">
            {notifications.map((notif, i) => {
              const Icon = notif.icon;
              return (
                <div key={i} className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} flex gap-3`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    notif.type === 'education' ? 'bg-primary/20 text-primary' :
                    notif.type === 'job' ? 'bg-secondary/20 text-secondary' :
                    notif.type === 'travel' ? 'bg-accent/20 text-accent' :
                    'bg-success/20 text-success'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${textPrimary}`}>{notif.text}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs ${textSecondary}`}>
                        <Clock className="w-3 h-3 inline mr-1" />{notif.time}
                      </span>
                      <button className="text-xs text-primary font-semibold">Read Aloud</button>
                      <button className="text-xs text-accent font-semibold">View in ISL</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Government Schemes */}
        <section className={`${bgCard} rounded-2xl border ${borderColor} p-5`} aria-label="Government scheme eligibility">
          <div className="flex items-center justify-between mb-5">
            <h3 className={`text-xl font-bold ${textPrimary} flex items-center gap-2`}>
              <Award className="w-5 h-5" /> Government Schemes
            </h3>
            <button className="text-primary font-semibold text-sm">View All</button>
          </div>
          <div className="space-y-3">
            {schemes.map((scheme, i) => (
              <div key={i} className={`p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} flex items-center justify-between gap-3`}>
                <div>
                  <p className={`font-medium ${textPrimary}`}>{scheme.name}</p>
                  <p className={`text-sm ${scheme.status === 'Eligible' ? 'text-success' : textSecondary} font-semibold`}>
                    {scheme.status === 'Eligible' ? '✓ ' : ''}{scheme.status}
                  </p>
                </div>
                <button className={`px-4 py-2 rounded-xl text-sm font-bold shrink-0 ${
                  scheme.status === 'Eligible'
                    ? 'bg-success text-white hover:bg-success/90'
                    : `border ${borderColor} ${textPrimary} hover:border-primary`
                } transition-colors`}>
                  {scheme.action}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
            <p className={`font-semibold ${textPrimary} mb-2`}>💡 Did you know?</p>
            <p className={`text-sm ${textSecondary}`}>
              Based on your profile, you may qualify for 3 additional schemes.
              Our AI has pre-filled the application forms for you.
            </p>
            <button className="mt-3 px-4 py-2 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-primary-light transition-colors">
              View Eligible Schemes
            </button>
          </div>
        </section>
      </div>

      {/* Premium CTA */}
      <section className={`${bgCard} rounded-2xl border ${borderColor} p-8 text-center`} aria-label="Premium subscription">
        <div className="max-w-2xl mx-auto">
          <span className="px-4 py-1 rounded-full bg-secondary/20 text-secondary font-bold text-sm mb-4 inline-block">
            PREMIUM
          </span>
          <h3 className={`text-2xl font-bold mb-3 ${textPrimary}`}>
            Unlock Your Full Potential
          </h3>
          <p className={`text-lg mb-6 ${textSecondary}`}>
            Unlimited job applications, offline courses, priority AI matching, and advanced transport alerts.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-secondary to-secondary-light text-white font-bold text-lg hover:shadow-lg transition-shadow">
              Start Free Trial — 7 Days Free
            </button>
            <button className={`px-8 py-4 rounded-xl border-2 ${borderColor} ${textPrimary} font-bold text-lg hover:border-secondary transition-colors`}>
              ₹99/month or ₹999/year
            </button>
          </div>
          <p className={`text-sm mt-3 ${textSecondary}`}>No payment info required for trial. Cancel anytime.</p>
        </div>
      </section>

      {/* Community */}
      <section className={`${bgCard} rounded-2xl border ${borderColor} p-5`} aria-label="Community features">
        <h3 className={`text-xl font-bold mb-5 ${textPrimary}`}>Community</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Education Tips', members: '12.4K', posts: '2.8K', color: 'bg-primary' },
            { title: 'Job Experiences', members: '8.9K', posts: '1.5K', color: 'bg-secondary' },
            { title: 'Travel Hacks', members: '6.2K', posts: '980', color: 'bg-accent' },
            { title: 'Advocacy', members: '15.1K', posts: '3.2K', color: 'bg-error' },
          ].map((forum, i) => (
            <button
              key={i}
              className={`p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} text-left hover:shadow-md transition-shadow`}
            >
              <div className={`w-3 h-3 rounded-full ${forum.color} mb-3`} />
              <p className={`font-semibold ${textPrimary}`}>{forum.title}</p>
              <p className={`text-sm ${textSecondary}`}>{forum.members} members · {forum.posts} posts</p>
            </button>
          ))}
        </div>
        <div className="flex gap-4 mt-5 flex-wrap">
          <button className="px-6 py-3 rounded-xl bg-primary text-white font-semibold flex items-center gap-2">
            Start Discussion
          </button>
          <button className={`px-6 py-3 rounded-xl border-2 ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
            Join Live Room
          </button>
        </div>
      </section>

      {/* Report Accessibility Issue */}
      <div className="text-center pb-4">
        <button className={`px-6 py-3 rounded-xl border-2 border-dashed ${borderColor} ${textSecondary} font-semibold hover:border-primary hover:text-primary transition-colors`}>
          🐛 Report Accessibility Issue
        </button>
      </div>
    </div>
  );
}
