import LottieModule from "lottie-react";
import { cn } from "@/lib/utils";
import loadingAnimation from "@/assets/loading-animation.json";

const lottieExport = (
  typeof LottieModule === "function"
    ? LottieModule
    : (LottieModule as unknown as { default?: typeof LottieModule }).default
);
const Lottie = typeof lottieExport === "function" ? lottieExport : null;

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeConfig = {
  sm: { width: 128, height: 128, showLabel: false },
  md: { width: 240, height: 240, showLabel: false },
  lg: { width: 400, height: 400, showLabel: false },
};

export const LoadingSpinner = ({ size = "md", className }: LoadingSpinnerProps) => {
  const { width, height } = sizeConfig[size];

  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 p-8", className)}>
      {Lottie ? (
        <Lottie
          animationData={loadingAnimation}
          loop
          autoplay
          style={{ width, height }}
        />
      ) : (
        <div style={{ width, height }} className="flex items-center justify-center" role="status" aria-label="Loading">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-muted border-t-primary" />
        </div>
      )}
    </div>
  );
};
