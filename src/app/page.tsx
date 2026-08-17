import Image from "next/image";

const services = [
  {
    title: "Career Counselling",
    copy: "Profile-first guidance for course, country, and career direction.",
    tone: "navy",
    image: "/hero-consulting.webp",
  },
  {
    title: "University Selection",
    copy: "Shortlists matched to academics, budget, goals, and destination fit.",
    tone: "teal",
    image: "/university-campus.webp",
  },
  {
    title: "Applications & SOPs",
    copy: "Application processing, custom SOPs, LORs, and deadline tracking.",
    tone: "steel",
    image: "/university-library.webp",
  },
  {
    title: "Visa & Departure",
    copy: "Documentation, interview preparation, pre-departure and arrival help.",
    tone: "aqua",
    image: "/university-campus.webp",
  },
];

const steps = [
  ["01", "Create Your Profile", "Share your academics, test scores, budget, and preferred destinations."],
  ["02", "Get Matched", "Receive targeted university and course options across AE's global partner network."],
  ["03", "Prepare Documents", "Build applications, SOPs, scholarship material, and visa-ready documents."],
  ["04", "Fly With Confidence", "Get pre-departure orientation and post-arrival support after admission."],
];

const destinations = [
  ["UK", "Top universities, 2-year PSW route, strong careers in finance, tech, and healthcare.", "/university-campus.webp"],
  ["USA", "Flexible programs, OPT opportunities, research depth, and multicultural campuses.", "/university-library.webp"],
  ["Canada", "Practical programs, welcoming cities, and clear post-study career pathways.", "/hero-consulting.webp"],
  ["Germany", "Affordable public education, engineering strength, and an 18-month job search permit.", "/university-campus.webp"],
  ["Australia", "Outdoor lifestyle, diverse campuses, and post-study work options.", "/university-library.webp"],
  ["France", "Affordable public universities, quality of life, and strong European mobility.", "/university-campus.webp"],
];

const stats = [
  ["1600+", "Partner Universities"],
  ["11,650", "Students Guided"],
  ["20,000+", "Courses"],
  ["10+", "Scholarship Countries"],
];

const tests = [
  ["GRE", "Graduate admissions"],
  ["GMAT", "MBA pathways"],
  ["IELTS", "English proficiency"],
  ["TOEFL", "Academic English"],
  ["SAT", "Undergraduate entry"],
  ["PTE", "Fast score routes"],
  ["SOP", "Application stories"],
  ["Visa", "Interview readiness"],
];

