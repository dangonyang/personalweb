import { profile, projects, type Project } from "./data";

function ProjectCard({ title, description, url }: Project) {
  return (
    <li>
      <h3>{url ? <a href={url}>{title}</a> : title}</h3>
      <p>{description}</p>
    </li>
  );
}

export default function App() {
  return (
    <>
      <header>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Hi, I'm {profile.name}.</h1>
          <p>{profile.tagline}</p>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>{profile.about}</p>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <ul className="cards">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            Find me on <a href={profile.github}>GitHub</a>.
          </p>
        </section>
      </main>

      <footer>
        <p>
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </>
  );
}
