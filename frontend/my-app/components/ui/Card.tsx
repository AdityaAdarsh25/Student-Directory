import { cn } from "@/lib/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean };

export default function Card({ interactive, className, ...rest }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-line bg-surface shadow-sm",
        interactive && "transition duration-200 hover:-translate-y-1 hover:shadow-lg",
        className,
      )}
      {...rest}
    />
  );
}