"use client";

import { Header } from "@/components/ui/header";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { BentoDemo } from "@/components/bento-demo";
import { GlowingEffectDemo } from "@/components/glowing-effect-demo";
import { FeatureStepsDemo } from "@/components/feature-steps-demo";
import { FeaturesSectionWithHoverEffects } from "@/components/ui/features-section-with-hover-effects";
import { CallToAction } from "@/components/ui/cta-3";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroGeometric
        badge="Design Collective"
        title1="Elevate Your Digital Vision"
        title2="Crafting Exceptional Websites"
      />

      {/* Bento Grid Section */}
      <section className="w-full py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Powerful Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover what makes our platform special with these core features
            </p>
          </div>
          <BentoDemo />
        </div>
      </section>

      {/* Glowing Effect Section */}
      <section className="w-full py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Interactive Components
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hover over the cards to see the glowing effect respond to your
              cursor
            </p>
          </div>
          <GlowingEffectDemo />
        </div>
      </section>

      {/* Features Section with Hover Effects */}
      <section className="w-full py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Why Choose Us
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the features that set us apart
            </p>
          </div>
          <FeaturesSectionWithHoverEffects />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-24 px-4 bg-background">
        <CallToAction />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
