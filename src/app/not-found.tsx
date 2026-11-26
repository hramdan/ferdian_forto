import Link from "next/link";
import { Star, Rocket } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center andys-sky-bg">
      <div className="bg-[#FFFDF5] border-[3.5px] border-black rounded-3xl p-8 max-w-md shadow-[8px_8px_0px_#000] flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-secondary-yellow border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_#000]">
          <Star className="w-8 h-8 text-tertiary-red fill-tertiary-red" />
        </div>
        <h1 className="font-display font-black text-3xl text-black">
          Lost in Andy&apos;s Room? (404)
        </h1>
        <p className="text-xs sm:text-sm text-black/80 font-bold">
          Looks like this toy box is empty or moved to another toy chest!
        </p>
        <Link
          href="/"
          className="btn-toy inline-flex items-center gap-2 bg-tertiary-red hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl border-2 border-black shadow-[4px_4px_0px_#000]"
        >
          <Rocket className="w-4 h-4" />
          <span>Back to Toybox Home</span>
        </Link>
      </div>
    </div>
  );
}
