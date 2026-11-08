import c, { createColors, validateFormat, type ColorOptions, type ColorLevel, type ResolvedColorLevel } from 'picochroma'

const plain: string = c('Hello')
const stripped: string = c.strip(c('Hello', 'red'))
const strippedLines: string[] = ['one', 'two'].map(c.strip)
const detachedStrip: (text: string) => string = createColors({ level: 0 }).strip
// @ts-expect-error strip requires text.
c.strip()
// @ts-expect-error strip takes string text only.
c.strip(123)
// @ts-expect-error strip returns a string.
const wrongStrip: number = c.strip('Hello')
const styled: string = c('Hello', 'bold red bg-white')
const optional: string = c('Hello', undefined)
const custom: string = c('Hello', 'rgb(#ff8800) bgrgb(0, 0, 0)')
const configured: string = c('Hello', String('format from configuration'))
const nested: string = c('Before ' + c('inside', 'blue') + ' after', 'red')

const level: ColorLevel = 'truecolor'
const options: ColorOptions = { level, stream: 'stderr' }
const instance: typeof c = createColors(options)
const resolved: ResolvedColorLevel = instance.level
const defaultLevel: 0 | 16 | 256 | 'truecolor' = c.level
// @ts-expect-error The resolved level is read-only.
instance.level = 0
// @ts-expect-error Automatic detection always resolves to a concrete level.
const unresolved: 'auto' = c.level
const errorText: string = instance('Error', 'red bold')
createColors()('Auto')
createColors({ level: 0 })('Plain', 'red')
createColors({ level: 16 })('ANSI', 'rgb(#f00)')
createColors({ level: 256 })('Indexed', 'rgb(#f00)')
createColors({ level: 'auto', stream: 'stdout' })('Auto')
// @ts-expect-error Invalid color level.
createColors({ level: 24 })
// @ts-expect-error Invalid stream name.
createColors({ stream: 'stdin' })
// @ts-expect-error Configured functions still require string text.
instance(123)
// @ts-expect-error Configured functions still require string formats.
instance('Text', false)

// @ts-expect-error Text is required.
c()
// @ts-expect-error The documented text parameter is a string.
c(123)
// @ts-expect-error Null is not text.
c(null)
// @ts-expect-error Formats must be strings.
c('Hello', ['bold', 'red'])
// @ts-expect-error Null is not a format.
c('Hello', null)
// @ts-expect-error The function returns text, not a number.
const wrong: number = c('Hello', 'red')
const success = c.style('green bold')
const successText: string = success('Done')
const reusable: (text: string) => string = instance.style('rgb(#f00)')
const unstyled: string = c.style()('Plain')
const mapped: string[] = ['one', 'two'].map(success)
// @ts-expect-error Reusable styles require a text argument.
success()
// @ts-expect-error Reusable styles accept string text only.
success(42)
// @ts-expect-error The style factory accepts a format string.
c.style(['red'])
// @ts-expect-error Reusable functions return strings.
const wrongReusable: number = success('Done')

const issues: import('picochroma').FormatIssue[] = c.validateFormat('gren bold')
// @ts-expect-error Validation accepts a format string.
c.validateFormat(123)
const namedIssues: import('picochroma').FormatIssue[] = validateFormat('rgb()')
