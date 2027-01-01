import { QuartzTransformerPlugin } from "../types"
import type { Root, ElementContent } from "hast"
import { visit } from "unist-util-visit"

export const OrgTodo: QuartzTransformerPlugin = () => ({
  name: "OrgTodo",
  htmlPlugins() {
    return [
      () => (tree: Root) => {
        visit(tree, "text", (node, index, parent) => {
          if (!parent || index === undefined) return
          if (parent.type !== "element") return

          if (!/^(h[1-6]|p|li|td|th)$/.test(parent.tagName))
            return

          const pattern =
            /\b(TODO|DONE|NEXT|WAITING|CANCELLED)\b/g

          const matches = [...node.value.matchAll(pattern)]
          if (matches.length === 0) return

          const children: ElementContent[] = []
          let cursor = 0

          for (const match of matches) {
            const start = match.index!
            const status = match[0]

            if (start > cursor) {
              children.push({
                type: "text",
                value: node.value.slice(cursor, start)
              })
            }

            children.push({
              type: "element",
              tagName: "span",
              properties: {
                className: [
                  "org-status",
                  `org-${status.toLowerCase()}`
                ]
              },
              children: [{ type: "text", value: status }]
            })

            cursor = start + status.length
          }

          if (cursor < node.value.length) {
            children.push({
              type: "text",
              value: node.value.slice(cursor)
            })
          }

          parent.children.splice(index, 1, ...children)
          return index + children.length
        })
      }
    ]
  }
})
