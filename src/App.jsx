import "./App.css";

function App() {
  return (
    <>
      {/* ================= NAVBAR ================= */}

      <nav className="navbar">
        <h2>Akshath Portfolio</h2>

        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#achievements">Achievements</a></li>
          <li><a href="#certifications">Certificates</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ================= HERO ================= */}

      <section className="hero">

        <img
          src="/profile.jpg"
          alt="Akshath Kumar Shetty"
          className="profile"
        />

        <div className="hero-content">

          <h1>Akshath Kumar Shetty</h1>

          <h2>Information Science Engineering Student</h2>

          <p>
            Java Developer • Python Programmer • Full Stack Developer •
            Machine Learning Enthusiast
          </p>

          <div className="hero-buttons">

  {/* View Resume */}
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>View Resume</button>
  </a>

  {/* Download Resume */}
  <a
    href="/resume.pdf"
    download="Akshath_Kumar_Shetty_Resume.pdf"
  >
    <button>Download Resume</button>
  </a>

  {/* GitHub */}
  <a
    href="https://github.com/Akshathshetty11"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>GitHub</button>
  </a>

  {/* LinkedIn */}
  <a
    href="https://linkedin.com/in/akshathshetty11/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <button>LinkedIn</button>
  </a>

</div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}

      <section id="about" className="section">

        <h2>About Me</h2>

        <div className="glass">

          <p>
            I am an Information Science Engineering student at
            <strong> Mangalore Institute of Technology & Engineering (VTU)</strong>
            with a current <strong>CGPA of 8.22</strong>.
          </p>

          <br />

          <p>
            I possess strong knowledge of Data Structures,
            Object-Oriented Programming, Database Management Systems,
            Operating Systems and Machine Learning.
          </p>

          <br />

          <p>
            I have experience developing Full Stack Web Applications,
            AI-based projects and database-driven software solutions
            using Java, Python, SQL, HTML, CSS, JavaScript,
            React.js and Flask.
          </p>

          <br />

          <p>
            My goal is to become a Software Engineer and build
            scalable applications that solve real-world problems
            using modern technologies.
          </p>

        </div>

      </section>

      {/* ================= SKILLS ================= */}

      <section id="skills" className="section">

        <h2>Skills</h2>

        <div className="skills">

          <div className="card">Java</div>
          <div className="card">Python</div>
          <div className="card">C</div>
          <div className="card">C++</div>

          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>

          <div className="card">React.js</div>
          <div className="card">Node.js</div>

          <div className="card">Flask</div>

          <div className="card">SQL</div>
          <div className="card">MySQL</div>
          <div className="card">SQLite</div>

          <div className="card">Git</div>
          <div className="card">GitHub</div>

          <div className="card">Machine Learning</div>
          <div className="card">OpenCV</div>
          <div className="card">YOLOv8</div>
          <div className="card">DeepSORT</div>

          <div className="card">DBMS</div>

        </div>

      </section>
            {/* ================= PROJECTS ================= */}

      <section id="projects" className="section">

        <h2>Projects</h2>

        <div className="projects">

          {/* ================= PROJECT 1 ================= */}

          <div className="project-card featured-project">

            <div className="project-header">

              <h3>
                Dynamic Accident Severity Estimation Model
              </h3>

              <span className="status ongoing">
                Ongoing
              </span>

            </div>

            <p>

              Final Year Major Project focused on
              AI-powered accident detection,
              vehicle tracking and severity
              estimation using Computer Vision,
              Deep Learning and Machine Learning.

            </p>

            <ul className="feature-list">

              <li>
                Real-Time Accident Detection using YOLOv8
              </li>

              <li>
                Vehicle Tracking using DeepSORT
              </li>

              <li>
                Accident Severity Prediction
              </li>

              <li>
                Emergency Alert System
              </li>

              <li>
                Intelligent Traffic Analysis
              </li>

            </ul>

            <div className="project-tech">

              Python • YOLOv8 • OpenCV •
              DeepSORT • Machine Learning

            </div>

          </div>

          {/* ================= PROJECT 2 ================= */}

          <div className="project-card">

            <div className="project-gallery">

              <img
                src="/projects/expense-dashboard.png"
                alt="Expense Dashboard"
                className="project-image"
              />

              <img
                src="/projects/expense-form.png"
                alt="Expense Form"
                className="project-image"
              />

              <img
                src="/projects/expense-table.png"
                alt="Expense Table"
                className="project-image"
              />

            </div>

            <h3>

              Smart Expense Tracker

            </h3>

            <p>

              Developed a Flask-based expense
              management application using
              SQLite and Matplotlib.

              Features include expense entry,
              deletion, category-wise analytics,
              dashboard visualization and
              pie chart generation.

            </p>

            <ul className="feature-list">

              <li>Expense Management</li>

              <li>Dashboard Analytics</li>

              <li>Category-wise Pie Charts</li>

              <li>SQLite Database</li>

              <li>CRUD Operations</li>

            </ul>

            <div className="project-tech">

              Python • Flask • SQLite •
              HTML • CSS • Matplotlib

            </div>

          </div>

          {/* ================= PROJECT 3 ================= */}

          <div className="project-card">

            <div className="project-gallery">

              <img
                src="/projects/library-home.png"
                alt="Library Home"
                className="project-image"
              />

              <img
                src="/projects/library-books.png"
                alt="Book Management"
                className="project-image"
              />

              <img
                src="/projects/library-student-added.png"
                alt="Student Added"
                className="project-image"
              />

            </div>

            <h3>

              Library Management System

            </h3>

            <p>

              Full-stack Library Management
              System developed using PHP,
              MySQL, HTML, CSS and JavaScript.

              Supports student management,
              book management,
              database connectivity
              and CRUD functionality.

            </p>

            <ul className="feature-list">

              <li>Student Management</li>

              <li>Book Management</li>

              <li>CRUD Operations</li>

              <li>Database Connectivity</li>

              <li>Responsive User Interface</li>

            </ul>

            <div className="project-tech">

              PHP • MySQL • HTML • CSS • JavaScript

            </div>

          </div>

        </div>

      </section>
            {/* ================= ACHIEVEMENTS ================= */}

      <section id="achievements" className="section">

        <h2>Achievements</h2>

        <div className="achievement-list">

          <div className="achievement-card">
            <h3>🏆 College Hackathon Participant</h3>

            <p>
              Participated in a college-level hackathon
              and collaborated with a team to develop
              innovative software solutions.
            </p>
          </div>

          <div className="achievement-card">
            <h3>🤝 AICTE Student Volunteer</h3>

            <p>
              Served as an AICTE Student Volunteer by
              actively participating in institutional
              activities and technical events.
            </p>
          </div>

          <div className="achievement-card">
            <h3>💻 Full Stack Development</h3>

            <p>
              Successfully developed multiple
              full-stack applications including
              Smart Expense Tracker and
              Library Management System.
            </p>
          </div>

          <div className="achievement-card">
            <h3>🚗 Final Year Major Project</h3>

            <p>
              Currently developing an AI-powered
              Dynamic Accident Severity Estimation Model
              using Computer Vision and Machine Learning.
            </p>
          </div>

        </div>

      </section>


      {/* ================= CERTIFICATIONS ================= */}

      <section id="certifications" className="section">

        <h2>Certifications</h2>

        <div className="certificate-grid">

          {/* NPTEL */}

         <div className="certificate-card">

  <img
    src="/certificates/nptel.png"
    alt="NPTEL Data Mining"
  />

  <h3>NPTEL Data Mining</h3>

  <p>Elite Certification</p>

  <a
    href="/certificates/nptel.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* Generative AI */}

          <div className="certificate-card">

  <img
    src="/certificates/generative-ai.png"
    alt="Generative AI"
  />

  <h3>Generative AI</h3>

  <p>Kodacy</p>

  <a
    href="/certificates/generative-ai.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* Statistics */}

          <div className="certificate-card">

  <img
    src="/certificates/statistics-r.png"
    alt="Statistics for R"
  />

  <h3>Statistics for R Programming</h3>

  <p>Infosys Springboard</p>

  <a
    href="/certificates/statistics-r.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* Introduction */}

          <div className="certificate-card">

  <img
    src="/certificates/introduction-r.png"
    alt="Introduction to R"
  />

  <h3>Introduction to R Programming</h3>

  <p>Infosys Springboard</p>

  <a
    href="/certificates/introduction-r.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* MATLAB */}

          <div className="certificate-card">

  <img
    src="/certificates/matlab.png"
    alt="MATLAB"
  />

  <h3>MATLAB Onramp</h3>

  <p>MathWorks</p>

  <a
    href="/certificates/matlab.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* Scaler */}

          <div className="certificate-card">

  <img
    src="/certificates/scaler.png"
    alt="Scaler"
  />

  <h3>Python for Beginners</h3>

  <p>Scaler Topics</p>

  <a
    href="/certificates/scaler.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>


          {/* Udemy */}

          <div className="certificate-card">

  <img
    src="/certificates/udemy.png"
    alt="Udemy"
  />

  <h3>Frontend Web Development</h3>

  <p>Udemy</p>

  <a
    href="/certificates/udemy.png"
    target="_blank"
    rel="noopener noreferrer"
    className="certificate-btn"
  >
    View Certificate
  </a>

