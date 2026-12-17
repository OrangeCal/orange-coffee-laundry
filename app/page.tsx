import Image from "next/image";

const disponibilidadReforma = "https://gad.touchnpay.fr/es/public/material/406jkj1mqqcof6a";
const whatsappUrl = "https://wa.me/529581110324";
const phoneUrl = "tel:+529581110324";
const phoneLabel = "+52 958 111 0324";

const branches = [
  {
    name: "Reforma, Oaxaca",
    text: "Orange Coffee & Laundry Reforma",
    address: "Av. Fuerza Aérea Mexicana 501, Col. Reforma, C.P. 68050, Oaxaca de Juárez, Oaxaca",
    hours: "06:30 a 21:30 hrs",
    image: "/reforma.jpg",
    photoClass: "pos-reforma",
    maps: "https://www.google.com/maps/place/Orange+Coffee+%26+Laundry+Reforma/@17.0814047,-96.7194211,17z/data=!3m1!4b1!4m6!3m5!1s0x85c7231f14854ad7:0xcc1322f8f0ddb669!8m2!3d17.0813996!4d-96.7168408!16s%2Fg%2F11z7lz2swx",
  },
  {
    name: "Puerto Escondido",
    text: "Orange Coffee & Laundry Puerto Escondido",
    address: "Av. Guelatao esq. Av. Montealbán SN, Fracc. Bacocho, C.P. 71983, Puerto Escondido, Oaxaca",
    hours: "07:00 a 22:00 hrs",
    image: "/puerto-escondido.jpg",
    photoClass: "",
    maps: "https://www.google.com/maps/place/Orange+Coffee+%26+Laundry/@15.8671473,-97.0836471,17z/data=!3m1!4b1!4m6!3m5!1s0x85b8f70034845e73:0x279e8fc9a59a2051!8m2!3d15.8671422!4d-97.0810668!16s%2Fg%2F11w1pn2nkn",
  },
  {
    name: "Huatulco",
    text: "California Laundry Huatulco",
    address: "Av. Salina Cruz SN, Sector M, C.P. 70987, Bahías de Huatulco, Oaxaca",
    hours: "08:00 a 22:00 hrs",
    image: "/huatulco.jpg",
    photoClass: "",
    maps: "https://www.google.com/maps/place/California+Laundry+Express/@15.7648509,-96.1343181,17z/data=!3m1!4b1!4m6!3m5!1s0x85bf2108dc26c01f:0xb7c5ae3f6dc89dab!8m2!3d15.7648458!4d-96.1317378!16s%2Fg%2F11h9k_lyv6",
  },
];

