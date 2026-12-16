import { profile } from '../content/profile';
import { asset, cn } from '../lib/utils';

/**
 * Real Code 128 (set B) encoding of "JED-DAUSAN" — it scans.
 * Generated once with JsBarcode's encoder; 1 = bar module, 0 = space module.
 */
const BARCODE = '1101001000010110111000100011010001011000100010011011100101100010001010001100011011101110110111010001010001100010111000110111001101001100011101011';

function Barcode({ className }: { className?: string }) {
  const bars: { x: number; w: number }[] = [];
  for (let i = 0; i < BARCODE.length; ) {
    if (BARCODE[i] === '1') {
      let j = i;
      while (BARCODE[j] === '1') j++;
      bars.push({ x: i, w: j - i });
      i = j;
    } else i++;
  }
  // 10-module quiet zone either side.
  const width = BARCODE.length + 20;
  return (
    <svg
      viewBox={`0 0 ${width} 40`}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label="Barcode reading JED-DAUSAN"
    >
      {bars.map((b) => (
        <rect key={b.x} x={b.x + 10} y={0} width={b.w} height={40} fill="currentColor" />
      ))}
    </svg>
  );
}

function Field({ name, children, className }: { name: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('px-4 py-2.5', className)}>
      <div className="text-[11px] leading-none text-ink-faint">{name}</div>
      <div className="mt-1.5 text-[14px] leading-snug font-semibold">{children}</div>
    </div>
  );
}

/**
 * The hero's signature element: a warehouse location label, the kind printed
 * and verified daily on the floor — reworked to describe Jed.
 */
export function LocationLabel() {
  return (
    <div className="relative">
      {/* printer slot */}
      <div aria-hidden className="relative z-10 mx-[-10px] h-3 rounded-[3px] bg-ink shadow-[0_2px_0_rgba(0,0,0,0.15)] dark:bg-black" />
      <div className="relative -mt-1.5 overflow-hidden pb-2">
        <div className="label-feed relative mx-auto w-full bg-stock text-ink shadow-[0_18px_40px_-24px_rgba(14,26,51,0.45)] ring-1 ring-ink/10">
          {/* top band */}
          <div className="flex items-stretch border-b-2 border-ink">
            <div className="flex-1 px-4 pt-3 pb-2.5">
              <div className="text-[11px] leading-none text-ink-faint">Location</div>
              <div className="display mt-1 text-[3.4rem] leading-[0.85] sm:text-[4.2rem]">JD-01-A</div>
            </div>
            <div className="flex w-24 flex-col items-center justify-center bg-ink text-stock sm:w-28">
              <span className="text-[11px] leading-none opacity-70">Zone</span>
              <span className="display mt-1 text-[2.6rem] leading-none">OPS</span>
            </div>
          </div>

          <div className="grid grid-cols-2 border-b border-ink/15">
            <Field name="Name" className="col-span-2 border-b border-ink/15">
              <span className="flex items-center gap-3">
                {profile.photo && (
                  <img src={asset(profile.photo)} alt="" className="h-9 w-9 rounded-[3px] object-cover grayscale" />
                )}
                <span className="display text-[1.7rem] leading-none">{profile.name}</span>
              </span>
            </Field>
            <Field name="From" className="border-r border-ink/15">
              Warehouse floor
            </Field>
            <Field name="To">Working software</Field>
          </div>

          <div className="px-4 pt-3 pb-3">
            <Barcode className="h-14 w-full text-ink" />
            <div className="mt-1.5 flex justify-between text-[12px] font-semibold tracking-[0.2em] text-ink">
              <span>JED-DAUSAN</span>
              <span className="tracking-normal text-ink-faint">Verified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
