import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import type { MunicipalityLocation } from "../../data/municipalityOfTrzebownisko";
import EXPLORE_MUNICIPALITY_CONTENT from "../../data/exploreMunicipalityContent";
import { useLanguage } from "../store/language/languageContext";

type VillageSearchProps = {
  className: string | undefined;
  labelledBy: string;
  options: readonly MunicipalityLocation[];
  value: MunicipalityLocation | null;
  onChange: (value: MunicipalityLocation | null) => void;
};

// Searching ignores case and accents, so "wolka" finds "Wólka".
function plain(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l")
    .replace(/Ł/g, "L")
    .toLowerCase();
}

// VoiceOver does not follow aria-activedescendant, so Apple devices hear
// the highlighted option through the live region instead.
const apple =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad|iPod/.test(navigator.platform);

export default function VillageSearch({
  className,
  labelledBy,
  options,
  value,
  onChange,
}: VillageSearchProps) {
  const id = useId();
  const { language } = useLanguage();
  const content = EXPLORE_MUNICIPALITY_CONTENT[language];
  const messages = content.search;
  const input = useRef<HTMLInputElement>(null);
  const control = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);
  const [above, setAbove] = useState(false);
  const [selection, setSelection] = useState("");

  const matches = options.filter((option) =>
    plain(option.name).includes(plain(query.trim()))
  );
  const highlighted = open ? matches[active] : undefined;
  const optionId = (index: number) => `${id}-option-${index}`;

  // The list opens below the field and scrolls the page to fit. It opens
  // above only when the page cannot scroll far enough and there is more
  // room there.
  useLayoutEffect(() => {
    const menu = list.current?.parentElement;
    if (!open || !menu || !control.current) {
      setAbove(false);
      return;
    }
    const overflow =
      menu.getBoundingClientRect().bottom +
      parseFloat(getComputedStyle(menu).marginBottom) -
      window.innerHeight;
    if (overflow <= 0) return;
    const root = document.documentElement;
    const room = root.scrollHeight - window.innerHeight - window.scrollY;
    if (room >= overflow) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      window.scrollBy({
        top: overflow,
        behavior: reduced.matches ? "instant" : "smooth",
      });
      return;
    }
    const box = control.current.getBoundingClientRect();
    setAbove(box.top > window.innerHeight - box.bottom);
  }, [open]);

  useLayoutEffect(() => {
    if (!highlighted) return;
    list.current
      ?.querySelector(`#${CSS.escape(optionId(active))}`)
      ?.scrollIntoView({ block: "nearest" });
  });

  // A turned phone or a resized window closes the list.
  useEffect(() => {
    let width = window.innerWidth;
    function closeAfterResize() {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      input.current?.blur();
    }
    window.addEventListener("resize", closeAfterResize);
    return () => {
      window.removeEventListener("resize", closeAfterResize);
    };
  }, []);

  function openList() {
    const current = value ? matches.indexOf(value) : -1;
    setActive(Math.max(0, current));
    setOpen(true);
  }

  function choose(option: MunicipalityLocation | null) {
    onChange(option);
    setSelection(option ? messages.selected(option.name) : messages.cleared);
    setQuery("");
    setOpen(false);
  }

  function move(step: number) {
    if (!open) {
      openList();
      return;
    }
    if (!matches.length) return;
    setActive((index) => (index + step + matches.length) % matches.length);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case "ArrowDown":
        move(1);
        break;
      case "ArrowUp":
        move(-1);
        break;
      case "Home":
      case "End":
        if (!open) return;
        setActive(event.key === "Home" ? 0 : Math.max(0, matches.length - 1));
        break;
      case "Enter":
        if (!open) return;
        if (highlighted) choose(highlighted);
        break;
      case "Tab":
        if (highlighted) choose(highlighted);
        return;
      case "Escape":
        if (!open) return;
        setOpen(false);
        setQuery("");
        break;
      case "Backspace":
        if (query || !value) return;
        choose(null);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  function onControlMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    if (event.target !== input.current) event.preventDefault();
    input.current?.focus();
    if (open) setOpen(false);
    else openList();
  }

  const announcements = [
    selection,
    apple && highlighted
      ? messages.option(
          highlighted.name,
          highlighted === value,
          active + 1,
          matches.length
        )
      : "",
    open ? `${messages.results(matches.length)} ` : "",
    focused ? (open ? messages.listGuidance : messages.inputGuidance) : "",
  ];

  return (
    <div className={className}>
      <span className="village__live" role="log" aria-live="polite">
        {announcements.map((text, index) => (
          <span key={index}>{text} </span>
        ))}
      </span>
      <div
        ref={control}
        className={[
          "village__control",
          focused && "village__control--is-focused",
          open && "village__control--menu-is-open",
        ]
          .filter(Boolean)
          .join(" ")}
        onMouseDown={onControlMouseDown}
      >
        <div
          className={[
            "village__value-container",
            value && "village__value-container--has-value",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {!query &&
            (value ? (
              <div className="village__single-value">{value.name}</div>
            ) : (
              <div className="village__placeholder" id={`${id}-placeholder`}>
                {content.allVillages}
              </div>
            ))}
          <div className="village__input-container">
            <input
              ref={input}
              className="village__input"
              type="text"
              role="combobox"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-autocomplete="list"
              aria-expanded={open}
              aria-haspopup="listbox"
              aria-labelledby={labelledBy}
              aria-describedby={value ? undefined : `${id}-placeholder`}
              aria-controls={open ? `${id}-listbox` : undefined}
              aria-activedescendant={
                highlighted ? optionId(active) : undefined
              }
              value={query}
              style={{ opacity: value && !query ? 0 : 1 }}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
                setOpen(true);
              }}
              onKeyDown={onKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => {
                setFocused(false);
                setOpen(false);
                setQuery("");
              }}
            />
          </div>
        </div>
        <div className="village__indicators">
          {value && (
            <div
              className="village__indicator village__clear-indicator"
              aria-hidden="true"
              onMouseDown={(event) => {
                if (event.button !== 0) return;
                event.preventDefault();
                event.stopPropagation();
                choose(null);
                input.current?.focus();
              }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" focusable="false">
                <path d="M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z" />
              </svg>
            </div>
          )}
          <span className="village__indicator-separator" />
          <div
            className="village__indicator village__dropdown-indicator"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" focusable="false">
              <path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z" />
            </svg>
          </div>
        </div>
      </div>
      {open && (
        <div
          className="village__menu"
          style={above ? { bottom: "100%" } : { top: "100%" }}
          // Keep focus in the field while an option is clicked.
          onMouseDown={(event) => event.preventDefault()}
        >
          <div
            ref={list}
            id={`${id}-listbox`}
            className="village__menu-list"
            role="listbox"
            aria-labelledby={labelledBy}
          >
            {matches.length ? (
              matches.map((option, index) => (
                <div
                  key={option.name}
                  id={optionId(index)}
                  role="option"
                  aria-selected={option === value}
                  className={[
                    "village__option",
                    index === active && "village__option--is-focused",
                    option === value && "village__option--is-selected",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseMove={() => setActive(index)}
                  onClick={() => choose(option)}
                >
                  {option.name}
                </div>
              ))
            ) : (
              <div className="village__menu-notice village__menu-notice--no-options">
                {content.noOptions}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
