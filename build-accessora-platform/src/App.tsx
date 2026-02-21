import { useState, useEffect, useCallback } from 'react';
import { AccessibilityProvider, useAccessibility } from './contexts/AccessibilityContext';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Education from './pages/Education';
import Jobs from './pages/Jobs';
import Travel from './pages/Travel';
import {
  BookOpen, Briefcase, MapPin, User, HelpCircle,
  AlertTriangle, Settings, Sun, Moon, Globe,
  Accessibility, Minus, Plus, Eye, Volume2,
  Subtitles, Zap, X, ChevronUp, Phone,
  Home, MessageCircle, Bug
} from 'lucide-react';

type Page = 'dashboard' | 'education' | 'jobs' | 'travel' | 'help';

const languages = [
  'English', 'हिन्दी', 'தமிழ்', 'తెలుగు', 'मराठी', 'বাংলা',
  'ગુજરાતી', 'ಕನ್ನಡ', 'മലയാളം', 'ਪੰਜਾਬੀ', 'ଓଡ଼ିଆ', 'اردو'
];

function AppContent() {
  const { settings, updateSetting, increaseFontSize, decreaseFontSize, resetSettings } = useAccessibility();
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('accessora-onboarded');
  });
  const [showAccessibilityWidget, setShowAccessibilityWidget] = useState(false);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showSosConfirm, setShowSosConfirm] = useState(false);
  const [showHelpPanel, setShowHelpPanel] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);

  const isDark = settings.darkMode;
  const bgMain = isDark ? 'bg-surface-dark' : 'bg-surface';
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey) {
        switch (e.key) {
          case '1': e.preventDefault(); setCurrentPage('education'); break;
          case '2': e.preventDefault(); setCurrentPage('jobs'); break;
          case '3': e.preventDefault(); setCurrentPage('travel'); break;
          case 'e': e.preventDefault(); setShowSosConfirm(true); break;
          case 'h': e.preventDefault(); setShowHelpPanel(true); break;
          case 's': e.preventDefault(); setShowAccessibilityWidget(p => !p); break;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOnboardingComplete = useCallback(() => {
    localStorage.setItem('accessora-onboarded', 'true');
    setShowOnboarding(false);
  }, []);

  const handleNavigate = useCallback((page: string) => {
    setCurrentPage(page as Page);
    setShowMobileNav(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const navItems = [
    { id: 'dashboard' as const, label: 'Home', icon: Home, shortcut: '' },
    { id: 'education' as const, label: 'Education', icon: BookOpen, shortcut: 'Alt+1' },
    { id: 'jobs' as const, label: 'Jobs', icon: Briefcase, shortcut: 'Alt+2' },
    { id: 'travel' as const, label: 'Travel', icon: MapPin, shortcut: 'Alt+3' },
  ];

  return (
    <div className={`min-h-screen ${bgMain} transition-colors`}>
      {/* Header */}
      <header className={`sticky top-0 z-40 ${bgCard} border-b ${borderColor} shadow-sm`} role="banner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo */}
            <button
              onClick={() => handleNavigate('dashboard')}
              className="flex items-center gap-2 shrink-0"
              aria-label="Accessora - go to dashboard"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Accessibility className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className={`text-xl font-bold ${textPrimary}`}>Accessora</span>
                <span className={`text-xs block ${textSecondary} -mt-1`}>Equal Access</span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                      isActive
                        ? item.id === 'education' ? 'bg-primary text-white' :
                          item.id === 'jobs' ? 'bg-secondary text-white' :
                          item.id === 'travel' ? 'bg-accent text-white' :
                          'bg-primary text-white'
                        : `${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'}`
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    title={item.shortcut ? `${item.label} (${item.shortcut})` : item.label}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setShowLangDropdown(!showLangDropdown)}
                  className={`p-2 rounded-xl ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
                  aria-label="Change language"
                  aria-expanded={showLangDropdown}
                >
                  <Globe className="w-5 h-5" />
                </button>
                {showLangDropdown && (
                  <>
                    <div className="fixed inset-0 z-50" onClick={() => setShowLangDropdown(false)} />
                    <div className={`absolute right-0 top-full mt-2 w-48 ${bgCard} rounded-xl border ${borderColor} shadow-xl z-50 py-2 max-h-80 overflow-y-auto`}>
                      {languages.map(lang => (
                        <button
                          key={lang}
                          onClick={() => { updateSetting('language', lang); setShowLangDropdown(false); }}
                          className={`w-full text-left px-4 py-2 font-medium transition-colors ${
                            settings.language === lang ? 'bg-primary/10 text-primary' : `${textPrimary} ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'}`
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Dark Mode */}
              <button
                onClick={() => updateSetting('darkMode', !settings.darkMode)}
                className={`p-2 rounded-xl ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
                aria-label={settings.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {settings.darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Accessibility Settings */}
              <button
                onClick={() => setShowAccessibilityWidget(!showAccessibilityWidget)}
                className={`p-2 rounded-xl ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
                aria-label="Accessibility settings"
                title="Accessibility Settings (Alt+S)"
              >
                <Settings className="w-5 h-5" />
              </button>

              {/* Help */}
              <button
                onClick={() => setShowHelpPanel(!showHelpPanel)}
                className={`hidden sm:flex p-2 rounded-xl ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'} transition-colors`}
                aria-label="Help and support"
                title="Help (Alt+H)"
              >
                <HelpCircle className="w-5 h-5" />
              </button>

              {/* Profile */}
              <button
                className={`p-2 rounded-xl ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'} transition-colors hidden sm:flex`}
                aria-label="My profile"
              >
                <User className="w-5 h-5" />
              </button>

              {/* SOS Button */}
              <button
                onClick={() => setShowSosConfirm(true)}
                className="relative p-2 rounded-xl bg-error text-white hover:bg-error/90 transition-colors shadow-md"
                aria-label="Emergency SOS"
                title="Emergency SOS (Alt+E)"
              >
                <AlertTriangle className="w-5 h-5" />
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setShowMobileNav(!showMobileNav)}
                className={`md:hidden p-2 rounded-xl ${textSecondary}`}
                aria-label="Toggle navigation menu"
                aria-expanded={showMobileNav}
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  {showMobileNav ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {showMobileNav && (
            <nav className={`md:hidden pb-4 border-t ${borderColor} pt-3`} role="navigation" aria-label="Mobile navigation">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map(item => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigate(item.id)}
                      className={`px-4 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                        isActive
                          ? 'bg-primary text-white'
                          : `${isDark ? 'bg-gray-800' : 'bg-gray-100'} ${textPrimary}`
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon className="w-5 h-5" /> {item.label}
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 py-6" role="main">
        {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
        {currentPage === 'education' && <Education />}
        {currentPage === 'jobs' && <Jobs />}
        {currentPage === 'travel' && <Travel />}
        {currentPage === 'help' && (
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-8 text-center`}>
            <HelpCircle className={`w-16 h-16 mx-auto mb-4 ${textSecondary}`} />
            <h2 className={`text-3xl font-bold mb-4 ${textPrimary}`}>Help & Support</h2>
            <p className={`text-lg ${textSecondary} mb-6`}>Our support team is available 24/7 to assist you.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="px-6 py-3 rounded-xl bg-primary text-white font-semibold flex items-center gap-2">
                <Phone className="w-5 h-5" /> Call Support
              </button>
              <button className="px-6 py-3 rounded-xl bg-accent text-white font-semibold flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> Live Chat
              </button>
              <button className={`px-6 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                <Bug className="w-5 h-5" /> Report Issue
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`${bgCard} border-t ${borderColor} mt-8`} role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Accessibility className="w-5 h-5 text-white" />
                </div>
                <span className={`text-lg font-bold ${textPrimary}`}>Accessora</span>
              </div>
              <p className={`text-sm ${textSecondary}`} style={{ lineHeight: '1.8' }}>
                India's first AI-powered inclusive ecosystem for persons with disabilities.
                One Platform. Equal Access. Unlimited Potential.
              </p>
            </div>
            <div>
              <h4 className={`font-bold mb-3 ${textPrimary}`}>Platform</h4>
              <ul className="space-y-2">
                {['Education Hub', 'Job Portal', 'Transport Navigator', 'Community'].map(item => (
                  <li key={item}>
                    <button className={`text-sm ${textSecondary} hover:text-primary transition-colors`}>{item}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-bold mb-3 ${textPrimary}`}>Accessibility</h4>
              <ul className="space-y-2">
                {['WCAG 2.1 AAA', 'ISL Support', 'Screen Readers', 'Keyboard Navigation'].map(item => (
                  <li key={item}>
                    <button className={`text-sm ${textSecondary} hover:text-primary transition-colors`}>{item}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-bold mb-3 ${textPrimary}`}>Legal & Privacy</h4>
              <ul className="space-y-2">
                {['Privacy Policy', 'Terms of Service', 'Data Protection (DPDP)', 'Cookie Settings'].map(item => (
                  <li key={item}>
                    <button className={`text-sm ${textSecondary} hover:text-primary transition-colors`}>{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={`pt-6 border-t ${borderColor} flex flex-wrap items-center justify-between gap-4`}>
            <p className={`text-sm ${textSecondary}`}>© 2024 Accessora. Built with accessibility at its core.</p>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-bold">WCAG 2.1 AAA</span>
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold">DPDP Compliant</span>
              <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold">99.9% Uptime</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Accessibility Widget */}
      {showAccessibilityWidget && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setShowAccessibilityWidget(false)} />
          <div
            className={`fixed right-4 top-20 z-50 w-80 sm:w-96 ${bgCard} rounded-2xl border ${borderColor} shadow-2xl max-h-[80vh] overflow-y-auto`}
            role="dialog"
            aria-label="Accessibility Settings"
          >
            <div className={`p-4 border-b ${borderColor} flex items-center justify-between sticky top-0 ${bgCard} rounded-t-2xl`}>
              <h3 className={`text-lg font-bold ${textPrimary} flex items-center gap-2`}>
                <Accessibility className="w-5 h-5 text-primary" /> Accessibility Settings
              </h3>
              <button
                onClick={() => setShowAccessibilityWidget(false)}
                className={`p-2 rounded-lg ${textSecondary} hover:${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}
                aria-label="Close accessibility settings"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-5">
              {/* Font Size */}
              <div>
                <label className={`font-semibold ${textPrimary} mb-2 block`}>Text Size ({Math.round(settings.fontSize * 100)}%)</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={decreaseFontSize}
                    className={`w-12 h-12 rounded-xl border ${borderColor} ${textPrimary} flex items-center justify-center hover:border-primary transition-colors`}
                    aria-label="Decrease text size"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <div className={`flex-1 h-3 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'} relative`}>
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-primary to-accent"
                      style={{ width: `${((settings.fontSize - 1) / 2) * 100}%` }}
                    />
                  </div>
                  <button
                    onClick={increaseFontSize}
                    className={`w-12 h-12 rounded-xl border ${borderColor} ${textPrimary} flex items-center justify-center hover:border-primary transition-colors`}
                    aria-label="Increase text size"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Toggle Settings */}
              {[
                { key: 'highContrast' as const, label: 'High Contrast', icon: Eye, desc: 'Enhanced color contrast for readability' },
                { key: 'darkMode' as const, label: 'Dark Mode', icon: Moon, desc: 'Reduce eye strain in low light' },
                { key: 'reducedMotion' as const, label: 'Reduce Motion', icon: Zap, desc: 'Minimize animations and transitions' },
                { key: 'screenReaderMode' as const, label: 'Screen Reader Mode', icon: Volume2, desc: 'Optimize for assistive technology' },
                { key: 'captionsEnabled' as const, label: 'Captions', icon: Subtitles, desc: 'Show captions on all media' },
              ].map(setting => {
                const Icon = setting.icon;
                const isOn = settings[setting.key] as boolean;
                return (
                  <div key={setting.key} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1">
                      <Icon className={`w-5 h-5 ${isOn ? 'text-primary' : textSecondary} shrink-0`} />
                      <div>
                        <p className={`font-semibold text-sm ${textPrimary}`}>{setting.label}</p>
                        <p className={`text-xs ${textSecondary}`}>{setting.desc}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => updateSetting(setting.key, !isOn)}
                      className={`w-14 h-8 rounded-full transition-colors relative shrink-0 ${isOn ? 'bg-primary' : isDark ? 'bg-gray-600' : 'bg-gray-300'}`}
                      role="switch"
                      aria-checked={isOn}
                      aria-label={`${setting.label}: ${isOn ? 'on' : 'off'}`}
                    >
                      <span className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-transform shadow ${isOn ? 'translate-x-7' : 'translate-x-1'}`} />
                    </button>
                  </div>
                );
              })}

              {/* Reset */}
              <button
                onClick={resetSettings}
                className={`w-full py-3 rounded-xl border-2 border-dashed ${borderColor} ${textSecondary} font-semibold hover:border-primary hover:text-primary transition-colors`}
              >
                Reset All Settings
              </button>

              {/* Keyboard Shortcuts */}
              <div className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <p className={`font-semibold text-sm mb-2 ${textPrimary}`}>Keyboard Shortcuts</p>
                <div className={`space-y-1 text-xs ${textSecondary}`}>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+1</kbd> Education</p>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+2</kbd> Jobs</p>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+3</kbd> Travel</p>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+E</kbd> Emergency</p>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+S</kbd> Settings</p>
                  <p><kbd className={`px-1.5 py-0.5 rounded ${isDark ? 'bg-gray-700' : 'bg-gray-200'} font-mono`}>Alt+H</kbd> Help</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* SOS Confirmation Modal */}
      {showSosConfirm && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4" onClick={() => setShowSosConfirm(false)}>
            <div
              className={`${bgCard} rounded-2xl border-2 border-error p-8 max-w-md w-full text-center shadow-2xl`}
              onClick={e => e.stopPropagation()}
              role="alertdialog"
              aria-label="Emergency SOS confirmation"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-error/20 flex items-center justify-center">
                <AlertTriangle className="w-10 h-10 text-error" />
              </div>
              <h3 className={`text-2xl font-bold mb-2 ${textPrimary}`}>Activate Emergency SOS?</h3>
              <p className={`${textSecondary} mb-6`}>
                This will alert your emergency contacts and local disability helpline with your location.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <button
                  onClick={() => { setShowSosConfirm(false); handleNavigate('travel'); }}
                  className="px-8 py-4 rounded-xl bg-error text-white font-bold text-lg hover:bg-error/90 transition-colors"
                >
                  Yes, Send SOS
                </button>
                <button
                  onClick={() => setShowSosConfirm(false)}
                  className={`px-8 py-4 rounded-xl border-2 ${borderColor} ${textPrimary} font-bold text-lg`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Help Panel */}
      {showHelpPanel && (
        <>
          <div className="fixed inset-0 z-50 bg-black/30" onClick={() => setShowHelpPanel(false)} />
          <div className={`fixed right-4 top-20 z-50 w-80 sm:w-96 ${bgCard} rounded-2xl border ${borderColor} shadow-2xl`} role="dialog" aria-label="Help panel">
            <div className={`p-4 border-b ${borderColor} flex items-center justify-between`}>
              <h3 className={`text-lg font-bold ${textPrimary}`}>Help & Support</h3>
              <button onClick={() => setShowHelpPanel(false)} className={`p-2 rounded-lg ${textSecondary}`} aria-label="Close help">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <button className="w-full p-3 rounded-xl bg-primary/10 text-primary font-semibold text-left flex items-center gap-3">
                <Phone className="w-5 h-5" /> 24/7 Support Helpline
              </button>
              <button className="w-full p-3 rounded-xl bg-accent/10 text-accent font-semibold text-left flex items-center gap-3">
                <MessageCircle className="w-5 h-5" /> Live Chat (ISL Available)
              </button>
              <button className="w-full p-3 rounded-xl bg-secondary/10 text-secondary font-semibold text-left flex items-center gap-3">
                <Bug className="w-5 h-5" /> Report Accessibility Issue
              </button>
              <button
                onClick={() => { setShowHelpPanel(false); handleNavigate('help'); }}
                className={`w-full p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} ${textPrimary} font-semibold text-left flex items-center gap-3`}
              >
                <HelpCircle className="w-5 h-5" /> Help Center & FAQ
              </button>
              <div className={`p-3 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <p className={`text-xs ${textSecondary}`}>
                  Response SLA: 24 hours for critical, 72 hours for standard issues.
                  All support channels have ISL interpretation available.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Floating Quick Access Button */}
      <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3 items-end">
        <button
          onClick={() => setShowAccessibilityWidget(!showAccessibilityWidget)}
          className={`w-14 h-14 rounded-full ${isDark ? 'bg-primary' : 'bg-primary'} text-white shadow-xl hover:shadow-2xl transition-all flex items-center justify-center group`}
          aria-label="Toggle accessibility settings"
        >
          {showAccessibilityWidget ? <ChevronUp className="w-6 h-6" /> : <Accessibility className="w-7 h-7" />}
        </button>
      </div>
    </div>
  );
}

export function App() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
}
