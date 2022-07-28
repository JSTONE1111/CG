import { SVGProps } from 'react';

export type SvgIconProps = SVGProps<SVGSVGElement>;

export function SvgIcon(props: SvgIconProps) {
  return <svg fill="currentColor" {...props} />;
}
