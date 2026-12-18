import Link from "next/link";

export default function AboutDetails() {
  return (
    <div id="w-node-_06d4a53a-70b1-6c52-04fb-23aea33e89b1-c4d82a63" className="about-content-box">
      <div>
        <h3 className="about-title" style={{ fontFamily: "'Caveat', cursive", fontSize: '2rem' }}>Here, we detox body and relax your mind</h3>
        <p className="section-desc" style={{ fontFamily: "'Onest', sans-serif", fontSize: '1.1rem', lineHeight: 1.7 }}>
          <span style={{ color: '#2C7A7B' }}>TalkCare helps you deal with career, relationship, and personal challenges.</span> Whether you&apos;re feeling anxious or overwhelmed, we&apos;re here to support you with care and understanding.
        </p>
      </div>
      <div className="section-btn-box">
        <div className="button-block">
          <Link href="/about" className="button border w-inline-block">
            <div className="button-text">Learn more about us</div>
            <div className="button-overlay skin"></div>
          </Link>
        </div>
      </div>
    </div>
  );
}
