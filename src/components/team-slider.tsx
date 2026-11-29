"use client";

import "./team-slider.css";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { ChevronDown, ChevronUp, UserRound } from "lucide-react";
import { useLanguage } from "../context/language-context";
import type { TeamMember } from "../data/team";

type TeamSliderProps = {
  members: TeamMember[];
};

type SliderState = {
  /** Unbounded virtual position; the active member is position mod members.length. */
  position: number;
  direction: "next" | "prev";
};

/** Layers rendered on each side of the active card. The outermost layer stays hidden and only exists so cards can glide in and out. */
const LAYER_RANGE = 3;
const SWIPE_THRESHOLD = 40;

const copy = {
  en: {
    eyebrow: "THE TEAM",
    subtitle: "PEOPLE BEHIND THE STORIES",
    region: "Team members",
    previous: "Previous team member",
    next: "Next team member",
    slide: (current: number, total: number) => `${current} of ${total}`,
    portrait: "PORTRAIT",
  },
  de: {
    eyebrow: "DAS TEAM",
    subtitle: "DIE MENSCHEN HINTER DEN GESCHICHTEN",
    region: "Teammitglieder",
    previous: "Vorheriges Teammitglied",
    next: "Nächstes Teammitglied",
    slide: (current: number, total: number) => `${current} von ${total}`,
    portrait: "PORTRÄT",
  },
};

const mod = (value: number, length: number) => ((value % length) + length) % length;
const pad = (value: number) => String(value).padStart(2, "0");

export default function TeamSlider({ members }: TeamSliderProps) {
  const { language } = useLanguage();
  const text = copy[language];

  const [{ position, direction }, setSlider] = useState<SliderState>({
    position: 0,
    direction: "next",
  });

  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const count = members.length;
  const canNavigate = count > 1;
  const activeIndex = count ? mod(position, count) : 0;
  const range = canNavigate ? LAYER_RANGE : 0;

  const moveBy = useCallback(
    (delta: number) => {
      if (!canNavigate || delta === 0) return;
      setSlider((current) => ({
        position: current.position + delta,
        direction: delta > 0 ? "next" : "prev",
      }));
    },
    [canNavigate],
  );

  const goTo = (index: number) => moveBy(index - activeIndex);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey) return;

    const actions: Record<string, () => void> = {
      ArrowDown: () => moveBy(1),
      PageDown: () => moveBy(1),
      ArrowUp: () => moveBy(-1),
      PageUp: () => moveBy(-1),
      Home: () => goTo(0),
      End: () => goTo(count - 1),
    };

    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    swiped.current = false;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.id !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dy) > SWIPE_THRESHOLD && Math.abs(dy) > Math.abs(dx)) {
      swiped.current = true;
      // Swipe up reveals the next member (cards travel upwards), swipe down the previous one.
      moveBy(dy < 0 ? 1 : -1);
    }
  };

  if (!count) return null;

  const activeMember = members[activeIndex];

  const layers = [];
  for (let offset = -range; offset <= range; offset += 1) {
    const virtualIndex = position + offset;
    const index = mod(virtualIndex, count);
    layers.push({ key: virtualIndex, offset, index, member: members[index] });
  }

  return (
    <section
      className="team-slider"
      aria-roledescription="carousel"
      aria-label={text.region}
      onKeyDown={handleKeyDown}
    >
      <div className="team-slider__intro">
        <div className="team-slider__heading">
          <p className="team-slider__eyebrow">{text.eyebrow}</p>

          <p className="team-slider__count" data-direction={direction} aria-hidden="true">
            <span className="team-slider__count-current">
              <span key={position}>{pad(activeIndex + 1)}</span>
            </span>
            <span className="team-slider__count-total">/ {pad(count)}</span>
          </p>

          <span className="team-slider__rule" aria-hidden="true" />
          <p className="team-slider__subtitle">{text.subtitle}</p>
        </div>

        {canNavigate && (
          <div className="team-slider__controls">
            <button
              type="button"
              className="team-slider__arrow"
              aria-label={text.previous}
              onClick={() => moveBy(-1)}
            >
              <ChevronUp size={22} strokeWidth={1.6} />
            </button>

            <button
              type="button"
              className="team-slider__arrow"
              aria-label={text.next}
              onClick={() => moveBy(1)}
            >
              <ChevronDown size={22} strokeWidth={1.6} />
            </button>
          </div>
        )}
      </div>

      <div
        className="team-slider__stage"
        tabIndex={0}
        aria-label={text.region}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
      >
        {layers.map(({ key, offset, index, member }) => {
          const isActive = offset === 0;

          return (
            <article
              key={key}
              className="team-card"
              data-offset={offset}
              role="group"
              aria-roledescription="slide"
              aria-label={`${text.slide(index + 1, count)}: ${member.name}`}
              aria-hidden={isActive ? undefined : true}
              inert={!isActive}
              onClick={
                isActive
                  ? undefined
                  : () => {
                      if (swiped.current) {
                        swiped.current = false;
                        return;
                      }
                      moveBy(offset);
                    }
              }
            >
              <div className="team-card__media">
                {member.image ? (
                  <Image
                    className="team-card__image"
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 700px) 40vw, (max-width: 1050px) 34vw, 380px"
                    draggable={false}
                    style={{ objectPosition: member.imagePosition ?? "50% 30%" }}
                  />
                ) : (
                  <div className="team-card__placeholder" aria-hidden="true">
                    <UserRound size={34} strokeWidth={1.1} />
                    <span>{text.portrait}</span>
                  </div>
                )}
              </div>

              <div className="team-card__info">
                <p className="team-card__meta">
                  <span className="team-card__number">{pad(index + 1)}</span>
                  {member.department && (
                    <span className="team-card__department">{member.department[language]}</span>
                  )}
                </p>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role[language]}</p>
                <span className="team-card__rule" aria-hidden="true" />
                <p className="team-card__bio">{member.bio[language]}</p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="team-slider__sr-only" aria-live="polite" aria-atomic="true">
        {`${activeMember.name}, ${activeMember.role[language]} (${text.slide(activeIndex + 1, count)})`}
      </p>
    </section>
  );
}
