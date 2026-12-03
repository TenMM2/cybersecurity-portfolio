/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { EmailActions } from './components/EmailActions'
import { content } from './i18n/content'

describe('security', () => {
  it('sends the hardening headers on every route', () => {
    const [rule] = JSON.parse(readFileSync('vercel.json', 'utf8')).headers
    expect(rule.source).toBe('/(.*)')
    const keys = rule.headers.map((header: { key: string }) => header.key)
    expect(keys).toEqual(
      expect.arrayContaining(['X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy', 'Content-Security-Policy']),
    )
  })

  it('has no inline script, which the content security policy would block', () => {
    expect(readFileSync('index.html', 'utf8')).not.toMatch(/<script(?![^>]*\bsrc=)/)
  })

  it('keeps the address out of the markup', () => {
    const html = renderToStaticMarkup(createElement(EmailActions, { t: content.en, className: '', secondaryClassName: '' }))
    expect(html).not.toMatch(/mailto|@/)
    expect(html).toContain('Copy email')
  })
})
