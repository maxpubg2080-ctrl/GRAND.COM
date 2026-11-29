import React, { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { ArtworkVariantKey } from '../types/travel';

interface DestinationArtworkProps {
  variant: ArtworkVariantKey;
  label: string;
  className?: string;
}

interface DaylightPalette {
  skyTop: string;
  skyBottom: string;
  sun: string;
  distantHill: string;
  foreground: string;
  landmark: string;
  accent: string;
  water?: string;
}

const PALETTES: Record<ArtworkVariantKey, DaylightPalette> = {
  'sri-lanka': {
    skyTop: '#38BDF8',
    skyBottom: '#BAE6FD',
    sun: '#FDE68A',
    distantHill: '#059669',
    foreground: '#065F46',
    landmark: '#D97706',
    accent: '#FEF3C7',
  },
  georgia: {
    skyTop: '#2563EB',
    skyBottom: '#BFDBFE',
    sun: '#FDE047',
    distantHill: '#475569',
    foreground: '#1E3A8A',
    landmark: '#F59E0B',
    accent: '#FFFFFF',
  },
  tajikistan: {
    skyTop: '#0284C7',
    skyBottom: '#BAE6FD',
    sun: '#FEF08A',
    distantHill: '#475569',
    foreground: '#0F766E',
    landmark: '#E2E8F0',
    accent: '#38BDF8',
    water: '#0EA5E9',
  },
  azerbaijan: {
    skyTop: '#1D4ED8',
    skyBottom: '#FDE68A',
    sun: '#F59E0B',
    distantHill: '#334155',
    foreground: '#0F172A',
    landmark: '#38BDF8',
    accent: '#FBBF24',
    water: '#0284C7',
  },
  russia: {
    skyTop: '#3B82F6',
    skyBottom: '#FDE68A',
    sun: '#FEF08A',
    distantHill: '#64748B',
    foreground: '#991B1B',
    landmark: '#DC2626',
    accent: '#FACC15',
  },
  thailand: {
    skyTop: '#0EA5E9',
    skyBottom: '#A5F3FC',
    sun: '#FEF08A',
    distantHill: '#0D9488',
    foreground: '#0F766E',
    landmark: '#F59E0B',
    accent: '#FEF3C7',
    water: '#06B6D4',
  },
  'egypt-visa': {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FBBF24',
    distantHill: '#B45309',
    foreground: '#D97706',
    landmark: '#F59E0B',
    accent: '#FEF3C7',
  },
  cambodia: {
    skyTop: '#F97316',
    skyBottom: '#FDE68A',
    sun: '#FEF9C3',
    distantHill: '#15803D',
    foreground: '#14532D',
    landmark: '#92400E',
    accent: '#FBBF24',
    water: '#0EA5E9',
  },
  laos: {
    skyTop: '#0EA5E9',
    skyBottom: '#CCFBF1',
    sun: '#FDE047',
    distantHill: '#059669',
    foreground: '#047857',
    landmark: '#F59E0B',
    accent: '#E0F2FE',
    water: '#22D3EE',
  },
  vietnam: {
    skyTop: '#0284C7',
    skyBottom: '#99F6E4',
    sun: '#FEF08A',
    distantHill: '#0F766E',
    foreground: '#065F46',
    landmark: '#B45309',
    accent: '#FDE68A',
    water: '#14B8A6',
  },
  saudia: {
    skyTop: '#0369A1',
    skyBottom: '#FCD34D',
    sun: '#FEF08A',
    distantHill: '#B45309',
    foreground: '#92400E',
    landmark: '#0F766E',
    accent: '#FDE68A',
  },
  ethiopia: {
    skyTop: '#0EA5E9',
    skyBottom: '#FDE047',
    sun: '#FACC15',
    distantHill: '#65A30D',
    foreground: '#3F6212',
    landmark: '#B45309',
    accent: '#FEF08A',
  },
  morocco: {
    skyTop: '#2563EB',
    skyBottom: '#FED7AA',
    sun: '#FBBF24',
    distantHill: '#C2410C',
    foreground: '#9A3412',
    landmark: '#EA580C',
    accent: '#38BDF8',
  },
  montserrat: {
    skyTop: '#0284C7',
    skyBottom: '#A5F3FC',
    sun: '#FEF08A',
    distantHill: '#15803D',
    foreground: '#059669',
    landmark: '#047857',
    accent: '#FFFFFF',
    water: '#06B6D4',
  },
  myanmar: {
    skyTop: '#F59E0B',
    skyBottom: '#FDE68A',
    sun: '#FEF9C3',
    distantHill: '#15803D',
    foreground: '#166534',
    landmark: '#D97706',
    accent: '#FACC15',
  },
  india: {
    skyTop: '#0EA5E9',
    skyBottom: '#FED7AA',
    sun: '#FDE68A',
    distantHill: '#047857',
    foreground: '#065F46',
    landmark: '#F8FAFC',
    accent: '#F59E0B',
    water: '#38BDF8',
  },
  uzbekistan: {
    skyTop: '#0284C7',
    skyBottom: '#E0F2FE',
    sun: '#FDE047',
    distantHill: '#0E7490',
    foreground: '#B45309',
    landmark: '#0284C7',
    accent: '#FACC15',
  },
  pakistan: {
    skyTop: '#0284C7',
    skyBottom: '#D1FAE5',
    sun: '#FEF08A',
    distantHill: '#047857',
    foreground: '#065F46',
    landmark: '#B91C1C',
    accent: '#FDE68A',
    water: '#0EA5E9',
  },
  bahrain: {
    skyTop: '#0EA5E9',
    skyBottom: '#FDE68A',
    sun: '#FBBF24',
    distantHill: '#0369A1',
    foreground: '#0F172A',
    landmark: '#E2E8F0',
    accent: '#38BDF8',
    water: '#06B6D4',
  },
  indonesia: {
    skyTop: '#0284C7',
    skyBottom: '#A5F3FC',
    sun: '#FEF08A',
    distantHill: '#15803D',
    foreground: '#16A34A',
    landmark: '#92400E',
    accent: '#FDE68A',
    water: '#06B6D4',
  },
  madagascar: {
    skyTop: '#EA580C',
    skyBottom: '#FDE68A',
    sun: '#FEF9C3',
    distantHill: '#B45309',
    foreground: '#78350F',
    landmark: '#92400E',
    accent: '#FBBF24',
  },
  malaysia: {
    skyTop: '#0284C7',
    skyBottom: '#BAE6FD',
    sun: '#FDE047',
    distantHill: '#047857',
    foreground: '#064E3B',
    landmark: '#CBD5E1',
    accent: '#38BDF8',
  },
  'indonesia-bali': {
    skyTop: '#0284C7',
    skyBottom: '#A5F3FC',
    sun: '#FEF08A',
    distantHill: '#15803D',
    foreground: '#16A34A',
    landmark: '#78350F',
    accent: '#FDE68A',
    water: '#06B6D4',
  },
  maldives: {
    skyTop: '#0EA5E9',
    skyBottom: '#CCFBF1',
    sun: '#FEF08A',
    distantHill: '#0D9488',
    foreground: '#FDE68A',
    landmark: '#B45309',
    accent: '#FFFFFF',
    water: '#06B6D4',
  },
  italy: {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FDE047',
    distantHill: '#15803D',
    foreground: '#92400E',
    landmark: '#D97706',
    accent: '#FEF3C7',
    water: '#0EA5E9',
  },
  france: {
    skyTop: '#2563EB',
    skyBottom: '#FDE68A',
    sun: '#FEF08A',
    distantHill: '#334155',
    foreground: '#15803D',
    landmark: '#92400E',
    accent: '#FBBF24',
    water: '#0284C7',
  },
  switzerland: {
    skyTop: '#0284C7',
    skyBottom: '#E0F2FE',
    sun: '#FEF08A',
    distantHill: '#64748B',
    foreground: '#15803D',
    landmark: '#FFFFFF',
    accent: '#38BDF8',
    water: '#0EA5E9',
  },
  china: {
    skyTop: '#0EA5E9',
    skyBottom: '#FED7AA',
    sun: '#FDE047',
    distantHill: '#15803D',
    foreground: '#166534',
    landmark: '#DC2626',
    accent: '#FACC15',
  },
  qatar: {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FBBF24',
    distantHill: '#0369A1',
    foreground: '#0F172A',
    landmark: '#E2E8F0',
    accent: '#38BDF8',
    water: '#06B6D4',
  },
  turkey: {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FDE047',
    distantHill: '#1E3A8A',
    foreground: '#0F172A',
    landmark: '#F59E0B',
    accent: '#FFFFFF',
    water: '#0EA5E9',
  },
  egypt: {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FBBF24',
    distantHill: '#B45309',
    foreground: '#D97706',
    landmark: '#F59E0B',
    accent: '#FEF3C7',
  },
  dubai: {
    skyTop: '#0EA5E9',
    skyBottom: '#BAE6FD',
    sun: '#FEF08A',
    distantHill: '#0369A1',
    foreground: '#0F172A',
    landmark: '#F8FAFC',
    accent: '#38BDF8',
    water: '#06B6D4',
  },
  'cairo-invitation': {
    skyTop: '#0284C7',
    skyBottom: '#FDE68A',
    sun: '#FBBF24',
    distantHill: '#B45309',
    foreground: '#92400E',
    landmark: '#F59E0B',
    accent: '#FEF3C7',
    water: '#0EA5E9',
  },
  international: {
    skyTop: '#0284C7',
    skyBottom: '#BAE6FD',
    sun: '#FDE047',
    distantHill: '#0F766E',
    foreground: '#0B1B32',
    landmark: '#38BDF8',
    accent: '#FBBF24',
  },
  travel: {
    skyTop: '#0EA5E9',
    skyBottom: '#E0F2FE',
    sun: '#FEF08A',
    distantHill: '#0284C7',
    foreground: '#0B1B32',
    landmark: '#D97706',
    accent: '#FACC15',
  },
};

function renderSunlitScene(variant: ArtworkVariantKey, p: DaylightPalette) {
  switch (variant) {
    case 'myanmar':
      return (
        <g>
          {/* Misty Bagan valley hills with golden stupas */}
          <path d="M0 158 Q90 120 195 154 T400 148 L400 194 L0 194 Z" fill={p.distantHill} fillOpacity="0.45" />
          <path d="M0 170 Q130 142 260 168 T400 162 L400 202 L0 202 Z" fill={p.foreground} fillOpacity="0.82" />
          <rect x="0" y="182" width="400" height="58" fill="#14532D" />
          {/* Distant Bagan pagodas */}
          <polygon points="64,132 54,174 74,174" fill="#B45309" />
          <polygon points="326,126 314,172 338,172" fill="#B45309" />
          {/* Main terraced Ananda-style golden stupa */}
          <rect x="134" y="156" width="132" height="30" rx="2" fill="#92400E" />
          <rect x="150" y="142" width="100" height="16" rx="2" fill="#B45309" />
          <rect x="166" y="128" width="68" height="16" rx="2" fill="#D97706" />
          <path d="M180 128 C184 96 194 74 200 50 C206 74 216 96 220 128 Z" fill="#FBBF24" />
          <line x1="200" y1="40" x2="200" y2="52" stroke="#FEF08A" strokeWidth="2.5" />
          {/* Side shrines */}
          <path d="M150 142 C152 122 158 108 162 96 C166 108 172 122 174 142 Z" fill="#F59E0B" />
          <path d="M226 142 C228 122 234 108 238 96 C242 108 248 122 250 142 Z" fill="#F59E0B" />
          {/* Foreground mist & birds */}
          <ellipse cx="200" cy="186" rx="185" ry="11" fill="#FEF3C7" fillOpacity="0.22" />
          <path d="M105 64 Q112 58 118 64 Q124 58 131 64" stroke="#78350F" strokeWidth="1.6" fill="none" strokeOpacity="0.55" />
          <path d="M262 76 Q268 71 273 76 Q278 71 284 76" stroke="#78350F" strokeWidth="1.5" fill="none" strokeOpacity="0.5" />
        </g>
      );
    case 'laos':
      return (
        <g>
          {/* Misty Mekong limestone mountains & turquoise Kuang Si cascades */}
          <path d="M0 148 Q70 92 145 138 Q225 84 310 132 L400 112 L400 185 L0 185 Z" fill={p.distantHill} fillOpacity="0.52" />
          <path d="M0 162 Q105 114 210 156 T400 146 L400 240 L0 240 Z" fill={p.foreground} />
          {/* Terraced turquoise pools */}
          <path d="M105 144 Q200 134 295 144 L348 240 L52 240 Z" fill={p.water ?? '#22D3EE'} />
          <ellipse cx="200" cy="164" rx="88" ry="12" fill="#06B6D4" />
          <ellipse cx="200" cy="194" rx="116" ry="15" fill="#0891B2" fillOpacity="0.65" />
          <path d="M138 150 Q168 158 198 150 Q228 158 262 150" stroke="#FFFFFF" strokeWidth="3.5" fill="none" strokeOpacity="0.78" />
          <path d="M114 178 Q156 188 200 178 Q244 188 286 178" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeOpacity="0.72" />
          <path d="M88 210 Q145 220 200 210 Q255 220 312 210" stroke="#FFFFFF" strokeWidth="4" fill="none" strokeOpacity="0.62" />
          {/* Luang Prabang tiered golden temple roof & tropical palms */}
          <polygon points="74,98 38,128 110,128" fill="#D97706" />
          <polygon points="74,114 44,140 104,140" fill="#F59E0B" />
          <rect x="55" y="140" width="38" height="26" fill="#FEF3C7" />
          <path d="M352 172 Q330 132 308 118 M352 172 Q350 126 334 106 M352 172 Q376 130 392 122" stroke="#064E3B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'ethiopia':
      return (
        <g>
          {/* Dramatic Simien plateau escarpment + Biete Ghiorgis monolithic stone church */}
          <path d="M0 142 L68 96 L142 126 L220 88 L304 122 L400 100 L400 190 L0 190 Z" fill="#4D7C0F" fillOpacity="0.42" />
          <path d="M0 162 Q115 112 230 156 T400 152 L400 240 L0 240 Z" fill={p.foreground} />
          <rect x="0" y="186" width="400" height="54" fill="#365314" />
          {/* Monolithic warm volcanic tuff stone courtyard & church */}
          <rect x="116" y="172" width="168" height="16" fill="#78350F" />
          <rect x="134" y="114" width="132" height="62" rx="3" fill="#B45309" />
          <rect x="142" y="122" width="116" height="54" fill="#C2410C" fillOpacity="0.6" />
          {/* Iconic cruciform roof relief */}
          <rect x="193" y="96" width="14" height="32" rx="2" fill="#FDE047" />
          <rect x="180" y="106" width="40" height="11" rx="2" fill="#FDE047" />
          {/* Stone arched windows */}
          <path d="M158 176 L158 148 Q166 138 174 148 L174 176 Z" fill="#451A03" fillOpacity="0.55" />
          <path d="M192 176 L192 142 Q200 132 208 142 L208 176 Z" fill="#FEF08A" fillOpacity="0.55" />
          <path d="M226 176 L226 148 Q234 138 242 148 L242 176 Z" fill="#451A03" fillOpacity="0.55" />
          {/* Highland acacia silhouette */}
          <line x1="68" y1="186" x2="68" y2="148" stroke="#451A03" strokeWidth="4" />
          <ellipse cx="68" cy="144" rx="28" ry="8" fill="#1A2E05" fillOpacity="0.75" />
        </g>
      );
    case 'montserrat':
      return (
        <g>
          {/* Emerald Soufriere Hills volcanic peaks + Caribbean turquoise bay */}
          <path d="M-15 168 Q85 58 205 168 Z" fill="#15803D" fillOpacity="0.75" />
          <path d="M135 168 Q265 46 395 168 Z" fill="#047857" />
          <path d="M250 168 Q340 94 420 168 Z" fill="#065F46" />
          {/* Sunlit emerald slope highlight */}
          <path d="M265 46 Q292 108 320 168 L225 168 Z" fill="#10B981" fillOpacity="0.28" />
          {/* Turquoise bay & golden beach cove */}
          <rect x="0" y="166" width="400" height="74" fill={p.water ?? '#06B6D4'} />
          <path d="M0 218 Q130 198 260 218 T400 212 L400 240 L0 240 Z" fill="#FDE68A" />
          <path d="M0 174 Q100 182 200 174 T400 174" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeOpacity="0.65" />
          <path d="M20 198 Q125 206 230 198 T400 198" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeOpacity="0.5" />
          {/* White sailboat */}
          <polygon points="274,158 296,158 282,118" fill="#FFFFFF" />
          <polygon points="298,158 310,158 296,128" fill="#E0F2FE" />
          <path d="M265 160 L315 160 L306 170 L272 170 Z" fill="#92400E" />
          {/* Left palm tree silhouette */}
          <path d="M36 226 Q48 182 58 152" stroke="#78350F" strokeWidth="4.5" fill="none" />
          <path d="M58 152 Q30 144 16 156 M58 152 Q42 128 24 134 M58 152 Q78 134 94 146 M58 152 Q84 152 96 168" stroke="#065F46" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'india':
      return (
        <g>
          {/* Yamuna garden mist + Taj Mahal ivory domes & reflecting pool */}
          <path d="M0 166 Q120 138 250 166 T400 160 L400 192 L0 192 Z" fill="#047857" fillOpacity="0.55" />
          <rect x="0" y="186" width="400" height="54" fill="#065F46" />
          {/* Marble plinth & reflecting pool */}
          <rect x="92" y="176" width="216" height="12" fill="#E2E8F0" />
          <rect x="176" y="188" width="48" height="52" fill="#38BDF8" />
          <rect x="192" y="192" width="16" height="44" fill="#F8FAFC" fillOpacity="0.35" />
          {/* Outer slender minarets */}
          <rect x="108" y="102" width="8" height="74" fill="#F8FAFC" />
          <ellipse cx="112" cy="100" rx="6" ry="5" fill="#F8FAFC" />
          <rect x="284" y="102" width="8" height="74" fill="#F8FAFC" />
          <ellipse cx="288" cy="100" rx="6" ry="5" fill="#F8FAFC" />
          {/* Main mausoleum body + central Pishtaq arch */}
          <rect x="136" y="124" width="128" height="52" fill="#FFFFFF" />
          <path d="M162 124 C158 84 184 62 200 48 C216 62 242 84 238 124 Z" fill="#F8FAFC" />
          <line x1="200" y1="36" x2="200" y2="50" stroke="#F59E0B" strokeWidth="2.5" />
          {/* Side chhatri domes */}
          <path d="M142 124 C140 108 150 100 156 94 C162 100 172 108 170 124 Z" fill="#E2E8F0" />
          <path d="M230 124 C228 108 238 100 244 94 C250 100 260 108 258 124 Z" fill="#E2E8F0" />
          <path d="M180 176 L180 142 Q200 122 220 142 L220 176 Z" fill="#0284C7" fillOpacity="0.28" />
          {/* Cypress garden framing */}
          <ellipse cx="145" cy="212" rx="8" ry="18" fill="#064E3B" />
          <ellipse cx="255" cy="212" rx="8" ry="18" fill="#064E3B" />
        </g>
      );
    case 'pakistan':
      return (
        <g>
          {/* Karakoram snow peaks + Faisal Mosque sculptural white slopes & minarets */}
          <polygon points="-20,178 86,60 198,178" fill="#0F766E" fillOpacity="0.65" />
          <polygon points="86,60 62,92 86,84 110,92" fill="#FFFFFF" fillOpacity="0.88" />
          <polygon points="205,178 312,56 420,178" fill="#065F46" fillOpacity="0.78" />
          <polygon points="312,56 286,90 312,82 338,90" fill="#FFFFFF" fillOpacity="0.88" />
          <rect x="0" y="176" width="400" height="64" fill={p.water ?? '#0EA5E9'} />
          <rect x="0" y="176" width="400" height="14" fill="#047857" />
          {/* Modern Faisal Mosque tent-roof silhouette & slender minarets */}
          <polygon points="140,176 200,98 260,176" fill="#F8FAFC" />
          <polygon points="164,176 200,118 236,176" fill="#E2E8F0" />
          <rect x="128" y="88" width="7" height="88" fill="#FFFFFF" />
          <rect x="265" y="88" width="7" height="88" fill="#FFFFFF" />
          <circle cx="200" cy="96" r="4" fill="#FBBF24" />
          {/* Water shimmer */}
          <path d="M128 202 Q200 212 272 202" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeOpacity="0.55" />
          <path d="M148 220 Q200 228 252 220" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeOpacity="0.4" />
        </g>
      );
    case 'madagascar':
      return (
        <g>
          {/* Glowing sunset Avenue of the Baobabs with water reflection & birds */}
          <path d="M0 176 Q110 156 220 174 T400 168 L400 192 L0 192 Z" fill="#B45309" fillOpacity="0.55" />
          <rect x="0" y="184" width="400" height="56" fill="#78350F" />
          {/* Warm reflecting pool down the avenue */}
          <polygon points="165,184 235,184 285,240 115,240" fill="#F59E0B" fillOpacity="0.45" />
          <ellipse cx="200" cy="208" rx="46" ry="6" fill="#FEF08A" fillOpacity="0.38" />
          {/* Organic flared Baobab silhouettes */}
          {/* Left Baobab */}
          <path d="M78 184 Q86 135 84 94 L106 94 Q104 135 112 184 Z" fill="#451A03" />
          <path d="M84 94 Q68 82 56 86 M95 94 Q94 74 88 70 M106 94 Q122 82 134 86" stroke="#451A03" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <ellipse cx="95" cy="80" rx="42" ry="14" fill="#14532D" />
          {/* Tall Center-Left Baobab */}
          <path d="M148 184 Q156 122 152 66 L176 66 Q172 122 182 184 Z" fill="#451A03" />
          <path d="M152 66 Q132 54 118 58 M164 66 Q164 46 162 42 M176 66 Q196 54 210 58" stroke="#451A03" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="164" cy="54" rx="48" ry="16" fill="#166534" />
          {/* Right Baobab */}
          <path d="M276 184 Q282 136 280 98 L302 98 Q300 136 308 184 Z" fill="#451A03" />
          <path d="M280 98 Q264 86 254 90 M291 98 Q290 80 288 76 M302 98 Q318 86 328 90" stroke="#451A03" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <ellipse cx="291" cy="84" rx="40" ry="13" fill="#14532D" />
          {/* Birds */}
          <path d="M236 62 Q242 56 248 62 Q254 56 260 62" stroke="#451A03" strokeWidth="1.6" fill="none" strokeOpacity="0.65" />
          <path d="M254 78 Q259 73 264 78 Q269 73 274 78" stroke="#451A03" strokeWidth="1.5" fill="none" strokeOpacity="0.55" />
        </g>
      );
    case 'tajikistan':
    case 'russia':
    case 'cambodia':
    case 'saudia':
    case 'morocco':
    case 'bahrain':
    default:
      return (
        <g>
          <path d="M0 176 Q105 112 215 176 T400 176 L400 240 L0 240 Z" fill={p.distantHill} />
          <rect x="0" y="184" width="400" height="56" fill={p.foreground} />
          <circle cx="200" cy="122" r="36" fill={p.landmark} fillOpacity="0.8" />
        </g>
      );
  }
}

export const DestinationArtwork: React.FC<DestinationArtworkProps> = ({
  variant,
  label,
  className = '',
}) => {
  const palette = PALETTES[variant] ?? PALETTES.international;
  const gradId = `sky-${variant}`;
  const hazeId = `haze-${variant}`;

  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={palette.skyTop} />
            <stop offset="100%" stopColor={palette.skyBottom} />
          </linearGradient>
          <radialGradient id={hazeId} cx="78%" cy="24%" r="48%">
            <stop offset="0%" stopColor={palette.sun} stopOpacity="0.65" />
            <stop offset="100%" stopColor={palette.sun} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="240" fill={`url(#${gradId})`} />
        <rect width="400" height="240" fill={`url(#${hazeId})`} />

        {/* Radiant sun & soft clouds */}
        <circle cx="310" cy="56" r="30" fill={palette.sun} fillOpacity="0.32" />
        <circle cx="310" cy="56" r="17" fill={palette.sun} fillOpacity="0.9" />
        <ellipse cx="82" cy="54" rx="36" ry="11" fill="#FFFFFF" fillOpacity="0.52" />
        <ellipse cx="104" cy="48" rx="22" ry="9" fill="#FFFFFF" fillOpacity="0.68" />
        <ellipse cx="218" cy="38" rx="28" ry="8" fill="#FFFFFF" fillOpacity="0.42" />

        {renderSunlitScene(variant, palette)}
      </svg>

      {/* Clean contrast label */}
      <div className="absolute bottom-2.5 start-3 px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-sm text-white text-[11px] font-medium flex items-center gap-1.5">
        <Globe2 className="w-3 h-3 text-[#FDE047]" aria-hidden="true" />
        <span>{label}</span>
      </div>
    </div>
  );
};

interface ResilientImageProps {
  src: string | null;
  alt: string;
  variant: ArtworkVariantKey;
  fallbackLabel: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  variant,
  fallbackLabel,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <DestinationArtwork
        variant={variant}
        label={fallbackLabel}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
