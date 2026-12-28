/* Stylesheet of the clinic websites (not the editor). Kept as a string so the
   published page can be one self-contained file. No gradients, two brand colours. */
'use strict';
const SITE_CSS = `
@font-face{font-family:'Inter Local';src:url(assets/fonts/inter.woff2) format('woff2');font-weight:100 900}
@font-face{font-family:'Inter Tight Local';src:url(assets/fonts/inter-tight.woff2) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--body);color:var(--ink);background:#fff;line-height:1.55;font-size:16px;-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;width:100%;object-fit:cover;border-radius:var(--r)}
a{color:inherit;text-decoration:none}
ul,ol{list-style:none}
h1,h2,h3,h4{font-family:var(--head);line-height:1.15;letter-spacing:-.01em;text-wrap:balance}
h1{font-size:clamp(36px,4.6vw,62px)} h2{font-size:clamp(28px,3.2vw,44px)} h3{font-size:19px} h4{font-size:14px;margin-bottom:12px}
input,textarea{width:100%;font:inherit;padding:12px 14px;border:1px solid #cfd6dd;border-radius:min(var(--r),14px);background:#fff;color:var(--ink)}
button{font:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.anchor{display:block}
.sec{position:relative;padding:80px 0;display:flex;flex-direction:column;justify-content:center}
.sec>*{width:100%}
.wrap{max-width:1180px;width:100%;margin:0 auto;padding:0 32px}
.grid{display:grid;gap:24px;grid-template-columns:repeat(3,minmax(0,1fr))}
.grid.split{grid-template-columns:repeat(2,minmax(0,1fr));gap:56px;align-items:center}
.cols2{grid-template-columns:repeat(2,minmax(0,1fr))}.cols4{grid-template-columns:repeat(4,minmax(0,1fr))}.top{align-items:start}
.head{max-width:680px;margin-bottom:36px}
.tag{font-size:13px;font-weight:700;color:var(--primary);margin-bottom:12px}
.lead{font-size:17px;opacity:.82;margin-top:16px}
.muted{opacity:.65;font-size:14px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;border-radius:var(--br);background:var(--primary);border:1.5px solid var(--primary);color:#fff;font-weight:600;font-size:15px;white-space:nowrap}
.btn:hover{filter:brightness(1.12)}
.btn.ghost{background:transparent;color:var(--primary)}
.btn.sm{padding:9px 18px;font-size:14px}.btn.wide{width:100%}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 16px}
.link{font-weight:600;color:var(--primary);display:inline-block;margin-top:10px;font-size:14px}
.card{background:#fff;border:1px solid #e3e8ed;border-radius:var(--r);padding:24px;color:var(--ink)}
.card p{opacity:.78;font-size:15px}
.tile{display:inline-flex;width:46px;height:46px;border-radius:min(var(--r),14px);background:var(--tint);color:var(--primary);align-items:center;justify-content:center;margin-bottom:14px;flex:none}
.ic{width:22px;height:22px;flex:none}
.ph{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;background:var(--tint);color:var(--primary);border-radius:var(--r);aspect-ratio:4/3;width:100%;font-size:13px}
.face{aspect-ratio:4/5;object-position:top}
.logo{width:auto;height:52px;border-radius:0;object-fit:contain}
.wordmark{font-family:var(--head);font-size:20px}

.s-header{padding:14px 0;border-bottom:1px solid #e8ecf0;background:#fff}
.bar{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
nav{display:flex;gap:22px;flex-wrap:wrap;font-size:14px;font-weight:500}
nav.col{flex-direction:column;gap:8px}
.burger{display:none;background:none;border:1px solid #d5dbe1;border-radius:8px;width:44px;height:44px;font-size:18px;color:var(--ink)}
.s-header.v2 nav{justify-content:center;border-top:1px solid #e8ecf0;margin-top:12px;padding-top:12px}
.s-header.v3{padding-top:0}
.topbar{background:var(--primary);color:#fff;font-size:13px;padding:8px 0;margin-bottom:12px}
.topbar .wrap{display:flex;justify-content:space-between}

.s-hero .media img{aspect-ratio:4/3.4}
.s-hero.v2{padding:0;min-height:640px;color:#fff;overflow:hidden}
.s-hero.v2 .bg{position:absolute;inset:0}
.s-hero.v2 .bg>*{width:100%;height:100%;border-radius:0;aspect-ratio:auto}
.s-hero.v2 .bg::after{content:'';position:absolute;inset:0;background:var(--ink);opacity:.68;pointer-events:none}
.s-hero.v2 .wrap{position:relative;padding-top:96px;padding-bottom:96px}
.s-hero.v2 .copy{max-width:700px}
.s-hero.v2 .tag{color:#fff}
.s-hero.v2 .btn{background:var(--accent);border-color:var(--accent);color:var(--ink)}
.s-hero.v2 .btn.ghost{background:transparent;color:#fff;border-color:#fff}
.s-hero.v3{text-align:center;background:var(--tint)}
.s-hero.v3 .copy{max-width:820px;margin:0 auto}.s-hero.v3 .actions{justify-content:center}
.media.wide{margin-top:40px}.s-hero.v3 .media.wide img,.s-hero.v3 .media.wide .ph{aspect-ratio:21/9}
.s-hero.v4{background:var(--primary);color:#fff;padding-bottom:0}
.s-hero.v4 .tag{color:#fff;opacity:.8}
.s-hero.v4 .btn{background:#fff;border-color:#fff;color:var(--primary)}
.s-hero.v4 .btn.ghost{background:transparent;color:#fff}
.dochero{align-items:end!important}.dochero .copy{padding-bottom:80px}
.portrait{position:relative;max-width:440px}
.portrait>img,.portrait>.ph{aspect-ratio:4/5;object-position:top;border-radius:var(--r) var(--r) 0 0}
.float{position:absolute;left:16px;right:16px;bottom:16px;background:#fff;color:var(--ink);padding:14px 16px;border-radius:min(var(--r),16px);font-size:14px;font-weight:600}
.asym{display:grid;grid-template-columns:5fr 6fr;gap:40px;align-items:start}
.stack{position:relative;padding:0 0 90px 0}
.stack .main{aspect-ratio:4/4.2;margin-left:auto;width:90%}
.stack .over{position:absolute;left:-4%;bottom:0;width:42%;aspect-ratio:3/3.6;border:8px solid #fff;object-position:top;box-shadow:0 18px 40px rgba(0,0,0,.14)}

.s-about{background:#fff}
.ticks{margin:0 0 28px}.ticks li{padding:14px 0 14px 26px;border-bottom:1px solid #e3e8ed;position:relative;display:flex;flex-direction:column}
.ticks li::before{content:'✓';position:absolute;left:0;color:var(--primary);font-weight:800}
.story{text-align:center;max-width:900px;margin:0 auto}
.story .big{font-size:clamp(34px,4.6vw,60px)}
.banner{width:100%;aspect-ratio:21/9;margin:36px 0}
.columns{columns:2;column-gap:48px;text-align:left;margin-bottom:28px;font-size:17px}
.stats b{display:block;font-family:var(--head);font-size:48px;color:var(--primary);line-height:1.1;margin-bottom:8px}
.sticky{align-self:start}
.timeline{border-left:2px solid var(--primary);padding-left:32px}
.timeline li{position:relative;padding-bottom:40px}
.timeline li::before{content:'';position:absolute;left:-40px;top:4px;width:14px;height:14px;border-radius:50%;background:var(--accent)}
.timeline em{font-style:normal;font-weight:700;color:var(--primary);font-size:13px}
.s-about .split{align-items:start}

.shot{position:relative}.shot img,.shot .ph{aspect-ratio:4/3}
.shot figcaption{font-size:13px;padding-top:8px;opacity:.75}
.masonry{columns:3;column-gap:20px}.masonry .shot{break-inside:avoid;margin-bottom:20px}
.masonry .shot:nth-child(3n+1) img,.masonry .shot:nth-child(3n+1) .ph{aspect-ratio:3/4}
.masonry .shot:nth-child(3n+2) img,.masonry .shot:nth-child(3n+2) .ph{aspect-ratio:1}
.rail{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;scrollbar-width:thin}
.rail>*{flex:0 0 31%;scroll-snap-align:start}
.s-gallery .rail>*{flex-basis:62%}
.rail-nav{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}
.rail-nav button{width:44px;height:44px;border-radius:var(--br);border:1px solid var(--primary);background:#fff;color:var(--primary)}
.viewer .stage img,.viewer .stage .ph{aspect-ratio:16/8}
.thumbs{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:12px}
.thumbs button{border:0;background:none;padding:0}.thumbs img,.thumbs .ph{aspect-ratio:4/3}.thumbs .ph span{display:none}
.strips{display:grid;grid-template-columns:repeat(3,1fr)}
.strips .shot img,.strips .shot .ph{border-radius:0;aspect-ratio:1}
.strips figcaption{position:absolute;left:12px;bottom:12px;background:#fff;color:var(--ink);opacity:1;padding:5px 12px;border-radius:var(--br)}
.s-gallery.v5{padding-bottom:0}

.s-specialities{background:var(--tint)}
.spec{display:block;transition:border-color .2s,transform .2s}.spec:hover{border-color:var(--primary);transform:translateY(-3px)}
.pic{padding:0;overflow:hidden}.pic img,.pic .ph{border-radius:0;aspect-ratio:3/2}.pic>div{padding:20px}
.asymgrid{grid-template-columns:repeat(4,minmax(0,1fr))}
.asymgrid .head{grid-column:span 2;margin:0;align-self:center}
.asymgrid .spec:nth-child(2){grid-column:span 2;background:var(--primary);color:#fff}
.asymgrid .spec:nth-child(2) :is(h3,p){color:#fff}
.asymgrid .spec:nth-child(5){grid-column:span 2}
.group{margin-bottom:28px}
.group-name{font-size:15px;color:var(--primary);border-bottom:2px solid var(--primary);padding-bottom:8px;margin-bottom:14px;text-align:left}
.rows{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.rows .spec{display:grid;grid-template-columns:auto 1fr;column-gap:16px;padding:16px}.rows .tile{grid-row:span 2;margin:0}

.doc{padding:0;overflow:hidden}.doc .face{border-radius:0;width:100%}.doc>div{padding:18px}
.meta{display:flex;flex-direction:column;margin:6px 0 14px;font-size:14px}
.rail .doc{flex-basis:27%}
.feature{display:grid;grid-template-columns:2fr 3fr;gap:48px;align-items:center;margin-bottom:28px}
.big{font-size:32px}
.mini,.side{display:flex;gap:16px;align-items:center}
.mini{padding:14px}.mini .face{width:72px;aspect-ratio:1;flex:none}
.side .face{width:40%;flex:none}.side>div{flex:1}
.profile{display:grid;grid-template-columns:130px 1.4fr 1fr auto;gap:28px;align-items:center;padding:26px 0;border-top:1px solid #dfe4e9}
.profile dl{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:14px}.profile dt{opacity:.6}

.s-services{background:#fff}
.svc{display:flex;align-items:center;gap:16px;padding:20px}.svc .tile{margin:0}.svc h3{font-size:16px}
.alt-row{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;margin-bottom:40px}
.alt-row:nth-child(even)>:first-child{order:2}
.alt-row .btn{margin-top:18px}
.tall{min-height:280px;display:flex;flex-direction:column;background:var(--tint);border:0}
.tall b{font-size:13px;color:var(--primary);margin-bottom:auto}.tall .tile{background:#fff}
.rail .tall{flex-basis:24%}
.catalog{grid-template-columns:1fr 2fr!important;gap:56px!important;align-items:start}
.catalog li{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid #e3e8ed;text-align:left}
.catalog li .ic{color:var(--primary);margin-top:2px}.catalog li div{display:flex;flex-direction:column}
.catalog li span{font-size:14px;opacity:.7}

.post{padding:0;overflow:hidden}.post img,.post .ph{border-radius:0;aspect-ratio:16/10}.post>div{padding:20px}
.post time{font-size:12px;opacity:.6}.post h3{margin:6px 0 8px}
.lead-side{display:grid;grid-template-columns:3fr 2fr;gap:24px;align-items:start}
.lead-side>div{display:grid;gap:16px}
.lead-side>div .post{display:grid;grid-template-columns:140px 1fr}.lead-side>div .post img,.lead-side>div .post .ph{height:100%;aspect-ratio:auto}
.lead-side>div .post p{display:none}
.masthead{display:flex;justify-content:space-between;align-items:end;border-bottom:3px solid var(--ink);padding-bottom:14px;margin-bottom:28px}
.magazine{display:grid;grid-template-columns:2fr 1fr 1fr;gap:28px}
.magazine .post{border:0;background:none;padding:0}.magazine .post>div{padding:14px 0}
.magazine .post:first-child h3{font-size:30px}.magazine .post:first-child img,.magazine .post:first-child .ph{aspect-ratio:4/3}
.lines a{display:grid;grid-template-columns:130px 1fr auto;gap:20px;padding:22px 0;border-bottom:1px solid #dfe4e9;align-items:center;text-align:left}
.lines time{font-size:13px;opacity:.6}

.s-testimonials{background:var(--tint)}
.quote{display:flex;flex-direction:column;justify-content:space-between;gap:20px}
figcaption strong{display:block}figcaption span{font-size:13px;opacity:.65}
.thumb{display:block;position:relative}.thumb .ph span,.thumb .ph .ic{display:none}.thumb img,.thumb .ph{aspect-ratio:9/11}
.play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:#fff;color:var(--primary);display:grid;place-items:center}
.video{padding:12px}.video figcaption{padding:12px 6px 4px}.video figcaption span{display:block}
.story-quote{display:grid;grid-template-columns:1fr 1.6fr;gap:48px;align-items:center;margin:16px 0 32px}
.story-quote img,.story-quote .ph{aspect-ratio:1}
.story-quote blockquote{font-family:var(--head);font-size:26px;line-height:1.4;margin-bottom:20px}
.story-quote span{display:block;font-size:13px;opacity:.65}
.s-testimonials.v5{background:#fff;text-align:center}
.s-testimonials.v5 .head{margin-left:auto;margin-right:auto}
.quotes-min{max-width:760px;margin:0 auto}.quotes-min figure{padding:30px 0;border-top:1px solid #dfe4e9}
.quotes-min p{font-family:var(--head);font-size:22px;margin-bottom:14px}

.narrow{max-width:800px;margin:0 auto}
.faq{padding:0;margin-bottom:10px;text-align:left}
.faq summary{cursor:pointer;padding:18px 20px;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:16px}
.faq summary::after{content:'+';color:var(--primary);font-size:20px;line-height:1}
.faq[open] summary::after{content:'−'}
.faq p{padding:0 20px 18px}
.faq[hidden]{display:none}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 20px}
.chips button{padding:8px 16px;border-radius:var(--br);border:1px solid var(--primary);background:#fff;color:var(--primary)}
.chips button[aria-pressed=true]{background:var(--primary);color:#fff}
.panel{background:var(--tint);border:0;padding:32px}.panel .head{margin-bottom:24px}.panel h2{font-size:30px}

.map iframe{width:100%;height:420px;border:0;border-radius:var(--r);display:block}
.place{margin-bottom:24px}.place p{display:flex;gap:10px;margin-top:10px}.place .ic{color:var(--primary);width:18px;margin-top:3px}
.form{display:grid;gap:14px}.form label{display:grid;gap:6px;font-size:13px;font-weight:600;text-align:left}
.branches{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-bottom:24px}
.branches .place,.loc .place{margin:0}
.s-location.v4{background:var(--tint)}.loc .btn{margin-top:18px}
.s-location.v5{padding:0}
.fullmap{position:relative}.fullmap .map iframe{height:640px;border-radius:0}
.fullmap>.wrap{position:absolute;top:0;bottom:0;left:0;right:0;display:flex;align-items:center;pointer-events:none}
.overlay{max-width:420px;pointer-events:auto;box-shadow:0 20px 50px rgba(0,0,0,.14)}.overlay h2{font-size:28px}.overlay .head{margin-bottom:10px}

.s-footer{background:var(--ink);color:#fff;padding:64px 0 28px}
.s-footer .logo{background:#fff;padding:6px 10px;border-radius:8px}
.s-footer .btn{background:var(--accent);border-color:var(--accent);color:var(--ink)}
.s-footer p{opacity:.8;font-size:14px;margin-bottom:8px}
.legal{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid rgba(255,255,255,.2);margin-top:36px;padding-top:20px;font-size:13px}
.social{display:flex;gap:14px;flex-wrap:wrap;font-size:14px}
.s-footer.v2{background:#fff;color:var(--ink);border-top:1px solid #e3e8ed;padding:32px 0 20px}
.s-footer.v2 .legal{border-color:#e3e8ed;margin-top:20px}
.s-footer.v2 .logo{padding:0}
.s-footer.v3{background:var(--primary)}
.cta-row{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;padding-bottom:36px;margin-bottom:36px;border-bottom:1px solid rgba(255,255,255,.25)}
.corp{grid-template-columns:2fr 2fr 1fr}
.subscribe{display:flex;gap:10px;flex-wrap:wrap}.subscribe input{flex:1;min-width:200px}
.s-footer.v4 .bar{margin-top:36px}
.s-footer.v5{background:var(--tint);color:var(--ink);text-align:center}
.s-footer.v5 .social,.s-footer.v5 .legal{justify-content:center}
.s-footer.v5 .legal{border-color:rgba(0,0,0,.12)}
.huge{display:block;font-family:var(--head);font-size:clamp(34px,6vw,76px);color:var(--primary);font-weight:700;margin:20px 0}

/* ===== visual layer: shape, depth and motion. No gradients, brand colours only. ===== */
h1{font-size:clamp(40px,5.4vw,72px);letter-spacing:-.035em;line-height:1.04} h2{letter-spacing:-.03em;line-height:1.08} h3{letter-spacing:-.015em}
.sec{padding:104px 0}.head{margin-bottom:48px}
.s-header{padding:14px 0}.s-header.v3{padding-top:0}.s-hero.v4{padding-bottom:0}.s-gallery.v5{padding-bottom:0}
.head .tag,.copy .tag,.story>.tag,.s-testimonials>.wrap>.tag{display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:var(--tint);border:1px solid color-mix(in srgb,var(--primary) 16%,transparent);font-size:12.5px;margin-bottom:18px}
.tag::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none}
.masthead .tag::before{display:none}
.s-specialities .head .tag,.s-testimonials .head .tag,.s-testimonials>.wrap>.tag,.s-hero.v3 .tag,.s-location.v4 .tag,.panel .tag,.s-specialities .head .tag{background:#fff}
.s-hero.v2 .tag,.s-hero.v4 .tag{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3);color:#fff;opacity:1}
.btn{padding:8px 8px 8px 24px;gap:14px;min-height:50px;transition:transform .2s,box-shadow .2s,filter .2s}
.btn::after{content:'';width:34px;height:34px;flex:none;border-radius:var(--br);background:currentColor;-webkit-mask:var(--arrow) center/contain no-repeat;mask:var(--arrow) center/contain no-repeat}
.btn:hover{transform:translateY(-2px);box-shadow:0 12px 24px -12px color-mix(in srgb,var(--primary) 70%,transparent)}
.btn:hover::after{transform:rotate(45deg)}.btn::after{transition:transform .25s}
.btn.sm{padding:5px 6px 5px 18px;min-height:42px;gap:10px}.btn.sm::after{width:28px;height:28px}
:root{--arrow:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill-rule='evenodd' d='M12 0a12 12 0 1 1 0 24 12 12 0 0 1 0-24zM8.2 14.7l1.1 1.1 5-5V15h1.6V8H9v1.6h4.3z'/%3E%3C/svg%3E")}
.link::after{content:' →';display:inline-block;transition:transform .2s}.link:hover::after{transform:translateX(4px)}
.card{border-color:color-mix(in srgb,var(--primary) 12%,#e6e9ee);box-shadow:0 1px 2px rgba(16,24,40,.04);transition:transform .25s,box-shadow .25s,border-color .25s}
.card:not(.form,.panel,.overlay,.faq):hover{transform:translateY(-4px);box-shadow:0 24px 40px -24px color-mix(in srgb,var(--primary) 40%,transparent);border-color:color-mix(in srgb,var(--primary) 40%,transparent)}
.tile{width:54px;height:54px;border-radius:min(var(--r),18px);margin-bottom:22px;transition:background .25s,color .25s}
.tile .ic{width:26px;height:26px}
.card:hover>.tile,.card:hover>div>.tile{background:var(--primary);color:#fff}
.pic img,.post img,.doc img,.thumb img{transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.pic:hover img,.post:hover img,.doc:hover img,.video:hover img{transform:scale(1.06)}
.pic img,.post img,.doc img,.thumb img{will-change:transform}
.pic,.post,.doc{overflow:hidden}.pic>img+div,.post>img+div,.doc>img+div{position:relative;background:#fff}

/* header: floating pill */
.s-header.v1{padding:16px 0;border-bottom:0}
.s-header.v1 .bar{border:1px solid #e6e9ee;border-radius:calc(var(--br) + 6px);padding:9px 10px 9px 22px;box-shadow:0 12px 32px -20px rgba(16,24,40,.3)}
.s-header nav a{position:relative}.s-header nav a::after{content:'';position:absolute;left:0;right:0;bottom:-5px;height:2px;border-radius:2px;background:var(--accent);transform:scaleX(0);transition:transform .2s}.s-header nav a:hover::after{transform:scaleX(1)}

/* hero */
.s-hero.v1{background:var(--tint);padding:96px 0}
.s-hero.v1 .tag{background:#fff}
.s-hero.v1 .btn.ghost{background:#fff}
.s-hero.v1 .media{position:relative}
.s-hero.v1 .media::before{content:'';position:absolute;inset:36px -20px -20px 36px;border-radius:calc(var(--r) + 14px);background:var(--primary)}
.s-hero.v1 .media>*{position:relative;border:8px solid #fff;border-radius:calc(var(--r) + 10px);box-shadow:0 30px 60px -30px rgba(16,24,40,.35)}
.s-hero.v3 .media.wide img,.s-hero.v3 .media.wide .ph{border:8px solid #fff;border-radius:calc(var(--r) + 12px);box-shadow:0 30px 60px -30px rgba(16,24,40,.35)}
.float{display:flex;align-items:center;gap:12px;box-shadow:0 18px 36px -18px rgba(16,24,40,.45)}
.float::before{content:'';width:10px;height:10px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 5px color-mix(in srgb,var(--accent) 28%,transparent);flex:none}

/* about */
.stats .card{padding:32px}.stats b{font-size:64px;letter-spacing:-.04em}
.ticks li{padding-left:44px;border-bottom:0;background:var(--tint);border-radius:min(var(--r),16px);margin-bottom:10px;padding-right:16px}
.ticks li::before{left:14px;top:14px;width:20px;height:20px;border-radius:50%;background:var(--primary);color:#fff;font-size:11px;display:grid;place-items:center}
.banner{border-radius:calc(var(--r) + 10px)}
.timeline li{background:var(--tint);border-radius:min(var(--r),18px);padding:20px 22px;margin-bottom:16px}
.timeline li::before{left:-41px;top:24px;box-shadow:0 0 0 5px #fff}

/* gallery: caption sits on the photo */
.shot{overflow:hidden;border-radius:var(--r)}
.shot img,.shot .ph{transition:transform .5s cubic-bezier(.2,.7,.2,1)}.shot:hover img{transform:scale(1.07)}
.masonry .shot figcaption,.even .shot figcaption,.rail .shot figcaption,.viewer .shot figcaption{position:absolute;left:14px;bottom:14px;background:#fff;color:var(--ink);opacity:1;padding:7px 14px;border-radius:var(--br);font-weight:600}
.rail-nav button{width:52px;height:52px;transition:background .2s,color .2s}.rail-nav button:hover{background:var(--primary);color:#fff}

/* specialities: big tile cards with a corner arrow */
.spec{position:relative;padding:30px}
.spec::after{content:'';position:absolute;right:24px;top:30px;width:34px;height:34px;background:var(--primary);opacity:.25;-webkit-mask:var(--arrow) center/contain no-repeat;mask:var(--arrow) center/contain no-repeat;transition:opacity .25s,transform .25s}
.spec:hover::after{opacity:1;transform:rotate(45deg)}
.asymgrid .spec:nth-child(2)::after{background:#fff}
.asymgrid .spec:nth-child(2) .tile{background:#fff}
.rows .spec{padding:18px 60px 18px 18px}.rows .spec::after{top:50%;margin-top:-17px;right:18px}

/* doctors */
.face{background:var(--tint)}
.doc>div{padding:22px}.meta span:first-child{color:var(--primary);font-weight:600}
.feature{background:var(--tint);border-radius:calc(var(--r) + 14px);padding:28px}
.profile{padding:28px 20px;border-radius:min(var(--r),18px);transition:background .2s}.profile:hover{background:var(--tint)}

/* services, news */
.alt-row .ph,.alt-row .tile,.story-quote .ph{background:#fff}
.svc{padding:24px}
.alt-row{background:var(--tint);border-radius:calc(var(--r) + 14px);padding:28px}
.tall b{font-size:44px;font-family:var(--head);letter-spacing:-.04em;opacity:.28}
.post time{display:inline-block;background:var(--tint);color:var(--primary);opacity:1;font-weight:600;padding:5px 11px;border-radius:999px;margin-bottom:6px}
.lines a{padding:26px 16px;transition:background .2s,padding .2s;border-radius:min(var(--r),14px)}.lines a:hover{background:var(--tint);padding-left:26px}

/* testimonials */
.quote{padding:30px}
.quote blockquote::before,.quotes-min blockquote::before{content:'“';display:block;font-family:Georgia,serif;font-size:72px;line-height:.8;height:42px;color:var(--accent)}
.quote figcaption{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center;border-top:1px solid #e9edf1;padding-top:18px}
.initial{grid-row:span 2;width:44px;height:44px;border-radius:50%;background:var(--primary);color:#fff;display:grid;place-items:center;font-style:normal;font-weight:700}
.quote p{font-size:16px;opacity:.9}
.play{box-shadow:0 0 0 10px rgba(255,255,255,.28)}

/* faq */
.faq{border-radius:min(var(--r),18px);margin-bottom:12px}
.faq summary{padding:20px 22px;align-items:center}
.faq summary::after{width:32px;height:32px;flex:none;display:grid;place-items:center;border-radius:50%;background:var(--tint);transition:background .2s,color .2s}
.faq[open]{border-color:var(--primary)}.faq[open] summary::after{background:var(--primary);color:#fff}

/* contact */
input,textarea{padding:14px 16px;transition:border-color .2s,box-shadow .2s}
input:focus,textarea:focus{border-color:var(--primary);box-shadow:0 0 0 4px color-mix(in srgb,var(--primary) 14%,transparent);outline:0}
.form{padding:32px}.map iframe{border-radius:calc(var(--r) + 6px)}

/* footer: oversized clinic name */
.s-footer{padding:88px 0 28px;overflow:hidden}
.mega{display:block;width:100%;height:auto;margin-top:48px;fill:currentColor;opacity:.13;font-family:var(--head);font-weight:800;letter-spacing:.04em}
.s-footer nav a{opacity:.85}.s-footer nav a:hover{opacity:1;text-decoration:underline;text-underline-offset:4px}

.reveal{opacity:0;translate:0 26px}
.reveal-in{opacity:1;translate:0 0;transition:opacity .7s cubic-bezier(.2,.7,.2,1),translate .7s cubic-bezier(.2,.7,.2,1)}
@media(prefers-reduced-motion:reduce){*{transition:none!important}html{scroll-behavior:auto}}

@media(max-width:1024px){
.sec{padding:60px 0}
.wrap{padding:0 24px}
.grid,.cols4,.grid.cols3{grid-template-columns:repeat(2,minmax(0,1fr))}
.grid.split,.asym,.feature,.alt-row,.lead-side,.story-quote,.corp,.catalog{grid-template-columns:minmax(0,1fr)!important}
.magazine{grid-template-columns:1fr 1fr}.magazine .post:first-child{grid-column:span 2}
.masonry{columns:2}
.rail>*,.rail .doc,.rail .tall{flex-basis:46%}
.profile{grid-template-columns:110px 1fr}
.asymgrid{grid-template-columns:repeat(2,minmax(0,1fr))}
.s-header nav{display:none}
.burger{display:block}
.s-header .open nav,.s-header.open nav{display:flex;flex-direction:column;width:100%;order:9;gap:4px}
.s-header nav a{padding:10px 0}
.s-footer .bar nav{display:flex}
.dochero .copy{padding-bottom:40px;order:-1}
.alt-row:nth-child(even)>:first-child{order:0}
.sec{padding:72px 0}.s-hero.v1{padding:64px 0}.s-hero.v2,.s-location.v5{padding:0}.s-hero.v4{padding-bottom:0}.s-header{padding:12px 0}.s-header.v3{padding-top:0}.s-footer{padding:64px 0 28px}
.s-header.v1 .bar{padding-left:16px}.s-header.v1.open .bar,.s-header.v1 .open .bar{border-radius:24px}
.s-hero.v1 .media::before{inset:28px -10px -12px 24px}
}
@media(max-width:640px){
.sec{padding:56px 0}.s-hero.v2,.s-location.v5{padding:0}.s-header{padding:10px 0}.s-hero.v4{padding-bottom:0}
.alt-row,.feature{padding:16px}.stats b{font-size:48px}
.wrap{padding:0 18px}
.grid,.cols2,.cols4,.grid.cols3,.asymgrid,.rows,.magazine,.strips{grid-template-columns:minmax(0,1fr)}
.asymgrid .head,.asymgrid .spec,.magazine .post:first-child{grid-column:auto!important}
.masonry,.columns{columns:1}
.rail>*,.rail .doc,.rail .tall,.s-gallery .rail>*{flex-basis:84%}
.thumbs{grid-template-columns:repeat(3,1fr)}
.profile{grid-template-columns:1fr}.profile .face{width:140px}
.lines a{grid-template-columns:1fr;gap:6px}
.lead-side>div .post{grid-template-columns:100px 1fr}
.bar .btn{display:none}
.s-hero.v2{min-height:560px}
.masthead{flex-direction:column;align-items:start}
.fullmap>.wrap{position:static;padding-top:18px;padding-bottom:18px}.fullmap .map iframe{height:320px}
.side{flex-direction:column;align-items:stretch}.side .face{width:100%}
}`;
