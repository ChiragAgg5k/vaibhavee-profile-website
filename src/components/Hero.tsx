/** The night field rises until it cuts the headline, whose second line changes ink at the seam. */
export function Hero() {
  return (
    <section className="hero" id="top">
      <h1 className="hero-title">
        <span>Holds up</span> <span data-text="at 3 a.m.">at 3 a.m.</span>
      </h1>
      <div className="hero-day" data-field="pink" />
      <div className="hero-night" data-field="navy">
        <p className="lead">
          I’m Vaibhavee Singh, an AI engineer. I work on everything between “the
          demo works” and that. Previously at Blinkit and Scopely.
        </p>
      </div>
    </section>
  )
}
