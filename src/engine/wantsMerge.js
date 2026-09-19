// Merge Gemini-extracted requirements into a user's existing requirements

const SCALARS = ['bhk', 'maxRent', 'moveInDate', 'petFriendly', 'foodPreference', 'parkingNeeded', 'furnishing', 'noiseLevel', 'willingToSwapFurniture'];

export function mergeExtracted(wants = {}, extracted = {}, rawText = '') {
  const next = { ...wants };
  SCALARS.forEach(k => {
    if (extracted[k] !== undefined && extracted[k] !== null && extracted[k] !== '') next[k] = extracted[k];
  });
  const add = extracted.standardRequirements || [];
  if (add.length) {
    const key = (r) => String(r.category).toLowerCase();
    next.standardRequirements = [...(wants.standardRequirements || []).filter(r => !add.some(a => key(a) === key(r))), ...add];
  }
  if (rawText && !add.length && !SCALARS.some(k => extracted[k] !== undefined)) {
    next.customCriteria = [...(wants.customCriteria || []), rawText];
  }
  return next;
}
