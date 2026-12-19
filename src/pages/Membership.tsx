import { PageShell } from '../components/PageShell'
import { useI18n } from '../i18n/context'

export default function Membership() {
  const { t } = useI18n()
  return <PageShell title={t.pages.membership.title} />
}
