import {NAV_ITEMS, type SectionId} from '../data/profile';

export interface SectionMetrics {
  id: SectionId;
  top: number;
}

const VALID_SECTION_IDS = new Set<string>(NAV_ITEMS.map((item) => item.id));

export function isValidSectionId(value: string): value is SectionId {
  return VALID_SECTION_IDS.has(value);
}

export function normalizeSectionId(hashOrId: string): SectionId {
  const cleaned = hashOrId.trim().replace(/^#/, '').toLowerCase();
  return isValidSectionId(cleaned) ? cleaned : 'home';
}

/**
 * Determines which section is currently active based on scroll position.
 * Uses a configurable activation offset (typically navbar height + buffer)
 * and selects the final section when the user has scrolled to the bottom of the page.
 */
export function resolveActiveSection(
  sections: readonly SectionMetrics[],
  scrollY: number,
  viewportHeight: number,
  documentHeight: number,
  activationOffset = 140
): SectionId {
  if (sections.length === 0) {
    return 'home';
  }

  const ordered = [...sections].sort((a, b) => a.top - b.top);
  const safeScrollY = Math.max(0, scrollY);

  // If the user is at or very close to the bottom of the document, activate the last section.
  if (documentHeight > 0 && viewportHeight > 0) {
    const distanceToBottom = documentHeight - (safeScrollY + viewportHeight);
    if (distanceToBottom <= 48 && safeScrollY > 0) {
      return ordered[ordered.length - 1].id;
    }
  }

  const probe = safeScrollY + Math.max(0, activationOffset);
  let active = ordered[0].id;

  for (const section of ordered) {
    if (section.top <= probe) {
      active = section.id;
    } else {
      break;
    }
  }

  return active;
}
