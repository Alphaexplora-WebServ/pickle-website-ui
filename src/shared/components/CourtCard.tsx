import { Link } from 'react-router-dom';
import type { Court } from '../models/types';
import { PhotoFrame } from './PhotoFrame';
import { RateLine } from './RateLine';
import { CourtArt } from './CourtArt';
import { BrandBars } from './art/BrandBars';

/** Photo and details overlap, and swap sides on every other court. */
export const CourtCard = ({ court, eveningLabel }: { court: Court; eveningLabel: string }) => (
  <article className="group grid items-center md:grid-cols-12">
    <div className="overflow-hidden rounded-[2rem] md:col-span-8 md:col-start-1 md:row-start-1 md:group-even:col-start-5">
      {court.photoUrl
        ? <PhotoFrame url={court.photoUrl} caption={`${court.name} inside the hall`} sizes="(min-width: 768px) 66vw, 100vw" className="aspect-[3/2] md:aspect-[4/5] lg:aspect-[3/2]" />
        : <CourtArt className="aspect-[3/2] w-full" label={`${court.name}, photo coming soon`} />}
    </div>
    <div className="relative mx-4 -mt-12 rounded-[1.75rem] bg-white p-6 shadow-[0_30px_60px_-32px_rgba(24,45,57,0.55)] md:col-span-5 md:col-start-8 md:row-start-1 md:mx-0 md:mt-24 md:p-9 md:group-even:col-start-1">
      <BrandBars className="w-32" />
      <h3 className="mt-5 text-4xl uppercase md:text-5xl">{court.name}</h3>
      <p className="mt-3">{court.description}</p>
      <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-y-2 border-mist py-4">
        {[['Cover', court.indoor ? 'Indoor' : 'Open air'], ['Surface', court.surface || 'Ask us'], ['Players', 'Singles or doubles'], ['Court size', '20 by 44 ft']].map(([term, value]) => (
          <div key={term}><dt className="text-sm text-ink/70">{term}</dt><dd className="font-semibold">{value}</dd></div>
        ))}
      </dl>
      <dl className="mt-5 space-y-2">
        <RateLine label="Daytime, per hour" value={court.rateDay} />
        <RateLine label={`From ${eveningLabel}, per hour`} value={court.rateEvening} />
      </dl>
      <Link to={`/book?court=${court.id}`} className="btn btn-gold mt-7">Reserve {court.name}</Link>
    </div>
  </article>
);
