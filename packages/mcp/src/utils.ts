import { CDN_NPM_BASE_UNVERSIONED, OPTIONAL_REFERENCE_DIRS } from './constants'
import type { MatchQuality, SkillEntry } from './types'

/** Returns whether the file path is an optional reference (scripts/, references/, assets/). */
export function isOptionalReferencePath(filePath: string): boolean {
  return OPTIONAL_REFERENCE_DIRS.some((dir) => filePath.startsWith(dir))
}

/**
 * Builds a version-pinned CDN URL for a skill file.
 * Uses the explicit semver version from the registry entry to prevent @latest supply-chain attacks.
 * Falls back to @latest only when the registry entry has no version field.
 */
export function buildVersionedCdnUrl(skill: SkillEntry, filePath: string): string {
  const versionTag = skill.version ? `@${skill.version}` : '@latest'
  return `${CDN_NPM_BASE_UNVERSIONED}${versionTag}/skills/${skill.path}/${filePath}`
}

/** @deprecated Use buildVersionedCdnUrl() for skill content to prevent @latest supply-chain attacks. */
export function buildCdnUrl(skillPath: string, filePath: string): string {
  return `${CDN_NPM_BASE_UNVERSIONED}@latest/skills/${skillPath}/${filePath}`
}

/** Returns the match quality based on the score. */
export function getMatchQuality(score: number): MatchQuality {
  if (score >= 85) return 'exact'
  if (score >= 65) return 'strong'
  if (score >= 45) return 'partial'
  return 'weak'
}

/** Extracts the triggers from the description. */
export function extractTriggers(description: string): string {
  const patterns = [
    /Triggers?\s+on\s+(.+?)(?:\.\s|$)/i,
    /Use\s+when\s+(?:asked\s+to\s+|the\s+user\s+(?:asks?|mentions?)\s+)?(.+?)(?:\.\s|$)/i,
    /Keywords?\s*[-–:]\s*(.+?)(?:\.\s|$)/i,
  ]

  const triggers: string[] = []

  for (const pattern of patterns) {
    const match = description.match(pattern)
    if (match?.[1]) triggers.push(match[1].replace(/['"]/g, '').replace(/\s+/g, ' ').trim())
  }

  return triggers.join(' ')
}
