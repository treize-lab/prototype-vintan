import { useState } from 'react';
import { CheckCircle, Clock, Activity, ChevronRight, Camera } from 'lucide-react';

type Category = 'signed' | 'training' | 'trials';

const categories: { id: Category; label: string; icon: typeof CheckCircle; count: number }[] = [
  { id: 'signed', label: 'Signed Players', icon: CheckCircle, count: 3 },
  { id: 'training', label: 'In Training', icon: Activity, count: 2 },
  { id: 'trials', label: 'Past Trials', icon: Clock, count: 3 },
];

type Player = { name: string; detail: string; club: string; country: string; gallery: string[] };

const px = (id: string, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const players: Record<Category, Player[]> = {
  signed: [
    {
      name: 'Tafe Kubo',
      detail: '16-year-old right winger — signed to Fuenlabrada CF via Vintana Agency. One of our youngest success stories, discovered and placed into a competitive Spanish third division environment.',
      club: 'Fuenlabrada CF — Spain',
      country: '🇪🇸',
      gallery: ['38242315', '38242310', '30726643', '38615652', '5886522', '3764547'].map((id) => px(id, 600)),
    },
    {
      name: 'Tony Samuel Kakou',
      detail: 'Discovered in the Cocody suburbs by Vintana Agency. Successfully joined the Frosinone Academy in Italy, affiliate of the Serie B club.',
      club: 'Frosinone Calcio Academy — Italy',
      country: '🇮🇹',
      gallery: ['12002150', '39102697', '29388520', '36862523', '2209/people-men-grass-sport.jpg', '1661950'].map((id) =>
        id.includes('/') ? `https://images.pexels.com/photos/${id}?auto=compress&cs=tinysrgb&w=600` : px(id, 600)
      ),
    },
    {
      name: 'Christ Kangah',
      detail: '19-year-old French player followed by Vintana Agency, with trials at Alverca (Portugal) and Palencia (Spain). Now a professional footballer in Albania.',
      club: 'Professional Club — Albania',
      country: '🇦🇱',
      gallery: ['5247133', '5247132', '38881884', '38259007', '30542672', '3621106'].map((id) => px(id, 600)),
    },
  ],
  training: [
    {
      name: 'Yohou Axel',
      detail: 'Ivorian/Canadian dual nationality. Currently on trial with Alverca B in Portugal, showcasing his abilities in a competitive European environment coordinated by Vintana Agency.',
      club: 'Alverca B — Portugal',
      country: '🇵🇹',
      gallery: ['38615985', '38615818', '9266451', '32228946', '39341803', '3621106'].map((id) => px(id, 600)),
    },
    {
      name: 'Momo Ouattara',
      detail: '24-year-old currently active in the Spanish third division with the Fuenlabrada team, benefiting from Vintana Agency\'s ongoing support and career management.',
      club: 'Fuenlabrada CF — Spain',
      country: '🇪🇸',
      gallery: ['5246965', '5246969', '30585005', '38012152', '37980225', '1661950'].map((id) => px(id, 600)),
    },
  ],
  trials: [
    {
      name: 'Stephen BOSSO',
      detail: 'Participated in a two-week professional trial with FC Leganés via Vintana Agency. A concrete experience with one of Spain\'s competitive clubs, fully organized by our team.',
      club: 'FC Leganés — Spain (Trial)',
      country: '🇪🇸',
      gallery: ['37926380', '29680573', '40383550', '32285250', '32190700', '3764547'].map((id) => px(id, 600)),
    },
    {
      name: 'NOUFOU Traoré',
      detail: 'Trial in the Spanish third division, playing for Alcorcon B. Organized and supervised by Vintana Agency, demonstrating our reach within the competitive Spanish football pyramid.',
      club: 'AD Alcorcón B — Spain (Trial)',
      country: '🇪🇸',
      gallery: ['38120943', '38454941', '38154293', '30726640', '30726642', '3621106'].map((id) => px(id, 600)),
    },
    {
      name: 'Other Prospects',
      detail: 'Several players from Ivory Coast, South Africa, and across Africa have participated in professional trials organized by Vintana Agency, with over 20 successful visa applications managed.',
      club: 'Multiple European Clubs',
      country: '🌍',
      gallery: ['1884574', '38454938', '40013103', '32285161', '38881871', '38895715'].map((id) => px(id, 600)),
    },
  ],
};

export default function Players() {
  const [active, setActive] = useState<Category>('signed');
  const [photoIndex, setPhotoIndex] = useState(0);

  const selectCategory = (id: Category) => {
    setActive(id);
    setPhotoIndex(0);
  };

  const badgeClass = {
    signed: 'badge-signed',
    training: 'badge-trial',
    trials: 'badge-training',
  };

  const badgeLabel = {
    signed: 'Signed',
    training: 'In Training',
    trials: 'Past Trial',
  };

  return (
    <section id="players" className="py-28" style={{ background: 'var(--black-2)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
            <span className="text-yellow-500 text-xs font-medium tracking-[0.3em] uppercase">Our Athletes</span>
            <div className="h-px w-12 bg-yellow-500 opacity-60" />
          </div>
          <h2 className="section-title mb-4">
            Players Who <span>Trust Us</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto font-light leading-relaxed text-sm">
            Presentation of promising players working with Vintana Agency — from initial discovery
            to professional contracts in European clubs.
          </p>
        </div>

        {/* Tab navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => selectCategory(id)}
              className={`flex items-center gap-3 px-6 py-3 text-xs font-medium tracking-widest uppercase transition-all duration-300 ${
                active === id
                  ? 'text-black'
                  : 'text-white/50 border border-white/10 hover:border-yellow-500/40 hover:text-white/80'
              }`}
              style={active === id ? { background: 'var(--gold)' } : {}}
            >
              <Icon size={14} />
              {label}
              <span
                className={`w-5 h-5 rounded-full text-xs flex items-center justify-center ${
                  active === id ? 'bg-black/20 text-black' : 'bg-white/10'
                }`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>

        {/* Player cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {players[active].map((p) => (
            <div key={p.name} className="card-dark overflow-hidden group">
              {/* Gallery */}
              <div className="relative h-52 overflow-hidden">
                <img
                  key={photoIndex}
                  src={p.gallery[photoIndex]}
                  alt={`${p.name} — photo ${photoIndex + 1}`}
                  className="w-full h-full object-cover animate-[fadeIn_0.5s_ease]"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 30%, transparent)' }} />

                {/* Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold tracking-wider uppercase ${badgeClass[active]}`}>
                  {badgeLabel[active]}
                </div>

                {/* Flag */}
                <div className="absolute top-3 left-3 text-2xl">{p.country}</div>

                {/* Photo count */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 text-xs text-white/90 bg-black/50 backdrop-blur-sm">
                  <Camera size={12} className="text-yellow-500" />
                  {p.gallery.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-1.5 px-6 pt-4 overflow-x-auto">
                {p.gallery.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setPhotoIndex(i)}
                    className={`relative flex-shrink-0 w-14 h-14 overflow-hidden transition-all duration-300 ${
                      photoIndex === i
                        ? 'ring-2 ring-yellow-500 opacity-100'
                        : 'opacity-40 hover:opacity-80'
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                  {p.name}
                </h3>
                <div className="flex items-center gap-2 mb-4">
                  <ChevronRight size={12} className="text-yellow-500 flex-shrink-0" />
                  <span className="text-yellow-500/80 text-xs tracking-wider font-medium">{p.club}</span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed font-light">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Player origin stats */}
        <div className="mt-16 p-8 border border-yellow-500/15" style={{ background: 'var(--black-3)' }}>
          <div className="text-center mb-8">
            <h3 className="font-serif text-2xl text-white mb-2">Player Distribution</h3>
            <p className="text-white/40 text-xs tracking-widest">Vintana Agency focuses on developing African football talents while working with international players</p>
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            {[
              { region: 'West Africa', pct: '60%', flag: '🌍' },
              { region: 'North Africa', pct: '15%', flag: '🌐' },
              { region: 'Europe', pct: '10%', flag: '🇪🇺' },
              { region: 'Southern Africa', pct: '8%', flag: '🌍' },
              { region: 'Americas', pct: '7%', flag: '🌎' },
            ].map(({ region, pct, flag }) => (
              <div key={region} className="text-center">
                <div className="text-2xl mb-2">{flag}</div>
                <div className="font-serif text-3xl font-bold text-yellow-500">{pct}</div>
                <div className="text-white/40 text-xs tracking-wider mt-1">{region}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