const testimonials = [
  {
    name: "Sheena Agnihotri",
    meta: "University of Wollongong",
    result: "GRE score improved",
    copy: "The counselling and coaching plan made my preparation structured, and the team helped me move from test prep to application submission with confidence.",
    avatar: "avatar-one",
  },
  {
    name: "Rahul Mehta",
    meta: "MBA admit, Germany",
    result: "Admit with scholarship",
    copy: "AE helped me choose realistic universities, refine my SOP, and prepare every document without confusion. The scholarship guidance was a real advantage.",
    avatar: "avatar-two",
  },
  {
    name: "Emma Lewis",
    meta: "MSc Data Science, UK",
    result: "IELTS band target reached",
    copy: "The coaching sessions were focused and practical. I knew exactly what to improve each week, and the application team kept the process moving.",
    avatar: "avatar-three",
  },
  {
    name: "Arjun Kapoor",
    meta: "Business Analytics, Canada",
    result: "Visa-ready file",
    copy: "From shortlisting to visa documentation, every step was clear. The team made the full journey feel professional, quick, and manageable.",
    avatar: "avatar-four",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AE Global Group home">
          <Image src="/logo1.png" alt="AE Global Group" width={74} height={74} priority />
          <span>AE Global Group</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#destinations">Destinations</a>
          <a href="#coaching">Coaching</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Free Consultation</a>
      </header>

      <section className="hero" id="home">
        <Image
          src="/hero-consulting.webp"
          alt="Students receiving study abroad counselling"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="eyebrow">
            <span>Since 2019</span>
            Best abroad education consultancy
          </div>
          <h1>Make Your International Education Dream Come True</h1>
          <p>
            Abroad Eduversity guides students through counselling, coaching,
            admissions, scholarships, visa documentation, and post-arrival support.
          </p>
          <form className="search-card" action="#contact">
            <label htmlFor="program-search">Search your preferred country or course</label>
            <div>
              <input id="program-search" name="query" placeholder="Try UK, Germany, IELTS, MBA..." />
              <button type="submit">Explore</button>
            </div>
          </form>
        </div>
      </section>

      <section className="stats" aria-label="Abroad Eduversity statistics">
        {stats.map(([value, label]) => (
          <article key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <span>Our Core Expertise</span>
          <h2>End-to-end study abroad support</h2>
          <p>
            From choosing the right university to getting visa-ready, the team
            keeps every step clear, practical, and student-first.
          </p>
        </div>
        <div className="feature-grid">
          {services.map((service) => (
            <article className={`feature-card ${service.tone}`} key={service.title}>
              <div className="feature-visual">
                <Image
                  src={service.image}
                  alt={`${service.title} support`}
                  fill
                  sizes="(max-width: 900px) 50vw, 24vw"
                />
              </div>
              <div className="feature-copy">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split-section">
        <div className="image-panel">
          <Image
            src="/university-campus.webp"
            alt="International university campus"
            fill
            sizes="(max-width: 900px) 100vw, 42vw"
          />
        </div>
        <div className="process-panel">
          <span>How It Works</span>
          <h2>A calmer route from profile to admission</h2>
          <div className="steps">
            {steps.map(([number, title, copy]) => (
              <article key={title}>
                <b>{number}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted" id="destinations">
        <div className="section-heading">
          <span>Study Destinations</span>
          <h2>Countries students choose with AE</h2>
          <p>
            Abroad Eduversity supports pathways across the UK, USA, Canada,
            Australia, Europe, New Zealand, Dubai, Malta, Ireland, and more.
          </p>
        </div>
        <div className="destination-grid">
          {destinations.map(([country, copy, image]) => (
            <article key={country}>
              <div className="destination-image">
                <Image
                  src={image}
                  alt={`University campus for ${country}`}
                  fill
                  sizes="(max-width: 900px) 50vw, 31vw"
                />
                <span>{country}</span>
              </div>
              <h3>Study in {country}</h3>
              <p>{copy}</p>
              <a href="#contact">Plan this route</a>
            </article>
          ))}
        </div>
      </section>

      <section className="section coaching" id="coaching">
        <div>
          <span>Test Prep & Coaching</span>
          <h2>Coaching resources for global admissions</h2>
          <p>
            The platform supports major test pathways including GRE, GMAT,
            IELTS, TOEFL, SAT, and PTE, alongside application and scholarship guidance.
          </p>
        </div>
        <div className="test-list" aria-label="Supported exams">
          {tests.map(([test, label]) => (
            <article key={test}>
              <strong>{test}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section student-stories">
        <div className="stories-heading">
          <span>Student Outcomes</span>
          <h2>Real guidance, clearer results</h2>
          <p>
            Success stories rotate automatically so the section feels alive while
            staying lightweight and fast.
          </p>
        </div>
        <div className="story-stage" aria-label="Student success stories">
          {testimonials.map((testimonial, index) => (
            <article
              className="story-card"
              style={{ "--delay": `${index * 4}s` } as React.CSSProperties}
              key={testimonial.name}
            >
              <div className={`avatar ${testimonial.avatar}`} aria-hidden="true" />
              <div className="story-content">
                <span className="result-pill">{testimonial.result}</span>
                <blockquote>{testimonial.copy}</blockquote>
                <div>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.meta}</span>
                </div>
              </div>
            </article>
          ))}
          <div className="story-dots" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="cta-band" id="contact">
        <Image
          src="/university-library.webp"
          alt="Modern university library"
          fill
          sizes="100vw"
        />
        <div className="cta-overlay" />
        <div className="cta-copy">
          <span>Free counselling session</span>
          <h2>Ready to start your study abroad journey?</h2>
          <p>
            Speak with Abroad Eduversity about courses, admissions,
            scholarships, visas, and destination planning.
          </p>
          <a href="mailto:contact@abroadedus.com">Book Free Consultation</a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <Image src="/logo1.png" alt="AE Global Group" width={82} height={82} />
          <p>
            Expert support for studying abroad, covering admissions, visa
            requirements, accommodation options, financial planning, and cultural adaptation.
          </p>
        </div>
        <div>
          <h3>Company</h3>
          <a href="#services">Services</a>
          <a href="#destinations">Destinations</a>
          <a href="#coaching">Test Prep</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>16, Strand Road, Diamond Heritage, 1st Floor, Suite No. 201E, Kolkata 700001</p>
          <a href="tel:9831216414">9831216414</a>
          <a href="mailto:contact@abroadedus.com">contact@abroadedus.com</a>
        </div>
      </footer>
    </main>
  );
}
