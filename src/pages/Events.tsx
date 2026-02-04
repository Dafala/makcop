import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Users, Globe, Quote, Play, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/ui/SectionHeader";
import EventCard from "@/components/ui/EventCard";
import { events } from "@/data/events";
import webinarParticipants from "@/assets/webinar-participants.jpg";
import drShargie from "@/assets/dr-shargie.jpg";

const Events = () => {
  const upcomingEvents = events.filter((e) => e.type === "upcoming");
  const pastEvents = events.filter((e) => e.type === "past");

  const inauguralWebinar = events.find((e) => e.id === "webinar-inaugural-2025");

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

      {/* Inaugural Webinar Highlight */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="bg-card border rounded-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-2/5">
                <img 
                  src={webinarParticipants} 
                  alt="Inaugural webinar with 188 participants from 20 countries" 
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              <div className="flex-1 p-8 md:p-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-gold/20 text-foreground text-sm font-medium rounded-full">
                    Featured Event
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                  Inaugural Webinar: Institutionalization of Routine Health Data Analysis and Use in Africa
                </h2>
                <p className="text-muted-foreground mb-6">
                  On 28 November 2025, Makerere University School of Public Health hosted the inaugural webinar, 
                  marking the launch of a sustained learning platform under the Community of Practice.
                </p>
                
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    28 November 2025
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    188 participants
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe className="h-4 w-4" />
                    20 countries
                  </span>
                </div>

                {inauguralWebinar?.speakers && (
                  <div className="mb-6">
                    <h4 className="font-medium text-foreground mb-3">Key Speakers</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {inauguralWebinar.speakers.map((speaker) => (
                        <div key={speaker.name} className="text-sm">
                          <span className="font-medium text-foreground">{speaker.name}</span>
                          <span className="text-muted-foreground block text-xs">{speaker.organization}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Button>
                    <Play className="h-4 w-4 mr-2" />
                    Watch Recording
                  </Button>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Slides
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 bg-secondary border-y">
        <div className="container-section">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">Quarterly</div>
              <div className="text-sm text-muted-foreground">Webinar Schedule</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">188</div>
              <div className="text-sm text-muted-foreground">Inaugural Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-primary">20+</div>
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

      {/* Global Fund Quote */}
      <section className="py-16 md:py-20 bg-accent text-accent-foreground">
        <div className="container-section">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <img 
              src={drShargie} 
              alt="Dr. Estifanos Biru Shargie" 
              className="w-32 h-32 rounded-full object-cover border-4 border-accent-foreground/20 shrink-0"
            />
            <div>
              <Quote className="h-8 w-8 text-gold mb-4" />
              <blockquote className="text-lg md:text-xl italic mb-4">
                "Decisions that are not backed by sufficient data ultimately remain opinions. 
                As funding pressures grow, business as usual is no longer an option—doing things 
                smarter, guided by evidence, will be key to achieving lasting impact."
              </blockquote>
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-semibold">Dr. Estifanos Biru Shargie</div>
                  <div className="text-sm text-accent-foreground/80">
                    Senior Specialist, Monitoring, Evaluation and Country Analysis, The Global Fund
                  </div>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 bg-gold/20 px-4 py-2 rounded-lg">
                <span className="text-2xl font-bold">$11.38B</span>
                <span className="text-sm">raised for Grant Cycle 8</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Webinar Schedule */}
      <section className="py-16 md:py-20">
        <div className="container-section">
          <div className="max-w-3xl mx-auto text-center">
            <Calendar className="h-12 w-12 text-gold mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-foreground mb-4">
              Quarterly Webinar Schedule
            </h2>
            <p className="text-muted-foreground mb-6">
              Our webinars are held quarterly. Each session features presentations from country teams, 
              keynote perspectives from WHO and partners, followed by facilitated discussions and Q&A.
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
              <div className="bg-card border rounded-lg p-4 ring-2 ring-gold">
                <div className="font-semibold text-foreground">Q4</div>
                <div className="text-sm text-muted-foreground">November</div>
                <div className="text-xs text-gold mt-1">Inaugural</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="container-section">
          <SectionHeader
            title="Past Events"
            subtitle="Access recordings and presentation materials from previous sessions."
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
