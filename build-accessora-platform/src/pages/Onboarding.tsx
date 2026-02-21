import { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import {
  Accessibility, Shield, ArrowRight, ArrowLeft, Check,
  Volume2, Type, MonitorSmartphone, Eye, Hand, Mic, BookOpen,
  Briefcase, MapPin, Sparkles, Play, SkipForward
} from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const languages = [
  'English', 'हिन्दी (Hindi)', 'தமிழ் (Tamil)', 'తెలుగు (Telugu)',
  'मराठी (Marathi)', 'বাংলা (Bengali)', 'ગુજરાતી (Gujarati)',
  'ಕನ್ನಡ (Kannada)', 'മലയാളം (Malayalam)', 'ਪੰਜਾਬੀ (Punjabi)',
  'ଓଡ଼ିଆ (Odia)', 'অসমীয়া (Assamese)', 'اردو (Urdu)'
];

const disabilityTypes = [
  { id: 'visual', label: 'Visual', icon: Eye, desc: 'Blindness, low vision, color blindness' },
  { id: 'hearing', label: 'Hearing', icon: Volume2, desc: 'Deafness, hard of hearing' },
  { id: 'motor', label: 'Motor', icon: Hand, desc: 'Limited mobility, dexterity challenges' },
  { id: 'cognitive', label: 'Cognitive', icon: Sparkles, desc: 'Learning disabilities, ADHD, autism' },
  { id: 'multiple', label: 'Multiple', icon: Accessibility, desc: 'Combination of disabilities' },
];

const interactionModes = [
  { id: 'standard', label: 'Standard Visual', icon: MonitorSmartphone, desc: 'Mouse/touch with standard display' },
  { id: 'screenreader', label: 'Screen Reader', icon: Volume2, desc: 'NVDA, JAWS, VoiceOver compatible' },
  { id: 'highcontrast', label: 'High Contrast Visual', icon: Eye, desc: 'Enhanced colors and borders' },
  { id: 'voice', label: 'Voice Commands', icon: Mic, desc: 'Navigate using speech' },
  { id: 'keyboard', label: 'Keyboard Only', icon: Type, desc: 'Full keyboard navigation' },
  { id: 'switch', label: 'Switch Control', icon: Hand, desc: 'External switch device support' },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [selectedDisabilities, setSelectedDisabilities] = useState<string[]>([]);
  const [selectedMode, setSelectedMode] = useState('standard');
  const [selectedLang, setSelectedLang] = useState('English');
  const [emergencyContact, setEmergencyContact] = useState('');
  const { settings, updateSetting } = useAccessibility();

  const isDark = settings.darkMode;
  const bgMain = isDark ? 'bg-surface-dark' : 'bg-surface';
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';

  const toggleDisability = (id: string) => {
    setSelectedDisabilities(prev =>
      prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
    );
  };

  const applyMode = (mode: string) => {
    setSelectedMode(mode);
    if (mode === 'screenreader') updateSetting('screenReaderMode', true);
    if (mode === 'highcontrast') updateSetting('highContrast', true);
    if (mode === 'voice') updateSetting('voiceControl', true);
  };

  const handleComplete = () => {
    updateSetting('language', selectedLang);
    onComplete();
  };

  const steps = [
    // Step 0: Welcome
    <div key="welcome" className="text-center max-w-2xl mx-auto animate-fade-in">
      <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
        <Accessibility className="w-12 h-12 text-white" />
      </div>
      <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${textPrimary}`}>
        Welcome to <span className="gradient-text">Accessora</span>
      </h1>
      <p className={`text-xl mb-2 ${textSecondary}`} style={{ lineHeight: '1.8' }}>
        India's first AI-powered inclusive ecosystem for persons with disabilities.
      </p>
      <p className={`text-lg mb-10 ${textSecondary}`}>
        One Platform. Equal Access. Unlimited Potential.
      </p>

      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 mb-10 border border-primary/20">
        <p className={`text-base font-medium ${textPrimary}`}>
          🎥 ISL Welcome Video Available — We support Indian Sign Language throughout the platform
        </p>
      </div>

      <p className={`text-lg mb-8 font-medium ${textPrimary}`}>How would you like to set up Accessora?</p>

      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        <button
          onClick={() => setStep(1)}
          className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-primary text-white font-semibold text-lg hover:bg-primary-light transition-colors shadow-lg card-hover min-h-[120px]"
          aria-label="Continue setup with voice guidance"
        >
          <Volume2 className="w-8 h-8" />
          Continue with Voice
        </button>
        <button
          onClick={() => setStep(1)}
          className={`flex flex-col items-center gap-3 p-6 rounded-2xl ${bgCard} ${textPrimary} font-semibold text-lg border-2 ${borderColor} hover:border-primary transition-colors card-hover min-h-[120px]`}
          aria-label="Continue setup with text-based interface"
        >
          <Type className="w-8 h-8" />
          Continue with Text
        </button>
        <button
          onClick={() => setStep(1)}
          className={`flex flex-col items-center gap-3 p-6 rounded-2xl ${bgCard} ${textPrimary} font-semibold text-lg border-2 ${borderColor} hover:border-accent transition-colors card-hover min-h-[120px]`}
          aria-label="Continue setup with Indian Sign Language guidance"
        >
          <Hand className="w-8 h-8" />
          Continue with ISL
        </button>
      </div>
    </div>,

    // Step 1: Interaction Mode
    <div key="mode" className="max-w-3xl mx-auto animate-fade-in">
      <h2 className={`text-3xl font-bold mb-2 ${textPrimary}`}>How would you like to interact?</h2>
      <p className={`text-lg mb-8 ${textSecondary}`}>Choose your preferred interaction mode. You can change this anytime.</p>

      <div className="grid gap-4 sm:grid-cols-2 mb-8">
        {interactionModes.map(mode => {
          const Icon = mode.icon;
          const isSelected = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              onClick={() => applyMode(mode.id)}
              className={`flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-primary bg-primary/10 shadow-md'
                  : `${borderColor} ${bgCard} hover:border-primary/50`
              }`}
              aria-pressed={isSelected}
              role="radio"
              aria-checked={isSelected}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                isSelected ? 'bg-primary text-white' : isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className={`font-semibold text-lg ${textPrimary}`}>{mode.label}</p>
                <p className={`text-base ${textSecondary}`}>{mode.desc}</p>
              </div>
              {isSelected && <Check className="w-6 h-6 text-primary ml-auto shrink-0 mt-1" />}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => setStep(1.5)}
        className="w-full sm:w-auto px-8 py-4 rounded-xl bg-accent text-white font-semibold text-lg hover:bg-accent-light transition-colors flex items-center gap-2 justify-center"
        aria-label="Test the selected interaction mode with a 30-second demo"
      >
        <Play className="w-5 h-5" /> Test This Mode
      </button>
    </div>,

    // Step 2: Profile Creation
    <div key="profile" className="max-w-3xl mx-auto animate-fade-in">
      <h2 className={`text-3xl font-bold mb-2 ${textPrimary}`}>Tell us about yourself</h2>
      <p className={`text-lg mb-8 ${textSecondary}`}>
        This helps us personalize your experience. All information is private and encrypted.
      </p>

      <div className="mb-8">
        <h3 className={`text-xl font-semibold mb-4 ${textPrimary}`}>Disability type (select all that apply)</h3>
        <p className={`text-base mb-4 ${textSecondary}`}>Self-declaration only — no medical proof required for basic access.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disabilityTypes.map(dt => {
            const Icon = dt.icon;
            const isSelected = selectedDisabilities.includes(dt.id);
            return (
              <button
                key={dt.id}
                onClick={() => toggleDisability(dt.id)}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                  isSelected
                    ? 'border-primary bg-primary/10'
                    : `${borderColor} ${bgCard} hover:border-primary/50`
                }`}
                aria-pressed={isSelected}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isSelected ? 'bg-primary text-white' : isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className={`font-semibold ${textPrimary}`}>{dt.label}</p>
                  <p className={`text-sm ${textSecondary}`}>{dt.desc}</p>
                </div>
                {isSelected && <Check className="w-5 h-5 text-primary ml-auto shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-8">
        <h3 className={`text-xl font-semibold mb-4 ${textPrimary}`}>Preferred Language</h3>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`px-4 py-3 rounded-xl border-2 font-medium text-left transition-all ${
                selectedLang === lang
                  ? 'border-primary bg-primary/10 text-primary'
                  : `${borderColor} ${bgCard} ${textPrimary} hover:border-primary/50`
              }`}
              aria-pressed={selectedLang === lang}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className={`text-xl font-semibold mb-4 ${textPrimary}`}>Emergency Contact (Optional)</h3>
        <div className="flex gap-3">
          <input
            type="tel"
            value={emergencyContact}
            onChange={e => setEmergencyContact(e.target.value)}
            placeholder="Enter phone number"
            className={`flex-1 px-4 py-3 rounded-xl border-2 ${borderColor} ${bgCard} ${textPrimary} text-lg focus:border-primary transition-colors`}
            aria-label="Emergency contact phone number"
          />
        </div>
        <p className={`text-sm mt-2 ${textSecondary}`}>
          <Shield className="w-4 h-4 inline mr-1" />
          Used only for SOS emergencies. Encrypted and private.
        </p>
      </div>

      <div className={`p-4 rounded-xl border-2 ${borderColor} ${bgCard} mb-6`}>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" className="w-5 h-5 rounded accent-primary" />
          <span className={`${textPrimary} font-medium`}>
            Link Aadhaar (optional) — for access to government welfare schemes
          </span>
        </label>
      </div>
    </div>,

    // Step 3: Dashboard Tour
    <div key="tour" className="max-w-3xl mx-auto animate-fade-in text-center">
      <h2 className={`text-3xl font-bold mb-2 ${textPrimary}`}>You're all set! 🎉</h2>
      <p className={`text-lg mb-10 ${textSecondary}`}>
        Accessora has three powerful pillars. Where would you like to start?
      </p>

      <div className="grid gap-6 sm:grid-cols-3 mb-10">
        <button
          onClick={handleComplete}
          className="group p-8 rounded-2xl bg-gradient-to-br from-primary to-primary-light text-white card-hover shadow-lg"
          aria-label="Start with the Education Hub"
        >
          <BookOpen className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <p className="text-xl font-bold mb-2">Education</p>
          <p className="text-base opacity-90">AI-powered courses with ISL support</p>
        </button>
        <button
          onClick={handleComplete}
          className="group p-8 rounded-2xl bg-gradient-to-br from-secondary to-secondary-light text-white card-hover shadow-lg"
          aria-label="Start with the Job Portal"
        >
          <Briefcase className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <p className="text-xl font-bold mb-2">Jobs</p>
          <p className="text-base opacity-90">Bias-free matching & career growth</p>
        </button>
        <button
          onClick={handleComplete}
          className="group p-8 rounded-2xl bg-gradient-to-br from-accent to-accent-light text-white card-hover shadow-lg"
          aria-label="Start with the Transport Navigator"
        >
          <MapPin className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
          <p className="text-xl font-bold mb-2">Travel</p>
          <p className="text-base opacity-90">Accessible routes & live assistance</p>
        </button>
      </div>

      <button
        onClick={handleComplete}
        className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-xl hover:shadow-lg transition-shadow"
      >
        Explore All — Go to Dashboard
      </button>
    </div>,
  ];

  // Step 1.5 is a test mode interstitial
  const testMode = (
    <div key="test" className="max-w-2xl mx-auto text-center animate-fade-in">
      <div className={`p-8 rounded-2xl ${bgCard} border-2 ${borderColor} mb-8`}>
        <h2 className={`text-2xl font-bold mb-4 ${textPrimary}`}>Testing: {interactionModes.find(m => m.id === selectedMode)?.label}</h2>
        <p className={`text-lg mb-6 ${textSecondary}`}>
          Try navigating through this sample content using your chosen method.
        </p>
        <div className={`p-4 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-gray-50'} mb-6`}>
          <p className={`text-base ${textPrimary}`}>
            This is a sample paragraph. If you're using a screen reader, you should hear this text read aloud.
            If using keyboard navigation, try pressing Tab to move between elements.
          </p>
        </div>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="px-6 py-3 rounded-xl bg-primary text-white font-semibold text-lg">Sample Button 1</button>
          <button className="px-6 py-3 rounded-xl bg-accent text-white font-semibold text-lg">Sample Button 2</button>
        </div>
      </div>
      <button
        onClick={() => setStep(2)}
        className="px-8 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary-light transition-colors"
      >
        Looks Good — Continue Setup
      </button>
    </div>
  );

  const currentStep = step === 1.5 ? testMode : steps[Math.floor(step)];
  const totalSteps = 4;
  const currentStepNum = step === 1.5 ? 1 : Math.floor(step);

  return (
    <div className={`min-h-screen ${bgMain} flex flex-col`}>
      {/* Progress bar */}
      {step > 0 && (
        <div className={`p-4 ${bgCard} border-b ${borderColor}`} role="progressbar" aria-valuenow={currentStepNum} aria-valuemin={0} aria-valuemax={totalSteps} aria-label={`Step ${currentStepNum} of ${totalSteps}`}>
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm font-medium ${textSecondary}`}>Step {currentStepNum} of {totalSteps}</span>
              <button
                onClick={handleComplete}
                className={`text-sm font-medium ${textSecondary} hover:${textPrimary} flex items-center gap-1`}
                aria-label="Skip the setup tour"
              >
                <SkipForward className="w-4 h-4" /> Skip Tour
              </button>
            </div>
            <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
              <div
                className="h-2 rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                style={{ width: `${(currentStepNum / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10">
        {currentStep}
      </div>

      {/* Navigation */}
      {step > 0 && step !== 3 && (
        <div className={`p-4 ${bgCard} border-t ${borderColor}`}>
          <div className="max-w-3xl mx-auto flex justify-between">
            <button
              onClick={() => setStep(prev => Math.max(0, Math.floor(prev) - 1))}
              className={`px-6 py-3 rounded-xl border-2 ${borderColor} ${textPrimary} font-semibold text-lg flex items-center gap-2 hover:border-primary transition-colors`}
              aria-label="Go back to previous step"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>
            <button
              onClick={() => setStep(prev => Math.floor(prev) + 1)}
              className="px-8 py-3 rounded-xl bg-primary text-white font-semibold text-lg flex items-center gap-2 hover:bg-primary-light transition-colors"
              aria-label="Continue to next step"
            >
              Continue <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
