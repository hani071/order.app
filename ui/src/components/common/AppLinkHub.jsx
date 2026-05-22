import { Link } from 'react-router-dom'
import { APP_LINK_HUB, DEV_ENTRY_URL } from '../../constants/routes.js'

export default function AppLinkHub() {
  const entryUrl =
    typeof window !== 'undefined' ? window.location.origin : DEV_ENTRY_URL

  return (
    <section className="link-hub">
      <h1>컴퓨터 부품 주문</h1>
      <p className="link-hub__lead">
        아래 주소 <strong>하나만</strong> 브라우저에 열면 모든 화면으로 이동할 수
        있습니다.
      </p>
      <a href={entryUrl} className="link-hub__entry">
        {entryUrl}
      </a>

      {APP_LINK_HUB.map(({ group, links }) => (
        <div key={group} className="link-hub__group">
          <h2>{group}</h2>
          <ul className="link-hub__list">
            {links.map(({ to, label, note }) => (
              <li key={`${group}-${to}-${label}`}>
                <Link to={to}>{label}</Link>
                {note && <span className="link-hub__note">{note}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}
