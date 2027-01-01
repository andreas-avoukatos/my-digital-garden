import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
    const lastUpdate = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Europe/Athens",
    })

    const links = opts?.links ?? {}

    return (
      <footer class={`${displayClass ?? ""}`}>
        <hr />
        <div class="footer-bottom">
          <span>Last update of the website: {lastUpdate}</span>

          <a
            class="footer-quote"
            href="https://plato.stanford.edu/entries/camus/"
            title="Albert Camus — The Myth of Sisyphus (1942)"
            target="_blank"
            rel="noopener noreferrer"
          >
            One must imagine Sisyphus happy.
          </a>
        </div>

        <ul>
          {Object.entries(links).map(([text, link]) => (
            <li>
              <a href={link}>{text}</a>
            </li>
          ))}
        </ul>
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor