import Link from "next/link";

export default function AboutDetails() {
  return (
    <div id="w-node-_06d4a53a-70b1-6c52-04fb-23aea33e89b1-c4d82a63" className="about-content-box">
      <div>
        <h3 className="about-title">Here, we detox body and relax your mind</h3>
        <p className="section-desc">
          We are on the mission to promote the advancement communication and application of psychological science and knowledge to benefit society.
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
