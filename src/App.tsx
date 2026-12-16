import { Boxes } from "./components/Boxes.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { MenuSection } from "./components/Menu.tsx";
import { Method } from "./components/Method.tsx";
import { Order } from "./components/Order.tsx";
import { Stats } from "./components/Stats.tsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div id="top" className="theme-fade mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16 xl:px-24">
        <Header />
        <main id="content" tabIndex={-1}>
          <Hero />
          <Stats />
          <MenuSection />
          <Method />
          <Boxes />
          <Order />
        </main>
        <Footer />
      </div>
    </>
  );
}
