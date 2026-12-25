import fairybaker from '../assets/mascot/fairy-baker.webp';
function Hero() {
  return (
    <section className="grid gap-6 py-8 lg:grid-cols-2 lg:items-center">
      <div>
        <h1 className="font-heading text-4xl font-bold leading-tight">
          A Little Bliss in Every Bite
        </h1>
        <p className="mt-2 font-body text-sm leading-relaxed">
          Freshly baked happiness, made to sweeten your day
        </p>
        <a
          href="#products"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-cocoa px-5 font-body text-sm font-semibold text-cream"
        >
          Explore Cookies
        </a>
      </div>
      <img
        src={fairybaker}
        alt="TinkerBliss fairy baker"
        className="mx-auto w-full max-w-xs"
      />
    </section>
  );
}

export default Hero;
