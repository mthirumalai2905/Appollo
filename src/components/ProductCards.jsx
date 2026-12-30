import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n'
import { products } from '../products'
import SceneImage from './SceneImage'

export default function ProductCards() {
  const { t } = useLanguage()

  return (
    <div className="products">
      {products.map((product) => (
        <Link
          key={product.to}
          to={product.to}
          className={`product product--${product.to.split('/').pop()}`}
        >
          <div className="product__media">
            {product.scene ? <SceneImage src={product.image} /> : <img src={product.image} alt="" />}
          </div>
          <div className="product__copy">
            <h3>{product.name}</h3>
            <p className="product__line">{t(...product.line)}</p>
            <p>{t(...product.text)}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
