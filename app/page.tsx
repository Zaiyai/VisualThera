import Image from "next/image";
import Header from "./components/Header";
import Room from "./components/Room";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Room />
      </main>
    </div>
  );
}
