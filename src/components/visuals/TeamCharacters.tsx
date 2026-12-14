import React, { useId } from 'react';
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
  jacketTop: string;
  jacketBottom: string;
  jacketShadow: string;
  sleeveBack: string;
  cuffColor: string;
  accent: string;
  shirtColor: string;
  hairBase: string;
  hairHighlight: string;
  browColor: string;
  skinLight: string;
  skinMid: string;
  skinShadow: string;
  trouserLight: string;
  trouserDark: string;
  shoeUpper: string;
  hasGlasses?: boolean;
}

const CHARACTER_STYLES: Record<CharacterId, CharacterStyle> = {
  nazarii: {
    fullName: 'Nazarii Voitiuk',
    defaultRole: 'Full-Stack Developer & Team Lead',
    jacketTop: '#294880',
    jacketBottom: '#192F59',
    jacketShadow: '#122140',
    sleeveBack: '#1B315C',
    cuffColor: '#132445',
    accent: '#4F8CFF',
    shirtColor: '#EBF2FF',
    hairBase: '#22283A',
    hairHighlight: '#3E4969',
    browColor: '#252B3D',
    skinLight: '#F7D7C2',
    skinMid: '#EBBFA4',
    skinShadow: '#D49E82',
    trouserLight: '#1D2842',
    trouserDark: '#12192C',
    shoeUpper: '#202D4C',
    hasGlasses: true,
  },
  andrii: {
    fullName: 'Andrii Vlasenko',
    defaultRole: 'QA Engineer',
    jacketTop: '#1F586E',
    jacketBottom: '#13394A',
    jacketShadow: '#0D2936',
    sleeveBack: '#143D4D',
    cuffColor: '#0E2D3A',
    accent: '#7BE7FF',
    shirtColor: '#E8FAFF',
    hairBase: '#3E2E26',
    hairHighlight: '#614A3E',
    browColor: '#3B2B23',
    skinLight: '#F5D2BA',
    skinMid: '#E6B799',
    skinShadow: '#CE9678',
    trouserLight: '#1B263B',
    trouserDark: '#111828',
    shoeUpper: '#1C2E3F',
    hasGlasses: false,
  },
  maksym: {
    fullName: 'Maksym Basok',
    defaultRole: 'Frontend Developer',
    jacketTop: '#3A417D',
    jacketBottom: '#242957',
    jacketShadow: '#1A1E42',
    sleeveBack: '#272C5C',
    cuffColor: '#1D2147',
    accent: '#8D7CFF',
    shirtColor: '#F0F1FF',
    hairBase: '#2E2638',
    hairHighlight: '#4E4161',
    browColor: '#2E2638',
    skinLight: '#F8D9C5',
    skinMid: '#ECC1A7',
    skinShadow: '#D5A084',
    trouserLight: '#1E2540',
    trouserDark: '#13172B',
    shoeUpper: '#25294A',
    hasGlasses: false,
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
      return { headRotate: -3, torsoRotate: 1.5, leftArmRotate: 9, rightArmRotate: -28, rightForearmRotate: -48, propType: 'magnifier' };
    case 'inspecting':
      return { headRotate: 3, torsoRotate: 1.5, leftArmRotate: 7, rightArmRotate: -24, rightForearmRotate: -44, propType: 'magnifier' };
    case 'reaching':
      return { headRotate: -3, torsoRotate: 2, leftArmRotate: 10, rightArmRotate: -52, rightForearmRotate: -26, propType: 'module' };
    case 'connecting':
      return { headRotate: -2, torsoRotate: 1.5, leftArmRotate: -10, rightArmRotate: -46, rightForearmRotate: -32, propType: 'module' };
    case 'configuring':
      return { headRotate: 3, torsoRotate: 1.5, leftArmRotate: -16, rightArmRotate: -26, rightForearmRotate: -50, propType: 'laptop' };
    case 'carrying':
      return { headRotate: 1, torsoRotate: -1, leftArmRotate: -14, rightArmRotate: -22, rightForearmRotate: -48, propType: 'folder' };
    case 'uploading':
      return { headRotate: -4, torsoRotate: 2, leftArmRotate: -8, rightArmRotate: -48, rightForearmRotate: -28, propType: 'folder' };
    case 'checking':
      return { headRotate: 3, torsoRotate: 1.5, leftArmRotate: -12, rightArmRotate: -24, rightForearmRotate: -46, propType: 'checklist' };
    case 'arranging':
      return { headRotate: -2, torsoRotate: 1.5, leftArmRotate: -16, rightArmRotate: -40, rightForearmRotate: -34, propType: 'wireframe' };
    case 'presenting':
      return { headRotate: -2, torsoRotate: 0.5, leftArmRotate: 7, rightArmRotate: -42, rightForearmRotate: -28 };
    case 'idle':
    default:
      return { headRotate: 0, torsoRotate: 0, leftArmRotate: 6, rightArmRotate: -6, rightForearmRotate: -6 };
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
  const uid = useId().replace(/:/g, '');
  const style = CHARACTER_STYLES[character];
  const kin = getPoseKinematics(pose);
  const roleText = customRole ?? style.defaultRole;

  const svgWidth = Math.round(168 * scale);
  const svgHeight = Math.round(238 * scale);

  const floorGradId = `tc-floor-${uid}`;
  const skinGradId = `tc-skin-${uid}`;
  const jacketGradId = `tc-jacket-${uid}`;
  const trouserGradId = `tc-trouser-${uid}`;

  // Counter-rotate hand props so every prop sits naturally upright in the hand
  const propCounterRotate = -(kin.torsoRotate + kin.rightArmRotate + kin.rightForearmRotate);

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
            <radialGradient id={floorGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={style.accent} stopOpacity="0.22" />
              <stop offset="65%" stopColor="#060A16" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#060A16" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={skinGradId} x1="25%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor={style.skinLight} />
              <stop offset="62%" stopColor={style.skinMid} />
              <stop offset="100%" stopColor={style.skinShadow} />
            </linearGradient>

            <linearGradient id={jacketGradId} x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor={style.jacketTop} />
              <stop offset="100%" stopColor={style.jacketBottom} />
            </linearGradient>

            <linearGradient id={trouserGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={style.trouserLight} />
              <stop offset="100%" stopColor={style.trouserDark} />
            </linearGradient>
          </defs>

          {/* Soft grounded floor shadow */}
          <ellipse cx="90" cy="239" rx="46" ry="9" fill={`url(#${floorGradId})`} />
          <ellipse cx="90" cy="238.5" rx="31" ry="4" fill="#050814" fillOpacity="0.6" />

          <g transform={facing === 'left' ? 'translate(180 0) scale(-1 1)' : undefined}>
            {/* Legs & Modern Sneakers */}
            <g>
              {/* Left Leg (slightly behind) */}
              <path
                d="M 69 158 L 66 227 C 66 231 70 233 75 233 L 81 233 C 84 233 86 230 86 226 L 89 162 Z"
                fill={style.trouserDark}
              />
              {/* Right Leg (front) */}
              <path
                d="M 91 162 L 95 226 C 95 230 97 233 101 233 L 108 233 C 112 233 114 230 114 226 L 111 158 Z"
                fill={`url(#${trouserGradId})`}
              />
              {/* Subtle front-leg crease highlight */}
              <path
                d="M 99 170 L 101 224"
                stroke="#FFFFFF"
                strokeOpacity="0.06"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Left Sneaker */}
              <path
                d="M 64 229 C 64 225 68 224 73 224 L 82 225 C 86 226 89 229 89 233 L 89 236 L 64 236 Z"
                fill={style.shoeUpper}
              />
              <rect x="63.5" y="233.5" width="26" height="3.8" rx="1.9" fill="#DCE7FA" />
              <rect x="65" y="228.5" width="4" height="3.5" rx="1" fill={style.accent} fillOpacity="0.85" />

              {/* Right Sneaker */}
              <path
                d="M 95 229 C 95 225 99 224 104 224 L 113 225 C 118 226 122 229 122 233 L 122 236 L 95 236 Z"
                fill={style.shoeUpper}
              />
              <rect x="94.5" y="233.5" width="28" height="3.8" rx="1.9" fill="#E6EEFC" />
              <rect x="96" y="228.5" width="4.5" height="3.5" rx="1" fill={style.accent} />
            </g>

            {/* Pure vertical breathing wrapper (no CSS rotation -> zero SVG transform-origin drift) */}
            <motion.g
              initial={false}
              animate={{ y: reducedMotion ? 0 : [0, -1.2, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Articulated Upper Body pivoted cleanly in SVG space around waist (90, 162) */}
              <g transform={`translate(90, 162) rotate(${kin.torsoRotate})`}>
                {/* Back / Left Arm — Pivoted cleanly at shoulder (-24, -64) */}
                <g transform={`translate(-24, -64) rotate(${kin.leftArmRotate})`}>
                  {/* Seamless rounded shoulder cap */}
                  <circle cx="0" cy="0" r="8.8" fill={style.sleeveBack} />
                  {/* Smooth natural sleeve */}
                  <path
                    d="M -8 1 C -10.5 18 -10 35 -7 52 L 5 51 C 4.5 35 6 18 8 1 Z"
                    fill={style.sleeveBack}
                  />
                  {/* Neat cuff */}
                  <rect x="-7.6" y="48" width="13" height="5" rx="2.2" fill={style.cuffColor} />
                  {/* Soft natural hand */}
                  <ellipse cx="-1" cy="57.5" rx="5.6" ry="6.2" fill={style.skinMid} />
                  <ellipse cx="3.6" cy="55.8" rx="2.3" ry="3.2" fill={style.skinShadow} />
                </g>

                {/* Torso & Character-Specific Smart-Casual Tech Apparel */}
                <g>
                  {/* Main sculpted torso silhouette */}
                  <path
                    d="M -26 -66 C -24 -74 -13 -78 0 -78 C 13 -78 24 -74 26 -66 L 24 -1 C 24 3 20 5 15 5 L -15 5 C -20 5 -24 3 -24 -1 Z"
                    fill={`url(#${jacketGradId})`}
                  />

                  {/* Subtle top shoulder light sheen */}
                  <path
                    d="M -22 -69 C -15 -76 15 -76 22 -69"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.14"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />

                  {/* Soft side shadow for volume */}
                  <path
                    d="M -26 -66 L -24 -1 C -24 3 -20 5 -15 5 L -12 5 L -15 -68 C -19 -68 -23 -67 -26 -66 Z"
                    fill={style.jacketShadow}
                    fillOpacity="0.42"
                  />

                  {/* Nazarii: Tailored tech overshirt over clean crewneck tee */}
                  {character === 'nazarii' && (
                    <>
                      <path d="M -9.5 -77 C -5 -71 5 -71 9.5 -77 L 7 -47 L -7 -47 Z" fill={style.shirtColor} />
                      <path
                        d="M -9.5 -77 L -6 -44 L -6 4 M 9.5 -77 L 6 -44 L 6 4"
                        fill="none"
                        stroke="#0D1933"
                        strokeOpacity="0.45"
                        strokeWidth="1.4"
                      />
                      <path d="M -11.5 -77 L -6 -57 L -14.5 -62 Z" fill={style.jacketTop} />
                      <path d="M 11.5 -77 L 6 -57 L 14.5 -62 Z" fill={style.jacketTop} />
                      <rect x="8.5" y="-51" width="11" height="11.5" rx="2.5" fill={style.jacketShadow} fillOpacity="0.65" />
                      <line x1="9.5" y1="-48.5" x2="18.5" y2="-48.5" stroke={style.accent} strokeWidth="1.6" strokeLinecap="round" />
                    </>
                  )}

                  {/* Andrii: Modern quarter-zip tech pullover with collar & QA badge */}
                  {character === 'andrii' && (
                    <>
                      <path d="M -9 -77 C -5 -72 5 -72 9 -77 L 5 -66 L -5 -66 Z" fill={style.shirtColor} />
                      <line x1="0" y1="-72" x2="0" y2="-42" stroke="#0B222E" strokeWidth="2.2" strokeLinecap="round" />
                      <line x1="0" y1="-71" x2="0" y2="-44" stroke={style.accent} strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" />
                      <rect x="-2" y="-45" width="4" height="6" rx="1.5" fill={style.accent} />
                      <path d="M -24 -58 Q 0 -53 24 -58" fill="none" stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="1.2" />
                      <rect x="8.5" y="-46" width="10.5" height="12" rx="2.5" fill="#0B1526" stroke={style.accent} strokeOpacity="0.7" strokeWidth="1" />
                      <path d="M 11 -40 L 12.7 -38.3 L 16 -42" fill="none" stroke="#34D399" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </>
                  )}

                  {/* Maksym: Designer crewneck sweater over crisp collared shirt */}
                  {character === 'maksym' && (
                    <>
                      <path d="M -10 -78 L -2 -67 L -11 -68 Z" fill={style.shirtColor} />
                      <path d="M 10 -78 L 2 -67 L 11 -68 Z" fill={style.shirtColor} />
                      <path
                        d="M -11 -76 C -6 -68 6 -68 11 -76"
                        fill="none"
                        stroke={style.cuffColor}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M -24 -32 L 24 -48 L 24 -38 L -24 -22 Z"
                        fill={style.accent}
                        fillOpacity="0.16"
                      />
                      <rect x="-23.5" y="-2" width="47" height="6.5" rx="3" fill={style.cuffColor} />
                    </>
                  )}
                </g>

                {/* Neck & Expressive Head — Pivoted cleanly at neck base (0, -78) */}
                <g transform={`translate(0, -78) rotate(${kin.headRotate})`}>
                  {/* Neck */}
                  <rect x="-7" y="-14" width="14" height="18" rx="6" fill={style.skinMid} />
                  <ellipse cx="0.5" cy="-10" rx="7.5" ry="4" fill={style.skinShadow} fillOpacity="0.65" />

                  {/* Ears */}
                  <ellipse cx="-20" cy="-32" rx="4.2" ry="6" fill={style.skinMid} />
                  <ellipse cx="-19.5" cy="-32" rx="2.1" ry="3.2" fill={style.skinShadow} fillOpacity="0.55" />
                  <ellipse cx="20" cy="-32" rx="4.2" ry="6" fill={style.skinLight} />
                  <ellipse cx="19.5" cy="-32" rx="2.1" ry="3.2" fill={style.skinShadow} fillOpacity="0.45" />

                  {/* Natural sculpted head silhouette */}
                  <path
                    d="M -20 -38 C -20 -54 -11 -62 0 -62 C 11 -62 20 -54 20 -38 C 20 -23 13 -11 0 -11 C -13 -11 -20 -23 -20 -38 Z"
                    fill={`url(#${skinGradId})`}
                  />

                  {/* Subtle warm cheek glow */}
                  <ellipse cx="-9.5" cy="-26" rx="4.4" ry="2.4" fill="#E88B7B" fillOpacity="0.22" />
                  <ellipse cx="12.5" cy="-26" rx="4.4" ry="2.4" fill="#E88B7B" fillOpacity="0.22" />

                  {/* Friendly Expressive Eyes */}
                  <g>
                    <ellipse cx="-5.5" cy="-34" rx="3.9" ry="4.3" fill="#FFFFFF" />
                    <circle cx="-4.8" cy="-34" r="2.45" fill="#182035" />
                    <circle cx="-3.9" cy="-35.2" r="0.95" fill="#FFFFFF" />

                    <ellipse cx="9.5" cy="-34" rx="3.9" ry="4.3" fill="#FFFFFF" />
                    <circle cx="10.2" cy="-34" r="2.45" fill="#182035" />
                    <circle cx="11.1" cy="-35.2" r="0.95" fill="#FFFFFF" />

                    {/* Eyebrows */}
                    <path
                      d="M -9.8 -41.5 Q -5.5 -43.8 -1.5 -41.8"
                      fill="none"
                      stroke={style.browColor}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 5.5 -41.8 Q 9.5 -43.8 13.8 -41.5"
                      fill="none"
                      stroke={style.browColor}
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />

                    {/* Subtle sculpted nose */}
                    <path
                      d="M 2.3 -33.2 Q 4.2 -29 1.6 -27.6"
                      fill="none"
                      stroke={style.skinShadow}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {/* Warm approachable smile */}
                    <path
                      d="M -3.2 -21.5 Q 2.4 -17.4 8.2 -21.5"
                      fill="none"
                      stroke="#A66B56"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Distinct Modern Hairstyles */}
                  {character === 'nazarii' && (
                    <g>
                      <path
                        d="M -21 -35 C -22 -47 -17 -62 -2 -64 C 12 -66 22 -58 22 -44 C 22 -39 21 -36 19.5 -34 C 19 -43 14 -48 5 -49 C -5 -50 -13 -48 -17 -40 C -18.5 -37 -19.5 -35 -21 -35 Z"
                        fill={style.hairBase}
                      />
                      <path
                        d="M -12 -56 C -4 -61 8 -61 15 -54 C 8 -55 -2 -55 -12 -56 Z"
                        fill={style.hairHighlight}
                        fillOpacity="0.6"
                      />
                    </g>
                  )}

                  {character === 'andrii' && (
                    <g>
                      <path
                        d="M -21 -35 C -22 -51 -14 -64 0 -64 C 14 -64 22 -53 21 -36 C 19 -44 14 -47 8 -46 C 4 -45 2 -48 -2 -47 C -8 -46 -14 -46 -18 -39 C -19.5 -37 -20 -35 -21 -35 Z"
                        fill={style.hairBase}
                      />
                      <path
                        d="M -11 -57 Q 0 -62 12 -56 Q 1 -57 -11 -57 Z"
                        fill={style.hairHighlight}
                        fillOpacity="0.65"
                      />
                    </g>
                  )}

                  {character === 'maksym' && (
                    <g>
                      <path
                        d="M -22 -33 C -24 -49 -17 -64 -1 -65 C 14 -66 23 -55 22 -38 C 21.5 -35 20.5 -34 19.5 -34 C 19 -44 13 -49 3 -47 C -3 -46 -9 -43 -15 -42 C -18 -41 -20 -37 -22 -33 Z"
                        fill={style.hairBase}
                      />
                      <path
                        d="M -8 -57 C 2 -63 14 -60 19 -51 C 11 -54 2 -55 -8 -57 Z"
                        fill={style.hairHighlight}
                        fillOpacity="0.62"
                      />
                    </g>
                  )}

                  {/* Sleek Modern Eyeglasses for Nazarii */}
                  {style.hasGlasses && (
                    <g>
                      <rect
                        x="-12.5"
                        y="-39.8"
                        width="13.5"
                        height="10.8"
                        rx="3.8"
                        fill="#7BE7FF"
                        fillOpacity="0.08"
                        stroke="#5A77AD"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="3.2"
                        y="-39.8"
                        width="13.5"
                        height="10.8"
                        rx="3.8"
                        fill="#7BE7FF"
                        fillOpacity="0.08"
                        stroke="#5A77AD"
                        strokeWidth="1.5"
                      />
                      <path d="M 1 -34.5 Q 2.1 -35.8 3.2 -34.5" fill="none" stroke="#5A77AD" strokeWidth="1.5" />
                      <line x1="-19.5" y1="-34.8" x2="-12.5" y2="-34.8" stroke="#5A77AD" strokeWidth="1.3" />
                      <line x1="16.7" y1="-34.8" x2="19.8" y2="-34.8" stroke="#5A77AD" strokeWidth="1.3" />
                      <line x1="-9.8" y1="-37.8" x2="-7.2" y2="-35.2" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.1" strokeLinecap="round" />
                      <line x1="5.8" y1="-37.8" x2="8.4" y2="-35.2" stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="1.1" strokeLinecap="round" />
                    </g>
                  )}
                </g>

                {/* Front / Right Articulated Arm — Pivoted cleanly at shoulder (23, -64) */}
                <g transform={`translate(23, -64) rotate(${kin.rightArmRotate})`}>
                  {/* Seamless rounded shoulder cap */}
                  <circle cx="0" cy="0" r="8.8" fill={style.jacketTop} />
                  {/* Smooth upper arm sleeve down to elbow (1.5, 29) */}
                  <path
                    d="M -7.5 1 L 8.2 0 C 9.5 11 9.2 21 8 29 L -5 29 C -6.5 20 -7 11 -7.5 1 Z"
                    fill={`url(#${jacketGradId})`}
                  />
                  {/* Seamless rounded elbow joint */}
                  <circle cx="1.5" cy="29" r="6.8" fill={style.jacketBottom} />

                  {/* Articulated Forearm — Pivoted cleanly at elbow (1.5, 29) */}
                  <g transform={`translate(1.5, 29) rotate(${kin.rightForearmRotate})`}>
                    {/* Smooth forearm sleeve down to wrist (0, 26) */}
                    <path d="M -6.4 0 L 6.4 0 L 5.1 25 L -5.1 25 Z" fill={style.jacketBottom} />
                    {/* Neat sleeve cuff */}
                    <rect x="-5.6" y="22.5" width="11.2" height="4.8" rx="2" fill={style.cuffColor} />

                    {/* Natural Hand (palm + subtle thumb) */}
                    <ellipse cx="0" cy="31" rx="5.5" ry="6" fill={style.skinLight} />
                    <ellipse cx="-4.3" cy="29.5" rx="2.3" ry="3.2" fill={style.skinMid} />

                    {/* Contextual Hand Props — Anchored at palm (2, 31) and counter-rotated upright */}
                    {kin.propType && (
                      <g transform={`translate(2, 31) rotate(${propCounterRotate})`}>
                        {kin.propType === 'magnifier' && (
                          <g transform="translate(8, -12) rotate(22)">
                            <line x1="-5" y1="7" x2="-11" y2="16" stroke="#94B8F0" strokeWidth="3.2" strokeLinecap="round" />
                            <circle cx="0" cy="-2" r="10.5" fill="#4F8CFF" fillOpacity="0.16" stroke="#7BE7FF" strokeWidth="2.2" />
                            <path d="M -5 -6 A 6.5 6.5 0 0 1 3 -7" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
                          </g>
                        )}

                        {kin.propType === 'folder' && (
                          <g transform="translate(-2, -16) rotate(-8)">
                            <rect x="0" y="0" width="28" height="21" rx="3" fill="#1B2440" stroke="#7BE7FF" strokeWidth="1.5" />
                            <path d="M 0 5.5 L 10 5.5 L 13 2 L 28 2" fill="none" stroke="#4F8CFF" strokeWidth="1.2" />
                            <line x1="5" y1="11" x2="21" y2="11" stroke="#AEB9CC" strokeWidth="1.4" strokeLinecap="round" />
                            <line x1="5" y1="15.5" x2="16" y2="15.5" stroke="#AEB9CC" strokeWidth="1.4" strokeLinecap="round" />
                          </g>
                        )}

                        {kin.propType === 'checklist' && (
                          <g transform="translate(-2, -24) rotate(-6)">
                            <rect x="0" y="0" width="24" height="30" rx="3" fill="#151C2F" stroke="#34D399" strokeWidth="1.5" />
                            <rect x="7" y="-2.5" width="10" height="4" rx="1.5" fill="#34D399" />
                            <path d="M 4.5 10 L 7.5 13 L 12 7.5" fill="none" stroke="#34D399" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            <line x1="15" y1="10.5" x2="20" y2="10.5" stroke="#AEB9CC" strokeWidth="1.4" strokeLinecap="round" />
                            <path d="M 4.5 19.5 L 7.5 22.5 L 12 17" fill="none" stroke="#34D399" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                            <line x1="15" y1="20" x2="20" y2="20" stroke="#AEB9CC" strokeWidth="1.4" strokeLinecap="round" />
                          </g>
                        )}

                        {kin.propType === 'laptop' && (
                          <g transform="translate(-4, -18) rotate(-8)">
                            <rect x="0" y="0" width="28" height="19" rx="2.5" fill="#151C2F" stroke="#4F8CFF" strokeWidth="1.5" />
                            <line x1="4.5" y1="5.5" x2="18" y2="5.5" stroke="#7BE7FF" strokeWidth="1.5" strokeLinecap="round" />
                            <line x1="4.5" y1="10" x2="22" y2="10" stroke="#4F8CFF" strokeWidth="1.3" strokeLinecap="round" />
                            <line x1="4.5" y1="14" x2="14" y2="14" stroke="#AEB9CC" strokeWidth="1.3" strokeLinecap="round" />
                          </g>
                        )}

                        {kin.propType === 'module' && (
                          <g transform="translate(8, -10)">
                            <rect x="-10" y="-10" width="20" height="20" rx="4.5" fill="#1B2440" stroke="#7BE7FF" strokeWidth="1.6" />
                            <circle cx="0" cy="0" r="4.2" fill="#4F8CFF" />
                            <circle cx="0" cy="0" r="1.8" fill="#7BE7FF" />
                          </g>
                        )}

                        {kin.propType === 'wireframe' && (
                          <g transform="translate(-2, -18) rotate(-6)">
                            <rect x="0" y="0" width="28" height="20" rx="3" fill="#151C2F" stroke="#8D7CFF" strokeWidth="1.5" />
                            <rect x="3.5" y="3.5" width="21" height="3.8" rx="1" fill="#8D7CFF" fillOpacity="0.5" />
                            <rect x="3.5" y="9.5" width="8.5" height="6.8" rx="1" fill="#4F8CFF" fillOpacity="0.4" />
                            <rect x="14.5" y="9.5" width="10" height="6.8" rx="1" fill="#7BE7FF" fillOpacity="0.35" />
                          </g>
                        )}
                      </g>
                    )}
                  </g>
                </g>
              </g>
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
