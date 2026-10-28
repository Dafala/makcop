const Survey = () => {
  return (
    <div className="bg-background min-h-screen">
      {/* HERO */}
      <section className="py-10 md:py-14 bg-secondary">
        <div className="container-section">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">
              DATACOP Webinar Survey
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              From National Dashboards to District Action
            </h1>

            <p className="text-lg text-muted-foreground">
              Thank you for participating in the Health Data Analytics
              Community of Practice webinar on strengthening subnational data
              use for planning, supervision and service delivery.
            </p>

            <p className="text-muted-foreground mt-3">
              Please complete the short survey below. Your feedback will help
              improve future DATACOP webinars and regional learning activities.
            </p>
          </div>
        </div>
      </section>

      {/* EMBEDDED SURVEY */}
      <section className="py-8 md:py-12">
        <div className="container-section">
          <div className="max-w-4xl mx-auto bg-card border rounded-lg overflow-hidden">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSdg4Prl6irllDCwsKV4tEr6ecM3_259PSkFa_pBd2auMhE6Iw/viewform?embedded=true"
              width="100%"
              height="1800"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="DATACOP Webinar Survey"
              className="w-full"
            >
              Loading…
            </iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Survey;
