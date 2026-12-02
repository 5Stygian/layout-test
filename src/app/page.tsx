import CoolTableThingy from "./coolTableThingy";

export default function Home() {
  return (
    <main className="w-full h-full">
      <nav className="inline-block w-full py-6 pl-6 bg-black">
        <h1 className="mr-8 text-[#00FF00] font-extrabold text-4xl">CHAOS THEORY</h1>
      </nav>
      <div className="my-8 mx-[20%]">
        <CoolTableThingy />
      </div>
    </main>
  );
}
