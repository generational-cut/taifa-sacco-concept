import { PageShell } from '../components/PageShell'
import { useI18n } from '../i18n/context'

export default function Contact() {
  const { t } = useI18n()
  return <PageShell title={t.pages.contact.title} />
}
