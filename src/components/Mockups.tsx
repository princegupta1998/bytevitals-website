/** Illustrated website mockups for case studies (decorative). */
export function CaseMockup({ kind }: { kind: "jewellery" | "blog" | "furniture" }) {
  if (kind === "jewellery")
    return (
      <div className="cv" style={{ background: "linear-gradient(140deg,#3D4BFF,#14174A 75%)" }} aria-hidden="true">
        <div className="dev desk mk">
          <div className="mk-nav"><b>SILVERA</b><span>Rings</span><span>Necklaces</span><span>Gifts</span><i>Cart (2)</i></div>
          <div className="mk-hero" style={{ background: "linear-gradient(120deg,#FFE1E9,#E2E0FF)" }}>
            <div><h5>Handmade silver, made to last</h5><p>925 sterling silver, crafted in Jaipur. Free shipping over ₹1,999.</p><span className="mk-btn">Shop new arrivals</span></div>
            <div className="ring gem" style={{ width: "22%", position: "relative", borderColor: "#D5D7E3" }} />
          </div>
          <div className="mk-grid">
            <div className="mk-card"><div className="im" style={{ background: "#FFE9EF" }}><span className="sale">-20%</span><div className="ring gem" /></div><b>Rosa ring</b><span>₹2,490</span></div>
            <div className="mk-card"><div className="im" style={{ background: "#ECEBFF" }}><div className="ring" /></div><b>Halo band</b><span>₹1,890</span></div>
            <div className="mk-card"><div className="im" style={{ background: "#FFF3DF" }}><div className="ring gem" style={{ borderColor: "#E8C98A" }} /></div><b>Aurum stack</b><span>₹3,250</span></div>
          </div>
        </div>
        <div className="dev phone mk">
          <div className="mk-card"><div className="im" style={{ background: "#FFE9EF" }}><div className="ring gem" /></div><b style={{ fontSize: 11 }}>Rosa ring</b><span>₹2,490</span>
            <span className="mk-btn" style={{ display: "block", textAlign: "center", marginTop: 8 }}>Add to cart</span></div>
        </div>
      </div>
    );
  if (kind === "blog")
    return (
      <div className="cv" style={{ background: "linear-gradient(140deg,#FF4F7B,#FFE1E9 80%)" }} aria-hidden="true">
        <div className="rank">Google position<b>#1</b>&quot;grow tomatoes on a balcony&quot;</div>
        <div className="dev desk mk">
          <div className="mk-nav"><b style={{ letterSpacing: 0 }}>greenhaven</b><span>Grow</span><span>Indoor plants</span><span>Guides</span><i style={{ background: "#3E9E64" }}>Newsletter</i></div>
          <div className="mk-article"><span style={{ color: "#3E9E64", fontWeight: 600 }}>Vegetable garden</span><h5>How to grow tomatoes on a balcony: a beginner&apos;s guide</h5><div className="mk-meta">By the Greenhaven team, 9 min read</div>
            <div className="mk-img"><i /><i /><i /><em /></div>
            <div className="mk-line" style={{ width: "96%" }} /><div className="mk-line" style={{ width: "88%" }} /><div className="mk-line" style={{ width: "92%" }} /><div className="mk-line" style={{ width: "60%" }} />
          </div>
        </div>
      </div>
    );
  return (
    <div className="cv" style={{ background: "linear-gradient(140deg,#05061A,#3D4BFF 130%)" }} aria-hidden="true">
      <div className="dev desk mk">
        <div className="mk-nav"><b>OAKLINE</b><span>Sofas</span><span>Beds</span><span>Dining</span><i>Cart</i></div>
        <div className="mk-conf">
          <div className="sofa sofa-cycle"><div className="back" /><div className="arm l" /><div className="arm r" /><div className="seat" /><div className="leg l" /><div className="leg r" /></div>
          <div><b style={{ fontSize: 13 }}>Arlo 3-seater sofa</b>
            <div className="sw"><i className="on" style={{ background: "#5A6080" }} /><i style={{ background: "#C9A27E" }} /><i style={{ background: "#3E9E64" }} /><i style={{ background: "#B8475C" }} /></div>
            <div className="mk-opt"><span>Fabric</span><b>Boucle</b></div><div className="mk-opt"><span>Size</span><b>210 cm</b></div><div className="mk-opt"><span>Legs</span><b>Oak</b></div>
            <div className="mk-price">₹54,900</div><span className="mk-btn" style={{ background: "#3D4BFF" }}>Add to cart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
