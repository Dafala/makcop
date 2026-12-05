import { useState } from "react";
import { motion } from "framer-motion";

const videos = [
  {
    id: 5,
    title:
      "Digital Health Forum 2026: Advancing Digital Health and Informatics for Universal Health Coverage",
    description:
      "Organized by Makerere University School of Public Health (MakSPH), Uganda, in partnership with Tallinn University of Technology (TalTech), Estonia. The forum explored digital health transformation, health informatics, interoperability, capacity building and universal health coverage.",
    videoId: "nYzGizIkdL8",
    tags: ["Digital Health", "Health Informatics", "Interoperability", "Digital Transformation"],
  },
  {
    id: 1,
    title: "Health Data Institutionalization Webinar",
    description:
      "A webinar focused on strengthening the institutionalization and routine use of health data for evidence-based decision-making.",
    videoId: "naauqDBQzCA",
    tags: ["Health Data", "Institutionalization", "Data Use"],
  },
  {
    id: 2,
    title:
      "Health Data Visualization and Packaging of Analytical Outputs for Evidence-Based Decision-Making",
    description:
      "A practical session on transforming health data into clear visualizations and packaging analytical outputs to support decision-making at national and subnational levels.",
    videoId: "rCTy8cxxeXk",
    tags: ["Data Visualization", "Analytics", "Decision-Making"],
  },
  {
    id: 3,
    title:
      "Stakeholder Engagement for Enhanced Health Data Use: Moving Beyond Data and Dashboards to Decisions",
    description:
      "A session exploring stakeholder engagement and practical approaches for translating health data, analytics, and dashboards into action and better decisions.",
    videoId: "fiOlLSd_-dM",
    tags: ["Stakeholder Engagement", "Data Use", "Public Health"],
  },
  {
    id: 4,
    title: "Subnational Data Use Webinar",
    description:
      "A webinar focused on strengthening the use of routine health data at subnational levels to support local planning, performance monitoring, and evidence-based decision-making.",
    videoId: "bwLUPPdpaHs",
    tags: ["Subnational Data Use", "Health Data", "Decision-Making"],
  },
];

const VideosSection = () => {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All Topics");

  const topics = [
    "All Topics",
    ...Array.from(new Set(videos.flatMap(video => video.tags)))
  ];

  const filteredVideos = videos.filter(video => {
    const text = [
      video.title,
      video.description,
      ...video.tags
    ].join(" ").toLowerCase();

    return text.includes(search.toLowerCase()) &&
      (topic === "All Topics" || video.tags.includes(topic));
  });

  return (
    <section className="py-16 bg-background">
      <div className="container-section">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-medium text-primary uppercase tracking-widest">
            Webinars & Learning
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
            Watch{" "}
            <span className="font-serif italic text-muted-foreground">
              DATACOP Sessions
            </span>
          </h2>

          <p className="text-muted-foreground mt-4 max-w-3xl mx-auto">
            Watch recorded sessions from the Health Data Analytics Community of
            Practice covering health data use, visualization, stakeholder
            engagement, analytics, and evidence-based decision-making.
          </p>
        </motion.div>

        <div className="mb-8 space-y-4">
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search webinars, topics and learning resources..."
            aria-label="Search videos"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm"
          />

          <div className="flex flex-wrap gap-2">
            {topics.map(item => (
              <button
                key={item}
                onClick={() => setTopic(item)}
                className={item === topic
                  ? "rounded-full bg-primary text-primary-foreground px-4 py-2 text-xs"
                  : "rounded-full border bg-card px-4 py-2 text-xs hover:bg-secondary"}
              >
                {item}
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            Showing {filteredVideos.length} of {videos.length} videos
          </p>
        </div>

        {filteredVideos.length === 0 && (
          <p className="py-10 text-center text-muted-foreground">
            No matching videos found.
          </p>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((video, index) => (
            <motion.article
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <div className="relative w-full aspect-video bg-muted">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  loading="lazy"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-foreground leading-snug mb-3">
                  {video.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {video.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {video.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
