import type { ReactElement } from "react";

import type { TerminationOption } from "../../domain/termination/types";
import { formatDate } from "../../i18n/formatDate";
import type { Messages } from "../../i18n/types";

type Props = {
  messages: Messages;
  option: TerminationOption;
  noticeMonths: number;
};

/** Marker colors, one per meaning: yellow is the post, red the deadline, green the move. */
const MARKERS = {
  post: "bg-post",
  receive: "bg-deadline",
  notice: "border-2 border-muted bg-sheet",
  end: "bg-moveout",
} as const;

/**
 * The way to the end of the lease, step by step: post, arrival, notice period, moving out. Shows why the dates are
 * what they are; the sentence above says what to do.
 * @param props - Texts, the option and the notice period.
 * @returns An ordered list drawn as a line.
 */
export const Timeline = ({ messages, option, noticeMonths }: Props): ReactElement => {
  const texts = messages.result;
  const steps = [
    { key: "post", label: texts.stepPost, date: formatDate(messages, option.postBy, "medium") },
    { key: "receive", label: texts.stepReceive, date: formatDate(messages, option.receiveBy, "medium") },
    {
      key: "notice",
      label: texts.stepNotice(noticeMonths),
      date: `${formatDate(messages, option.noticeStarts, "medium")} –`,
    },
    {
      key: "end",
      label: texts.stepEnd,
      date: option.noon
        ? [formatDate(messages, option.date, "long"), texts.noon].join(", ")
        : formatDate(messages, option.date, "long"),
    },
  ] as const;

  return (
    <ol aria-label={texts.timelineLabel} className="grid gap-0 sm:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.key} className="relative flex gap-4 pb-6 sm:block sm:pr-4 sm:pb-0">
          {/* The connecting line: down on phones, across on wider screens. */}
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-4 left-[0.6875rem] h-full w-0.5 bg-line sm:top-[0.6875rem] sm:left-4 sm:h-0.5 sm:w-full"
            />
          )}
          <span
            aria-hidden="true"
            className={`relative mt-1 block size-6 shrink-0 rounded-full ring-4 ring-sheet ${MARKERS[step.key]} sm:mt-0`}
          />
          <span className="block sm:mt-3">
            <span className="block text-sm text-muted">{step.label}</span>
            <span className="block font-semibold tabular">{step.date}</span>
          </span>
        </li>
      ))}
    </ol>
  );
};
