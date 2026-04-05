export default function HeroMedia() {
  return (
    <div className="hero-section-sticky">
      <div className="hero-image-block">
        <div className="hero-image-box left">
          <img 
            src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/691ebde1dd203cdb3a5365b9_Image-2.png" 
            loading="lazy" 
            alt="Hero img" 
            className="hero-image"
          />
        </div>
        <div className="hero-video-box">
          <div data-poster-url="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_poster.0000000.jpg" data-video-urls="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_mp4.mp4,https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_webm.webm" data-autoplay="true" data-loop="true" data-wf-ignore="true" className="background-video w-background-video w-background-video-atom">
            <video id="85bdc77c-68d1-69f6-4502-30d4dcbd9848-video" autoPlay loop style={{ backgroundImage: `url('https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_poster.0000000.jpg')` }} muted playsInline data-wf-ignore="true" data-object-fit="cover">
              <source src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_mp4.mp4" data-wf-ignore="true"/>
              <source src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_webm.webm" data-wf-ignore="true"/>
            </video>
            <div className="play-btn-box">
              <noscript>
                <style dangerouslySetInnerHTML={{ __html: `
                  [data-wf-bgvideo-fallback-img] { display: none; }
                  @media (prefers-reduced-motion: reduce) {
                    [data-wf-bgvideo-fallback-img] { position: absolute; z-index: -100; display: inline-block; height: 100%; width: 100%; object-fit: cover; }
                  }
                `}}></style>
                <img data-wf-bgvideo-fallback-img="true" src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933%2F6940f88b77c2c8e68e551e4c_video_poster.0000000.jpg" alt=""/>
              </noscript>
              <div aria-live="polite">
                <button type="button" data-w-bg-video-control="true" aria-controls="85bdc77c-68d1-69f6-4502-30d4dcbd9848-video" className="w-backgroundvideo-backgroundvideoplaypausebutton play-pause-button w-background-video--control">
                  <span><img src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/691ec106b499c4614634fbb7_pause.svg" loading="lazy" alt="Pause video"/></span>
                  <span hidden><img loading="lazy" alt="Play video" src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/691ec106b499c4614634fbb6_play.svg"/></span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-image-box right">
          <img 
            src="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/691ebde156ff73afac112b57_Image-3.png" 
            loading="lazy" 
            alt="Hero img" 
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
}
