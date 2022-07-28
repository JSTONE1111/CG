import { MilestoneStatus } from '@commongood/shared/subgraph-client';

export const colorByStatus: Record<MilestoneStatus, string> = {
  ACTIVE: '#2093B2',
  UPCOMING: '#F0870A',
  // MODIFIED: '#F0870A',
  FAILED: '#DD5E2D',
  SUCCEEDED: '#37B0BB',
};

export function elementInViewport(element: HTMLElement, bottomOffset: number) {
  const bounding = element.getBoundingClientRect();
  return (
    bounding.top >= 0 &&
    bounding.left >= 0 &&
    bounding.right <=
      (window.innerWidth || document.documentElement.clientWidth) &&
    bounding.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) -
        bottomOffset
  );
}
