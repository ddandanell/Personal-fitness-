import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Eyebrow, IntroText, PageIntro } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import StructuredData from '@/components/StructuredData'
import { getBlogPost, indexableBlogPosts, relatedPosts } from '@/data/blog'
import { isNoindexPath } from '@/data/publicOffer'
import { getResource, resources } from '@/data/content'
import { ArticleBody } from '@/lib/articleMarkup'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF, SITE_ORIGIN } from '@/data/company'
import { EditorialPhoto, pageImage, responsiveSource } from '@/components/EditorialPhoto'
import { seoOverride } from '@/data/seoOverrides'
import { collectionJsonLd } from '@/lib/schema'
import { trackWhatsApp } from '@/lib/analytics'
import { WHATSAPP_DISPLAY, whatsappDraftUrl } from '@/lib/whatsapp'
import NotFound from './NotFound'

function wordCount(markdown: string) {
  return markdown.trim().split(/\s+/).filter((token) => /[A-Za-z0-9]/.test(token)).length
}

export function BlogIndex() {
  return (
    <>
      <StructuredData data={collectionJsonLd(
        'Personal trainer Bali and Jakarta guides',
        '/resources',
        'Guides to in-villa private strength training, Jakarta home sessions, private yoga, boxing fitness, guided meditation, prices and programmes.',
        [...indexableBlogPosts.map((post) => ({ name: post.title, url: '/resources/' + post.slug })), ...resources.map((item) => ({ name: item.title, url: '/resources/' + item.slug }))],
      )} />
      <PageIntro
        eyebrow="Blog"
        title="Practical guides for a villa or home session."
        description="Understand private session formats, prices and preparation, with practical guidance for a home or villa session in Bali and Jakarta."
      />
      <section className="section">
        <div className="shell">
          <div className="section-title">
            <div>
              <Eyebrow>Start here</Eyebrow>
              <h2>Start with the essentials.</h2>
              <p>Compare <Link to="/services">fitness services</Link>, check <Link to="/service-areas">travel areas</Link> or explore <Link to="/solutions">options for companies and hosts</Link>. Read our <Link to="/editorial-policy">editorial policy</Link>.</p>
            </div>
          </div>
          <div className="resource-grid">
            {indexableBlogPosts.map((post) => (
              <Link to={`/resources/${post.slug}`} className="resource-card" key={post.slug}>
                <img className="blog-card-image" src={post.image} srcSet={responsiveSource(post.image)} sizes="(max-width: 700px) 90vw, 30vw" alt={post.imageAlt || post.title} loading="lazy" width="1200" height="800" />
                <p className="eyebrow">{post.city} · {post.service}</p>
                <h3 lang={post.lang}>{seoOverride('/resources/' + post.slug)?.h1 || post.title}{post.lang === 'id' ? ' (ID)' : ''}</h3>
                <p lang={post.lang}>{post.description}</p>
                <span className="text-link">Read the guide<ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section-compact section-light">
        <div className="shell">
          <div className="section-title">
            <div>
              <Eyebrow>Shorter notes</Eyebrow>
              <h2>Useful session notes.</h2>
            </div>
          </div>
          <div className="resource-grid">
            {resources.map((item) => (
              <Link to={`/resources/${item.slug}`} className="resource-card" key={item.slug}>
                <img className="blog-card-image" src={pageImage('/resources/' + item.slug)?.src} srcSet={responsiveSource(pageImage('/resources/' + item.slug)?.src || '')} sizes="(max-width: 700px) 90vw, 30vw" alt={pageImage('/resources/' + item.slug)?.alt || item.title} loading="lazy" width="1200" height="800" />
                <p className="eyebrow">{item.eyebrow} · {item.minutes} min</p>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function BlogArticle() {
  const { slug } = useParams()
  const post = slug ? getBlogPost(slug) : undefined
  const note = slug && !post ? getResource(slug) : undefined
  if (!post && !note) return <NotFound />

  if (note && !post) {
    const words = note.body.join(' ').trim().split(/\s+/).length
    return (
      <>
        <StructuredData data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: note.title,
              description: note.summary,
              datePublished: '2026-11-14',
              ...(['train-in-a-bali-villa', 'jakarta-apartment-session', 'what-your-quote-contains', 'programmes-versus-drop-in'].includes(note.slug) ? { dateModified: '2026-12-19' } : {}),
              wordCount: words,
              inLanguage: 'en',
              mainEntityOfPage: SITE_ORIGIN + '/resources/' + note.slug,
              author: { '@type': 'Organization', name: 'PersonalFitness.id' },
              publisher: { '@type': 'Organization', name: 'PersonalFitness.id' },
            },
            ...(note.faqs?.length ? [{
              '@type': 'FAQPage',
              mainEntity: note.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
            }] : []),
          ],
        }} />
        <PageIntro eyebrow={note.eyebrow} title={note.title} description={note.summary} />
        <section className="section-compact"><div className="shell"><EditorialPhoto path={'/resources/' + note.slug} eager /></div></section>
        <section className="section">
          <div className="content-shell privacy-prose">
            {note.body.map((p) => <p key={p}><IntroText text={p} /></p>)}
            {note.slug === 'beginners-private-training' && (
              <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto', margin: '1.5rem 0' }}>
                <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
                  <thead>
                    <tr>
                      <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>First-Visit Checklist Item</th>
                      <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>What Beginners Actually Need</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Floor Space</strong></td>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>A dry, clear indoor or shaded rectangle (approx. 2m × 2.5m) with coffee tables shifted aside.</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Equipment</strong></td>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>None required to buy. Coach brings portable mats and bands; any existing villa or building gear is optional.</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>60-Minute Flow</strong></td>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>10-min mobility warm-up &amp; pacing check, 40-min controlled technique work, 10-min cool-down and next-session notes.</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Best Starting Pack</strong></td>
                      <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>3-session personal pack via <Link to="/personal-training">private strength training</Link> or <Link to="/programmes">personal packs</Link> to build confidence without overcommitting.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
            <p>Compare <Link to="/programmes">3, 5 and 10-session packs</Link> or see <Link to="/group-sessions">group sessions for three or more</Link>. Check <Link to="/pricing">the total for your group or pack</Link> before you enquire.</p>
            {note.slug === 'jakarta-apartment-session' && <p>Check <Link to="/jakarta">Jakarta service areas</Link> before arranging apartment access.</p>}
            {note.slug === 'train-in-a-bali-villa' && <p>Check <Link to="/bali">Bali travel coverage</Link> for your villa.</p>}
            {note.slug === 'couples-private-yoga' && <p>For other locations, see <Link to="/private-yoga">private yoga at home</Link>.</p>}
            <Link to="/contact" className="button button-primary">Use this in an enquiry<ArrowUpRight size={16} /></Link>
          </div>
        </section>
        {note.faqs && note.faqs.length > 0 && (
          <section className="section-compact section-light">
            <div className="content-shell faq-list">
              {note.faqs.map(([q, a]) => (
                <details className="faq-item" key={q}>
                  <summary><span>{q}</span></summary>
                  <div className="faq-body"><p>{a}</p></div>
                </details>
              ))}
            </div>
          </section>
        )}
      </>
    )
  }

  if (!post) return <NotFound />
  if (post.lang === 'id') {
    const words = wordCount(post.body)
    return <>
      <ArticleSchema post={post} words={words} />
      <PageIntro eyebrow="Panduan kebugaran" title={post.title} description={post.description} />
      <section className="section" lang="id">
        <div className="shell article-cover"><EditorialPhoto path={'/resources/' + post.slug} eager /></div>
        <div className="article-layout">
          <article><ArticleBody markdown={post.body} /></article>
          <aside className="article-aside">
            <h2>Pilih jenis latihan</h2>
            <p><Link to="/id/paket-personal">Paket latihan personal</Link></p>
            <p><Link to="/id/sesi-grup">Sesi grup</Link></p>
            <p><Link to="/id/harga">Bandingkan harga</Link></p>
          </aside>
        </div>
      </section>
      {post.faqs.length > 0 && <section className="content-shell section-compact" lang="id">
        <h2>Pertanyaan umum</h2>
        {post.faqs.map(item => <details className="faq-item" key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
      </section>}
    </>
  }
  const related = relatedPosts(post.slug).filter(item => item.lang !== 'id')
  const words = wordCount(post.body)
  const safeLanding = isNoindexPath(post.landingPage) ? '/services' : post.landingPage
  const safeLandingLabel = isNoindexPath(post.landingPage) ? 'services directory' : post.landingLabel || post.service
  const business = safeLanding.startsWith('/solutions/')
  const travel = ['/travel-personal-trainer', '/yacht-personal-trainer'].includes(safeLanding)
  const enquiry = business ? safeLanding + '#proposal-form' : travel ? '/contact#service=travel-assignment' : '/contact'
  const question = business ? 'Please send me the next steps for a property partnership.' : travel ? 'Can you check my itinerary for a travel assignment?' : 'Can you check my dates and send a written quote?'

  return (
    <>
      <ArticleSchema post={post} words={words} />
      <PageIntro eyebrow={post.date} title={post.title} description={post.description}>
        <p className="article-kicker">{Math.max(1, Math.round(words / 220))} minute read · PersonalFitness.id editorial</p>
      </PageIntro>
      <section className="section">
        <div className="shell article-cover"><EditorialPhoto path={'/resources/' + post.slug} eager /></div>
        <div className="article-layout">
          <article>
            <ArticleBody markdown={post.body} />
            {['personal-trainer-for-hotel-guests-bali', 'rainy-season-workout-bali'].includes(post.slug) && <p>Check <Link to="/bali">Bali training locations and travel rules</Link> for your accommodation.</p>}
            {post.slug === 'private-wellness-villa-estate-buyout' && <p>For a multi-day stay, explore <Link to="/solutions/retreats">retreat staffing</Link>. For an island estate, review <Link to="/solutions/remote-indonesia">remote travel arrangements</Link>.</p>}
            {post.slug === 'travel-training-couples-and-groups' && <p>Staying in Bali or Jakarta? Compare <Link to="/group-sessions">a single local group session</Link> for three or more guests.</p>}
            <div className="article-cta">
              <p>See <Link to={safeLanding}>{safeLandingLabel}</Link> for details. Contact us on WhatsApp at {WHATSAPP_DISPLAY} or email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>.</p>
              <div className="cluster">
                <Link to={safeLanding} className="button button-dark">{business ? 'Explore the partnership' : safeLanding === '/pricing' ? 'Compare prices' : 'Explore options'}<ArrowUpRight size={16} /></Link>
                <Link to={enquiry} className="button button-outline">{business ? 'Request a proposal' : 'Check availability'}</Link>
                <a className="button button-primary" href={whatsappDraftUrl(`Hi PersonalFitness.id, I read “${post.title}”. ${question}`)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('article')}>WhatsApp us</a>
              </div>
            </div>
          </article>
          <aside className="article-aside">
            <p className="eyebrow">Use this page</p>
            <h2>What to do after you read it.</h2>
            {business ? <p>Read the <Link to="/partner-terms">villa partner terms</Link> and compare <Link to="/solutions">company and partner options</Link>. Send the number of properties, areas and dates for a proposal.</p>
              : travel ? <p>Compare <Link to="/travel-personal-trainer">travel assignments</Link> with <Link to="/yacht-personal-trainer">onboard personal training</Link>. For multi-location staffing, see <Link to="/solutions/remote-indonesia">remote assignments across Indonesia</Link>.</p>
              : <p>Check <Link to="/service-areas">your area</Link>, then compare <Link to="/programmes">private packs</Link> and <Link to="/group-sessions">one-off group sessions</Link>. View <Link to="/pricing">prices by headcount</Link> before sharing your dates.</p>}
          </aside>
        </div>
      </section>
      {post.faqs.length > 0 && (
        <section className="section-compact section-light">
          <div className="content-shell">
            <div className="section-title"><div><Eyebrow>Quick answers</Eyebrow><h2>Your questions answered.</h2></div></div>
            <div className="faq-list">
              {post.faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary><span>{item.q}</span></summary>
                  <div className="faq-body"><p>{item.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="section-compact">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Keep reading</Eyebrow><h2>More guides for your next session.</h2></div></div>
          <div className="resource-grid">
            {related.map((item) => (
              <Link to={`/resources/${item.slug}`} className="resource-card" key={item.slug}>
                <img className="blog-card-image" src={item.image} srcSet={responsiveSource(item.image)} sizes="(max-width: 700px) 90vw, 30vw" alt={item.imageAlt || item.service + ' at a villa or home'} loading="lazy" width="1200" height="800" decoding="async" />
                <p className="eyebrow">{item.city}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand dark title={business ? 'Plan guest fitness at your properties' : travel ? 'Check your itinerary' : 'Plan your session'} copy="Share your location, dates and headcount for a written quote." to={enquiry} label={business ? 'Request a proposal' : 'Check availability'} />
    </>
  )
}

function ArticleSchema({ post, words }: { post: NonNullable<ReturnType<typeof getBlogPost>>; words: number }) {
  return (
    <StructuredData data={{
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: seoOverride('/resources/' + post.slug)?.h1 || post.title,
          description: post.description,
          image: SITE_ORIGIN + post.image,
          datePublished: post.date,

          wordCount: words,
          inLanguage: post.lang === 'id' ? 'id' : 'en',
          mainEntityOfPage: `${SITE_ORIGIN}/resources/${post.slug}`,
          author: { '@type': 'Organization', name: 'PersonalFitness.id' },
          publisher: {
            '@type': 'Organization',
            name: 'PersonalFitness.id',
            logo: { '@type': 'ImageObject', url: SITE_ORIGIN + '/brand/personalfitness-logo.png' },
          },
          isPartOf: { '@id': SITE_ORIGIN + '/#website' },
          about: { '@id': SITE_ORIGIN + '/#business' },
        },
        {
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    }} />
  )
}
