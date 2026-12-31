// Safety and Compliance Filter for Agoza
// Strictly prohibits harmful items, drugs, narcotics, illicit substances, weapons, and ammunition.

const PROHIBITED_KEYWORDS = [
  // Drugs & Narcotics
  'drug', 'drugs', 'narcotic', 'narcotics', 'cannabis', 'weed', 'marijuana', 
  'hashish', 'cocaine', 'heroin', 'meth', 'amphetamine', 'tramadol', 'khat illegal',
  'opioid', 'pills without prescription', 'shrooms', 'psychedelic', 'ecstasy',
  'ዕጸ-ፋርስ', 'አደንዛዥ', 'መድሃኒት ያለሀኪም',
  
  // Weapons & Harmful Items
  'weapon', 'weapons', 'gun', 'guns', 'pistol', 'rifle', 'firearm', 'firearms',
  'bullet', 'bullets', 'ammunition', 'ammo', 'explosive', 'bomb', 'grenade',
  'knife assault', 'poison', 'toxic chemical', 'cyanide', 'ብረት መሳሪያ', 'ጥይት', 'ቦምብ'
];

const LATIN = /^[a-z0-9 -]+$/i;

export interface SafetyCheckResult {
  isSafe: boolean;
  violationReason?: string;
  matchedKeyword?: string;
}

export const checkSafetyCompliance = (title: string, description: string): SafetyCheckResult => {
  const combinedText = `${title} ${description}`.toLowerCase();

  for (const keyword of PROHIBITED_KEYWORDS) {
    // Latin keywords must stand as whole words ("meth" must not block "something" or
    // "method", "gun" not "burgundy"). Ethiopic has no such word breaks, so it matches anywhere.
    const hit = LATIN.test(keyword)
      ? new RegExp(`(^|[^a-z0-9])${keyword}($|[^a-z0-9])`, 'i').test(combinedText)
      : combinedText.includes(keyword);
    if (hit) {
      return {
        isSafe: false,
        violationReason: `Safety Policy Violation: The term "${keyword}" references prohibited narcotics, weapons, or harmful substances strictly banned on Agoza.`,
        matchedKeyword: keyword,
      };
    }
  }

  return { isSafe: true };
};