const puntos = [
  ["$100", "8", "$8"],
  ["$250", "20", "$20"],
  ["$500", "40", "$40"],
  ["$1,000", "80", "$80"],
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#inicio">
            <Image
              src="/logo-orange.png"
              alt="Orange Coffee & Laundry"
              width={154}
              height={117}
              priority
              sizes="82px"
            />
          </a>
          <nav aria-label="Principal">
            <a href="#servicios">Servicios</a>
            <a href="#disponibilidad">Disponibilidad</a>
            <a href="#puntos">Orange Puntos</a>
            <span className="nav-break" aria-hidden="true" />
            <a href="#sucursales">Sucursales</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="nav-wa" href={whatsappUrl}>
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="wrap hero-in">
            <div className="hero-text">
              <p className="eyebrow">Lavandería · Cafetería · Comunidad</p>
              <h1>Lava, seca y disfruta un café.</h1>
              <p className="lead">
                Lavandería autoservicio con cafetería, Wi-Fi y espacios cómodos para esperar,
                trabajar o disfrutar mientras tu ropa queda lista.
              </p>
              <p className="trust-text">Desde 1952 ofreciendo experiencia en servicios de lavandería.</p>
              <div className="actions">
                <a className="btn primary" href={whatsappUrl}>
                  WhatsApp
                </a>
                <a className="btn outline" href="#puntos">
                  Ver Orange Puntos
                </a>
              </div>
            </div>
            <figure className="hero-photo">
              <div className="hero-frame">
                <Image
                  src="/puerto-escondido.jpg"
                  alt="Orange Coffee & Laundry Puerto Escondido"
                  fill
                  priority
                  sizes="(max-width: 760px) calc(100vw - 40px), 640px"
                  quality={80}
                />
              </div>
              <figcaption>
                <strong>Más que servicios, creamos experiencias.</strong>
                <span>Café, lavandería y beneficios para clientes frecuentes.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="disponibilidad" className="availability">
          <div className="wrap avail-in">
            <div className="availability-text">
              <p className="eyebrow orange">Consulta en tiempo real</p>
              <h2>¿Cansado de estar esperando?</h2>
              <p>
                En <b>Orange Laundry Reforma</b> puedes consultar en tiempo real la
                disponibilidad de lavadoras y secadoras antes de llegar.
              </p>
              <p>
                Escanea el QR o entra directamente desde el botón para revisar si hay
                máquinas disponibles.
              </p>
              <a className="btn primary" href={disponibilidadReforma} target="_blank" rel="noopener noreferrer">
                Consultar disponibilidad
              </a>
            </div>
            <div className="availability-image">
              <a href={disponibilidadReforma} target="_blank" rel="noopener noreferrer">
                <img
                  src="/disponibilidad-qr-orange.png"
                  alt="Consulta disponibilidad de máquinas Orange Laundry Reforma"
                  width={540}
                  height={540}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </section>

        <section id="servicios" className="section">
          <div className="wrap">
            <div className="sec-head">
              <h2>Nuestros servicios</h2>
            </div>
            <div className="services">
              <article className="service">
                <span className="num">01</span>
                <h3>Lavandería</h3>
                <p>Servicio práctico, rápido y cómodo para tu ropa.</p>
              </article>
              <article className="service">
                <span className="num">02</span>
                <h3>Cafetería</h3>
                <p>Bebidas calientes, frías y productos seleccionados.</p>
              </article>
              <article className="service">
                <span className="num">03</span>
                <h3>Servicio a domicilio</h3>
                <p>Consulta disponibilidad de recolección y entrega por sucursal.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="puntos" className="points">
          <div className="wrap points-in">
            <div className="points-text">
              <p className="eyebrow orange">Programa de lealtad</p>
              <h2 className="points-title">
                <Image
                  src="/orange-wordmark.png"
                  alt="Orange"
                  width={1411}
                  height={640}
                  sizes="(max-width: 760px) 150px, 200px"
                />
                <span>Puntos</span>
              </h2>
              <p className="points-strong">
                <b>Acumula el 8% de todas tus compras.</b>
              </p>
              <p>1 Punto = $1 MXN para canjear en lavandería, cafetería y productos participantes.</p>
              <p className="small">Tus puntos se reinician cada 1 de enero. Úsalos antes de que termine el año.</p>
            </div>
            <table className="examples">
              <thead>
                <tr>
                  <th scope="col">Compra</th>
                  <th scope="col">Puntos</th>
                  <th scope="col">Valor</th>
                </tr>
              </thead>
              <tbody>
                {puntos.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="sucursales" className="section branches-sec">
          <div className="wrap">
            <div className="sec-head">
              <h2>Sucursales</h2>
            </div>
            <div className="branches">
              {branches.map((b) => (
                <a className="branch" key={b.name} href={b.maps} target="_blank" rel="noopener noreferrer">
                  <div className="branch-img">
                    <Image
                      className={b.photoClass || undefined}
                      src={b.image}
                      alt={b.text}
                      fill
                      sizes="(max-width: 760px) 42vw, 400px"
                      quality={80}
                    />
                  </div>
                  <div className="branch-body">
                    <h3>{b.name}</h3>
                    <p className="branch-name">{b.text}</p>
                    <p className="branch-address">{b.address}</p>
                    <p className="branch-hours">Horario: {b.hours}</p>
                    <span className="map-link">Ver en Google Maps</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="cta">
          <div className="wrap cta-in">
            <div>
              <h2>Únete a la familia Orange</h2>
              <p>Escríbenos para promociones, horarios, sucursales y Orange Puntos.</p>
            </div>
            <a className="btn dark" href={phoneUrl}>
              {phoneLabel}
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <div className="footer-brand">
            <Image src="/logo-orange.png" alt="Orange Coffee & Laundry" width={194} height={148} sizes="110px" />
          </div>
          <div className="footer-contact">
            <p>
              Correo: <a href="mailto:contacto@orangelaundry.com.mx">contacto@orangelaundry.com.mx</a>
            </p>
            <div className="footer-social">
              <a href="https://www.facebook.com/share/1BFtTdYWKR/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://www.instagram.com/orange.laundry.reforma" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
          <div className="footer-legal">
            <a href="/aviso-privacidad.pdf" target="_blank" rel="noopener noreferrer">
              Aviso de privacidad
            </a>
            <a href="/terminos-servicio.pdf" target="_blank" rel="noopener noreferrer">
              Términos del servicio
            </a>
            <a href="/terminos-orange-puntos.pdf" target="_blank" rel="noopener noreferrer">
              Términos Orange Puntos
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <p>© 2026 Orange Coffee & Laundry. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
