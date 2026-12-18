import Script from 'next/script';
import WebflowInit from '../components/WebflowInit';
import './globals.css';

export const metadata = {
  metadataBase: new URL('https://talkcare.in'),
  title: {
    default: 'Talkcare | Professional Mental Health & Counseling',
    template: '%s | Talkcare',
  },
  description: 'A modern, compassionate mental health solution built for accessibility—delivering seamless care that reduces stress, supports healing, and promotes emotional well-being.',
  keywords: ['mental health', 'counseling', 'therapy', 'wellness', 'psychologist', 'online therapy', 'Talkcare'],
  authors: [{ name: 'Talkcare' }],
  creator: 'Talkcare',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://talkcare.in',
    siteName: 'Talkcare',
    title: 'Talkcare | Professional Mental Health & Counseling',
    description: 'A modern, compassionate mental health solution built for accessibility—delivering seamless care that reduces stress, supports healing, and promotes emotional well-being.',
    images: [
      {
        url: '/logo/talkcare-logo.png',
        width: 1423,
        height: 285,
        alt: 'Talkcare Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Talkcare | Professional Mental Health & Counseling',
    description: 'A modern, compassionate mental health solution built for accessibility—delivering seamless care that reduces stress, supports healing, and promotes emotional well-being.',
    images: ['/logo/talkcare-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2C7A7B',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning data-wf-domain="talkcare-ttm.webflow.io" data-wf-page="691dbb33dcbaff7bc4d82a63" data-wf-site="691dbb31dcbaff7bc4d82933" lang="en">
      <head>
        <meta content="1nparj5QmHqPyY1pHIuevLbkzAxa38EQwLyqvaprOVY" name="google-site-verification" />
        <link href="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/css/mindex-ttm.webflow.shared.6a93c43d4.min.css" rel="stylesheet" type="text/css" crossOrigin="anonymous"/>
        <link href="https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/css/mindex-ttm.webflow.691dbb33dcbaff7bc4d82a63-63006cab9.min.css" rel="stylesheet" type="text/css" crossOrigin="anonymous"/>
        <style dangerouslySetInnerHTML={{ __html: `
          @media (min-width:992px) {
            html.w-mod-js:not(.w-mod-ix) [data-w-id="7c667482-57a4-1dff-0eca-95b6dfcb187b"] {opacity:0;}
            html.w-mod-js:not(.w-mod-ix) [data-w-id="fc8e1d22-4075-eb6d-18e7-57a05b2fb7c0"] {opacity:0;}
            html.w-mod-js:not(.w-mod-ix) [data-w-id="668e3289-04da-5d6d-f988-0291a372d37f"] {opacity:0;}
            html.w-mod-js:not(.w-mod-ix) [data-w-id="f3d67b2d-8101-334e-1db6-3955a39e91ef"] {opacity:0;}
            html.w-mod-js:not(.w-mod-ix) [data-w-id="8fd2592f-5bc3-a189-6bf0-8f74a93cf56b"] {opacity:0;}
          }
        `}} />
        <link href="https://fonts.googleapis.com" rel="preconnect" />
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning className="body">
        {children}
        <WebflowInit />
        <Script src="https://ajax.googleapis.com/ajax/libs/webfont/1.6.26/webfont.js" strategy="beforeInteractive" />
        <Script id="webfont-config" strategy="beforeInteractive">
          {`WebFont.load({ google: { families: ["Onest:300,regular,500,600,700,800,900","Instrument Serif:regular,italic","Caveat:400,500,600,700"] }});`}
        </Script>
        <Script id="w-mod-js" strategy="beforeInteractive">
          {`!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`}
        </Script>
        {/* Webflow needs jQuery to be fully loaded first; loading both with
            lazyOnload raced and threw "c is not a function" / "reading 'extend'". */}
        <Script id="webflow-loader" strategy="lazyOnload">
          {`(function(){function l(src,cb){var e=document.createElement('script');e.src=src;e.crossOrigin='anonymous';if(cb)e.onload=cb;document.body.appendChild(e);}
          l('https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=691dbb31dcbaff7bc4d82933',function(){l('https://cdn.prod.website-files.com/691dbb31dcbaff7bc4d82933/js/webflow.86d400d8.e198dab1c5cd01c3.js');});})();`}
        </Script>
        <Script src="https://cdn.prod.website-files.com/gsap/3.14.2/gsap.min.js" strategy="beforeInteractive" />
        <Script src="https://unpkg.com/lenis@1.3.1/dist/lenis.min.js" strategy="beforeInteractive" />
        <Script id="lenis-config" strategy="lazyOnload">
          {`
            window.addEventListener('DOMContentLoaded', () => {
              if (typeof window.Lenis !== 'undefined') {
                const smoothScroll = new window.Lenis({
                  duration: 1.4,
                  smooth: true,
                  easing: (value) => 1 - Math.pow(2, -10 * value)
                });
                smoothScroll.on('scroll', () => { if (window.ScrollTrigger) ScrollTrigger.update() });
                if (window.gsap) {
                  gsap.ticker.add((t) => smoothScroll.raf(t * 1000));
                  gsap.ticker.lagSmoothing(0);
                }
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}