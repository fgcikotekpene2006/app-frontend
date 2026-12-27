import WorkHeader from "./workHeader";
import CurrentExecutives from "./CurrentExecutives";
import PastExecutives from "./PastExecutives";
import Projects from "./Projects";
import Achievements from "./Achievements";
import FuturePlans from "./FuturePlans";

export default function OurWork() {
  return (
    <main>
      <WorkHeader />

      <div className="mt-8 space-y-6">
        <CurrentExecutives />

        <PastExecutives />

        <Projects />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Achievements />
          <FuturePlans />
        </div>
      </div>
    </main>
  );
}
