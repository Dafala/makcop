const stats = [
  { number: "12", label: "Countries", description: "Partner nations across Eastern & Southern Africa" },
  { number: "1,500+", label: "Health Staff Trained", description: "Including 934 at subnational level" },
  { number: "80+", label: "Analytical Outputs", description: "Across HIV, TB, and malaria programs" },
  { number: "20", label: "Countries Represented", description: "At the inaugural webinar" },
];

const Statistics = () => {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="container-section">
        <div className="text-center mb-16">
          <p className="text-amber font-semibold text-sm tracking-widest uppercase mb-4">
            The PERSuADE Legacy
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Building Foundations for Data Use at Scale
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            The Partnership to Enhance Technical Support for Analytical Capacity and Data Use 
            (PERSuADE) project laid the groundwork for sustainable change.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center p-6 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
            >
              <div className="font-display text-5xl md:text-6xl font-bold text-amber mb-2">
                {stat.number}
              </div>
              <div className="text-xl font-semibold text-primary-foreground mb-2">
                {stat.label}
              </div>
              <p className="text-sm text-primary-foreground/60">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-primary-foreground/80 italic max-w-2xl mx-auto">
            "With better data, districts can plan more efficiently, allocate medicines more accurately, 
            and design prevention campaigns that respond to local risks. This is how data improve lives."
          </p>
          <p className="mt-4 text-amber font-semibold">
            — Prof. Rhoda Wanyenze, Principal Investigator
          </p>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
