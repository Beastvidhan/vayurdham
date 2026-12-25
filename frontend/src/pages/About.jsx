
import { Link } from "react-router-dom";
import {
  Leaf,
  Heart,
  Sprout,
  ShieldCheck,
  ArrowRight,
  Wheat,
  Droplets,
  Sparkles,
  Package,
  Building2,
  CalendarDays,
  UserRound,
  CheckCircle2,
} from "lucide-react";

const categories = [
  {
    number: "01",
    icon: Wheat,
    title: "Millets & Traditional Grains",
    description:
      "Discover traditional Indian millets and grains that bring variety and goodness to everyday meals.",
  },
  {
    number: "02",
    icon: Droplets,
    title: "Kachi Ghani Edible Oils",
    description:
      "Explore traditionally extracted edible oils inspired by India's traditional oil-making heritage.",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Whole Spices",
    description:
      "Experience the authentic aroma and natural flavours of India's traditional whole spices.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Spices Powder",
    description:
      "Discover a range of aromatic spice powders that bring authentic Indian flavours to your kitchen.",
  },
  {
    number: "05",
    icon: Package,
    title: "Grains & Food Essentials",
    description:
      "A growing collection of everyday food products and essential kitchen staples.",
  },
];

const commitments = [
  "Thoughtful Product Selection",
  "Focus on Quality",
  "Value for Customers",
  "Customer Satisfaction",
  "Continuous Growth and Innovation",
];

