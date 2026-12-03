import { useMemo } from "react"
import { useStaticQuery, graphql } from "gatsby"
import { getImage } from "gatsby-plugin-image"

export function useImagenesCocktails() {
  const { allFile } = useStaticQuery(graphql`
    query {
      allFile(filter: { sourceInstanceName: { eq: "cocktails" } }) {
        nodes {
          base
          childImageSharp {
            gatsbyImageData(
              width: 1000
              aspectRatio: 1.3333
              quality: 80
              placeholder: BLURRED
              formats: [AUTO, WEBP, AVIF]
            )
          }
        }
      }
    }
  `)

  return useMemo(
    () => Object.fromEntries(allFile.nodes.map((nodo) => [nodo.base, getImage(nodo)])),
    [allFile]
  )
}
