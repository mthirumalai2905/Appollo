// A full-width picture. Large and high-density screens get the 2560 px version.
export default function SceneImage({ src, className, alt = '' }) {
  const large = src.replace('.jpg', '-large.jpg')
  return (
    <img className={className} srcSet={`${src} 1600w, ${large} 2560w`} sizes="100vw" src={src} alt={alt} />
  )
}
