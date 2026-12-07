import { EastBlueLogo } from "@/components/east-blue-logo";
import { SeaChartIllustration } from "@/components/sea-chart-illustration";

export function WelcomeBanner() {
  return (
    <>
      <EastBlueLogo />
      <div className="mt-5">
        <SeaChartIllustration />
      </div>
    </>
  );
}
