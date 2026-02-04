import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import EventCard from "@/components/ui/EventCard";
import { events } from "@/data/events";

const Events = () => {
  const upcomingEvents = events.filter((e) => e.type === "upcoming");
  const pastEvents = events.filter((e) => e.type === "past");

  // Calculate totals from past events
  const totalParticipants = pastEvents.reduce((sum, e) => sum + (e.participants || 0), 0);
  const avgCountries = Math.round(
    pastEvents.reduce((sum, e) => sum + (e.countries || 0), 0) / pastEvents.length
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              Events & Webinars
            </h1>
            <p className="text-lg text-muted-foreground">
              Join our quarterly regional webinars and other learning events—or access recordings 
              and materials from past sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 border-b">
        <div className="container-section">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">{pastEvents.length + upcomingEvents.length}</div>
              <div className="text-sm text-muted-foreground">Total Webinars</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">{totalParticipants}+</div>
              <div className="text-sm text-muted-foreground">Total Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">{avgCountries}+</div>
              <div className="text-sm text-muted-foreground">Countries Represented</div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-section">
            <SectionHeader
              title="Upcoming Events"
              subtitle="Register now for our next learning sessions."
              className="mb-8"
            />
            <div className="grid md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  time={event.time}
                  location={event.location}
                  type={event.type}
                  registrationUrl={event.registrationUrl}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Webinar Schedule */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <Calendar className="h-12 w-12 text-gold mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Quarterly Webinar Schedule
            </h2>
            <p className="text-muted-foreground mb-6">
              Our webinars are held quarterly, typically in March, June, September, and December. 
              Each session features presentations from country teams, followed by facilitated 
              discussions and Q&A.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="bg-card border rounded-lg p-4">
                <div className="font-semibold text-foreground">Q1</div>
                <div className="text-sm text-muted-foreground">March</div>
              </div>
              <div className="bg-card border rounded-lg p-4">
                <div className="font-semibold text-foreground">Q2</div>
                <div className="text-sm text-muted-foreground">June</div>
              </div>
              <div className="bg-card border rounded-lg p-4">
                <div className="font-semibold text-foreground">Q3</div>
                <div className="text-sm text-muted-foreground">September</div>
              </div>
              <div className="bg-card border rounded-lg p-4">
                <div className="font-semibold text-foreground">Q4</div>
                <div className="text-sm text-muted-foreground">December</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <SectionHeader
            title="Past Webinars"
            subtitle="Access recordings and presentation slides from previous sessions."
            className="mb-8"
          />
          <div className="grid md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <EventCard
                key={event.id}
                title={event.title}
                date={event.date}
                time={event.time}
                location={event.location}
                type={event.type}
                participants={event.participants}
                countries={event.countries}
                recordingUrl={event.recordingUrl}
                slidesUrl={event.slidesUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container-section text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Never Miss an Event
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Join our Community of Practice to receive notifications about upcoming webinars 
            and other learning opportunities.
          </p>
          <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
            <Link to="/community">
              Join the Community
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Events;
