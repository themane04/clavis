import type { ReactElement } from "react";

import { daysBetween } from "../../domain/calendar/daysBetween";
import type { IsoDate } from "../../domain/calendar/isoDate";
import { BWO_AUTHORITIES } from "../../domain/customs/cantonCustoms";
import { createIcs, type IcsEvent } from "../../domain/ics/createIcs";
import type { TerminationOption, TerminationPlan } from "../../domain/termination/types";
import { formatDate } from "../../i18n/formatDate";
import type { Messages } from "../../i18n/types";
import { downloadFile } from "../../lib/downloadFile";
import { parseLinks } from "../../lib/parseLinks";
import type { ResolvedRule } from "../../lib/resolveRule";
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from "../formStyles";
import { IconCalendarAdd, IconLetter } from "../icons";

import { Timeline } from "./Timeline";

type Props = {
  messages: Messages;
  /** Empty until the browser knows today's date. */
  today: IsoDate | "";
  resolved: ResolvedRule;
  plan: TerminationPlan | undefined;
  noticeMonths: number;
  /** Used in the calendar file name. */
  cantonSlug: string;
};

/**
 * The end date as people say it, with "12 Uhr" for Vaud.
 * @param messages - Texts of the language.
 * @param option - The option.
 * @returns The formatted end date.
 */
const endText = (messages: Messages, option: TerminationOption): string =>
  option.noon
    ? [formatDate(messages, option.date, "full"), messages.result.noon].join(", ")
    : formatDate(messages, option.date, "full");

/**
 * The calendar entries for one option: posting (if still possible), arrival and moving out.
 * @param messages - Texts of the language.
 * @param option - The chosen option.
 * @returns The entries.
 */
const calendarEvents = (messages: Messages, option: TerminationOption): IcsEvent[] => {
  const description = messages.ics.description
    .replace("{receiveBy}", formatDate(messages, option.receiveBy, "long"))
    .replace("{end}", endText(messages, option));
  const events: IcsEvent[] = [
    { id: "receive", date: option.receiveBy, summary: messages.ics.receive, description },
    { id: "end", date: option.date, summary: messages.ics.end, description },
  ];
  if (option.status === "post") {
    events.unshift({ id: "post", date: option.postBy, summary: messages.ics.post, description });
  }
  return events;
};

/**
 * Renders text with `[label](href)` links as React nodes.
 * @param text - The text.
 * @param values - Values for `{name}` placeholders.
 * @returns The parts.
 */
const richText = (text: string, values: Readonly<Record<string, string>>): ReactElement[] =>
  parseLinks(text, values).map((part) =>
    part.href === undefined ? (
      <span key={part.text}>{part.text}</span>
    ) : (
      <a key={part.href} href={part.href} rel="noopener" className="underline underline-offset-4 hover:bg-post-soft">
        {part.text}
      </a>
    ),
  );

/**
 * The answer: the earliest end of the lease, what to do by when, and the next dates after it.
 * @param props - Texts, today, the plan and how it came about.
 * @returns The result section.
 */
export const ResultPanel = ({ messages, today, resolved, plan, noticeMonths, cantonSlug }: Props): ReactElement => {
  const texts = messages.result;
  const heading = (
    <h2 id="result-heading" className="sr-only">
      {texts.heading}
    </h2>
  );

  if (today === "") {
    return (
      <>
        {heading}
        <p className="text-muted">{texts.loading}</p>
      </>
    );
  }
  if (resolved.kind === "askLocally") {
    return (
      <>
        {heading}
        <div className="rounded-2xl bg-sheet p-5 ring-1 ring-line sm:p-6">
          <p className="font-display text-3xl font-bold">{texts.askLocallyTitle}</p>
          <p className="mt-2 max-w-prose text-muted">
            {richText(texts.askLocallyText, { authorities: BWO_AUTHORITIES.url })}
          </p>
        </div>
      </>
    );
  }
  if (resolved.kind !== "rule" || plan === undefined) {
    return (
      <>
        {heading}
        <p className="text-lg text-muted">{resolved.kind === "noMonths" ? texts.noMonths : texts.needsLeaseStart}</p>
      </>
    );
  }
  const [first, ...more] = plan.options;
  if (first === undefined) {
    return (
      <>
        {heading}
        <p className="text-lg text-muted">{texts.nothingFound}</p>
      </>
    );
  }
  const actionDay = first.status === "post" ? first.postBy : first.receiveBy;
  const daysLeft = daysBetween(today, actionDay);

  return (
    <>
      {heading}
      <div className="rounded-2xl bg-sheet p-5 shadow-sm ring-1 ring-line sm:p-8">
        <p className="text-lg text-muted">{texts.earliest}</p>
        <p className="font-display text-5xl leading-none font-bold text-balance sm:text-6xl">
          {endText(messages, first)}
        </p>

        <p className="mt-5 max-w-prose text-lg">
          {first.status === "post"
            ? texts.post(formatDate(messages, first.receiveBy, "long"), formatDate(messages, first.postBy, "long"))
            : texts.handOver(formatDate(messages, first.receiveBy, "long"))}{" "}
          <span
            className={`inline-block rounded-md px-2 py-0.5 text-base font-semibold whitespace-nowrap ${first.status === "post" ? "bg-post-soft" : "bg-deadline-soft text-deadline"}`}
          >
            {daysLeft === 0 ? texts.today : texts.daysLeft(daysLeft)}
          </span>
        </p>
        {plan.missed !== undefined && (
          <p className="mt-2 max-w-prose text-muted">
            {texts.missed(endText(messages, plan.missed), formatDate(messages, plan.missed.receiveBy, "full"))}
          </p>
        )}

        <div className="mt-8">
          <Timeline messages={messages} option={first} noticeMonths={noticeMonths} />
        </div>

        <div className="mt-8 flex flex-wrap gap-3 print:hidden">
          <a href="#letter" className={BUTTON_PRIMARY}>
            <IconLetter aria-hidden="true" className="size-5" />
            {texts.writeLetter}
          </a>
          <button
            type="button"
            className={BUTTON_SECONDARY}
            onClick={() => {
              downloadFile(
                createIcs(calendarEvents(messages, first), new Date()),
                `${texts.fileName}-${cantonSlug}-${first.date}.ics`,
                "text/calendar;charset=utf-8",
              );
            }}
          >
            <IconCalendarAdd aria-hidden="true" className="size-5" />
            {texts.addToCalendar}
          </button>
        </div>
      </div>

      {more.length > 0 && (
        <div className="mt-10">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">{texts.moreTitle}</h3>
          <table className="mt-4 w-full text-left tabular">
            <caption className="sr-only">{texts.tableCaption}</caption>
            <thead className="text-sm text-muted">
              <tr className="border-b border-line">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  {texts.tableEnd}
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  {texts.tableReceive}
                </th>
                <th scope="col" className="py-2 font-semibold">
                  {texts.tablePost}
                </th>
              </tr>
            </thead>
            <tbody>
              {more.map((option) => (
                <tr key={option.date} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    {endText(messages, option)}
                  </th>
                  <td className="py-3 pr-4">{formatDate(messages, option.receiveBy, "medium")}</td>
                  <td className="py-3">{formatDate(messages, option.postBy, "medium")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};
