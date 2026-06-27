import { Handshake, Award, Shield } from 'lucide-react';

const partnerClubs = [
  { name: 'Fuenlabrada CF', country: 'Spain', league: '3rd Division', desc: 'Active partnership — multiple players placed including Tafe Kubo and Momo Ouattara.' },
  { name: 'FC Leganés', country: 'Spain', league: 'LaLiga / 2nd Division', desc: 'Collaboration for professional trials — Stephen Bosso completed a 2-week trial with the club.' },
  { name: 'AD Alcorcón', country: 'Spain', league: '3rd Division', desc: 'Trial partner — Noufou Traoré had an active trial period with Alcorcón B.' },
  { name: 'Alverca FC', country: 'Portugal', league: 'Campeonato de Portugal', desc: 'Partnership for trials — multiple players including Yohou Axel and Christ Kangah have been placed on trial.' },
  { name: 'Frosinone Calcio', country: 'Italy', league: 'Serie B / Academy', desc: 'Academy partnership — Tony Samuel Kakou joined the Frosinone academy affiliate.' },
  { name: 'Palencia CF', country: 'Spain', league: '3rd Division', desc: 'Trial collaboration — Christ Kangah completed a trial period with the club before signing professionally.' },
];

const partnerTypes = [
  { icon: Shield, label: 'Professional Clubs', desc: 'Direct partnerships with licensed professional clubs across Europe.' },
  { icon: Award, label: 'Football Academies', desc: 'Collaboration with development academies to place young talents early in their careers.' },
  { icon: Handshake, label: 'Scouts & Agents', desc: 'Network of scouts, agents, and sports professionals for talent identification.' },
];

export default function Partnerships() {
  return (
    <section id="partnerships" className="py-28" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Club Network</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Our Club <span>Partnerships</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Quelques-uns de nos partenariats en club — a selection of our active club collaborations
            across Europe, built on trust, professionalism, and mutual benefit.
          </p>
        </div>

        {/* Partner type pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {partnerTypes.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex flex-col items-center text-center p-6 border border-yellow-500/15 group hover:border-yellow-500/40 transition-colors">
              <div className="w-12 h-12 border border-yellow-500/40 flex items-center justify-center mb-4 group-hover:bg-yellow-500/10 transition-colors">
                <Icon size={20} className="text-yellow-500" />
              </div>
              <div className="text-white font-semibold text-sm mb-2">{label}</div>
              <div className="text-white/40 text-xs leading-relaxed font-light">{desc}</div>
            </div>
          ))}
        </div>

        {/* Club grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {partnerClubs.map((club) => (
            <div key={club.name} className="card-dark p-6 group relative overflow-hidden">
              {/* Gold accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {club.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/50 text-xs">{club.country}</span>
                    <span className="text-yellow-500/40">•</span>
                    <span className="text-yellow-500/70 text-xs">{club.league}</span>
                  </div>
                </div>
                <div className="w-8 h-8 border border-yellow-500/20 flex items-center justify-center flex-shrink-0">
                  <Shield size={14} className="text-yellow-500/50" />
                </div>
              </div>

              <p className="text-white/45 text-sm leading-relaxed font-light">{club.desc}</p>

              <div className="mt-4 inline-flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                <span className="text-yellow-500/70 text-xs font-medium tracking-wider">Active Partner</span>
              </div>
            </div>
          ))}
        </div>

        {/* Full network note */}
        <div className="mt-12 text-center p-8 border border-yellow-500/10" style={{ background: 'var(--black-3)' }}>
          <p className="text-white/40 text-sm font-light max-w-2xl mx-auto leading-relaxed">
            Our network extends across professional clubs, football academies, scouts and sports agents
            in more than 15 countries worldwide. These partnerships allow us to create real, concrete
            opportunities for every player we represent.
          </p>
        </div>
      </div>
    </section>
  );
}
