import type { HomeViewModel } from '../viewModels/useHomeViewModel';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { hourLabel } from '../../../shared/utils/format';

export default function VisitSection({ vm }: { vm: HomeViewModel }) {
  const { settings, content, map } = vm;
  if (!settings) return null;
  return (
    <section className="on-dark bg-navy py-24 text-paper">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <SectionHeading title="Visit us" />
          <dl className="-mt-4 space-y-5">
            <div><dt className="text-aqua">Address</dt><dd className="text-2xl font-bold">{settings.address}</dd></div>
            <div><dt className="text-aqua">Hours</dt><dd>Daily, {hourLabel(settings.openHour)} to {hourLabel(settings.closeHour)}</dd></div>
            <div><dt className="text-aqua">Call or text</dt><dd><a className="underline underline-offset-4" href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a></dd></div>
            <div><dt className="text-aqua">Email</dt><dd><a className="break-all underline underline-offset-4" href={`mailto:${settings.email}`}>{settings.email}</a></dd></div>
            <div><dt className="text-aqua">Getting here</dt><dd>{content.directions}</dd></div>
          </dl>
          <a href={map.openUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-8">Open in Google Maps</a>
        </div>
        <div className="flex flex-col">
          <iframe src={map.embedUrl} title="Map to the club" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
            className="min-h-[26rem] w-full flex-1 rounded-[2rem] border-0 bg-mist" />
          {map.isSample && <p className="mt-3 text-sm text-aqua">Sample location. The map will follow the club's address.</p>}
        </div>
      </div>
    </section>
  );
}
