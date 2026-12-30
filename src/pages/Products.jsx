import Closing from '../components/Closing'
import PageHero from '../components/PageHero'
import ProductCards from '../components/ProductCards'
import { useLanguage } from '../i18n'
import usePageTitle from '../usePageTitle'

export default function Products() {
  const { t } = useLanguage()
  usePageTitle(t('Products', 'Produkter'))

  return (
    <>
      <PageHero
        title={t('Three products, one property record', 'Tre produkter, ett eiendomsregister')}
        lead={t(
          'Appollo FDVU keeps the record. AirApp takes it out into the building. Astrid helps you find answers in it and get the work done.',
          'Appollo FDVU holder orden på opplysningene. AirApp tar dem med ut i bygget. Astrid hjelper deg med å finne svar i dem og få jobben gjort.',
        )}
      />
      <section className="section section--flush" data-theme="light">
        <div className="container">
          <ProductCards />
        </div>
      </section>
      <Closing />
    </>
  )
}
