import LongPage from '../components/LongPage.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Seo from '../components/Seo.jsx'
import { images } from '../content/images.js'
import { site } from '../content/site.js'
import { aboutResearch } from '../lib/content.js'

export default function AboutResearch() {
  return (
    <>
      <Seo title="About the Research" />
      <PageHeader title="About the Research" image="about-research"><p>{site.title}</p></PageHeader>
      <LongPage file="about-research.md" sections={aboutResearch}>
        <section id="photo-credits" className="font-sans text-base">
          <h2 className="font-serif">Photo Credits</h2>
          <p>
            Photographs are from Unsplash, used under the <a href="https://unsplash.com/license">Unsplash License</a>. The people shown did not take part in this research.
          </p>
          <ul>
            {Object.entries(images).map(([name, image]) => (
              <li key={name}>{image.alt}. Photo: <a href={image.link}>{image.credit}</a></li>
            ))}
          </ul>
        </section>
      </LongPage>
    </>
  )
}
