import Link from 'next/link';

export default function ServiceSlider() {
  return (
    <div className="section-content-block">
      <div className="service-slider-box">
        <div data-delay="3000" data-animation="slide" className="service-slider w-slider" data-autoplay="true" data-easing="ease" data-hide-arrows="false" data-disable-swipe="false" data-autoplay-limit="0" data-nav-spacing="3" data-duration="500" data-infinite="true">
          <div className="service-slider-mask w-slider-mask">
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/stress-management" className="service-item-box w-inline-block">
                        <div className="service-image-box">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff38fdd2c81b778eb7436_01.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Stress management</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">We are on the mission to promote the advancement communication.</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Additional slide items omitted for brevity but represent original structure */}
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/depression-treatment" className="service-item-box w-inline-block">
                        <div className="service-image-box">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff4724d79662be5ce867e_service-3.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Depression treatment</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">Our depression treatment service provides a safe and supportive</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/individual-counseling" className="service-item-box w-inline-block">
                        <div className="service-image-box style2">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff48439d9a13bbaa4e678_service-4.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Individual counseling</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">Personalized support for mental health, Online Counselling for individual needs.</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/trauma-counseling" className="service-item-box w-inline-block">
                        <div className="service-image-box">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff494837efad671db6bc8_service-5.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Trauma counseling</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">Trauma counseling helps individuals work through distressing</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/family-counseling" className="service-item-box w-inline-block">
                        <div className="service-image-box style2">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff4a9d4bf06a34d4ad85c_service-6.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Family counseling</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">Family counselling focuses on the family as a whole, helping members understand.</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-slide w-slide">
              <div className="service-slide-block">
                <div className="w-dyn-list">
                  <div role="list" className="w-dyn-items">
                    <div role="listitem" className="w-dyn-item">
                      <Link href="/services/adolescent-counseling" className="service-item-box w-inline-block">
                        <div className="service-image-box style2">
                          <img loading="lazy" src="https://cdn.prod.website-files.com/691ef7d84ba136d62796d74d/693ff465343c249d1e5707dc_service-2.avif" alt="Service img" className="service-image"/>
                          <div className="image-hover-overlay"></div>
                        </div>
                        <div className="service-content-box">
                          <div className="service-title-box">
                            <h3 className="service-title">Adolescent counseling</h3>
                          </div>
                          <div className="service-desc-box">
                            <p className="service-desc">Supportive counseling for teens to manage emotions, build confidence</p>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="arrow-none w-slider-arrow-left">
            <div className="w-icon-slider-left"></div>
          </div>
          <div className="arrow-none w-slider-arrow-right">
            <div className="w-icon-slider-right"></div>
          </div>
          <div className="slide-nav w-slider-nav w-round w-num"></div>
        </div>
      </div>
    </div>
  );
}
