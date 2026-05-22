import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes.js'

/**
 * @param {{ title: string }} props
 */
export default function AdminPlaceholderPage({ title }) {
  return (
    <section>
      <h1>{title}</h1>
      <p className="page-placeholder">구현 예정</p>
      <p>
        <Link to={ROUTES.home}>← 상품 목록</Link>
        {' · '}
        <Link to={ROUTES.admin}>대시보드</Link>
      </p>
    </section>
  )
}