function About() {
  return (
    <main className="bg-[#fffaf3] text-[#422a1c]">

      {/* Hero */}
      <section className="relative flex min-h-[430px] items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1800&q=90"
          alt="Traditional food ingredients"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#28180e]/70" />

        <div className="relative mx-auto w-full max-w-[1250px] px-6 py-24 text-center text-white">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#e9c69f]">
            Get to Know Us
          </p>

          <h1 className="font-serif text-5xl md:text-7xl">
            About Vayurdham
          </h1>

          <p className="mx-auto mt-6 max-w-2xl font-serif text-xl italic text-[#f0d6b6] md:text-2xl">
            Rooted in Tradition, Growing with Goodness.
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/85 md:text-base">
            Celebrating India's food heritage and bringing goodness to
            every home.
          </p>
        </div>
      </section>

      {/* Welcome / Our Story */}
      <section className="mx-auto grid max-w-[1250px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=90"
            alt="Fresh food ingredients and produce"
            className="h-[440px] w-full object-cover"
          />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
            Welcome to Vayurdham
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
            Rooted in Tradition,
            <span className="italic text-[#a16b43]">
              {" "}Growing with Goodness.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#806b5b]">
            At Vayurdham, we believe that good food is the foundation
            of a better lifestyle. Food is not just a daily necessity;
            it is deeply connected to our traditions, culture, and
            way of life.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#806b5b]">
            Vayurdham is an emerging Indian multi-category food brand,
            dedicated to bringing a diverse range of food products and
            everyday kitchen essentials closer to consumers.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#806b5b]">
            Inspired by India's rich agricultural heritage and culinary
            traditions, our product range brings together traditional
            grains, millets, spices, edible oils and other food essentials
            under one brand.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#806b5b]">
            Our goal is to build a trusted food brand that connects
            India's traditional food heritage with the evolving needs
            of modern households.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-3 bg-[#60341f] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#422315]"
          >
            Explore Collection <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-[#f2e9dc] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
              Discover Our Collection
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-5xl">
              Our Product Categories
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#806b5b]">
              A growing range of food products inspired by India's
              agricultural heritage and culinary traditions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.number}
                  className="group border border-[#e5d8c8] bg-[#fffaf3] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-[#c8a47f]">
                      {category.number}
                    </span>

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#60341f] text-[#f5e5d1] transition group-hover:bg-[#a16b43]">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>
                  </div>

                  <h3 className="mt-7 font-serif text-xl text-[#422a1c]">
                    {category.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#806b5b]">
                    {category.description}
                  </p>

                  <Link
                    to="/shop"
                    className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8b5a39] transition group-hover:gap-4"
                  >
                    Explore Products <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="relative overflow-hidden bg-[#60341f] px-6 py-20 text-white md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />

        <div className="relative mx-auto grid max-w-[1150px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e9c69f]">
              Looking Ahead
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Our Vision
            </h2>

            <p className="mt-7 text-sm leading-8 text-white/80">
              Our vision is to establish Vayurdham as a trusted Indian
              multi-category food brand, bringing together diverse food
              products inspired by India's rich agricultural and
              culinary heritage.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/80">
              We aspire to continuously expand our product range and
              make quality food essentials accessible to consumers.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-3 border border-[#e9c69f] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#e9c69f] transition hover:bg-[#e9c69f] hover:text-[#60341f]"
            >
              Discover Our Products <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1100&q=90"
              alt="Indian agricultural landscape"
              className="h-[380px] w-full object-cover"
            />

            <div className="absolute inset-0 border-[10px] border-white/10" />
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mx-auto grid max-w-[1150px] items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1000&q=90"
            alt="Founder portrait placeholder"
            className="h-[420px] w-full object-cover"
          />

          <div className="absolute -bottom-5 -right-5 hidden h-32 w-32 border-[10px] border-[#e8d9c7] md:block" />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
            The Person Behind the Brand
          </p>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            About the Founder
          </h2>

          <div className="mt-8 border-l-2 border-[#a16b43] pl-6">
            <h3 className="font-serif text-2xl text-[#60341f]">
              Rupendra Kashyap
            </h3>

            <p className="mt-2 text-xs font-semibold uppercase leading-6 tracking-wider text-[#a16b43]">
              Founder – Vayurdham
              <br />
              Founder – Intellectual Being Private Limited
            </p>
          </div>

          <p className="mt-7 text-sm leading-8 text-[#806b5b]">
            Vayurdham was founded by Rupendra Kashyap with a vision
            to create a trusted Indian food brand that connects
            traditional food culture with the changing needs of
            modern consumers.
          </p>

          <p className="mt-4 text-sm leading-8 text-[#806b5b]">
            His aim is to develop Vayurdham into a growing
            multi-category food enterprise built on trust, quality,
            innovation, and long-term customer relationships.
          </p>
        </div>
      </section>

      {/* Corporate Information */}
      <section className="bg-[#f2e9dc] px-6 py-20">
        <div className="mx-auto max-w-[1050px]">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
              The Company
            </p>

            <h2 className="mt-4 font-serif text-3xl md:text-5xl">
              Corporate Information
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#806b5b]">
              Vayurdham is a brand under Intellectual Being Private Limited.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex items-start gap-5 border border-[#e2d2bf] bg-[#fffaf3] p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#60341f] text-[#f5e5d1]">
                <Building2 size={23} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#a16b43]">
                  Company Name
                </p>

                <h3 className="mt-2 font-serif text-xl">
                  Intellectual Being Private Limited
                </h3>
              </div>
            </div>

            <div className="flex items-start gap-5 border border-[#e2d2bf] bg-[#fffaf3] p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#60341f] text-[#f5e5d1]">
                <Leaf size={23} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#a16b43]">
                  Brand Name
                </p>

                <h3 className="mt-2 font-serif text-xl">
                  Vayurdham
                </h3>
              </div>
            </div>

            <div className="flex items-start gap-5 border border-[#e2d2bf] bg-[#fffaf3] p-7 md:col-span-2">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#60341f] text-[#f5e5d1]">
                <CalendarDays size={23} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#a16b43]">
                  Date of Incorporation
                </p>

                <h3 className="mt-2 font-serif text-xl">
                  18 December 2020
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="mx-auto max-w-[1100px] px-6 py-20 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#a16b43]">
            What We Stand For
          </p>

          <h2 className="mt-4 font-serif text-3xl md:text-5xl">
            Our Commitment
          </h2>

          <p className="mt-5 text-sm leading-8 text-[#806b5b]">
            At Vayurdham, we believe in building lasting relationships
            with our customers through thoughtful choices, quality
            and continuous improvement.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {commitments.map((item) => (
            <div
              key={item}
              className="flex items-center gap-4 border border-[#e6d9ca] bg-white p-5 transition hover:border-[#a16b43]"
            >
              <CheckCircle2
                size={22}
                className="shrink-0 text-[#a16b43]"
              />

              <p className="text-sm font-semibold text-[#60341f]">
                {item}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-8 text-[#806b5b]">
          We believe that a strong brand is built through trust,
          consistency, and a commitment to serving customers better.
        </p>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-[#60341f] px-6 py-20 text-center text-white md:py-28">
        <div className="relative mx-auto max-w-[850px]">
          <Sprout
            size={38}
            strokeWidth={1.3}
            className="mx-auto text-[#e9c69f]"
          />

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#e9c69f]">
            Vayurdham
          </p>

          <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
            Celebrating India's Food Heritage,
            <span className="mt-2 block italic text-[#e9c69f]">
              Bringing Goodness to Every Home.
            </span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-white/75">
            Rooted in Tradition, Growing with Goodness.
          </p>

          <Link
            to="/shop"
            className="mt-9 inline-flex items-center gap-3 bg-[#fffaf3] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#60341f] transition hover:bg-[#e9c69f]"
          >
            Explore Our Collection <ArrowRight size={17} />
          </Link>

          <div className="mt-14 border-t border-white/20 pt-7">
            <p className="text-xs text-white/70">
              A Brand of Intellectual Being Private Limited.
            </p>

            <p className="mt-3 text-[10px] tracking-wider text-white/50">
              © 2026 Vayurdham. All Rights Reserved.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
