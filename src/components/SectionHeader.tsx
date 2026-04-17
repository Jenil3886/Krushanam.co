import { Link } from "react-router-dom";

type SectionHeaderProps = {
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  className?: string;
};

const SectionHeader = ({
  title,
  description,
  actionLabel,
  actionTo,
  className = "",
}: SectionHeaderProps) => {
  return (
    <div
      className={`mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`.trim()}
    >
      <div>
        <h2 className="font-serif text-4xl text-primary">{title}</h2>
        <p className="mt-4 max-w-md font-body text-on-surface-variant/70">
          {description}
        </p>
      </div>
      {actionLabel && actionTo ? (
        <Link
          className="font-label text-[0.75rem] tracking-widest uppercase border-b border-primary/30 pb-1 hover:border-primary transition-all self-start md:self-auto"
          to={actionTo}
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
};

export default SectionHeader;
