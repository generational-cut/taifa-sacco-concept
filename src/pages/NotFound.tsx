import { Link } from 'react-router'
import { PageShell } from '../components/PageShell'
import { useI18n } from '../i18n/context'
import { mainNav } from '../lib/nav'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <PageShell title={t.pages.notFound.title}>
      <p className="text-lg">{t.pages.notFound.body}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {mainNav.map(({ key, to }) => (
          <li key={to}>
            <Link to={to} className="inline-flex min-h-11 items-center rounded-full bg-leaf px-4 font-semibold text-lime-ink hover:bg-lime-light">
              {t.nav[key]}
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
