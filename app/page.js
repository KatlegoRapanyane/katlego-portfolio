import VideoIntro from "../components/VideoIntro/VideoIntro";
import Work from "../components/Work/Work";
import Skills from "../components/Skills/Skills";
import Connect from "../components/Connect/Connect";

export default function Home() {
  return (
    <main>
      <VideoIntro nextSectionId="work" />
      <Work />
      <Skills />
      <Connect />
    </main>
  );
}
