import "./Contact.css";

function Contact() {

  const contactInfo = [
    {
      title: "Email",
      value: "247215@students.au.edu.pk",
      link: "mailto:247215@students.au.edu.pk"
    },
    {
      title: "GitHub",
      value: "github.com/Nailadroid",
      link: "https://github.com/Nailadroid"
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/naila-riaz-khan-b2b6b7418",
      link: "https://www.linkedin.com/in/naila-riaz-khan-b2b6b7418/"
    }
  ];

  return (
    <section className="contact-section">

      <div className="contact-heading">
        <h1>Let's Connect</h1>

        <p>
          I would love to connect, discuss ideas,
          and explore new opportunities.
        </p>
      </div>

      <div className="contact-container">

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
          ></textarea>

          <button type="button">
            Send Message
          </button>

        </form>

        <div className="contact-cards">

          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <h3>{item.title}</h3>

              <p>{item.value}</p>

            </a>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Contact;