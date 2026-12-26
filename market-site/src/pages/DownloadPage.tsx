import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AppChrome } from "../components/AppChrome";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { PAGE_SEO } from "../lib/pages";
import { applySeo } from "../lib/seo";
import { GITHUB_REPO } from "../lib/site";

export function DownloadPage() {
  useEffect(() => { applySeo(PAGE_SEO.download); }, []);
  return (
    <>
      <SiteHeader active="download" ghostCta={{ to: "/features", label: "Features" }} />
      <main>
        <section className="band band-hero download-hero" id="macos">
          <div className="split">
            <div className="panel reveal" data-tone="sky" aria-hidden="true">
              <div className="panel-inner"><AppChrome chips={["Today", "Pipeline", "Studio"]} /></div>
            </div>
            <div className="stack wide reveal reveal-delay-1">
              <p className="kicker">macOS · Source build</p>
              <h1>Get Jobs Ops</h1>
              <p className="lede">Jobs Ops runs on your Mac. Build it from source, choose a local workspace and connect your preferred AI provider. No packaged installer is available yet.</p>
              <div className="cta-row">
                <a className="btn btn-primary btn-lg" href={GITHUB_REPO + "/blob/main/docs/installation.md"}>Build from source</a>
                <Link className="btn btn-soft btn-lg" to="/docs/install">Check requirements</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
