import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import NextShow from "@/components/NextShow";
import Albums from "@/components/Albums";
import Press from "@/components/Press";
import Videos from "@/components/Videos";
import Bio from "@/components/Bio";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <Quote />
      <NextShow />
      <Albums />
      <Press />
      <Videos />
      <Bio />
      <Footer />
    </div>
  );
}
