import Image from "next/image";
import Header from "./components/Header";
import Room from "./components/Room";
import roomImg from "@/assets/rom/rom.png"

export default function Home() {
  return (
    <div>
      <Header />
      <Room />
    </div>
  );
}
