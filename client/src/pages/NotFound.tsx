import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import content from "@content/pages/not-found.json";

export default function NotFound() {
  return <div className="site-shell"><header className="site-header"><div className="container header-inner"><SiteLogo /></div></header><main className="container" style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center" }}><div><span className="kicker">{content.kicker}</span><h1 style={{ fontFamily: "var(--display)", fontSize: "clamp(64px, 12vw, 150px)", lineHeight: ".9", letterSpacing: "-.08em", margin: "20px 0" }}>{content.title}<br /><em style={{ color: "var(--acid)", fontStyle: "normal" }}>{content.titleEm}</em></h1><Link className="button button--primary" href="/">{content.cta} <ArrowLeft size={16} /></Link></div></main></div>;
}
