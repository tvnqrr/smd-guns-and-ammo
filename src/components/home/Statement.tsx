import { ScrollWords } from "@/components/motion/Scroll";

/** Big statement that lights up word by word as it scrolls through the screen. */
export default function Statement() {
  return (
    <section className="relative bg-obsidian py-28 sm:py-40">
      <div className="wrap">
        <p className="eyebrow">The counter</p>
        <ScrollWords
          className="display mt-8 max-w-[18ch] text-[clamp(2.6rem,7vw,6.4rem)] leading-[0.95] text-bone"
          text="Real guns on the wall. Real ammo on the floor. Real people behind the counter on South Bullard — and every transfer done in person."
          accentWords={["Real", "person"]}
        />
      </div>
    </section>
  );
}
