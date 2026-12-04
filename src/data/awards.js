const AWARDS_CACHE_KEY = 'kiet-display-awards-v1';

const normalizeAward = (record) => Object.fromEntries(
  Object.entries(record)
    .filter(([, value]) => typeof value === 'string' || typeof value === 'number')
    .map(([key, value]) => [key, String(value).trim()])
);

const AWARD_IMAGE_FIELD = 'Google drive Link of event pictures for magazine /website updation(sharing mode should be on)';

export const selectAwards = (records) => {
  if (!Array.isArray(records)) return [];

  const awards = records
    .filter((record) => record && typeof record === 'object' && !Array.isArray(record))
    .map(normalizeAward)
    .filter((record) => {
      const studentName = record['Student Name'] || '';
      const teamNameKey = Object.keys(record).find((key) => key.toLowerCase().includes('team name'));
      const rollNumber = record['Student University Roll Number'] || '';

      if (studentName.includes('Outside State') || studentName.includes('Inside State')) return false;
      return (studentName || record[teamNameKey]) && rollNumber.length > 5 && record['Event Name/ Title'];
    });

  return awards.reverse()
    .sort((a, b) => Number(Boolean(b[AWARD_IMAGE_FIELD])) - Number(Boolean(a[AWARD_IMAGE_FIELD])))
    .slice(0, 10);
};

const cachedFields = new Set([
  'Student Name',
  'Event Name/ Title',
  'Your position /Achievement',
  'Achievement_Date ',
  'Short Description about the event',
  'Winning Amount/ Stipend (if any for hackathon/ internship or any other extra curricular event)',
  'Organization \n[Organization in which event happened]',
  AWARD_IMAGE_FIELD,
  'year',
  'section',
]);

const cacheRecord = (record) => Object.fromEntries(
  Object.entries(normalizeAward(record))
    .filter(([key]) => cachedFields.has(key) || key.toLowerCase().includes('team name'))
);

export function readCachedAwards() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(AWARDS_CACHE_KEY));
    if (!Array.isArray(stored)) return [];

    return stored
      .filter((record) => record && typeof record === 'object' && !Array.isArray(record))
      .map(cacheRecord)
      .filter((record) => record['Event Name/ Title'])
      .slice(0, 10);
  } catch {
    return [];
  }
}

export function saveCachedAwards(awards) {
  try {
    window.localStorage.setItem(AWARDS_CACHE_KEY, JSON.stringify(awards.map(cacheRecord)));
  } catch {
    // The current session can display awards even when browser storage is unavailable.
  }
}
