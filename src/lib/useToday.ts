import { useSyncExternalStore } from "react";

import type { IsoDate } from "../domain/calendar/isoDate";

import { swissDate } from "./swissDate";

/**
 * The date never changes while the page is open long enough to matter, so there is nothing to subscribe to.
 * @returns A cleanup that does nothing.
 */
const subscribe = (): (() => void) => () => undefined;

/**
 * Today's date in Switzerland. Empty during server rendering and hydration: the static page cannot know the day it
 * is opened, so the result appears once the browser has taken over.
 * @returns Today as `YYYY-MM-DD`, or an empty string on the server.
 */
export const useToday = (): IsoDate | "" =>
  useSyncExternalStore(
    subscribe,
    () => swissDate(new Date()),
    () => "",
  );
