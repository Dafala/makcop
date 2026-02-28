import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Users, Globe, Quote, Play, FileText, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import EventCard from "@/components/ui/EventCard";
import { events } from "@/data/events";
import webinarParticipants from "@/assets/webinar-participants.jpg";
import drShargie from "@/assets/dr-shargie.jpg";

const Events = () => {
  const upcomingEvents = events.filter((e) => e.type === "upcoming");
  const pastEvents = events.filter((e) => e.type === "past");
  const inauguralWebinar = events.find((e) => e.id === "webinar-inaugural-2025");

  const quarterlySchedule = [
    { quarter: "Q1", month: "March", active: false },
    { quarter: "Q2", month: "June", active: false },
    { quarter: "Q3", month: "September", active: false },
    { quarter: "Q4", month: "November", active: true, label: "Inaugural" },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
        
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[15vw] font-bold text-muted/5 leading-none">
          EVENTS
        </div>

        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Learn & Connect</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
              Events &
              <span className="block font-serif italic text-muted-foreground mt-1">Webinars</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join our quarterly regional webinars and other learning events—or access recordings 
              and materials from past sessions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Inaugural Webinar Feature */}
      <section className="py-12">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-navy via-accent to-navy" />
              
              <div className="relative flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-2/5 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-accent/80 z-10" />
                  <img 
                    src={webinarParticipants} 
                    alt="Inaugural webinar participants" 
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="lg:w-3/5 p-8 md:p-12 text-accent-foreground">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 border border-gold/30 mb-6">
                    <span className="text-sm font-medium text-gold">Featured Event</span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">
                    Inaugural Regional
                    <span className="block font-serif italic text-gold mt-1">Webinar</span>
                  </h2>
                  
                  <p className="text-base text-accent-foreground/80 mb-6 max-w-xl">
                    On 28 November 2025, Makerere University School of Public Health hosted the inaugural 
                    webinar, marking the launch of a sustained learning platform.
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-gold" />
                      <span>28 Nov 2025</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-gold" />
                      <span className="font-semibold">188</span> participants
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-gold" />
                      <span className="font-semibold">20</span> countries
                    </div>
                  </div>

                  {inauguralWebinar?.speakers && (
                    <div className="mb-6">
                      <h4 className="text-sm font-medium uppercase tracking-widest text-gold mb-3">Key Speakers</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {inauguralWebinar.speakers.slice(0, 4).map((speaker) => (
                          <div key={speaker.name} className="bg-accent-foreground/10 rounded-xl p-3">
                            <div className="font-medium text-sm">{speaker.name}</div>
                            <div className="text-xs text-accent-foreground/70">{speaker.organization}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4">
                    <Button className="bg-gold text-foreground hover:bg-gold-light">
                      <Play className="h-4 w-4 mr-2" />
                      Watch Recording
                    </Button>
                    <Button variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10">
                      <FileText className="h-4 w-4 mr-2" />
                      Download Slides
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-6 bg-secondary border-y">
        <div className="container-section">
          <div className="flex flex-wrap justify-center gap-12 md:gap-20">
            {[
              { value: "Quarterly", label: "Webinar Schedule" },
              { value: "188", label: "Inaugural Participants" },
              { value: "20+", label: "Countries Represented" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Fund Quote */}
      <section className="py-12 bg-accent text-accent-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 text-[30vw] font-serif leading-none">"</div>
        </div>
        
        <div className="container-section relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10"
          >
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-to-br from-gold to-gold-light rounded-full blur-lg opacity-40" />
                <img 
                  src={drShargie} 
                  alt="Dr. Estifanos Biru Shargie" 
                  className="relative w-36 h-36 rounded-full object-cover border-4 border-gold"
                />
              </div>
            </div>
            <div className="text-center md:text-left">
              <Quote className="h-10 w-10 text-gold mb-6 mx-auto md:mx-0" />
              <blockquote className="text-lg md:text-xl font-serif italic leading-relaxed mb-4">
                "Decisions that are not backed by sufficient data ultimately remain opinions. 
                As funding pressures grow, business as usual is no longer an option—doing things 
                smarter, guided by evidence, will be key to achieving lasting impact."
              </blockquote>
              <div className="mb-4">
                <div className="font-semibold text-lg">Dr. Estifanos Biru Shargie</div>
                <div className="text-accent-foreground/70">Senior Specialist, The Global Fund</div>
              </div>
              <div className="inline-flex items-center gap-3 bg-gold/20 px-6 py-3 rounded-full">
                <span className="text-3xl font-bold text-gold">$11.38B</span>
                <span className="text-sm">raised for Grant Cycle 8</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quarterly Schedule */}
      <section className="py-12">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-sm font-medium text-gold uppercase tracking-widest">Mark Your Calendar</span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
              Quarterly
              <span className="font-serif italic text-muted-foreground"> Schedule</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-4 gap-4">
              {quarterlySchedule.map((q, index) => (
                <motion.div
                  key={q.quarter}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative rounded-2xl p-6 text-center ${
                    q.active 
                      ? 'bg-gradient-to-br from-gold to-gold-light text-foreground' 
                      : 'bg-card border'
                  }`}
                >
                  <div className={`text-2xl font-bold ${q.active ? '' : 'text-foreground'}`}>{q.quarter}</div>
                  <div className={`text-sm ${q.active ? 'text-foreground/80' : 'text-muted-foreground'}`}>{q.month}</div>
                  {q.label && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                      {q.label}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-8">
              Each session features presentations from country teams, keynote perspectives from WHO and partners, 
              followed by facilitated discussions and Q&A.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-12 bg-secondary">
          <div className="container-section">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-sm font-medium text-primary uppercase tracking-widest">Register Now</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
                Upcoming
                <span className="font-serif italic text-muted-foreground"> Events</span>
              </h2>
            </motion.div>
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

      {/* Past Events */}
      <section className="py-12">
        <div className="container-section">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12"
          >
              <span className="text-sm font-medium text-gold uppercase tracking-widest">Archives</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
                Past
                <span className="font-serif italic text-muted-foreground"> Events</span>
              </h2>
          </motion.div>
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
      <section className="py-12 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 text-[25vw] font-bold leading-none">NOTIFY</div>
        </div>
        
        <div className="container-section relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Never Miss an
              <span className="font-serif italic text-gold"> Event</span>
            </h2>
            <p className="text-base text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
              Join our Community of Practice to receive notifications about upcoming webinars 
              and other learning opportunities.
            </p>
            <Button size="lg" className="bg-gold text-foreground hover:bg-gold-light" asChild>
              <Link to="/community">
                Join the Community
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Events;
