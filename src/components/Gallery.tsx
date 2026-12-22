import blessing from '../assets/sadhu-blessing.webp';
import trident from '../assets/sadhu-trident.webp';
import face from '../assets/festival-face.webp';

const PHOTOS = [
  { src: trident, alt: 'A sadhu holding a golden trident at a night bath', position: 'object-[50%_20%]' },
  { src: blessing, alt: 'A smiling sadhu with a painted forehead raising his hand', position: 'object-[72%_50%]' },
  { src: face, alt: 'Close view of a face painted in red and gold glitter', position: 'object-[65%_50%]' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="overflow-hidden bg-marigold pt-16 lg:pt-24">
      <div className="wrap">
        <h2 className="text-center text-[clamp(2.25rem,4.5vw,3.75rem)]">Faces of the Kumbh</h2>
        <ul className="mt-10 grid items-end gap-4 sm:grid-cols-3">
          {PHOTOS.map((photo, i) => (
            <li
              key={photo.src}
              className={`overflow-hidden rounded-t-full ${i === 1 ? 'aspect-[3/4.6]' : 'aspect-[3/4]'} max-sm:aspect-[4/5]`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`size-full object-cover transition-transform duration-700 hover:scale-105 ${photo.position}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
