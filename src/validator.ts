import * as path from 'path'
import * as semver from 'semver'

function validateVersion(version: string): string {
  if (
    typeof version === 'string' &&
    (version === 'latest' || semver.valid(version) === version)
  ) {
    // valid
    return version
  }

  throw new Error('Invalid version')
}

function validateSourcePath(sourcePath: string): string {
  const normalized = path.normalize(sourcePath)
  if (
    path.isAbsolute(normalized) ||
    typeof normalized !== 'string' ||
    normalized.match(/[ ;:"'$]/)
  ) {
    throw Error('Invalid sourcePath')
  }
  return normalized
}

function validateRulesets(rulesets: string): string {
  if (typeof rulesets !== 'string' || rulesets.match(/[;:"'$"]/))
    throw new Error('Invalid rulesets')

  const normalized = rulesets.replace(/ /g, '')
  return normalized
}

function validateDownloadUrl(url: string): string {
  if (typeof url === 'string' && (url === '' || url.match(/^https?:\/\//)))
    // valid
    return url

  throw new Error('Invalid downloadUrl')
}

function validateMinimumPriority(priority: string): string {
  const validValues = ['High', 'Medium_High', 'Medium', 'Medium_Low', 'Low']
  const validIntegers = ['1', '2', '3', '4', '5']

  if (typeof priority !== 'string') {
    throw new Error('Invalid minimumPriority: must be a string')
  }

  // Check if it's a valid named priority (case-insensitive)
  if (
    validValues.some(
      v => v.toLowerCase() === priority.toLowerCase().replace(/-/g, '_')
    )
  ) {
    // Normalize the format to use underscores
    return priority.replace(/-/g, '_')
  }

  // Check if it's a valid integer 1-5
  if (validIntegers.includes(priority)) {
    return priority
  }

  throw new Error(
    `Invalid minimumPriority: must be one of ${validValues.join(', ')} or an integer 1-5`
  )
}

export {
  validateVersion,
  validateSourcePath,
  validateRulesets,
  validateDownloadUrl,
  validateMinimumPriority
}
