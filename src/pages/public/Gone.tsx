import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export default function Gone() {
  return (
    <section className="not-found">
      <figure className="page-intro-media">
        <img
          src="/images/editorial/private-island-personal-trainer-2.webp"
          srcSet="/images/editorial/private-island-personal-trainer-2-640.webp 640w, /images/editorial/private-island-personal-trainer-2.webp 1440w"
          sizes="100vw"
          alt="A quiet private training setting prepared for a home session"
          width="1440"
          height="960"
          loading="eager"
          decoding="async"
        />
      </figure>
      <div className="content-shell">
        <p className="eyebrow">410 / No longer published</p>
        <h1>This page is no longer available.</h1>
        <p>The public offer is private strength training, private yoga, mat Pilates, mobility, boxing fitness and guided meditation at your villa or home. Older catalogue, directory and review pages have been taken down.</p>
        <div className="cluster">
          <Link to="/" className="button button-primary"><ArrowLeft size={16} />Return home</Link>
          <Link to="/services" className="button button-outline">See session prices<ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
