import blessing from '../assets/sadhu-blessing.webp';
import trident from '../assets/sadhu-trident.webp';
import face from '../assets/festival-face.webp';

const PHOTOS = [
  { src: trident, alt: 'A sadhu holding a golden trident at a night bath', className: 'md:row-span-2 md:aspect-auto' },
  { src: blessing, alt: 'A smiling sadhu with a painted forehead raising his hand', className: '' },
  { src: face, alt: 'Close view of a face painted in red and gold glitter', className: '' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="wrap py-16 lg:py-24">
      <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)]">Faces of the Kumbh</h2>
      <ul className="mt-8 grid gap-3 md:grid-cols-2 md:grid-rows-2">
        {PHOTOS.map((photo) => (
          <li key={photo.src} className={`aspect-[4/3] overflow-hidden ${photo.className}`}>
            <img src={photo.src} alt={photo.alt} loading="lazy" className="size-full object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}
