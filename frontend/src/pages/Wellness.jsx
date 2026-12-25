
import { Link } from "react-router-dom";
import {
  Heart,
  Apple,
  Sprout,
  Salad,
  Leaf,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const wellnessAreas = [
  {
    icon: Apple,
    title: "Balanced Nutrition",
    description:
      "Learn about balanced meals and making thoughtful everyday food choices.",
  },
  {
    icon: Sprout,
    title: "Traditional Ingredients",
    description:
      "Discover ways to include millets, grains, pulses and traditional ingredients in your meals.",
  },
  {
    icon: Salad,
    title: "Healthy Eating Habits",
    description:
      "Build practical food habits that can fit comfortably into your daily routine.",
  },
  {
    icon: Heart,
    title: "Everyday Wellness",
    description:
      "Explore simple lifestyle practices that support a balanced approach to wellbeing.",
  },
];

const benefits = [
  "Understand everyday food choices",
  "Explore traditional grains and ingredients",
  "Discover simple meal ideas",
  "Build practical and sustainable food habits",
];

function Wellness() {
  return (
    <main className="bg-[#fffaf3] text-[#422a1c]">
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1800&q=90"
          alt="Fresh vegetables and wholesome food"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#28180e]/85 via-[#28180e]/60 to-[#28180e]/20" />

        <div className="relative mx-auto w-full max-w-[1250px] px-6 py-24">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#e9c69f]">
              Nourish Your Body, Naturally
            </p>

            <h1 className="font-serif text-5xl leading-tight md:text-7xl">
              Nutritionist &amp;
              <br />
              <span className="italic text-[#e9c69f]">
                Wellness Coach
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/85 md:text-base">
              Discover a thoughtful approach to everyday nutrition,
              traditional ingredients and balanced living with Vayurdham.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#f5e5d1] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#51301c] transition hover:bg-white"
            >
              Get in Touch <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-[1250px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1543362906-acfc16c67564?w=1000&q=90"
            alt="Fresh wholesome ingredients"
            className="h-[420px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
            A More Thoughtful Way to Eat
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Wellness Begins With Everyday Choices
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#806b5b]">
            Food is an important part of our everyday lives. At Vayurdham,
            we believe in appreciating traditional ingredients and making
            mindful food choices as part of a balanced lifestyle.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#806b5b]">
            Explore ideas around nutrition, wholesome cooking and simple
            habits that can help make everyday living more balanced.
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm font-semibold text-[#60341f]">
            <Leaf size={20} />
            Rooted in Nature. Inspired by Tradition.
          </div>
        </div>
      </section>

      {/* Wellness areas */}
      <section className="bg-[#f2e9dc] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
              Explore Wellness
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-5xl">
              A Balanced Approach to Wellbeing
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#806b5b]">
              Explore different aspects of nutrition and everyday wellness
              through practical food and lifestyle ideas.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wellnessAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="bg-[#fffaf3] p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#60341f] text-[#f5e5d1]">
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-6 font-serif text-xl">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#806b5b]">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Traditional ingredients */}
      <section className="mx-auto grid max-w-[1250px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
            The Goodness of Tradition
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Bring Traditional Ingredients to Your Table
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#806b5b]">
            Millets, whole grains, pulses, spices and other traditional
            ingredients have an important place in Indian kitchens.
            Explore different ways to use them in your everyday cooking.
          </p>

          <div className="mt-7 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[#94704e]"
                />
                <p className="text-sm text-[#604936]">{benefit}</p>
              </div>
            ))}
          </div>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-[#60341f] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#422315]"
          >
            Explore Our Products <ArrowRight size={17} />
          </Link>
        </div>

        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=90"
            alt="Traditional grains and wholesome food"
            className="h-[440px] w-full object-cover"
          />
        </div>
      </section>

      {/* Consultation enquiry */}
      <section className="bg-[#60341f] px-6 py-20 text-center text-white md:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e9c69f]">
          Let's Connect
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-3xl leading-tight md:text-5xl">
          Take a Step Towards More Mindful Living
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/75">
          Have a question about our wellness initiatives or want to know
          more? Get in touch with the Vayurdham team.
        </p>

        <Link
          to="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#f5e5d1] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#51301c] transition hover:bg-white"
        >
          Contact Vayurdham <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default Wellness;
