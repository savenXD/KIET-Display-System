/**
 * Universal Image & Google Drive URL Resolver
 * Converts Google Drive links and web image URLs into a multi-tiered fallback set.
 */
export const resolveImageUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const cleanUrl = rawUrl.trim();
  if (!cleanUrl) return null;

  // Extract Google Drive File ID (handles /file/d/ID, id=ID, /d/ID, open?id=ID)
  const driveRegex = /(?:\/d\/|id=|\/file\/d\/)([\w-]+)/;
  const match = cleanUrl.match(driveRegex);

  if (match && match[1]) {
    const fileId = match[1];
    return {
      isDrive: true,
      fileId,
      tier1: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`,
      tier2: `https://lh3.googleusercontent.com/d/${fileId}=w1200`,
      tier3: `https://drive.google.com/uc?export=view&id=${fileId}`
    };
  }

  // Standard web URL
  return {
    isDrive: false,
    fileId: null,
    tier1: cleanUrl,
    tier2: cleanUrl,
    tier3: cleanUrl
  };
};
