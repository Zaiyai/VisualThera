import Header from "./components/Header";
import ExperienceSection from "./components/sections/experience/ExperienceSection";
import RoomSection from "./components/sections/room/RoomSection";

export default function Home() {
  return (
    <div>
      <Header />
      <RoomSection />
      <ExperienceSection/>
    </div>
  );
}
