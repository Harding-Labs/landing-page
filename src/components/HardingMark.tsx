import { useId, type SVGProps } from "react";

// Vector trace of the Harding Labs circuit-board H (public/logo.png).
// The header and the intro splash both render this component, so the splash
// mark lands on the header logo without a visible swap.

const TEAL = "#2dd4bf";
const HOT = "#f2fffc";

const BOLT = "M48 17.25L37.25 32.5H42L38.75 44.5L49.75 28.5H45.25Z";

// Every path starts at its pad (or open stub) and runs towards the bolt, so
// the splash can draw them converging on it.
const BARS = [
  { id: "bar-l", d: "M11 7.5V56.5" },
  { id: "bar-r", d: "M53 56.5V7.5" },
];

// These run on underneath the bolt; the mask trims them back parallel to its
// edges, which is what gives the logo its slanted trace ends.
const ROUTES = [
  { id: "ul", d: "M21.5 7V19.5L17.5 23.5V29.5H21.5L25.5 25.5H45" },
  { id: "ll", d: "M11 60.25H14.75L21.5 53.5V49L17.5 45V38L20 35.5H43" },
  { id: "ur", d: "M51 4.5L42.5 13V28" },
  { id: "lr", d: "M42.5 57.5V36" },
];

const PADS = [
  { cx: 11, cy: 7.5 },
  { cx: 53, cy: 56.5 },
  { cx: 11, cy: 56.5 },
  { cx: 53, cy: 7.5 },
];

interface HardingMarkProps extends SVGProps<SVGSVGElement> {
  /** Adds the bright leading pulses the splash animates along each trace. */
  sparks?: boolean;
}

function Traces({
  className,
  maskId,
}: {
  className: string;
  maskId: string;
}) {
  return (
    <>
      {BARS.map((trace) => (
        <path
          key={trace.id}
          className={className}
          data-trace={trace.id}
          pathLength={1}
          d={trace.d}
        />
      ))}
      <g mask={`url(#${maskId})`}>
        {ROUTES.map((trace) => (
          <path
            key={trace.id}
            className={className}
            data-trace={trace.id}
            pathLength={1}
            d={trace.d}
          />
        ))}
      </g>
    </>
  );
}

export default function HardingMark({
  sparks = false,
  className = "",
  ...props
}: HardingMarkProps) {
  const maskId = useId();

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
      className={`mark ${className}`}
      {...props}
    >
      <defs>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="64"
          height="64"
        >
          <rect width="64" height="64" fill="#fff" />
          <path
            d={BOLT}
            fill="#000"
            stroke="#000"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <g className="mark__traces" stroke={TEAL} strokeWidth="3">
        <Traces className="mark__trace" maskId={maskId} />
      </g>
      {sparks ? (
        <g className="mark__sparks" stroke={HOT} strokeWidth="3">
          <Traces className="mark__spark" maskId={maskId} />
        </g>
      ) : null}
      {PADS.map((pad, index) => (
        <g
          key={`${pad.cx}-${pad.cy}`}
          className="mark__pad"
          data-pad={index}
        >
          <circle cx={pad.cx} cy={pad.cy} r="5.25" fill={TEAL} />
          <circle
            className="mark__core"
            cx={pad.cx}
            cy={pad.cy}
            r="2.4"
            fill={HOT}
          />
        </g>
      ))}
      <path className="mark__bolt" d={BOLT} fill={HOT} />
    </svg>
  );
}
