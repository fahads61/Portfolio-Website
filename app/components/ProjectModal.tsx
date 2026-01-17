"use client";

import { useEffect, useState } from "react";
import { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function ProjectModal({
  project,
  onClose,
  onNext,
  onPrevious,
}: ProjectModalProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Reset loading state when project changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [project.id]);

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrevious();
      } else if (e.key === "ArrowRight") {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onNext, onPrevious]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleOpenInNewTab = () => {
    window.open(project.url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-modal-fade"
      onClick={handleBackdropClick}
    >
      <div className="w-full h-full flex flex-col bg-white animate-modal-slide max-md:w-full">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-dark text-white h-[60px] flex-shrink-0">
          <h3 className="text-lg font-semibold truncate max-w-[50%] max-md:text-base max-md:max-w-[40%]">
            {project.title}
          </h3>

          <div className="flex items-center gap-3">
            {/* Previous Button */}
            <button
              onClick={onPrevious}
              className="p-2 hover:bg-white/10 rounded transition-colors"
              aria-label="Previous project"
              title="Previous project (←)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Next Button */}
            <button
              onClick={onNext}
              className="p-2 hover:bg-white/10 rounded transition-colors"
              aria-label="Next project"
              title="Next project (→)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 15L12.5 10L7.5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded transition-colors ml-2"
              aria-label="Close modal"
              title="Close (Esc)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="relative flex-1 bg-gray-100">
          {/* Loading Spinner */}
          {isLoading && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="flex flex-col items-center gap-6">
                {/* Animated loader */}
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-gray-200 rounded-full"></div>
                  <div className="w-16 h-16 border-4 border-dark border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
                  <div className="w-16 h-16 border-4 border-dark/30 border-b-transparent rounded-full animate-spin absolute top-0 left-0" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                </div>

                <div className="text-center">
                  <p className="text-dark font-semibold text-lg mb-2">Loading {project.title}</p>
                  <p className="text-gray-600 text-sm">Please wait...</p>
                </div>

                {/* Animated dots */}
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-dark rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 bg-dark rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-dark rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}

          {/* Error Fallback */}
          {hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
              <div className="text-center px-6 max-w-md animate-scale-in">
                {/* Animated error icon */}
                <div className="relative inline-block mb-6">
                  <svg
                    width="80"
                    height="80"
                    viewBox="0 0 80 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-gray-300"
                  >
                    <circle
                      cx="40"
                      cy="40"
                      r="38"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="8 4"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      className="text-gray-400"
                    >
                      <path
                        d="M20 12V22M20 28V30"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-dark mb-3">
                  Cannot Display Website
                </h4>
                <p className="text-gray-600 mb-2 leading-relaxed">
                  <strong>{project.title}</strong> cannot be embedded due to security restrictions.
                </p>
                <p className="text-gray-500 text-sm mb-8">
                  Many websites block embedding to protect their content and users.
                </p>

                <button
                  onClick={handleOpenInNewTab}
                  className="group relative px-8 py-4 bg-dark text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:bg-dark/90 hover:shadow-lg hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Open in New Tab
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="group-hover:translate-x-1 transition-transform"
                    >
                      <path
                        d="M5 15L15 5M15 5H9M15 5V11"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>
              </div>
            </div>
          )}

          {/* Iframe */}
          {!hasError && (
            <iframe
              src={project.url}
              className="w-full h-full border-0"
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
              allow="fullscreen"
              loading="lazy"
              onLoad={() => setIsLoading(false)}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              title={project.title}
            />
          )}
        </div>
      </div>
    </div>
  );
}
