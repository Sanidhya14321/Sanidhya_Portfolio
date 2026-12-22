import SectionHeader from "@/components/ui/SectionHeader";
import { ConnoisseurStackInteractor } from "@/components/ui/connoisseur-stack-interactor";
import { eventsData } from "@/data/portfolio";

export default function EventsSection() {
  return (
    <section id="events">
      <SectionHeader title="Events & talks" label="Hackathons and meetups I helped run" aside="15,000+ registrations" />
      <ConnoisseurStackInteractor items={eventsData} />
    </section>
  );
}
