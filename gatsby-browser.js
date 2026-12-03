/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-browser/
 */

import React from "react"
import Layout from "./src/components/Layout/Layout"

import "./src/styles/index.css"

export const wrapPageElement = ({ element, props }) => {
  return <Layout element={element} location={props.location} />
}
