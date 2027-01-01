'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Footer copyright year. These pages are built ahead of time, so a year worked out on the
 * server freezes at the last deploy. The browser fills in the current one instead.
 */
export default function CurrentYear() {
  return <>{useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => 2027)}</>;
}
