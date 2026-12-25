import ServicesList from "../_components/ServicesList";

export default function AboutServices() {
  return (
    <section className="about-services">
      <div className="about-services__inner">
        <div className="about-services__header">
          <div className="about-services__meta">
            <span className="about-services__tag">[ SERVICES ]</span>
            <p className="about-services__lead">
              Every project is built around clarity, pacing, and unmistakable
              visual craft—from rough storyboards to final master delivery.
            </p>
          </div>

          <div className="about-services__title-wrap">
            <span className="about-services__srvs">(srvs)</span>
            <h2 className="about-services__title">
              WHAT I
              <br />
              DO
            </h2>
          </div>
        </div>

        <ServicesList />
      </div>
    </section>
  );
}
