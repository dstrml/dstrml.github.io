import type { SVGProps } from 'react';

const BODY = 'M0 0H154A154 154 0 0 1 154 308H0Z';
const RAYS =
  '0,308 0,277 163.2,-55.4 218.6,-50.6 23,273 321.8,11.4 349.9,61.6 37,285 358.2,166.2 339.8,215.6 25,308';

export function Mark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 308 308" aria-hidden="true" {...props}>
      <path d={BODY} className="fill-ink" />
      <polygon points={RAYS} className="rays fill-paper" />
    </svg>
  );
}
