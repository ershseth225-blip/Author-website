
import "./App.css";

function App() {
  return (
    <div className="website">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          HITESH SAI KOUL
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#book">My Book</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">AUTHOR · STORYTELLER</p>

          <h1>
            Stories that
            <br />
            stay with you.
          </h1>

          <p className="hero-description">
            I write about love, emotions, memories, and the
            beautiful complications of being human.
          </p>

          <a href="#book" className="primary-button">
            Discover My Book <span>↗</span>
          </a>
        </div>

        <div className="hero-image">
          <img
            src="/images/bookcover.png"
            alt="Maybe I Should Have Never Met You book cover"
          />
        </div>

        <div className="hero-bottom">
          <span>BASED IN INDIA</span>
          <span>WRITING STORIES THAT MATTER</span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about section" id="about">
        <div className="section-label">
          <span>01</span>
          <span>ABOUT THE AUTHOR</span>
        </div>

        <div className="about-content">
          <h2>
            Words are my way
            <br />
            of understanding
            <br />
            <em>the world.</em>
          </h2>

          <div className="about-text">
            <p>
              I'm Hitesh Sai Koul, an author who finds inspiration
              in emotions, relationships, and the stories hidden
              within everyday life.
            </p>

            <p>
              Through my writing, I explore the moments that
              change us, the people we never forget, and the
              feelings that are difficult to put into words.
            </p>

            <p>
              My goal is simple: to write stories that make
              readers feel something real.
            </p>
          </div>
        </div>
      </section>

      {/* BOOK SECTION */}
      <section className="book-section section" id="book">
        <div className="section-label">
          <span>02</span>
          <span>FEATURED BOOK</span>
        </div>

        <div className="book-content">
          <div className="book-image">
            <img
              src="/images/bookcover.png"
              alt="Book cover of Maybe I Should Have Never Met You"
            />
          </div>

          <div className="book-details">
            <p className="eyebrow">MY DEBUT NOVEL</p>

            <h2>Maybe I Should Have Never Met You</h2>

            <p className="book-quote">
              “Some people are too dangerous to love…
              and too unforgettable to leave behind.”
            </p>

            <p className="book-description">
              One meeting. A thousand emotions.
              A story about the connections that feel like
              beautiful mistakes, the memories that stay,
              and the complicated nature of love.
            </p>

            <a
              href="https://www.amazon.in/dp/B0HRT36RH7"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Get Your Copy on Amazon <span>↗</span>
            </a>

            <p className="book-note">
              Available on Amazon
            </p>
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="quote-section">
        <p className="eyebrow">A THOUGHT TO REMEMBER</p>

        <h2>
          “Some stories end,
          <br />
          but the feelings
          <br />
          <em>never really do.”</em>
        </h2>

        <span className="quote-author">— HITESH SAI KOUL</span>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact section" id="contact">
        <div className="section-label">
          <span>03</span>
          <span>GET IN TOUCH</span>
        </div>

        <div className="contact-content">
          <h2>
            Let's connect
            <br />
            <em>and share stories.</em>
          </h2>

          <p>
            For reader messages, collaborations, or simply
            to talk about books and stories, feel free to reach out.
          </p>

          <div className="contact-links">
            <a
              href="https://www.instagram.com/hitesh.ofc/"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Instagram <span>↗</span>
            </a>

            <a
              href="mailto:hiteshkoul225@gmail.com"
              className="primary-button secondary-button"
            >
              Email Me <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          HITESH SAI KOUL
        </a>

        <p>© {new Date().getFullYear()} Hitesh Sai Koul. All rights reserved.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
