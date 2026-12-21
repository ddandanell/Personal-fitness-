import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="not-found">
      <figure className="page-intro-media">
        <img
          src="/images/editorial/lombok-gili-private-training-stay-2.webp"
          srcSet="/images/editorial/lombok-gili-private-training-stay-2-640.webp 640w, /images/editorial/lombok-gili-private-training-stay-2.webp 1440w"
          sizes="100vw"
          alt="A quiet villa terrace prepared for a private session"
          width="1440"
          height="960"
          loading="eager"
          decoding="async"
        />
      </figure>
      <div className="content-shell">
        <p className="eyebrow">404 / Page not found</p>
        <h1>This page is not here.</h1>
        <p>The address may be incomplete or the page may have moved. Explore our personal packs and group sessions or return to the homepage.</p>
        <div className="cluster">
          <Link to="/" className="button button-primary"><ArrowLeft size={16} />Return home</Link>
          <Link to="/pricing" className="button button-outline">See prices<ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
