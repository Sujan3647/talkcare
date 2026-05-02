export default function AboutImages() {
  return (
    <>
      <div className="about-image-box image1">
        <img 
          loading="lazy" 
          src="/images/aboutphoto1.png.png" 
          alt="About section first image" 
          className="single-image"
        />
      </div>
      <div className="about-image-box image2">
        <img 
          loading="lazy" 
          src="/images/aboutsection2.png" 
          alt="About section second image" 
          className="single-image"
        />
      </div>
    </>
  );
}

