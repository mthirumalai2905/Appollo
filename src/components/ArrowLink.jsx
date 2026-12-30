import { Link } from 'react-router-dom'

export default function ArrowLink({ to, children, solid = false }) {
  return (
    <Link className={solid ? 'button' : 'text-link'} to={to}>
      {children}
    </Link>
  )
}
