import { Metadata } from "next"
import { photos } from "../../data/photos"
import PhotoCard from "../../components/photoCard/PhotoCard"

export const metadata: Metadata = {
  title: 'Photography'
}

function PhotoLoader() {
  return(
    <div className="flex lg:flex-row lg:flex-wrap flex-col gap-2">
      {photos.map((photo) => (
        <PhotoCard details={photo} key={photo.href}></PhotoCard>
      ))}
    </div>
  )
}

export default function PhotographyPage() {
  return (
    <main id="content" tabIndex={-1} className="contentMargins mt-32">
      <h1 className="bigHeader">Photography Portfolio</h1>
      <section>
        <PhotoLoader></PhotoLoader>
      </section>
    </main>
  )
}
