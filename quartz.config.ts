import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import notationMacros from "./notation.macros.json"


const config: QuartzConfig = {
  configuration: {
    pageTitle: "Λvocado’s Garden",
    pageTitleSuffix: "",
    contentDir: "content",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: 'goatcounter',
      websiteId: 'avocado'},
    locale: "en-US",
    baseUrl: "avoukatos.xyz",
    ignorePatterns: [
      "private",
      "templates",
      ".obsidian",
      "preamble.sty",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      // colors: {
      //   lightMode: {
      //     light: "#f9f5d7",
      //     lightgray: "#ede8d0",
      //     gray: "#7c6f64",
      //     darkgray: "#504945",
      //     dark: "#3c3836",
      //     secondary: "#427b58",
      //     tertiary: "#79740e",
      //     highlight: "rgba(66, 123, 88, 0.08)",
      //     textHighlight: "#fabd2f44",
      //   },
      //   darkMode: {
      //     light: "#282828",
      //     lightgray: "#3c3836",
      //     gray: "#928374",
      //     darkgray: "#d5c4a1",
      //     dark: "#ebdbb2",
      //     secondary: "#8ec07c",
      //     tertiary: "#b8bb26",
      //     highlight: "rgba(142, 192, 124, 0.12)",
      //     textHighlight: "#d7992166",
      //   },
      // },
      colors: {
        lightMode: {
          light: "#faf8f8",
          lightgray: "#e5e5e5",
          gray: "#b8b8b8",
          darkgray: "#4e4e4e",
          dark: "#2b2b2b",
          secondary: "#284b63",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#161618",
          lightgray: "#393639",
          gray: "#646464",
          darkgray: "#d4d4d4",
          dark: "#ebebec",
          secondary: "#7b97aa",
          tertiary: "#84a59d",
          highlight: "rgba(143, 159, 169, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      // Plugin.SyntaxHighlighting({
      //   theme: {
      //     light: "gruvbox-light-hard",
      //     dark: "gruvbox-dark-medium",
      //   },
      //   keepBackground: false,
      // }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({
        renderEngine: "katex",
        customMacros: notationMacros,
      }),
      Plugin.OrgTodo(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
