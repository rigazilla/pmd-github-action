import * as path from 'path'
import * as validator from '../src/validator'

describe('pmd-github-action-validator', function () {
  it('validate input version', () => {
    expect(validator.validateVersion('latest')).toBe('latest')
    expect(validator.validateVersion('6.40.0')).toBe('6.40.0')
  })

  it('validate input version should throw', () => {
    expect(() => validator.validateVersion('; /bin/bash')).toThrow(
      'Invalid version'
    )
  })

  it('validate source path', () => {
    expect(validator.validateSourcePath('.')).toBe('.')
    expect(validator.validateSourcePath('./src')).toBe('src')
    expect(validator.validateSourcePath('src')).toBe('src')
    expect(validator.validateSourcePath('src/main/java')).toBe(
      path.normalize('src/main/java')
    )
  })

  it('validate source path should throw', () => {
    expect(() => validator.validateSourcePath('/src')).toThrow(
      'Invalid sourcePath'
    )
    expect(() => validator.validateSourcePath('; /bin/bash')).toThrow(
      'Invalid sourcePath'
    )
  })

  it('validate rulesets list', () => {
    expect(validator.validateRulesets('ruleset.xml')).toBe('ruleset.xml')
    expect(validator.validateRulesets('rulesets/java/quickstart.xml')).toBe(
      'rulesets/java/quickstart.xml'
    )
    expect(
      validator.validateRulesets('rulesets/java/quickstart.xml,ruleset.xml')
    ).toBe('rulesets/java/quickstart.xml,ruleset.xml')
    expect(
      validator.validateRulesets('rulesets/java/quickstart.xml, ruleset.xml')
    ).toBe('rulesets/java/quickstart.xml,ruleset.xml')
  })

  it('validate rulesets should throw', () => {
    expect(() => validator.validateRulesets('; /bin/bash')).toThrow(
      'Invalid rulesets'
    )
  })

  test('validate download url', () => {
    expect(() => validator.validateDownloadUrl('foo')).toThrow(
      'Invalid downloadUrl'
    )
    expect(validator.validateDownloadUrl('')).toBe('')
    expect(
      validator.validateDownloadUrl(
        'https://sourceforge.net/projects/pmd/files/pmd/7.0.0-SNAPSHOT/pmd-bin-7.0.0-SNAPSHOT.zip/download'
      )
    ).toBe(
      'https://sourceforge.net/projects/pmd/files/pmd/7.0.0-SNAPSHOT/pmd-bin-7.0.0-SNAPSHOT.zip/download'
    )
  })

  test('validate minimum priority with string values', () => {
    expect(validator.validateMinimumPriority('High')).toBe('High')
    expect(validator.validateMinimumPriority('Medium_High')).toBe('Medium_High')
    expect(validator.validateMinimumPriority('Medium')).toBe('Medium')
    expect(validator.validateMinimumPriority('Medium_Low')).toBe('Medium_Low')
    expect(validator.validateMinimumPriority('Low')).toBe('Low')
  })

  test('validate minimum priority with case insensitive values', () => {
    expect(validator.validateMinimumPriority('high')).toBe('high')
    expect(validator.validateMinimumPriority('MEDIUM_HIGH')).toBe('MEDIUM_HIGH')
    expect(validator.validateMinimumPriority('medium')).toBe('medium')
  })

  test('validate minimum priority with hyphen instead of underscore', () => {
    expect(validator.validateMinimumPriority('Medium-High')).toBe('Medium_High')
    expect(validator.validateMinimumPriority('medium-low')).toBe('medium_low')
  })

  test('validate minimum priority with integer values', () => {
    expect(validator.validateMinimumPriority('1')).toBe('1')
    expect(validator.validateMinimumPriority('2')).toBe('2')
    expect(validator.validateMinimumPriority('3')).toBe('3')
    expect(validator.validateMinimumPriority('4')).toBe('4')
    expect(validator.validateMinimumPriority('5')).toBe('5')
  })

  test('validate minimum priority should throw for invalid values', () => {
    expect(() => validator.validateMinimumPriority('0')).toThrow(
      'Invalid minimumPriority'
    )
    expect(() => validator.validateMinimumPriority('6')).toThrow(
      'Invalid minimumPriority'
    )
    expect(() => validator.validateMinimumPriority('invalid')).toThrow(
      'Invalid minimumPriority'
    )
    expect(() => validator.validateMinimumPriority('')).toThrow(
      'Invalid minimumPriority'
    )
  })
})
