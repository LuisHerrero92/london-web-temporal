import React from "react"
import Footer from "../Footer/Footer"
import SvgTelf from "../svgButtons/SvgTelf"
import SvgDireccion from "../svgButtons/SvgDireccion"
import "./ContactStyles.css"

export default function Contact() {
  return (
    <>
      <section className="contactCard">
        <div className="contactCentro">
          <article className="rssContact">
            <h2>
              CAFÉ LONDON{" "}
              <a
                href="https://www.facebook.com/cafelondonbenimaclet"
                target="_blank"
                rel="noopener noreferrer"
                className="linkFacebook"
              >
                <span className="circleWordFace">FACEBOOK</span>
              </a>
            </h2>

            <h2>
              <a
                href="https://www.instagram.com/londonbenimaclet"
                target="_blank"
                rel="noopener noreferrer"
                className="linkIg"
              >
                <span className="circleWordIg">IG</span> @LONDONBENIMACLET
              </a>
            </h2>
            <h2>
              ¿RESEÑAS?<span className="glifo">b</span>
              <span>
                ¡
                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJvyhbu6BIYA0RVOG9OgN7lHU"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resenaStyle"
                >
                  RESEÑAS
                </a>
                !
              </span>
              <span className="glifo">r</span>
            </h2>
          </article>
          <article className="horarioContact">
            <article className="horarioContact">
              <h2>
                <span className="letraPequeña">DE</span> LUNES{" "}
                <span className="letraPequeña">A</span> SABADO
              </h2>
              <h2>18:00 — 02:30</h2>
              <h2>
                DOMINGO <span className="dashedWord">CERRADO</span>
              </h2>
            </article>
          </article>
          <article className="infoContact">
            <h2>
              <a href="tel:+34687079434" className="linkTelf">
                <span>
                  <SvgTelf />
                </span>
                687 07 94 34
              </a>
            </h2>
            <h2>
              <a
                //href="https://share.google/QW8ijD71xhmJgNCZn"//
                href="https://maps.app.goo.gl/LaV4jzCHXFk5UvRp6"
                target="_blank"
                rel="noopener noreferrer"
                className="linkDireccion"
              >
                <span
                  className="letraPequeña"
                  style={{ textDecoration: "none" }}
                >
                  C/
                </span>{" "}
                ENRIC NAVARRO{" "}
                <span className="svgTag">
                  <SvgDireccion />
                  <span className="svgTagTexto">Nº 8</span>
                </span>
              </a>
            </h2>

            <h2>46020 VALENCIA</h2>
          </article>
        </div>
        <Footer />
      </section>
    </>
  )
}
