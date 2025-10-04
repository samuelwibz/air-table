import AirTableIcon from "~/atoms/AirTableIcon";

interface BaseTitleProps {
  title: string;
}

export default function BaseTitle({ title }: BaseTitleProps) {
  return (
    <div className="flex flex-row items-center gap-2 pl-4">
      {/* REVIEW: Avoid using "magic numbers" or hardcoded values like `h-[30px]` in your components.
          This makes the component inflexible and hard to maintain. Instead, these values should come
          from a theme or a set of predefined size tokens (e.g., `h-8`, `w-8` in Tailwind).
          The same applies to the hardcoded color `border-yellow-700`. */}
      <div className="flex h-[30px] w-[30px] items-center justify-center rounded border border-yellow-700 bg-yellow-700 align-middle">
        <AirTableIcon color="white" />
      </div>
      <div className="font-bold">{title}</div>
    </div>
  );
}
