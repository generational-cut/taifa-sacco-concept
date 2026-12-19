import { PageShell } from '../components/PageShell'
import { useI18n } from '../i18n/context'

export default function Home() {
  const { t } = useI18n()
  return <PageShell title={t.pages.home.title} accent={t.pages.home.accent} />
}
