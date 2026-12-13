import React from 'react';
import { motion } from 'motion/react';

export type CharacterId = 'nazarii' | 'andrii' | 'maksym';

export type CharacterPose =
  | 'idle'
  | 'searching'
  | 'reaching'
  | 'connecting'
  | 'configuring'
  | 'carrying'
  | 'uploading'
  | 'inspecting'
  | 'checking'
  | 'arranging'
  | 'presenting';

interface TeamCharacterProps {
  character: CharacterId;
  pose?: CharacterPose;
  facing?: 'right' | 'left';
  scale?: number;
  showRole?: boolean;
  customRole?: string;
  hideLabel?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

interface CharacterStyle {
  fullName: string;
  defaultRole: string;
  jacketPrimary: string;
  jacketAccent: string;
  shirtColor: string;
  hairColor: string;
  skinColor: string;
  trouserColor: string;
  hasGlasses?: boolean;
  accentGlow: string;
}

const CHARACTER_STYLES: Record<CharacterId, CharacterStyle> = {
  nazarii: {
    fullName: 'Nazarii Voitiuk',
    defaultRole: 'Full-Stack Developer & Team Lead',
    jacketPrimary: '#1D335E',
    jacketAccent: '#4F8CFF',
    shirtColor: '#D6E4FF',
    hairColor: '#1E2538',
    skinColor: '#E8C5B0',
    trouserColor: '#12192B',
    hasGlasses: true,
    accentGlow: '#4F8CFF',
  },
  andrii: {
    fullName: 'Andrii Vlasenko',
    defaultRole: 'QA Engineer',
    jacketPrimary: '#173A4A',
    jacketAccent: '#38BDF8',
    shirtColor: '#D9F5FF',
    hairColor: '#2A2730',
    skinColor: '#E5BEA6',
    trouserColor: '#111827',
    hasGlasses: false,
    accentGlow: '#7BE7FF',
  },
  maksym: {
    fullName: 'Maksym Basok',
    defaultRole: 'Frontend Developer',
    jacketPrimary: '#232B52',
    jacketAccent: '#8D7CFF',
    shirtColor: '#E5E7FF',
    hairColor: '#252130',
    skinColor: '#EBC8B3',
    trouserColor: '#13182A',
    hasGlasses: false,
    accentGlow: '#8D7CFF',
  },
};

interface PoseKinematics {
  headRotate: number;
  torsoRotate: number;
  leftArmRotate: number;
  rightArmRotate: number;
  rightForearmRotate: number;
  propType?: 'laptop' | 'folder' | 'checklist' | 'magnifier' | 'wireframe' | 'module';
}

function getPoseKinematics(pose: CharacterPose): PoseKinematics {
  switch (pose) {
    case 'searching':
      return { headRotate: -10, torsoRotate: 4, leftArmRotate: 18, rightArmRotate: -62, rightForearmRotate: -24, propType: 'magnifier' };
    case 'reaching':
      return { headRotate: -6, torsoRotate: 5, leftArmRotate: 14, rightArmRotate: -96, rightForearmRotate: -8, propType: 'module' };
    case 'connecting':
      return { headRotate: -4, torsoRotate: 3, leftArmRotate: -44, rightArmRotate: -78, rightForearmRotate: -15, propType: 'module' };
    case 'configuring':
      return { headRotate: 6, torsoRotate: 3, leftArmRotate: -32, rightArmRotate: -54, rightForearmRotate: -28, propType: 'laptop' };
    case 'carrying':
      return { headRotate: 2, torsoRotate: -2, leftArmRotate: -38, rightArmRotate: -46, rightForearmRotate: -35, propType: 'folder' };
    case 'uploading':
      return { headRotate: -8, torsoRotate: 6, leftArmRotate: -22, rightArmRotate: -88, rightForearmRotate: -12, propType: 'folder' };
    case 'inspecting':
      return { headRotate: 8, torsoRotate: 4, leftArmRotate: -28, rightArmRotate: -68, rightForearmRotate: -30, propType: 'magnifier' };
    case 'checking':
      return { headRotate: 5, torsoRotate: 2, leftArmRotate: -36, rightArmRotate: -56, rightForearmRotate: -25, propType: 'checklist' };
    case 'arranging':
      return { headRotate: -4, torsoRotate: 3, leftArmRotate: -46, rightArmRotate: -76, rightForearmRotate: -20, propType: 'wireframe' };
    case 'presenting':
      return { headRotate: -3, torsoRotate: 0, leftArmRotate: 10, rightArmRotate: -72, rightForearmRotate: -16 };
    case 'idle':
    default:
      return { headRotate: 0, torsoRotate: 0, leftArmRotate: 6, rightArmRotate: -8, rightForearmRotate: -6 };
  }
}

export const TeamCharacter: React.FC<TeamCharacterProps> = ({
  character,
  pose = 'idle',
  facing = 'right',
  scale = 1,
  showRole = false,
  customRole,
  hideLabel = false,
  reducedMotion = false,
  className = '',
}) => {
  const style = CHARACTER_STYLES[character];
  const kin = getPoseKinematics(pose);
  const roleText = customRole ?? style.defaultRole;

  const svgWidth = Math.round(168 * scale);
  const svgHeight = Math.round(238 * scale);

  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      <div className="relative" style={{ width: svgWidth, height: svgHeight }}>
        <svg
          viewBox="0 0 180 250"
          width={svgWidth}
          height={svgHeight}
          className="overflow-visible"
          role="img"
          aria-label={`${style.fullName} — ${roleText}`}
        >
          <defs>
            <radialGradient id={`floor-shadow-${character}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={style.accentGlow} stopOpacity="0.28" />
              <stop offset="70%" stopColor="#070B16" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#070B16" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle grounded floor ring */}
          <ellipse cx="90" cy="238" rx="48" ry="10" fill={`url(#floor-shadow-${character})`} />
          <ellipse
            cx="90"
            cy="238"
            rx="38"
            ry="6.5"
            fill="none"
            stroke={style.jacketAccent}
            strokeOpacity="0.32"
            strokeWidth="1"
          />

          <g transform={facing === 'left' ? 'translate(180 0) scale(-1 1)' : undefined}>
            {/* Legs */}
            <g>
              <path
                d="M 73 162 L 69 228 C 69 233 77 235 82 233 L 86 168 Z"
                fill={style.trouserColor}
                stroke="#253252"
                strokeWidth="1.2"
              />
              <path
                d="M 94 166 L 101 228 C 102 233 111 234 114 231 L 108 162 Z"
                fill={style.trouserColor}
                stroke="#253252"
                strokeWidth="1.2"
              />
              {/* Footwear */}
              <path d="M 67 228 L 86 228 L 88 236 L 66 236 Z" fill="#1F2B47" rx="3" />
              <path d="M 99 228 L 120 229 L 122 236 L 99 236 Z" fill="#1F2B47" rx="3" />
            </g>

            {/* Articulated upper body with subtle breathing */}
            <motion.g
              initial={false}
              animate={{
                rotate: kin.torsoRotate,
                y: reducedMotion ? 0 : [0, -1.8, 0],
              }}
              transition={{
                rotate: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{ transformOrigin: '90px 162px' }}
            >
              {/* Back/Left Arm */}
              <motion.g
                initial={false}
                animate={{ rotate: kin.leftArmRotate }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '67px 95px' }}
              >
                <path
                  d="M 65 92 C 53 108 50 132 54 152 L 66 150 C 64 134 66 114 74 98 Z"
                  fill={style.jacketPrimary}
                  stroke={style.jacketAccent}
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <circle cx="60" cy="154" r="6.5" fill={style.skinColor} />
              </motion.g>

              {/* Torso & Professional Tech Jacket */}
              <path
                d="M 63 90 C 66 82 78 78 90 78 C 102 78 114 82 117 90 L 114 166 L 66 166 Z"
                fill={style.jacketPrimary}
                stroke={style.jacketAccent}
                strokeOpacity="0.5"
                strokeWidth="1.4"
              />
              {/* Inner shirt V & collar */}
              <path d="M 81 79 L 90 108 L 99 79 Z" fill={style.shirtColor} />
              {/* Technical seam accent stripe */}
              <path
                d="M 73 84 L 71 164 M 107 84 L 109 164"
                stroke={style.jacketAccent}
                strokeWidth="1.6"
                strokeOpacity="0.65"
              />
              {/* Distinct ID badge line on lapel */}
              <rect
                x="97"
                y="108"
                width="10"
                height="13"
                rx="2"
                fill="#0B1020"
                stroke={style.jacketAccent}
                strokeWidth="1.1"
              />
              <line x1="99" y1="113" x2="105" y2="113" stroke={style.jacketAccent} strokeWidth="1.2" />

              {/* Neck & Head */}
              <motion.g
                initial={false}
                animate={{ rotate: kin.headRotate }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '90px 76px' }}
              >
                <rect x="83" y="66" width="14" height="16" rx="5" fill={style.skinColor} />
                {/* Head */}
                <rect x="69" y="28" width="42" height="46" rx="18" fill={style.skinColor} />
                {/* Stylized Hair Silhouette */}
                {character === 'nazarii' && (
                  <path
                    d="M 68 46 C 67 28 79 20 93 21 C 106 22 114 30 112 45 C 107 36 96 34 83 36 C 75 37 71 41 68 46 Z"
                    fill={style.hairColor}
                  />
                )}
                {character === 'andrii' && (
                  <path
                    d="M 68 48 C 67 27 78 21 91 21 C 105 21 113 29 112 46 C 106 39 98 35 88 35 C 77 35 72 40 68 48 Z"
                    fill={style.hairColor}
                  />
                )}
                {character === 'maksym' && (
                  <path
                    d="M 67 49 C 66 25 81 19 95 20 C 109 22 114 32 112 47 C 104 37 92 33 78 38 C 72 40 70 44 67 49 Z"
                    fill={style.hairColor}
                  />
                )}

                {/* Minimal facial features */}
                <circle cx="85" cy="50" r="2.2" fill="#151C2F" />
                <circle cx="101" cy="50" r="2.2" fill="#151C2F" />
                <path
                  d="M 88 61 Q 94 64 99 61"
                  fill="none"
                  stroke="#9F7865"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Glasses for Nazarii */}
                {style.hasGlasses && (
                  <g stroke="#7BE7FF" strokeWidth="1.5" fill="#4F8CFF" fillOpacity="0.12">
                    <rect x="78" y="45" width="13" height="10" rx="3" />
                    <rect x="95" y="45" width="13" height="10" rx="3" />
                    <line x1="91" y1="50" x2="95" y2="50" />
                  </g>
                )}
              </motion.g>

              {/* Front/Right Articulated Arm + Action Prop */}
              <motion.g
                initial={false}
                animate={{ rotate: kin.rightArmRotate }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: '112px 94px' }}
              >
                {/* Upper arm */}
                <path
                  d="M 106 90 L 120 94 L 125 130 L 111 132 Z"
                  fill={style.jacketPrimary}
                  stroke={style.jacketAccent}
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
                {/* Forearm */}
                <motion.g
                  initial={false}
                  animate={{ rotate: kin.rightForearmRotate }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: '118px 128px' }}
                >
                  <path
                    d="M 112 126 L 124 126 L 126 156 L 114 156 Z"
                    fill={style.jacketPrimary}
                    stroke={style.jacketAccent}
                    strokeOpacity="0.5"
                    strokeWidth="1.2"
                  />
                  {/* Hand */}
                  <circle cx="120" cy="160" r="6.8" fill={style.skinColor} />

                  {/* Contextual Hand Props */}
                  {kin.propType === 'folder' && (
                    <g transform="translate(116, 146) rotate(22)">
                      <rect x="0" y="0" width="32" height="24" rx="3" fill="#1B2440" stroke="#7BE7FF" strokeWidth="1.5" />
                      <path d="M 0 6 L 12 6 L 15 2 L 32 2" fill="none" stroke="#4F8CFF" strokeWidth="1.2" />
                      <line x1="6" y1="12" x2="24" y2="12" stroke="#AEB9CC" strokeWidth="1.4" />
                      <line x1="6" y1="17" x2="19" y2="17" stroke="#AEB9CC" strokeWidth="1.4" />
                    </g>
                  )}

                  {kin.propType === 'magnifier' && (
                    <g transform="translate(119, 152) rotate(35)">
                      <line x1="0" y1="8" x2="0" y2="22" stroke="#7BE7FF" strokeWidth="3" strokeLinecap="round" />
                      <circle cx="0" cy="-2" r="11" fill="#4F8CFF" fillOpacity="0.18" stroke="#7BE7FF" strokeWidth="2.2" />
                    </g>
                  )}

                  {kin.propType === 'checklist' && (
                    <g transform="translate(114, 146) rotate(18)">
                      <rect x="0" y="0" width="26" height="32" rx="3" fill="#151C2F" stroke="#34D399" strokeWidth="1.6" />
                      <path d="M 5 10 L 8 13 L 13 7" fill="none" stroke="#34D399" strokeWidth="1.8" />
                      <line x1="16" y1="10" x2="22" y2="10" stroke="#AEB9CC" strokeWidth="1.4" />
                      <path d="M 5 20 L 8 23 L 13 17" fill="none" stroke="#34D399" strokeWidth="1.8" />
                      <line x1="16" y1="20" x2="22" y2="20" stroke="#AEB9CC" strokeWidth="1.4" />
                    </g>
                  )}

                  {kin.propType === 'laptop' && (
                    <g transform="translate(106, 148) rotate(34)">
                      <rect x="0" y="0" width="32" height="20" rx="2.5" fill="#151C2F" stroke="#4F8CFF" strokeWidth="1.6" />
                      <line x1="5" y1="6" x2="20" y2="6" stroke="#7BE7FF" strokeWidth="1.5" />
                      <line x1="5" y1="11" x2="25" y2="11" stroke="#4F8CFF" strokeWidth="1.3" />
                      <line x1="5" y1="15" x2="16" y2="15" stroke="#AEB9CC" strokeWidth="1.3" />
                    </g>
                  )}

                  {kin.propType === 'module' && (
                    <g transform="translate(115, 148) rotate(35)">
                      <rect x="0" y="0" width="22" height="22" rx="4" fill="#1B2440" stroke="#7BE7FF" strokeWidth="1.6" />
                      <circle cx="11" cy="11" r="4" fill="#4F8CFF" />
                    </g>
                  )}

                  {kin.propType === 'wireframe' && (
                    <g transform="translate(112, 145) rotate(24)">
                      <rect x="0" y="0" width="30" height="22" rx="3" fill="#151C2F" stroke="#8D7CFF" strokeWidth="1.5" />
                      <rect x="4" y="4" width="22" height="4" rx="1" fill="#8D7CFF" fillOpacity="0.45" />
                      <rect x="4" y="11" width="9" height="7" rx="1" fill="#4F8CFF" fillOpacity="0.35" />
                      <rect x="16" y="11" width="10" height="7" rx="1" fill="#7BE7FF" fillOpacity="0.3" />
                    </g>
                  )}
                </motion.g>
              </motion.g>
            </motion.g>
          </g>
        </svg>
      </div>

      {!hideLabel && (
        <div className="mt-1.5 flex flex-col items-center text-center">
          <span
            className="text-base font-semibold tracking-tight text-[#F4F7FB] whitespace-nowrap"
            style={{ textShadow: '0 2px 12px rgba(11,16,32,0.9)' }}
          >
            {style.fullName}
          </span>
          {showRole && (
            <span className="mt-0.5 text-xs font-medium text-[#AEB9CC] whitespace-nowrap">
              {roleText}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
