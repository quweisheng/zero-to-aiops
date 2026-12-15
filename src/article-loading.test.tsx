import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import * as articles from './content'

function deferredArticle() {
  let resolve!: (page: articles.LoadedDocPage) => void
  let reject!: (error: Error) => void
  const promise = new Promise<articles.LoadedDocPage>((ok, fail) => {
    resolve = ok
    reject = fail
  })
  return { promise, resolve, reject }
}

describe('article loading feedback', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/tech-stack')
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
    window.history.replaceState({}, '', '/')
  })

  it.each(['missing', 'rejected'])('offers recovery for a %s article', async kind => {
    const loader = vi.spyOn(articles, 'loadDocByRoute')
    if (kind === 'missing') loader.mockResolvedValueOnce(undefined)
    else loader.mockRejectedValueOnce(new TypeError('failed import'))
    render(<App />)
    expect(await screen.findByRole('alert')).toHaveTextContent('AIOps 技术栈总清单')
    expect(screen.getByRole('button', { name: '重新加载本页' })).toBeEnabled()
    expect(screen.queryByLabelText('文章加载中')).not.toBeInTheDocument()
  })

  it('keeps a slow request alive, then shows the article without a reload', async () => {
    vi.useFakeTimers()
    const pending = deferredArticle()
    vi.spyOn(articles, 'loadDocByRoute').mockReturnValueOnce(pending.promise)
    render(<App />)
    expect(screen.getByLabelText('文章加载中')).toBeInTheDocument()
    await act(async () => { vi.advanceTimersByTime(9000) })
    expect(screen.getByRole('status')).toHaveTextContent('仍在加载')
    await act(async () => pending.resolve({ ...articles.getDocByRoute('/tech-stack')!, raw: '# 到达的正文' }))
    expect(screen.getByRole('heading', { name: '到达的正文' })).toBeVisible()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('ignores a late failure from the previous article', async () => {
    const pending = deferredArticle()
    vi.spyOn(articles, 'loadDocByRoute')
      .mockReturnValueOnce(pending.promise)
      .mockResolvedValueOnce({ ...articles.getDocByRoute('/tech-stack/foundation/linux')!, raw: '# 第二门课' })
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Linux' }))
    await act(async () => pending.reject(new TypeError('old request')))
    expect(await screen.findByRole('heading', { name: '第二门课' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
