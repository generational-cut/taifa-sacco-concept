import { PageShell } from '../components/PageShell'
import { useI18n } from '../i18n/context'

export default function Products() {
  const { t } = useI18n()
  return <PageShell title={t.pages.products.title} />
}
