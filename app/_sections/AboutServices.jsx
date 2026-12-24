import ServicesList from "../_components/ServicesList";

export default function AboutServices() {
  return (
    <section className="about-services">
      <div className="about-services__inner">
        <div className="about-services__header">
          <div className="about-services__meta">
            <span className="about-services__tag">[ SERVICES ]</span>
            <p className="about-services__lead">
              Every engagement is built around clarity, pacing, and
              unmistakable visual craft—from early storyboards to final render.
            </p>
          </div>

          <div className="about-services__title-wrap">
            <span className="about-services__srvs">(srvs)</span>
            <h2 className="about-services__title">
              WHAT WE
              <br />
              CAN DO
            </h2>
          </div>
        </div>

        <ServicesList />
      </div>
    </section>
  );
}
