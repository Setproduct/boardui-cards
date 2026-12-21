"use client";

import { useId, useState, type ReactNode } from "react";
import { Button } from "@/components/base/buttons/button";
import { Card } from "@/components/application/cards/card";
import { cx } from "@/utils/cx";

/**
 * Interactive wrapper that adds the two states a static card cannot show on its
 * own: `selected` (a real checkbox inside the card, read through :has(:checked))
 * and `dragging` (a slot left behind).
 *
 * The checkbox is a real input, so the visual state and the form value can never
 * disagree, and it carries its own z-index above the stretched link layer.
 */
export function SelectableCard({
  title,
  href,
  body,
  media,
  value,
  actions,
  defaultSelected = false,
  onSelectedChange,
}: {
  title: ReactNode;
  href?: string;
  body?: ReactNode;
  media?: ReactNode;
  value?: ReactNode;
  actions?: ReactNode;
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}) {
  const [selected, setSelected] = useState(defaultSelected);
  const id = useId();

  return (
    <Card
      title={title}
      href={href}
      body={body}
      media={media}
      value={value}
      actions={actions}
      state={selected ? "selected" : "default"}
      mediaOverlay={
        <label
          htmlFor={id}
          className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-button-default bg-background-primary-default shadow-xs"
        >
          <input
            id={id}
            type="checkbox"
            checked={selected}
            onChange={(event) => {
              setSelected(event.target.checked);
              onSelectedChange?.(event.target.checked);
            }}
            className="size-4 accent-[var(--card-accent)]"
          />
          <span className="sr-only">Select {typeof title === "string" ? title : "card"}</span>
        </label>
      }
    />
  );
}

/**
 * Draggable card: dragging shows the raised shadow, the tilt and an empty slot
 * where the card returns if it is dropped outside a target.
 */
export function DraggableCard({
  title,
  body,
  media,
  value,
}: {
  title: ReactNode;
  body?: ReactNode;
  media?: ReactNode;
  value?: ReactNode;
}) {
  const [dragging, setDragging] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <Card
        title={title}
        body={body}
        media={media}
        value={value}
        state={dragging ? "dragging" : "default"}
        className="card-task"
        actions={
          <Button
            variant="ghost"
            size="small"
            className="card-task__drag"
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
            onKeyDown={(event) => {
              if (event.key === " " || event.key === "Enter") setDragging((value) => !value);
            }}
          >
            {dragging ? "Drop card" : "Drag card"}
          </Button>
        }
      />
      {dragging ? <div className="card-slot" aria-hidden="true" /> : null}
    </div>
  );
}

/** A one-line control strip for the lab, so demos do not each roll their own. */
export function LabToggle({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="lab-label">{label}</span>
      <div className="lab-swatch-row" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cx(
              "rounded-lg px-2.5 py-1 text-caption-1-semibold transition-colors duration-150",
              value === option.value
                ? "bg-background-primary-default text-text-primary shadow-xs"
                : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
