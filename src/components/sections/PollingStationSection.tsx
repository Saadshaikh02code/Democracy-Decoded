import { MapPin, ExternalLink, Search, Navigation } from 'lucide-react';
import { ScrollReveal } from '../ui/ScrollReveal';
import { GlassCard } from '../ui/GlassCard';
import { useTheme } from '../../hooks/useTheme';
import { trackFeatureUse } from '../../utils/analytics';

export function PollingStationSection() {
  const { isDark } = useTheme();

  const eciLinks = [
    {
      title: 'Find Your Polling Station',
      description: 'Use the ECI portal to locate your assigned polling station by entering your EPIC number or address.',
      url: 'https://electoralsearch.eci.gov.in/',
      icon: Search,
    },
    {
      title: 'Voter Helpline App',
      description: 'Download the official Voter Helpline app for polling station info, voter registration, and more.',
      url: 'https://voterportal.eci.gov.in/',
      icon: Navigation,
    },
    {
      title: 'Know Your BLO',
      description: 'Find your Booth Level Officer (BLO) who can help with voter registration and polling station queries.',
      url: 'https://nvsp.in/',
      icon: MapPin,
    },
  ];

  return (
    <section id="polling" className="section-padding relative" aria-label="Find polling station">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-tricolor-saffron mb-3 tracking-wider uppercase">Locate</p>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Find Your <span className="text-gradient-tricolor">Polling Station</span>
            </h2>
            <p className={`max-w-lg mx-auto ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Know exactly where to go on election day. Use these official resources to find your assigned polling station.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {eciLinks.map((link, index) => (
            <ScrollReveal key={link.title} delay={index * 100}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackFeatureUse('polling-link')}
                className="block"
              >
                <GlassCard className="p-6 h-full" glow="cyan">
                  <link.icon className="w-8 h-8 text-tricolor-saffron mb-4" />
                  <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{link.title}</h3>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{link.description}</p>
                  <div className="flex items-center gap-1 text-xs text-tricolor-saffron">
                    <span>Visit</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </GlassCard>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <GlassCard className="p-6 mt-8" hover={false}>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-tricolor-saffron flex-shrink-0 mt-0.5" />
              <div>
                <h4 className={`text-sm font-semibold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>Important Reminders</h4>
                <ul className={`space-y-2 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <li className="flex items-start gap-2">
                    <span className="text-tricolor-saffron mt-1">-</span>
                    You can only vote at your assigned polling station based on your registered address
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tricolor-saffron mt-1">-</span>
                    Carry your Voter ID (EPIC) or any of the 12 approved photo identity documents
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tricolor-saffron mt-1">-</span>
                    Polling stations are open from 7 AM to 6 PM (varies by region)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-tricolor-saffron mt-1">-</span>
                    Peak hours are usually 11 AM to 3 PM — vote early to avoid crowds
                  </li>
                </ul>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
