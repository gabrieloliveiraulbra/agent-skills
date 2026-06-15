/** Cache TTL for registry data (15 minutes). */
export const CACHE_TTL_MS = 15 * 60 * 1000

/** jsDelivr CDN base for the skills-catalog npm package (no version tag — callers must supply one). */
export const CDN_NPM_BASE_UNVERSIONED = 'https://cdn.jsdelivr.net/npm/@tech-leads-club/skills-catalog'

/**
 * URL of the skills registry JSON.
 * Uses @latest intentionally: the registry is only metadata (JSON), validated by Zod on arrival.
 * Skill content URLs must NOT use @latest — use buildVersionedCdnUrl() instead.
 */
export const REGISTRY_URL = `${CDN_NPM_BASE_UNVERSIONED}@latest/skills-registry.json`

/** Main skill instruction file name. */
export const SKILL_MAIN_FILE = 'SKILL.md'

/** Directory prefixes that denote optional reference files (scripts, references, assets). */
export const OPTIONAL_REFERENCE_DIRS = ['scripts/', 'references/', 'assets/'] as const

/** Max number of reference file paths to show in read_skill output. */
export const MAX_REFERENCE_FILES_DISPLAY = 50
