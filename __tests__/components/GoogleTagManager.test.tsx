import React from 'react'
import { renderToString } from 'react-dom/server'
import GoogleTagManager, { GoogleTagManagerNoScript } from '../../src/components/google-tag-manager'

let mockGtmId = ''

jest.mock('../../src/lib/analytics.config', () => ({
  get GTM_ID() {
    return mockGtmId
  },
}))

// React suppresses <noscript> children in client-side renders (jsdom).
// We use server-side renderToString to verify the noscript markup.

describe('GoogleTagManagerNoScript component', () => {
  const render = () => renderToString(<GoogleTagManagerNoScript />)

  beforeEach(() => {
    mockGtmId = 'GTM-TEST123'
  })

  it('should render a noscript element', () => {
    expect(render()).toContain('<noscript>')
  })

  it('should contain an iframe pointing to GTM', () => {
    expect(render()).toContain('googletagmanager.com/ns.html')
    expect(render()).toContain('GTM-TEST123')
  })

  it('should have the iframe hidden', () => {
    expect(render()).toContain('height="0"')
    expect(render()).toContain('width="0"')
  })

  it('should have an accessible title on the iframe', () => {
    expect(render()).toContain('title="Google Tag Manager"')
  })
})

describe('without a container ID', () => {
  it.each(['', '  '])('renders nothing for %j', (id) => {
    mockGtmId = id
    expect(renderToString(<GoogleTagManager />)).toBe('')
    expect(renderToString(<GoogleTagManagerNoScript />)).toBe('')
  })
})
