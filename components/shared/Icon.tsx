/** The same drawings as in the app: a 20 px grid and one line width. */
const paths = {
  screen: "M4.25 3.75h11.5a1.5 1.5 0 0 1 1.5 1.5V12a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5V5.25a1.5 1.5 0 0 1 1.5-1.5zM10 13.5v3M7 16.5h6",
  window: "M4.25 3.75h11.5a1.5 1.5 0 0 1 1.5 1.5v9.5a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5v-9.5a1.5 1.5 0 0 1 1.5-1.5zM2.75 7.5h14.5",
  area: "M3 6.25V4.5A1.5 1.5 0 0 1 4.5 3h1.75M13.75 3h1.75A1.5 1.5 0 0 1 17 4.5v1.75M17 13.75v1.75a1.5 1.5 0 0 1-1.5 1.5h-1.75M6.25 17H4.5A1.5 1.5 0 0 1 3 15.5v-1.75M9 3h2M9 17h2M3 9v2M17 9v2",
  mic: "M10 2.5a2.5 2.5 0 0 0-2.5 2.5v4.5a2.5 2.5 0 0 0 5 0V5A2.5 2.5 0 0 0 10 2.5zM4.75 9.25a5.25 5.25 0 0 0 10.5 0M10 14.5v3",
  speaker: "M2.75 7.75v4.5h2.9l4.1 3.25v-11l-4.1 3.25zM12.75 7.4a3.75 3.75 0 0 1 0 5.2M15.2 5a7.25 7.25 0 0 1 0 10",
  webcam: "M10 2.75a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zM10 6.25a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM6.25 17.25h7.5M10 13.75v3.5",
  moon: "M16.5 11.8A7 7 0 1 1 8.2 3.5a5.6 5.6 0 0 0 8.3 8.3z",
  sun: "M10 6.75a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5zM10 2.25v1.5M10 16.25v1.5M2.25 10h1.5M16.25 10h1.5M4.52 4.52l1.06 1.06M14.42 14.42l1.06 1.06M4.52 15.48l1.06-1.06M14.42 5.58l1.06-1.06",
  menu: "M3.5 6.5h13M3.5 13.5h13",
  plus: "M10 4.5v11M4.5 10h11",
  down: "M10 3.5v9.5M5.75 9L10 13.25 14.25 9M4 16.5h12",
};
export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="flex-none"
    >
      <path d={paths[name]} />
    </svg>
  );
}
