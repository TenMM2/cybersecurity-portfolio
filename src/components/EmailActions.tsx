import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { emailAddress, type Content } from '../i18n/content'

/**
 * Copy and write buttons. The address is only assembled on click, so it never appears in the page
 * markup, where simple scrapers look for it.
 */
export function EmailActions({ t, className, secondaryClassName }: { t: Content; className: string; secondaryClassName: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress())
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    window.setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <>
      <button type="button" onClick={copy} className={`${className} cursor-pointer`}>
        {status === 'copied' ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
        <span aria-live="polite">{status === 'copied' ? t.footer.copied : t.footer.copy}</span>
      </button>
      <button type="button" onClick={() => window.location.assign(`mailto:${emailAddress()}`)} className={`${secondaryClassName} cursor-pointer`}>
        <Mail aria-hidden="true" className="size-4" />
        {t.footer.email}
      </button>
      {/* Without clipboard access, show the address so it can still be copied by hand. */}
      {status === 'failed' && <span className="w-full text-sm select-all">{emailAddress()}</span>}
    </>
  )
}
