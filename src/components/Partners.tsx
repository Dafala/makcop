const Partners = () => {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="container-section">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm tracking-widest uppercase mb-4">
            The Role of Partnerships
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Collaborative Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The Community of Practice brings together diverse stakeholders committed 
            to strengthening health data systems across Africa.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🏛️</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-primary mb-3">
              Makerere University
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              School of Public Health serves as the regional secretariat, 
              coordinating the Community of Practice.
            </p>
            <p className="text-xs text-accent font-medium">
              Prime Grant Recipient
            </p>
          </div>

          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🌍</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-primary mb-3">
              The Global Fund
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Funding partner supporting the transition from project-based 
              capacity building to institutionalized learning.
            </p>
            <p className="text-xs text-accent font-medium">
              Strategic Partner
            </p>
          </div>

          <div className="card-elevated p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-3xl">🏥</span>
            </div>
            <h3 className="font-display text-xl font-semibold text-primary mb-3">
              WHO Africa
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              Providing global and regional perspectives on data institutionalization 
              and best practices.
            </p>
            <p className="text-xs text-accent font-medium">
              Technical Partner
            </p>
          </div>
        </div>

        <div className="bg-gradient-warm rounded-2xl p-8 md:p-12 border border-accent/10">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              Participating Countries
            </h3>
            <p className="text-muted-foreground mb-8">
              The initiative spans across multiple regions, with implementation partners in:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {["Uganda", "Burkina Faso", "Ethiopia", "Rwanda", "South Africa", "Zambia", "Zimbabwe"].map((country) => (
                <span 
                  key={country}
                  className="px-4 py-2 bg-card rounded-full border border-border font-medium text-primary"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
