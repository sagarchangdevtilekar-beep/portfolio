export default function Projects() {
  return (
    <section id="projects" className="section container">
      <h2 className="text-center mb-5">Projects</h2>

      <div className="row g-4">
        {/* Project 1 */}
        <div className="col-12">
          <div className="card project-card p-4 h-100">
            <h4 className="text-white mb-2">
              Asset Management Product Development
            </h4>

            <p className="project-desc">
              Developed an Asset Management application using ReactJS and Bootstrap for the front-end, and MySQL and Golang for the back-end. Integrated a payment gateway. Implemented real-time support chat functionality using WebSocket and enhanced data visualization with Chart.js.
            </p>

            <a
              href="/"
              target="_blank"
              className="project-link"
              disable :true
            >
              Live Project →
            </a>
          </div>
        </div>

        {/* Project 2*/}
        <div className="col-12">
          <div className="card project-card p-4 h-100">
            <h4 className="text-white mb-3">Uvxcel Official Website</h4>

            <p className="project-desc">
              Developed the company’s official website using the MERN stack with
              responsive UI and API-driven dynamic content to improve business
              visibility and conversions.
            </p>

            <a
              href="https://www.uvxcel.com/"
              target="_blank"
              className="project-link"
            >
              Live Project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