</div>

        </div>

      </section>
            {/* ================= EDUCATION ================= */}

      <section
        id="education"
        className="section"
      >

        <h2>Education</h2>

        <div className="glass">

          <h3>
            Bachelor of Engineering
          </h3>

          <p>
            Information Science & Engineering
          </p>

          <p>
            Mangalore Institute of Technology &
            Engineering (VTU)
          </p>

          <p>
            Current CGPA : <strong>8.22 / 10.00</strong>
          </p>

        </div>

      </section>

      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section"
      >

        <h2>Contact Me</h2>

        <div className="contact-container">

          <a
            href="mailto:akshathshetty8@gmail.com"
            className="contact-btn"
          >
            📧 Email
          </a>

          <a
            href="https://github.com/Akshathshetty11"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/akshathshetty11/"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            🔗 LinkedIn
          </a>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer>

        <h3>
          Akshath Kumar Shetty
        </h3>

        <p>
          Information Science Engineering Student
        </p>

        <p>
          Passionate about Full Stack Development,
          Artificial Intelligence and Machine Learning.
        </p>

        <br />

        <p>
          Built using React • Vite • JavaScript • CSS
        </p>

        <br />

        <p>
          © 2026 Akshath Kumar Shetty.
          All Rights Reserved.
        </p>

      </footer>

    </>
  );
}

export default App;