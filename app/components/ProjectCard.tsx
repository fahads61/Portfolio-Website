import Image from "next/image";

interface ProjectCardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
  onClick?: () => void;
  gradient?: {
    from: string;
    to: string;
  };
}

export default function ProjectCard({
  title,
  description,
  children,
  onClick,
  gradient,
}: ProjectCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className="group rounded-[18px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-all duration-300 cursor-pointer bg-white hover:-translate-y-2 hover:shadow-[0_12px_35px_rgba(0,0,0,0.18)]"
    >
      {/* Thumbnail Area */}
      {gradient && (
        <div className="w-full h-48 relative overflow-hidden bg-gray-100">
          {/* Thumbnail Image */}
          <Image
            src="/portfolio thumbnail.png"
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 opacity-40 group-hover:opacity-30 transition-opacity duration-300"
            style={{
              background: `linear-gradient(135deg, ${gradient.from} 0%, ${gradient.to} 100%)`,
            }}
          ></div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/10 transition-all duration-300"></div>

          {/* View icon on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 rounded-full p-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-dark"
              >
                <path
                  d="M15 12L12 15M12 15L9 12M12 15V9M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      )}

      {children && <div className="w-full h-auto">{children}</div>}

      <div className="p-5 bg-white">
        <h4 className="text-lg font-semibold mb-2 text-dark group-hover:text-dark/90 transition-colors">
          {title}
        </h4>
        <p className="text-sm leading-[1.6] text-gray-600">{description}</p>
      </div>
    </div>
  );
}
