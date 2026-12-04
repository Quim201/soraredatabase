const SITE_ICON_PNG = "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";
const HTML = () => String.raw`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SorareDB</title><link rel="icon" type="image/png" sizes="128x128" href="/favicon.png?v=1"><style>
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..600&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Manrope:wght@500;600&family=JetBrains+Mono:wght@500;600&display=swap');

*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px 'DM Sans',sans-serif}
button,select{font:inherit;cursor:pointer;color:inherit}
header{display:flex;align-items:center;gap:24px;height:60px;padding:0 4%;background:var(--g);position:sticky;top:0;z-index:30}
.logo{font:800 17px Manrope;color:#fff;text-decoration:none;white-space:nowrap}
.sw{position:relative;flex:1;max-width:420px}.sw input{width:100%;border:0;border-radius:20px;padding:10px 14px;background:#ffffff26;color:#fff;font:inherit}.sw input::placeholder{color:#d5efe6}
.sug{position:absolute;top:44px;left:0;right:0;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px;max-height:380px;overflow:auto}
.sug button{display:flex;justify-content:space-between;align-items:center;width:100%;border:0;background:none;padding:9px;border-radius:8px;text-align:left}.sug button:hover{background:#1c2a45}.sug small{color:var(--mute)}.sug img{width:26px;height:26px;border-radius:50%;object-fit:cover;margin-right:8px;vertical-align:middle}
main{max-width:1180px;margin:0 auto;padding:28px 4% 80px}
h1,h2{font-family:Manrope;margin:0}
.top{display:flex;justify-content:space-between;align-items:end;margin-bottom:20px}.top h1{font-size:30px;letter-spacing:-1px}.pill{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:7px 14px;color:var(--mute)}
.panel{background:var(--card);border:1px solid var(--line);border-radius:16px;margin-bottom:16px;overflow:hidden}
.ph{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}.ph b{font:800 16px Manrope}.ph .r{margin-left:auto;text-align:right}.ph .r b{font-size:22px;display:block}.ph small{color:var(--mute)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px;padding:18px}
.card{text-align:center}.card img{width:100%;aspect-ratio:2/3;object-fit:contain;cursor:pointer;display:block}.card .nm{font-size:12px;margin:6px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--mute)}
.sp{display:inline-block;min-width:44px;border:0;border-radius:14px;padding:5px 10px;font-weight:800;text-align:center}
.s0{background:#e0566b;color:#fff}.s1{background:#f0913f;color:#2b1704}.s2{background:#cfd040;color:#1d2105}.s3{background:#42d393;color:#04251a}.s4{background:#2dd4d0;color:#032726}.sx{background:#2a3855;color:var(--mute)}
.hero{display:grid;grid-template-columns:minmax(220px,36%) 1fr;background:#1d3fc4;border-radius:18px;overflow:hidden;margin-bottom:16px}
.hv{background:linear-gradient(160deg,#2a52e8,#162e8f);display:flex;align-items:flex-end;justify-content:center;min-height:300px}.hv img{width:100%;max-height:340px;object-fit:contain;object-position:bottom}
.hi{padding:28px;background:#162a82}.hi h1{font-size:34px;letter-spacing:-1px}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.chip{display:inline-flex;align-items:center;gap:7px;background:#ffffff1c;border-radius:20px;padding:5px 12px}.chip img{width:20px;height:20px;object-fit:contain;border-radius:3px}
.tiles{display:flex;gap:10px;margin-top:18px}.tile{text-align:center}.tile small{display:block;color:#b9c8ff;margin-bottom:5px;font-size:12px}.tile .sp{font-size:18px;min-width:54px;border-radius:10px;padding:9px}
.stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:16px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;gap:12px;align-items:center}.stat b{font:800 22px Manrope;display:block}.stat small{color:var(--mute)}
.ic{width:38px;height:38px;border-radius:11px;display:grid;place-items:center;flex:none}.ic svg{width:20px;height:20px}
.ch{padding:18px 20px}.chart{display:flex;gap:3px;align-items:flex-end;height:250px;overflow-x:auto}
.col{flex:1;min-width:15px;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;border:0;background:none;padding:0}
.col i{display:block;width:100%;max-width:26px;border-radius:5px 5px 0 0}.col span{font-size:10px;color:var(--mute);margin-bottom:3px}
select{background:#1c2a45;border:1px solid var(--line);border-radius:8px;padding:7px 10px}
.foot{display:flex;justify-content:space-between;color:var(--mute);font-size:12px;margin-top:8px}
table{width:100%;border-collapse:collapse}th{color:var(--mute);font-weight:500;text-align:left;padding:10px 14px;font-size:12px}td{padding:10px 14px;border-top:1px solid var(--line)}tr.row{cursor:pointer}tr.row:hover{background:#18253d}.sc{overflow-x:auto}
dialog{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:16px;width:min(420px,92%);padding:0;max-height:85vh}dialog::backdrop{background:#000a}
.dr{display:flex;justify-content:space-between;padding:8px 20px;border-top:1px solid var(--line)}.dh{display:flex;justify-content:space-between;padding:16px 20px}
.err{background:#3a1822;border:1px solid #7a2a3d;border-radius:12px;padding:14px}
@media(max-width:700px){.hero{grid-template-columns:1fr}.sw{max-width:none}.hi h1{font-size:26px}}
.chart{height:300px;gap:2px}.col{min-width:5px}.col i{max-width:none}.chart.dense .col span{display:none}
.bd{width:22px;height:22px;object-fit:contain;vertical-align:middle;border-radius:50%}.ab{display:inline-grid;place-items:center;font-size:8px;background:#2a3855;border-radius:6px;font-weight:700}
.mc{display:flex;align-items:center;gap:10px;cursor:pointer}.mc b{min-width:48px;text-align:center}.mini{width:120px;height:96px}.role{display:flex;gap:14px;align-items:center;margin-top:16px}.rl{border-radius:20px;padding:5px 12px;font-weight:700}
.pitch{display:grid;grid-template-columns:repeat(8,1fr);min-height:560px;background:repeating-linear-gradient(90deg,#2f9a63 0,#2f9a63 12.5%,#36a46a 12.5%,#36a46a 25%);padding:10px 4px}.pc{display:flex;flex-direction:column;justify-content:space-around;align-items:center;gap:6px}
.pl{text-align:center;cursor:pointer;width:100%;max-width:90px}.pl img{width:46px;height:46px;border-radius:50%;object-fit:cover;background:#ddd;display:block;margin:0 auto 3px}.pl small{display:block;font-size:11px;color:#fff;line-height:1.1;margin-bottom:3px;text-shadow:0 1px 2px #0008}
.gh{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;background:#1c1c1c;border-radius:16px 16px 0 0}.gh b{font:800 38px Manrope}.gt{display:flex;align-items:center;gap:10px;font:700 17px Manrope}.gt .bd{width:40px;height:40px;border-radius:0}
.subs{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;padding:14px}.subs div{display:flex;align-items:center;gap:8px;background:#1c2a45;border-radius:10px;padding:8px;cursor:pointer}.subs small{color:var(--mute)}
.gwnav{display:flex;gap:8px;align-items:center}.gwnav button{cursor:pointer;color:var(--ink)}.gwnav button:disabled{opacity:.35;cursor:default}.tag{display:inline-flex;align-items:center;gap:5px;background:#1c2a45;border-radius:20px;padding:4px 10px;color:var(--mute);font-size:12px}
.sq{display:grid;grid-template-columns:repeat(7,minmax(112px,1fr));gap:12px;padding:18px;overflow-x:auto}.sc2{text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px}.sc2.bn{opacity:.6}.cw{position:relative;width:100%;cursor:pointer}.cw img{width:100%;aspect-ratio:2/3;object-fit:contain;display:block}
.tg{position:absolute;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;font:800 12px Manrope;box-shadow:0 1px 4px #0008}.cap{top:4px;right:4px;background:#f5c542;color:#3b2a00}.in{bottom:4px;right:4px;background:#34d399;color:#04251a}.out{bottom:4px;right:4px;background:#f87171;color:#2b0710}.is{top:4px;left:4px;background:#0b1220}
.sc2 .nm{font-size:12px;color:var(--mute);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gm{display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;background:#1a2640;border-radius:10px;padding:5px 8px;font-size:12px}.gm.z{cursor:default;color:var(--mute)}.gm:hover:not(.z){background:#233358}
dialog{width:min(460px,94%)}.dh{align-items:center;gap:12px;border-bottom:1px solid var(--line)}.dh small{display:block;color:var(--mute);margin-top:3px}.x{border:0;background:none;font-size:16px}.empty{padding:30px 20px;text-align:center;color:var(--mute)}
.sec{padding:6px 0 10px;border-bottom:1px solid var(--line);max-height:none}.sh{display:flex;justify-content:space-between;padding:12px 20px;background:#0f1a30}.sec .dr{border-top:0;padding:6px 20px}.dr b.up,.sh b.up,summary b.up{color:#34d399}.dr b.dn,.sh b.dn,summary b.dn{color:#f87171}.dr b.z,.sh b.z,summary b.z{color:#6b7c9c}
details summary{display:flex;justify-content:space-between;padding:8px 20px;cursor:pointer;font-weight:700;list-style:none}details summary::before{content:'▾';margin-right:8px;color:var(--mute)}details .dr small{color:var(--mute)}
.sw input{padding-left:39px}.search-icon{position:absolute;left:13px;top:9px;width:19px;height:19px;color:#d5efe6;pointer-events:none}.profile-link{margin-left:auto;display:flex;gap:7px;align-items:center;text-decoration:none;color:#fff;font-weight:700}.profile-link svg{width:22px;height:22px}.profile-tabs{display:flex;gap:24px;border-bottom:1px solid var(--line);margin-bottom:18px}.profile-tabs a{padding:12px 2px;color:var(--mute);cursor:pointer}.profile-tabs a.on{color:#fff;border-bottom:2px solid #63d4ad}.profile-status{color:#a9b9cb;font-size:10px;letter-spacing:.08em}.hint{color:var(--mute);font-size:12px}.connect-panel{text-align:center;padding:48px 18px}.connect-panel h2{font-size:20px}.connect-panel p{color:var(--mute);font-size:12px}.connect-panel button:disabled{opacity:.6;cursor:not-allowed}.connect-symbol{width:44px;height:44px;display:grid;place-items:center;background:#213654;color:#a5c7ff;border-radius:13px;margin:0 auto 14px;font-weight:800}.gallery-preview{display:flex;gap:8px;flex-wrap:wrap}.gallery-preview span{border:1px solid var(--line);border-radius:20px;padding:8px 12px;color:var(--mute);font-size:11px}.pitch-form{grid-template-columns:1fr 1fr}.pitch-half{display:flex;justify-content:space-around;gap:3px;min-width:0}.pitch-half .pc{flex:1}.pitch-form .pl{min-width:0}.chart{height:300px;gap:5px;align-items:stretch;overflow-x:auto;scrollbar-width:thin;scrollbar-color:#567294 #18263b;padding-bottom:8px}.chart.dense .col span{display:flex}.col{flex:0 0 47px;min-width:47px;max-width:47px;height:100%;justify-content:flex-start}.chart-events{height:18px;width:100%;display:flex;justify-content:center;gap:1px}.event-icon{width:13px;height:13px;display:inline-flex;color:#d7eaff}.event-icon svg{width:13px;height:13px}.chart-value{height:18px;font-size:10px}.bar-area{height:195px;width:100%;display:flex;align-items:end;justify-content:center;border-bottom:1px solid #344765}.col .bar-area i{display:block;width:24px;max-width:24px;border-radius:5px 5px 0 0}.chart-logo{height:29px;align-items:center;justify-content:center;margin-top:5px}.chart-logo .bd{width:22px;height:22px}.chart-date{font-size:9px;color:var(--mute)}.col:focus-visible,.profile-link:focus-visible{outline:2px solid #98d9c5;outline-offset:3px}@media(max-width:700px){header{gap:10px;padding:0 3%}.logo{font-size:13px}.profile-link span{display:none}.profile-link{margin:0}.pitch{min-width:650px}.pitch-form{overflow-x:auto}.gh .gt{font-size:11px}.chart{height:300px}.connect-panel{padding:35px 14px}}.card-events,.pitch-events{display:flex;align-items:center;justify-content:center;gap:2px;min-height:14px}.pitch-events .event-icon{color:white;filter:drop-shadow(0 1px 2px #0008)}.connect-button{display:inline-block;background:#0e7a5c;color:white;border-radius:20px;padding:10px 16px;text-decoration:none;font-weight:700}.gallery-toolbar{display:flex;gap:10px;margin:18px 0}.gallery-cards{padding:0}.gallery-cards .card img{cursor:pointer}.trade{padding-bottom:12px}.trade-sides{display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:18px}.trade-sides small{color:var(--mute)}.trade-cards{display:flex;gap:8px;overflow:auto;margin-top:10px}.trade-cards span{min-width:75px;width:75px}.trade-cards img{width:75px;display:block}.trade>.hint{padding:0 18px}.price-chart{height:190px;display:flex;align-items:end;gap:6px;overflow-x:auto;padding:10px 0}.price-col{flex:0 0 36px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:end;font-size:9px;color:var(--mute)}.price-col i{width:20px;background:#60a5fa;border-radius:4px 4px 0 0}.price-col small{font-size:9px;margin-top:4px}.market-controls{display:flex;gap:10px;align-items:center;margin-left:auto}.estimate-wrap{display:flex;gap:12px;align-items:center;padding:0 18px}.card-price{font-size:10px;margin-top:6px}.price-result{display:block;min-height:18px}
/* SorareDB — night edition */

body{background:var(--bg);color:var(--ink);font-size:14px;line-height:1.45}header{height:70px;background:#101d2e;border-bottom:1px solid #26364a;padding:0 max(4%,calc((100vw - 1200px)/2));gap:24px}.logo{display:flex;align-items:center;gap:9px;font-size:16px;letter-spacing:-.03em}.logo-accent{color:#90aecd;font-weight:700;margin-left:3px}.logo-icon{width:30px;height:30px;object-fit:contain;filter:invert(1)}.sw{max-width:370px}.sw input{background:#1a2a3e;border:1px solid #30435a;padding:11px 14px 11px 40px;color:#f5f8fd;font-size:12px}.sw input::placeholder{color:#b0c0d1}.sw input:focus{outline:2px solid #86b9dc;outline-offset:2px}.search-icon{top:11px;color:#b8cadd}.main-nav{display:flex;align-items:center;gap:22px;margin-left:auto;white-space:nowrap}.main-nav a{font-size:12px;font-weight:700;color:#b5c4d5;text-decoration:none}.main-nav a:hover{color:#fff}.profile-link{margin-left:0;font-size:12px;color:#d9e7f6}.profile-link svg{width:20px;height:20px}.sug{top:49px;background:#15243a;border-color:#334a64;box-shadow:0 14px 35px #0005}.sug button{color:#f3f7fe}.sug button:hover{background:#243a55}.sug small{color:#a9bbcf}
main{max-width:1240px;padding:38px 4% 80px}.top{align-items:center;margin-bottom:25px;gap:16px}.top h1{font-size:clamp(23px,2.6vw,32px);letter-spacing:-.035em}.pill,select{border:1px solid #344a63;background:#17283d;color:#dce8f7;border-radius:9px;padding:8px 12px}.pill:hover:not(:disabled),select:hover{background:#213950;border-color:#496986}.pill:focus-visible,select:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid #a2d5f1;outline-offset:3px}.panel{background:#111e30;border:1px solid #273a50;border-radius:13px;box-shadow:none;margin-bottom:14px}.ph{padding:16px 20px;gap:11px;border-color:#283a50}.ph b{font-size:14px}.ph small{color:#a7bacd}.ph .r b{font-size:20px}.ph .r small{font-size:11px}.tag{background:#20344a;color:#c3d3e4;font-size:11px;padding:5px 10px}.sq{padding:18px 20px 20px;gap:13px;scrollbar-width:thin;scrollbar-color:#506b86 transparent}.cw img{border-radius:8px}.sc2 .nm{font-size:11px;font-weight:700;color:#d1deeb}.sc2.bn{opacity:.7}.gm{background:#1b2d43;border:1px solid #2a4159;border-radius:8px;padding:5px 8px;font-size:11px}.gm:hover:not(.z){background:#27445e}.sp{font-size:12px;min-width:42px;padding:5px 9px;border-radius:9px}.s0{background:#d86a79;color:#18090c}.s1{background:#e69b57;color:#2b1605}.s2{background:#d1c766;color:#211f05}.s3{background:#69c6a2;color:#08261e}.s4{background:#8dd7c0;color:#062a24}.sx{background:#2c3f55;color:#c0cddd}
.hero{background:#162a43;border:1px solid #2a405b;border-radius:13px;grid-template-columns:minmax(220px,34%) 1fr}.hv{background:#1a304b;min-height:310px}.hv img{max-height:335px;object-position:center bottom}.hi{background:#15273d;padding:30px 32px}.hi h1{font-size:clamp(26px,3vw,34px);letter-spacing:-.035em}.meta{gap:8px;margin:12px 0}.chip{background:#253a53;color:#d9e7f5;padding:6px 10px;font-size:11px;border-radius:8px}.role{margin-top:18px}.tile small{color:#bdcde1;font-size:10px;letter-spacing:.03em}.tile .sp{font-size:15px;min-width:50px;padding:8px}.stats{gap:10px}.stat{background:#111e30;border:1px solid #26394e;border-radius:11px;padding:13px;gap:10px}.stat b{font-size:18px}.stat small{font-size:11px;color:#b1c1d3}.ic{width:34px;height:34px;border-radius:9px}.ic svg{width:18px;height:18px}.ch{padding:20px}.chart{gap:7px;scrollbar-color:#617e9b #182a3d}.col{flex-basis:49px;min-width:49px;max-width:49px;border-radius:5px}.col:hover{background:#223851}.bar-area{border-color:#354d67}.col .bar-area i{width:23px;max-width:23px;border-radius:5px 5px 1px 1px}.chart-date{color:#aabed3}.chart-value{color:#dce9f6}.foot{color:#a5b9cf;font-size:10px}.data-heading{color:#dce8f7}
table{font-size:12px}th{color:#a9b9cc;font-size:10px;text-transform:uppercase;letter-spacing:.045em;padding:11px 16px}td{border-color:#263950;padding:12px 16px}tr.row:hover{background:#1b3047}.profile-tabs{gap:24px;border-color:#2a3d55}.profile-tabs a{font-size:12px;font-weight:700;color:#aebfd2;padding:12px 2px}.profile-tabs a.on{color:#fff;border-bottom-color:#80b9d6}.profile-status,.hint{color:#a9bdcf}.connect-panel{padding:48px 22px}.connect-button{background:#8ec3da;color:#0b1a28;border-radius:9px;padding:10px 15px}.gallery-toolbar{gap:8px}.gallery-cards{gap:16px}.card .nm{color:#cfdfef}.trade-sides{gap:24px}.trade-cards span{border-radius:8px}.price-col i{background:#78b4d9;border-radius:4px 4px 0 0}.price-col{color:#b4c5d6}
dialog{background:#142439;border-color:#354b64;border-radius:13px;color:#eff5fd;box-shadow:0 18px 65px #0008}dialog::backdrop{background:#050b14c9}.dh,.sec,.dr{border-color:#2a3e55}.dh small{color:#b5c8dc}.sh{background:#1a2b40}.dr,.sec .dr{font-size:12px}.sec details summary:hover{background:#1b3046}.x{color:#c2d3e5}.empty{color:#b2c3d4}.err{background:#37202b;border-color:#754353;color:#ffe5ea}.gh{background:#13243a;border:1px solid #2b4058;border-bottom:0}.gt{font-size:14px}.gh b{font-size:30px}.subs div{background:#1b2e45}.pitch{border-radius:0}.chart-logo .bd{border-radius:0}.event-icon{color:#d3e5fa}::selection{background:#9ccde8;color:#0a1928}
@media(max-width:850px){header{gap:12px;padding:0 4%}.logo span:not(.logo-accent){display:none}.main-nav{gap:12px}.main-nav a{font-size:11px}.sw{min-width:0}.profile-link span{display:none}}@media(max-width:600px){header{height:auto;min-height:64px;flex-wrap:wrap;padding:12px 4%;gap:12px}.logo span:not(.logo-accent){display:none}.sw{flex:1;max-width:none}.main-nav{order:3;width:100%;justify-content:center;gap:30px;border-top:1px solid #ffffff12;padding-top:10px}.profile-link{margin-left:0}.top{align-items:flex-start;flex-direction:column}.gwnav{max-width:100%}.gwnav select{max-width:220px}.hero{grid-template-columns:1fr}.hv{min-height:230px}.hv img{max-height:230px}.hi{padding:22px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.stat{min-width:0}.chart{gap:5px}.ph{padding:14px}.sq{padding:14px;grid-template-columns:repeat(7,minmax(106px,1fr))}.trade-sides{gap:12px;padding:14px}.gt{font-size:11px}.gh{padding:14px}.gh b{font-size:24px}}

/* Blue edition */
body{background:#081226;color:#f1f5ff}header{background:#0c1c38;border-bottom-color:#283b60}.sw input{background:#192b4b;border-color:#344a71}.sw input:focus{outline-color:#8aaeff}.logo-accent{color:#94b9f7}.main-nav a:hover{color:#b9d1ff}.profile-link{gap:9px}.avatar-photo{display:block;width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid #6a83b1;background:#24385c}.profile-name{max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.panel{background:#101e38;border-color:#293e5f}.hero{background:#12295e;border-color:#304985}.hv{background:#183679}.hi{background:#142b62}.meta .chip{background:#294178}.stat{background:#111f3b;border-color:#283f65}.ph{border-color:#2b4061}.gwnav .pill,select,.pill{background:#192b49;border-color:#33496c;color:#e2ebfa}.pitch-form{background-color:#237c68}.gallery-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin:25px 0 18px}.gallery-head h2{font-size:19px;letter-spacing:-.03em}.gallery-head p{font-size:11px;color:#a7bad6;margin:5px 0 0}.gallery-toolbar{margin:0;flex-wrap:wrap}.gallery-cards{grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:16px;padding:0}.gallery-card{background:#111f3a;border:1px solid #283e61;border-radius:13px;overflow:hidden;text-align:left;min-width:0}.gallery-card-art{padding:12px 20px 0;cursor:pointer}.gallery-card-art img{width:100%;height:auto;aspect-ratio:2/3;object-fit:contain;transform:scale(1);transform-origin:center;transition:transform .24s cubic-bezier(.2,.7,.2,1)}.gallery-card:hover .gallery-card-art img{transform:scale(1.035)}.gallery-card-info{padding:12px 13px 14px}.gallery-card-name{color:#eef4ff;font-weight:700;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}.gallery-card-type{font-size:10px;color:#a8bddd;text-transform:capitalize;margin:4px 0 12px}.gallery-stats{border-top:1px solid #293e60;padding-top:10px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.gallery-stats>div{min-width:0}.gallery-stats small{font-size:8px;letter-spacing:.04em;color:#a4b7d5;display:block;white-space:nowrap}.gallery-stats b{font-size:11px;color:#e9f1ff;display:flex;align-items:center;min-height:26px;white-space:nowrap}.gallery-stats .sp{font-size:10px;min-width:30px;padding:3px 6px;border-radius:6px}.gallery-pagination{display:flex;gap:10px;margin-top:22px}.loading-state{min-height:160px;display:flex;align-items:center;justify-content:center;gap:12px;color:#a9bddc;font-size:12px}.loading-spinner{display:inline-block;width:22px;height:22px;border:2px solid #344d7a;border-top-color:#a9c7ff;border-radius:50%;animation:si-spin .8s linear infinite}.tiny-loading{display:inline-block;width:24px;height:7px;border-radius:5px;background:#344b73;animation:si-pulse 1.2s ease-in-out infinite}.event-icon{color:#ecf4ff}.event-icon[aria-label="Goal"]{color:#d6e6ff}.event-icon[aria-label="Assist"]{color:#9fdac5}.event-icon[aria-label="Last man tackle"],.event-icon[aria-label="Clean sheet"]{color:#b4d2ff}.event-icon[aria-label="Red card"]{color:#ff929b}.profile-link,button,.pill,.main-nav a,.gm,.sug button,.stat,.panel,.gallery-card{transition:background-color .2s ease,border-color .2s ease,color .2s ease,transform .2s ease,box-shadow .2s ease}.gallery-card:hover{border-color:#4e6b9d;box-shadow:0 12px 28px #020b1b55}.stat:hover{border-color:#49689c;transform:translateY(-2px)}.gm:hover,.pill:hover:not(:disabled){transform:translateY(-1px)}.col i{transition:height .25s ease,filter .2s ease}.col:hover i{filter:brightness(1.15)}.loading-state~*{opacity:1}@keyframes si-spin{to{transform:rotate(360deg)}}@keyframes si-pulse{0%,100%{opacity:.5}50%{opacity:1}}@media(max-width:700px){.gallery-head{align-items:start;flex-direction:column}.gallery-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gallery-card-art{padding:9px 12px 0}.gallery-card-info{padding:10px}.gallery-stats b{font-size:10px}.profile-name{display:none}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.gallery-card:hover .gallery-card-art img,.stat:hover,.gm:hover,.pill:hover:not(:disabled){transform:none}}

/* Performance chart and match events */
.s0{background:#f15a69;color:#fff}.s1{background:#ff9547;color:#21160e}.s2{background:#f4d34b;color:#24200a}.s3{background:#4ba8ed;color:#071e32}.s4{background:#43d59e;color:#06291d}
.event-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:2px;width:auto;min-width:20px;height:20px;padding:2px 4px;border-radius:7px;background:#e3f5ff;color:#235c84;vertical-align:middle;line-height:1}
.event-icon svg{display:block;width:14px;height:14px;flex:none}.event-goals{background:#edfff4;color:#147e56}.event-goal_assist{background:#e7f2ff;color:#2864ad}.event-clean_sheet_60{background:#e7fcfa;color:#087c79}.event-red_card{background:#ffe9ec;color:#d73b50}.event-count{font-size:10px;font-weight:800;color:inherit;line-height:1}
.chart{height:285px;gap:7px;align-items:flex-end;padding:18px 4px 5px;scrollbar-width:thin;scrollbar-color:#496584 transparent}.chart .col{flex:0 0 44px;min-width:44px;height:100%;justify-content:flex-end;cursor:pointer;transition:transform .18s ease}.chart .col:hover{transform:translateY(-3px)}
.chart .bar-area{height:195px;flex:none;width:100%;display:flex;align-items:flex-end;justify-content:center;border-bottom:1px solid #344765;margin:0}.chart .bar-area .bar-fill{position:relative;display:block;width:28px;max-width:28px;border-radius:4px 4px 0 0;background:linear-gradient(to bottom,var(--bar),var(--bar-fade));font-style:normal}
.chart .bar-fill.s0{--bar:#f15a69;--bar-fade:#f15a6912}.chart .bar-fill.s1{--bar:#ff9547;--bar-fade:#ff954712}.chart .bar-fill.s2{--bar:#f4d34b;--bar-fade:#f4d34b12}.chart .bar-fill.s3{--bar:#4ba8ed;--bar-fade:#4ba8ed12}.chart .bar-fill.s4{--bar:#43d59e;--bar-fade:#43d59e12}.chart .bar-fill.sx{--bar:#5a6b80;--bar-fade:#5a6b8012}
.chart .col .bar-score{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);display:block;min-width:28px;padding:2px 3px;margin:0;border-radius:4px 4px 0 0;font-size:11px;line-height:15px;text-align:center;font-weight:800;white-space:nowrap}.chart .col .bar-events{position:absolute;bottom:5px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;margin:0}.chart .bar-events .event-icon{min-width:17px;height:17px;padding:1px 2px;margin:0;border-radius:5px}.chart .bar-events .event-icon svg{width:13px;height:13px}.chart .bar-events .event-count{font-size:9px}.chart .col .chart-logo{display:flex;height:29px;align-items:center;justify-content:center;margin:5px 0 0}.chart .chart-logo .bd{width:22px;height:22px}.chart .col .chart-date{display:block;height:18px;margin:0;color:#9eacc0;font-size:9px;white-space:nowrap}.chart.dense .col span{display:flex}.chart.dense .col .bar-score,.chart.dense .col .chart-date{display:block}
.chart .col .bar-score.s0{color:#fff}.chart .col .bar-score.s1,.chart .col .bar-score.s2,.chart .col .bar-score.s3,.chart .col .bar-score.s4{color:#10202a}.chart .col .event-goals{color:#147e56}.chart .col .event-goal_assist{color:#2864ad}.chart .col .event-clean_sheet_60{color:#087c79}.chart .col .event-red_card{color:#d73b50}
@media (prefers-reduced-motion:reduce){.chart .col{transition:none}.chart .col:hover{transform:none}}

/* Gallery: let the Sorare card lead and keep its market context close. */
.gallery-cards{grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:14px;align-items:start}.gallery-card{background:#0d1930;border:1px solid #253858;border-radius:12px;overflow:hidden;text-align:center;min-width:0}.gallery-card-art{display:block;width:100%;padding:13px 13px 0;border:0;background:transparent;cursor:pointer}.gallery-card-art img{display:block;width:100%;height:auto;aspect-ratio:2/3;object-fit:contain;transition:transform .22s ease}.gallery-card-info{padding:10px 12px 12px}.gallery-card-name{font-size:13px;text-align:center;color:#f1f6ff}.gallery-card-type{margin:4px 0 10px;text-align:center;color:#aabbd2}.gallery-form{display:flex;flex-direction:column;align-items:center;gap:5px;margin:0 0 11px}.gallery-form small,.gallery-stats small{font-size:9px;font-weight:700;letter-spacing:.06em;color:#aabbd2}.gallery-form .sp{display:inline-flex;align-items:center;justify-content:center;min-width:39px;min-height:27px;padding:3px 7px;border-radius:5px;font-size:13px;font-weight:800}.gallery-stats{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0;border:0}.gallery-stats>div{padding:9px 4px;background:#182842;border-radius:5px;text-align:center}.gallery-stats small{display:block}.gallery-stats b{display:flex;justify-content:center;align-items:center;min-height:22px;font-size:13px;font-variant-numeric:tabular-nums;color:#f3f7ff}.gallery-card-art:focus-visible{outline:2px solid #94c7ed;outline-offset:-3px}.gallery-card-art:hover img{transform:scale(1.035)}
@media(max-width:520px){.gallery-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.gallery-card-art{padding:9px 9px 0}.gallery-card-info{padding:8px}.gallery-stats b{font-size:12px}}
@media(prefers-reduced-motion:reduce){.gallery-card-art img{transition:none}.gallery-card-art:hover img{transform:none}}

/* Trades comparison */
.trade-intro{display:flex;align-items:end;justify-content:space-between;gap:16px;margin:28px 0 16px}.trade-intro h2{font:800 22px Manrope,'DM Sans',sans-serif;letter-spacing:-.025em;margin:0}.trade-intro p{margin:6px 0 0;color:#afc0d5;font-size:12px}.trade-intro>span{color:#aabed7;font-size:12px}.trade-comparison{padding:0;background:#101e34;border-color:#2a3f5d}.trade-header{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid #293d58}.trade-direction{font:700 11px Manrope,sans-serif;letter-spacing:.04em;color:#9adbc6;background:#193c3b;padding:6px 10px;border-radius:6px}.trade-direction.sent{background:#203451;color:#bdd8fa}.trade-status{font-size:11px;color:#a9bbd3;text-transform:capitalize}.trade-comparison .trade-sides{display:grid;grid-template-columns:minmax(0,1fr) 42px minmax(0,1fr);gap:0;padding:0}.trade-side{padding:20px;min-width:0}.trade-side-head{display:flex;gap:12px;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid #2b3c56}.trade-side-head>span{font:700 13px Manrope,sans-serif;color:#d3e1f2}.trade-total{font:800 20px Manrope,sans-serif;color:#eff8ff;letter-spacing:-.03em;font-variant-numeric:tabular-nums;text-align:right}.trade-exchange{display:grid;place-items:center;color:#86a5c9}.trade-exchange svg{width:22px;height:22px}.trade-card-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:10px;padding:14px 0}.trade-player{min-width:0;display:flex;align-items:center;gap:9px;background:#192a43;border-radius:9px;padding:8px}.trade-art{flex:0 0 43px}.trade-art img{display:block;width:43px;height:64px;object-fit:contain}.trade-player-text{min-width:0;display:flex;flex-direction:column;gap:4px}.trade-player-text b{font:700 11px Manrope,sans-serif;color:#eff5ff;overflow-wrap:anywhere}.trade-player-text small{font-size:10px;color:#afc0d4;text-transform:capitalize}.trade-card-floor{font-size:10px;color:#a7d9ce;font-weight:700}.trade-empty{color:#aebed3;padding:10px 0;font-size:12px}.trade-cash{display:flex;justify-content:space-between;gap:10px;border-top:1px solid #2b3c56;padding-top:12px;font-size:12px;color:#b7c7da}.trade-cash strong{font:700 13px Manrope,sans-serif;color:#edf5ff;font-variant-numeric:tabular-nums}.trade-explanation{margin-top:9px;font-size:10px;color:#9db0c9}.trade-pagination{display:flex;gap:10px;flex-wrap:wrap}.trade-total,.trade-card-floor{font-variant-numeric:tabular-nums}
@media(max-width:700px){.trade-comparison .trade-sides{grid-template-columns:1fr}.trade-side{padding:16px}.trade-exchange{height:28px;transform:rotate(90deg)}.trade-total{font-size:17px}.trade-card-list{grid-template-columns:repeat(auto-fill,minmax(135px,1fr))}}

.price-chart:has(.price-line){height:auto;min-height:190px;display:block;overflow-x:auto}.price-line{display:block;width:100%;min-width:460px;height:auto}.market-controls{display:flex;gap:8px;flex-wrap:wrap}.market-controls select{max-width:150px}

/* Scores and match details */
.s0{background:#ef5b67;color:#fff}.s1{background:#f5943e;color:#fff}.s2{background:#e9c83d;color:#20200e}.s3{background:#54bd8a;color:#fff}.s4{background:#139967;color:#fff}
.chart .bar-fill.s0{--bar:#ef5b67;--bar-fade:#ef5b6712}.chart .bar-fill.s1{--bar:#f5943e;--bar-fade:#f5943e12}.chart .bar-fill.s2{--bar:#e9c83d;--bar-fade:#e9c83d12}.chart .bar-fill.s3{--bar:#54bd8a;--bar-fade:#54bd8a12}.chart .bar-fill.s4{--bar:#139967;--bar-fade:#13996712}.chart .col .bar-score.s0,.chart .col .bar-score.s1,.chart .col .bar-score.s3,.chart .col .bar-score.s4{color:#fff}.chart .col .bar-score.s2{color:#26210b}
.event-icon{border-radius:50%;background:#f5f8fa;color:#152d36;box-shadow:0 1px 3px #0004}.event-goals{color:#153529}.event-goal_assist{color:#246b97}.event-count{background:#142e3f;color:#fff;border-radius:6px;padding:2px}.lineup-score{display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap}.lineup-mult{background:#263b54;border-radius:20px;padding:5px 8px;color:#e7edf4;font-size:11px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
.match-dialog{width:min(1400px,96vw);max-width:none;max-height:92vh;border-radius:14px;background:#0c192b}.match-dialog-head{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid #30435b;font:700 14px Manrope,sans-serif}.match-dialog-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;align-items:start}.match-dialog-field{min-width:0;padding:16px}.match-dialog-score{border-left:1px solid #30435b;min-width:0;max-height:78vh;overflow:auto}.match-player-photo{display:flex;justify-content:center;padding:18px 0 0}.match-player-photo img{width:80px;height:80px;object-fit:cover;border-radius:50%;background:#233b55}.match-dialog-score .dh{padding:14px}.match-dialog-score .sec{margin:0}.match-dialog-field .pitch-form{overflow-x:auto}.match-dialog-field .pitch{min-width:650px}.match-dialog-field .gh{min-width:650px}.match-dialog-field{overflow-x:auto}.match-dialog .pl .pitch-events{display:flex;justify-content:center}
@media(max-width:850px){.match-dialog-grid{grid-template-columns:1fr}.match-dialog-score{border-left:0;border-top:1px solid #30435b;max-height:none}.match-dialog-field{padding:10px}.match-dialog{width:96vw}}

/* Match action icons, pitch markings, and form chart */
.pitch-form{position:relative;isolation:isolate}.pitch-lines{position:absolute;inset:10px 4px;width:calc(100% - 8px);height:calc(100% - 20px);fill:none;stroke:#e5fff2;stroke-width:2.5;opacity:.5;pointer-events:none;z-index:0}.pitch-half{position:relative;z-index:1}.pitch .pl:focus-visible,.subs [data-match-player]:focus-visible{outline:2px solid white;outline-offset:2px;border-radius:8px}
.event-icon,.chart .bar-events .event-icon{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:22px;height:22px;min-width:22px;padding:3px;margin:0;border-radius:50%;background:#f7faf8;color:#1b3440;box-shadow:0 1px 3px #0018;line-height:1}.event-icon svg,.chart .bar-events .event-icon svg{display:block;width:16px;height:16px;flex:none;stroke:currentColor}.event-goals,.pitch-events .event-goals,.chart .col .event-goals{color:#172e2a}.event-goal_assist,.pitch-events .event-goal_assist,.chart .col .event-goal_assist{color:#18578e}.event-clean_sheet_60,.pitch-events .event-clean_sheet_60,.chart .col .event-clean_sheet_60{color:#20775d}.event-red_card,.pitch-events .event-red_card,.chart .col .event-red_card{color:#d43448}.event-count{position:absolute;right:-5px;top:-5px;display:grid;place-items:center;min-width:14px;height:14px;padding:0 2px;border:1px solid #fff;background:#122942;color:#fff;border-radius:50%;font:700 9px 'DM Sans',sans-serif}.pitch-events,.card-events{gap:7px;min-height:24px}.pitch-events .event-icon{filter:none}
.chart{height:275px;gap:8px;align-items:flex-end;padding:18px 4px 6px}.chart .col{flex:0 0 46px;min-width:46px;max-width:46px;justify-content:flex-end}.chart .bar-area{height:180px}.chart .bar-area .bar-fill{width:29px;max-width:29px;background:linear-gradient(to bottom,var(--bar),var(--bar-fade));border-radius:4px 4px 0 0}.chart .col .bar-score{min-width:29px}.chart .col .bar-events{bottom:5px;gap:4px}.chart .bar-events .event-icon{width:19px;height:19px;min-width:19px;padding:2px}.chart .bar-events .event-icon svg{width:14px;height:14px}.chart .bar-events .event-count{font-size:8px;min-width:12px;height:12px;right:-4px;top:-4px}.form-sub{display:grid!important;place-items:center;width:19px;height:19px;margin:0!important;border-radius:50%;background:#e9fff4;color:#148559}.form-sub svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}

/* Match detail links and compact, readable form chart */
.match-profile-name{color:#f2f6ff;font:700 14px Manrope,'DM Sans',sans-serif;text-decoration:none}.match-profile-name:hover{text-decoration:underline;text-underline-offset:3px}.match-player-photo{width:max-content;margin:auto;cursor:pointer}.match-player-photo:focus-visible,.match-profile-name:focus-visible{outline:2px solid #a3d8ff;outline-offset:3px}.score-matchup{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin-top:7px;color:#b9cbe0;font-size:10px;line-height:1.3}.score-matchup .bd{width:17px;height:17px;object-fit:contain;border-radius:0}.score-matchup b{color:#e9f3ff;white-space:nowrap}
.chart{height:260px;padding:12px 4px 5px;gap:8px;align-items:flex-end}.chart .col{height:100%;min-width:48px;max-width:48px;flex:0 0 48px;justify-content:flex-end}.chart .bar-area{height:145px;flex:none}.chart .bar-area .bar-fill{width:28px;max-width:28px;background:linear-gradient(to top,var(--bar-fade),var(--bar));border-radius:4px 4px 0 0}.chart .col .bar-score{font-size:10px;line-height:14px}.chart .col .bar-events,.chart.dense .col .bar-events{position:static;transform:none;display:flex;flex-direction:row;flex-wrap:wrap;align-content:center;justify-content:center;gap:3px;width:100%;height:27px;min-height:27px;margin:2px 0 0}.chart .bar-events .event-icon{width:18px;height:18px;min-width:18px;padding:2px}.chart .bar-events .form-sub{width:18px;height:18px}.chart .col .chart-logo{height:24px;margin:2px 0 0}.chart .col .chart-date{height:17px}.chart .event-count{color:#fff}

.official-action{width:16px;height:16px;object-fit:contain;display:block}.official-action + .event-fallback{display:none}.event-icon .event-fallback{width:16px;height:16px}.form-chart-v2{display:flex;align-items:flex-end;gap:8px;overflow-x:auto;min-width:0;height:250px;padding:24px 4px 8px;scrollbar-width:thin;scrollbar-color:#5c7894 transparent}.form-item{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:0 0 48px;min-width:48px;height:100%;padding:0;border:0;background:transparent;color:#d5e3f1;cursor:pointer}.form-item:focus-visible{outline:2px solid #9dd9ff;outline-offset:-2px;border-radius:5px}.form-plot{position:relative;display:flex;align-items:flex-end;justify-content:center;width:100%;height:145px;flex:none;border-bottom:1px solid #425675}.form-column{position:relative;display:block;width:28px;min-height:1px;background:linear-gradient(to bottom,var(--form-color),transparent);border-radius:4px 4px 0 0}.form-label{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);min-width:28px;padding:3px;border-radius:4px 4px 0 0;text-align:center;font-size:10px;font-weight:800;line-height:13px;white-space:nowrap}.form-actions{height:28px;min-height:28px;display:flex;align-items:center;justify-content:center;gap:3px}.form-opponent{height:25px;display:flex;align-items:center;justify-content:center}.form-opponent .bd{width:20px;height:20px;border-radius:0}.form-date{height:17px;color:#adc2d9;font-size:9px;white-space:nowrap}.form-chart-v2 .event-icon{width:18px;height:18px;min-width:18px;padding:2px}.form-chart-v2 .event-icon img,.form-chart-v2 .event-icon svg{width:14px;height:14px}.price-chart{display:block;height:auto;min-height:0;overflow:visible;padding:0}.price-summary{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding:4px 0 14px}.price-summary span,.price-summary small{font-size:11px;color:#b5c9da}.price-summary b{font:800 22px Manrope,sans-serif;color:#efffff}.price-svg-scroll{overflow-x:auto}.price-line{display:block;width:100%;min-width:540px;height:auto}.price-recent{display:flex;gap:8px;overflow:auto;padding-top:8px}.price-recent span{min-width:90px;padding:8px 10px;background:#1b2c45;border-radius:6px}.price-recent small,.price-recent b{display:block;white-space:nowrap}.price-recent small{font-size:10px;color:#b4c5da}.price-recent b{font-size:12px;color:#eff8ff;margin-top:3px}

/* Action assets must not inherit player portrait dimensions. */
.pl .pitch-events .official-action,.pl .pitch-events .event-fallback{width:14px;height:14px;max-width:14px;max-height:14px;margin:0;padding:0;object-fit:contain;background:transparent;border-radius:0}.pl .pitch-events .event-icon{width:19px;height:19px;min-width:19px;padding:2px;line-height:1}.pl .pitch-events{gap:5px;min-height:20px}

/* Player profile: midnight blue dashboard */
.player-page{--pp-border:#314c91;--pp-panel:#101b40;color:#f2f6ff}.player-page .hero{display:grid;grid-template-columns:minmax(220px,29%) 1fr;min-height:270px;background:#10276c;border:1px solid #2d50a9;border-radius:14px;overflow:hidden;margin-bottom:16px}.player-page .hv{position:relative;min-height:270px;background:linear-gradient(140deg,#147eff,#1b41db 66%,#12317f);overflow:hidden}.player-page .hv img{width:100%;height:100%;max-height:320px;object-fit:contain;object-position:center bottom}.player-page .hi{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:26px 30px;background:linear-gradient(120deg,#101d50,#102867 74%,#1745ae)}.player-page .hi h1{font:800 clamp(26px,3.4vw,44px)/1.05 Manrope,'DM Sans',sans-serif;letter-spacing:-.035em;margin:0;color:#fff}.player-page .meta{margin:15px 0 13px;gap:7px 14px}.player-page .chip{background:none;border-radius:0;padding:0;font-size:12px;font-weight:700;color:#e6efff}.player-page .chip img{width:23px;height:23px;object-fit:contain}.player-page .role{display:flex;flex-wrap:wrap;gap:8px;margin:0}.player-page .position-chip,.player-page .rl{display:inline-block;padding:7px 13px;border-radius:9px;background:#1d4da7;color:#e0f5ff;font:700 11px Manrope,sans-serif}.player-page .rl{background:#223975;color:#b8c8ef}.player-page .tiles{gap:10px;margin-top:17px}.player-page .tile{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:86px;min-height:67px;border-radius:12px;padding:8px;color:#fff}.player-page .tile.s2{color:#252000}.player-page .tile strong{font:800 23px/1.1 Manrope,sans-serif}.player-page .tile small{margin:3px 0 0;color:inherit;font:700 11px Manrope,sans-serif}.player-page .stats{display:grid;grid-template-columns:repeat(6,minmax(140px,1fr));gap:8px;overflow-x:auto;padding-bottom:2px}.player-page .stat{min-width:0;background:#111d40;border:1px solid var(--pp-border);border-radius:11px;box-shadow:none;padding:12px;gap:10px}.player-page .stat b{font:800 18px Manrope,sans-serif}.player-page .stat small{font-size:10px;line-height:1.2;color:#bdcdec}.player-page .ic{width:33px;height:33px;border-radius:50%}.player-page .panel{background:var(--pp-panel);border:1px solid var(--pp-border);border-radius:13px;box-shadow:none}.player-page .panel .ph{gap:10px}.player-page .panel .ph b{font:800 16px Manrope,sans-serif}.player-page .panel .ph small{color:#b1c3e2;font-size:11px}.player-page .ch{padding:16px}.player-page .form-controls,.player-page .market-controls{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin-left:auto}.player-page select{background:#15254b;border:1px solid #38578f;border-radius:8px;padding:6px 8px;font-size:11px}.player-page .form-chart-v2{height:270px}.player-page .form-item{flex-basis:55px;min-width:55px}.player-page .form-result{height:18px;color:#e8f3ff;font:700 11px Manrope,sans-serif}.player-page .form-outcome{min-width:25px;height:17px;padding:2px 7px;border-radius:5px;background:#33456a;color:#dbe9fc;font:700 10px Manrope,sans-serif}.player-page .outcome-W{background:#22bc80;color:#05271c}.player-page .outcome-D{background:#41699c;color:#fff}.player-page .outcome-L{background:#714b63;color:#fff}.player-page .form-date{height:16px;margin-top:3px}.player-page .player-lower{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start}.player-page .player-lower .panel{margin:0;min-width:0}.player-page .price-panel .ph{flex-wrap:wrap}.player-page .price-line{min-width:420px}.player-page .price-summary{padding-top:8px}.player-page .price-recent span{background:#1b2c53}.player-page .matches-panel .sc{max-height:430px}.player-page .matches-panel th,.player-page .matches-panel td{padding:9px 8px;white-space:nowrap}.player-page .matches-panel .mc{gap:5px}.player-page .matches-panel .mc b{min-width:38px}.player-page .matches-panel .bd{width:19px;height:19px}.player-page .foot{margin-top:4px}.player-page .form-item:hover .form-column{filter:brightness(1.12)}
@media(max-width:900px){.player-page .stats{grid-template-columns:repeat(3,minmax(140px,1fr))}.player-page .player-lower{grid-template-columns:1fr}}
@media(max-width:600px){.player-page .hero{grid-template-columns:1fr}.player-page .hv{min-height:210px;max-height:240px}.player-page .hv img{max-height:240px}.player-page .hi{padding:22px}.player-page .stats{grid-template-columns:repeat(2,minmax(0,1fr))}.player-page .stat{padding:10px}.player-page .form-controls{width:100%;margin-left:0}.player-page .ch .ph{flex-wrap:wrap}.player-page .tile{min-width:70px}.player-page .tiles{gap:7px}}

/* A quieter finish and solid performance bars. */
.player-page .form-column{background:var(--form-color);border-radius:5px 5px 0 0}.player-page .form-plot{border-color:#35466a}.player-page .form-label{border-radius:5px 5px 0 0}.player-page .player-lower .panel{background:#111d3c}.player-page .price-recent span{background:#172748}.player-page .stats .stat{background:#111d3d}.player-page .price-svg-scroll{border-radius:8px}

/* Player dashboard */
.player-page .player-layout{display:grid;grid-template-columns:minmax(250px,30%) minmax(0,1fr);gap:14px;align-items:start}.player-page .player-side,.player-page .player-main{min-width:0}.player-page .hero{grid-template-columns:1fr;background:#171e37;border-color:#293a61;margin:0}.player-page .hv{min-height:265px;height:300px;background:#0c1529}.player-page .hv img{max-height:300px;object-fit:contain}.player-page .hi{padding:20px;background:#171e37}.player-page .hi h1{font-size:clamp(23px,2.4vw,31px)}.player-page .meta{gap:8px}.player-page .chip{padding:7px 9px;background:#10192d;border-radius:7px}.player-page .tiles{gap:6px}.player-page .tile{min-width:60px;min-height:54px;border-radius:8px}.player-page .tile strong{font-size:17px}.player-page .form-chart-v2{height:270px;cursor:grab;user-select:none;overscroll-behavior-x:contain}.player-page .form-chart-v2.dragging{cursor:grabbing}.player-page .form-item{flex-basis:58px;min-width:58px}.player-page .form-controls{gap:6px}.player-page .player-lower{grid-template-columns:minmax(0,1.35fr) minmax(200px,.85fr);margin-bottom:14px}.player-page .player-stat-panel .ph{padding:16px;border-bottom:1px solid #304167}.player-page .player-stat-panel .stats{display:flex;flex-direction:column;gap:0;padding:7px 16px;margin:0;overflow:visible}.player-page .player-stat-panel .stat{display:flex;align-items:center;padding:9px 0;background:transparent;border:0;border-radius:0;box-shadow:none}.player-page .player-stat-panel .stat:hover{transform:none}.player-page .player-stat-panel .stat .ic{width:23px;height:23px;border-radius:6px}.player-page .player-stat-panel .stat .ic svg{width:16px;height:16px}.player-page .player-stat-panel .stat>div:last-child{display:flex;align-items:center;justify-content:space-between;gap:10px;flex:1;min-width:0}.player-page .player-stat-panel .stat small{font-size:11px;color:#d2dff0}.player-page .player-stat-panel .stat b{font-size:13px;white-space:nowrap}.player-page .matches-panel{margin-top:0}.player-page .form-actions{overflow:visible}.player-page .form-item .event-icon{flex-shrink:0}
@media(max-width:1000px){.player-page .player-lower{grid-template-columns:1fr}.player-page .player-stat-panel .stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 16px}}
@media(max-width:700px){.player-page .player-layout{grid-template-columns:1fr}.player-page .hero{grid-template-columns:minmax(130px,40%) 1fr}.player-page .hv{height:100%;min-height:190px;max-height:none}.player-page .hi{padding:16px}.player-page .hi h1{font-size:22px}.player-page .tiles{flex-wrap:wrap}.player-page .form-controls{width:100%;margin:0}.player-page .player-stat-panel .stats{grid-template-columns:1fr}}

/* Player portrait, sticky profile and chart interaction */
@media(min-width:701px){.player-page .player-side{position:sticky;top:85px;align-self:start}.player-page .hero{overflow:visible}.player-page .hv{overflow:visible;border-radius:13px 13px 0 0}.player-page .hv img{height:calc(100% + 32px);max-height:none;transform:translateY(12px);transform-origin:bottom center}.player-page .hi{border-radius:0 0 13px 13px}.player-page .player-lower{align-items:stretch}.player-page .player-lower .panel{height:100%}}
.insight-tip{position:fixed;z-index:200;max-width:min(300px,calc(100vw - 16px));padding:10px 12px;border:1px solid #486596;border-radius:9px;background:#172744;color:#f4f8ff;box-shadow:0 8px 24px #02071788;pointer-events:none;font-size:11px;animation:tip-appear .15s ease-out}.insight-tip[hidden]{display:none}.insight-tip strong,.insight-tip small{display:block}.insight-tip strong{font:800 15px Manrope,sans-serif}.insight-tip small{color:#c4d5e7;margin-top:5px}.tip-match{display:flex;align-items:center;gap:5px;margin-top:6px}.tip-match .bd{width:20px;height:20px;object-fit:contain;border-radius:0}.tip-actions{display:flex;gap:6px;margin-top:7px}.price-line{cursor:crosshair}.player-page .form-column{transform-origin:bottom;animation:form-rise .4s cubic-bezier(.2,.7,.2,1) both}@keyframes form-rise{from{transform:scaleY(.12);opacity:.5}to{transform:scaleY(1);opacity:1}}@keyframes tip-appear{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){.player-page .form-column,.insight-tip{animation:none}}

/* Keep the chart compact and the score separate from the bar. */
@media(min-width:701px){.player-page .player-lower{align-items:start}.player-page .player-lower .panel{height:auto}}
.player-page .form-label,.player-page .form-label.s0,.player-page .form-label.s1,.player-page .form-label.s2,.player-page .form-label.s3,.player-page .form-label.s4,.player-page .form-label.sx{bottom:calc(100% + 3px);padding:0;background:transparent;color:#edf5ff;font-size:10px;line-height:13px;border-radius:0}.price-line{cursor:default}.price-line circle[data-price-i]{cursor:pointer}.price-line circle[data-price-i]:focus-visible{outline:none;stroke:#fff;stroke-width:3}

/* Compact search and team pages */
.sug{max-height:min(430px,75vh);overflow:auto}.sug button{display:flex;gap:10px;padding:7px 9px;min-height:42px}.sug button .search-result-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.sug button small{font-size:10px;white-space:nowrap}.search-avatar{position:relative;flex:0 0 30px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;overflow:hidden;background:#253b5b;color:#d8e8f8;font-weight:800;font-size:12px}.sug .search-avatar img{position:absolute;inset:0;width:30px;height:30px;margin:0;object-fit:cover;background:#253b5b}.search-avatar.team img{object-fit:contain;border-radius:0;background:#15243d}.team-link{text-decoration:none;transition:background-color .2s}.team-link:hover{background:#294c7b!important}.team-link:focus-visible,.team-row:focus-visible{outline:2px solid #83cfff;outline-offset:2px}.team-page{max-width:1020px;margin:0 auto}.team-hero{display:flex;align-items:center;gap:22px;padding:28px;background:linear-gradient(115deg,#162950,#173e78);border:1px solid #355580;border-radius:14px;margin-bottom:16px}.team-crest{width:94px;height:94px;flex:none;display:grid;place-items:center}.team-crest img{width:100%;height:100%;object-fit:contain}.team-kind{font-size:10px;letter-spacing:.08em;font-weight:700;color:#a7c6ed}.team-hero h1{font-size:clamp(24px,3.2vw,38px);margin:5px 0}.team-hero p{margin:0;color:#bdcfe4;font-size:12px}.team-count{margin-left:auto;font:800 24px Manrope,sans-serif;white-space:nowrap}.team-count small{display:block;font-size:9px;color:#b0c7df}.team-roster .ph{padding:16px 20px}.team-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.team-row{display:flex;align-items:center;gap:12px;min-width:0;padding:12px 18px;border-top:1px solid #263d5b;color:#edf5ff;text-decoration:none;transition:background-color .15s}.team-row:hover{background:#1c3355}.team-player-photo{width:42px;height:42px;flex:none;border-radius:50%;background:#273f60;overflow:hidden}.team-player-photo img{width:100%;height:100%;object-fit:cover}.team-row strong{font-size:12px;overflow-wrap:anywhere}.team-player-club{display:flex;align-items:center;gap:6px;margin-left:auto;font-size:10px;color:#b9cadf;text-align:right}.team-player-club img{width:20px;height:20px;object-fit:contain}.team-chevron{margin-left:auto;color:#8fadd1;font-size:20px}.team-player-club+.team-chevron{margin-left:2px}.team-more{padding:12px 18px;display:flex;align-items:center;gap:10px}.team-more:empty{display:none}
@media(max-width:650px){.team-hero{padding:18px;gap:13px}.team-crest{width:65px;height:65px}.team-count{font-size:18px}.team-rows{grid-template-columns:1fr}.sug button{min-height:40px}}

/* Header and player dashboard */
header{height:72px;background:#11151d;border-bottom:1px solid #303847;display:grid;grid-template-columns:auto auto minmax(170px,480px) 1fr auto;column-gap:20px;padding:0 max(3%,20px)}header .logo{grid-column:1;white-space:nowrap}header .main-nav{grid-column:2;display:flex;gap:3px;margin:0}header .sw{grid-column:3;width:100%;max-width:none;margin:0}header .profile-link{grid-column:5;justify-self:end;margin:0;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;padding:0;background:#252f3e;color:#d4e4f5}header .profile-link .profile-name{display:none}header .profile-link svg{width:21px;height:21px}header .profile-link .avatar-photo{width:42px;height:42px;object-fit:cover;border-radius:50%;margin:0}header .nav-icon{display:grid;place-items:center;width:43px;height:43px;border-radius:10px;color:#9fb1c7;transition:background-color .18s,color .18s,transform .18s}header .nav-icon svg{width:22px;height:22px;display:block}header .nav-icon:hover{color:#f0f7ff;background:#293445;transform:translateY(-1px)}header .nav-icon:focus-visible,header .profile-link:focus-visible{outline:2px solid #82c9ff;outline-offset:3px}header .sw input{background:#202c3b;border:1px solid #344255;color:#f0f6fd;border-radius:11px}header .sw input:focus{outline:2px solid #568bc7;outline-offset:1px}
.player-page .player-layout{display:block}.player-page .player-side{position:static}.player-page .hero{display:grid;grid-template-columns:210px minmax(230px,1fr) minmax(300px,1fr);align-items:stretch;min-height:240px;margin:0 0 16px;overflow:hidden;background:#141e31;border:1px solid #2c405c}.player-page .hv{height:100%;min-height:240px;max-height:none;overflow:hidden;background:#111b2a;border-radius:0}.player-page .hv img{width:100%;height:100%;max-height:none;transform:none;object-fit:contain;object-position:center bottom}.player-page .hi{padding:22px 20px;background:transparent;justify-content:center;min-width:0}.player-page .hi h1{font-size:clamp(23px,2.5vw,34px)}.player-page .meta{gap:7px}.player-page .role{gap:6px}.playing-odds{display:inline-flex;align-items:center;padding:7px 10px;background:#173b46;color:#a9efdc;border:1px solid #286858;border-radius:8px;font:700 11px Manrope,sans-serif}.player-page .tiles{margin-top:15px}.player-page .player-stat-panel{margin:0;border:0;border-left:1px solid #2c405c;border-radius:0;background:transparent}.player-page .player-stat-panel .ph{padding:17px 16px 8px;border:0;flex-wrap:wrap}.player-page .player-stat-panel .ph b{font-size:13px}.player-page .player-stat-panel .stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;padding:0 16px 12px}.player-page .player-stat-panel .stat{gap:7px;padding:6px 0;min-width:0}.player-page .player-stat-panel .stat>div:last-child{gap:4px}.player-page .player-stat-panel .stat small{font-size:10px}.player-page .player-stat-panel .stat b{font-size:12px}.player-page .player-stat-panel .stat .event-icon{width:23px;height:23px;min-width:23px}.player-page .single-price{display:block}.player-page .single-price .price-panel{width:100%;height:auto}.player-page .matches-panel{margin-top:14px}.player-compact{position:fixed;z-index:25;top:72px;left:50%;width:min(1100px,94vw);transform:translate(-50%,-120%);opacity:0;pointer-events:none;display:flex;align-items:center;gap:16px;padding:8px 14px;background:#171f2e;border:1px solid #37475d;border-radius:0 0 12px 12px;box-shadow:0 10px 25px #0005;transition:transform .24s ease-out,opacity .2s ease-out}.player-compact.visible{transform:translate(-50%,0);opacity:1;pointer-events:auto}.compact-person{display:flex;align-items:center;gap:9px;min-width:0}.compact-photo{width:38px;height:38px;object-fit:cover;border-radius:50%;background:#30445e}.compact-person span{display:flex;flex-direction:column;min-width:0}.compact-person b{font:700 12px Manrope,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.compact-person small{font-size:10px;color:#b8c9da}.compact-averages{display:flex;gap:10px;margin-left:auto}.compact-averages>span{display:flex;align-items:center;gap:4px;font-size:10px;color:#bbccdc}.compact-score{display:grid;place-items:center;min-width:32px;border-radius:6px;padding:4px 5px;font-size:10px}.compact-odds{font-size:11px;white-space:nowrap;color:#a9efdc}
@media(max-width:1050px){.player-page .hero{grid-template-columns:180px minmax(200px,1fr)}.player-page .player-stat-panel{grid-column:1/-1;border-left:0;border-top:1px solid #2c405c}.player-page .player-stat-panel .stats{grid-template-columns:repeat(3,minmax(0,1fr))}header{grid-template-columns:auto auto minmax(130px,1fr) auto;column-gap:10px}header .profile-link{grid-column:4}}
@media(max-width:650px){header{height:auto;min-height:64px;grid-template-columns:auto 1fr auto;gap:6px 10px;padding:8px 12px}header .logo{grid-column:1}header .logo span{display:none}header .main-nav{grid-column:2;justify-content:center}header .sw{grid-column:1/-1;grid-row:2}header .profile-link{grid-column:3;grid-row:1;width:38px;height:38px}header .profile-link .avatar-photo{width:38px;height:38px}.player-page .hero{grid-template-columns:120px minmax(0,1fr)}.player-page .hv{min-height:200px}.player-page .hi{padding:16px 12px}.player-page .hi h1{font-size:21px}.player-page .tile{min-width:48px;min-height:46px;padding:4px}.player-page .tile strong{font-size:14px}.player-page .player-stat-panel .stats{grid-template-columns:repeat(2,minmax(0,1fr))}.player-compact{top:110px;gap:8px;width:96vw}.compact-person b{max-width:105px}.compact-averages{gap:4px}.compact-averages>span{gap:2px}.compact-odds{font-size:10px}}
@media(prefers-reduced-motion:reduce){.player-compact,header .nav-icon{transition:none}}

/* Navigation */
header{height:76px;display:grid;grid-template-columns:minmax(190px,1fr) minmax(200px,410px) minmax(245px,1fr);gap:16px;align-items:center;background:#10141b;border-bottom:1px solid #293343;padding:0 3%;box-shadow:0 6px 20px #05091255}.brand-zone{display:flex;align-items:center;gap:8px;min-width:0}.brand-zone .logo{display:flex;align-items:center;gap:7px;padding:8px 10px;background:#1c2838;border:1px solid #344459;border-radius:10px;box-shadow:0 4px 12px #0004}.brand-zone .logo-icon{width:25px;height:25px}.sport-pill{padding:8px 10px;border-radius:20px;background:#202c3a;color:#cddced;font:700 10px Manrope,sans-serif;white-space:nowrap}.sw{grid-column:auto!important;max-width:none!important;width:100%;box-shadow:0 5px 14px #0004;border-radius:11px}.header-actions{display:flex;align-items:center;justify-content:flex-end;gap:10px}.profile-wrap{position:relative}.header-actions .profile-link{position:relative;display:grid;place-items:center;margin:0;width:40px;height:40px;border-radius:50%;background:#263447}.header-actions .profile-link .profile-name{display:none}.header-actions .profile-link .avatar-photo{position:absolute;inset:0;width:40px;height:40px;object-fit:cover;border-radius:50%;margin:0}.header-actions .main-nav{display:flex;gap:2px;margin:0}.header-actions .nav-icon{position:relative;width:40px;height:43px;display:grid;place-items:center;color:#aebdd0}.header-actions .nav-icon svg{width:21px;height:21px}.header-actions .nav-icon.active{color:#80c7ff}.header-actions .nav-icon.active:after{content:'';position:absolute;bottom:-9px;width:22px;height:2px;background:#66b8ff;border-radius:2px}.account-menu{position:absolute;top:50px;right:0;min-width:185px;padding:6px;background:#182438;border:1px solid #3a4e68;border-radius:10px;box-shadow:0 12px 24px #0008;z-index:60}.account-menu[hidden]{display:none}.account-menu a,.account-menu button,.account-menu .menu-note{display:block;width:100%;text-align:left;border:0;background:none;padding:10px;color:#e7f0fa;font-size:12px;text-decoration:none}.account-menu a:hover,.account-menu button:hover{background:#273b57;border-radius:6px}.account-menu .menu-note{color:#a6b9d0}.player-page .hero{overflow:visible}.player-page .hv{overflow:visible}.player-page .hv img{height:calc(100% + 20px);transform:translateY(-10px);object-fit:contain}.player-compact{width:min(1250px,96vw);top:76px;padding:11px 16px;gap:12px}.compact-club,.compact-next,.compact-stats{font-size:10px;color:#c7d8e9;white-space:nowrap}.compact-club img{width:18px;height:18px;object-fit:contain;vertical-align:middle;margin-right:4px}.compact-next{max-width:190px;overflow:hidden;text-overflow:ellipsis}.compact-person b{max-width:140px}.upcoming-panel .ph{padding:15px 18px}.upcoming-list{display:flex;gap:8px;overflow-x:auto;padding:14px}.upcoming-match{min-width:205px;display:flex;flex-direction:column;gap:7px;padding:12px;border:1px solid #304866;border-radius:9px;background:#172942}.upcoming-match time{font-size:10px;color:#b6cce2}.upcoming-match span{display:flex;align-items:center;gap:6px;font-size:11px}.upcoming-match .bd{width:20px;height:20px;object-fit:contain}.upcoming-match small{color:#8ea9c5}.home-page,.builder-page{max-width:1100px;margin:auto}.home-hero{padding:58px 42px;background:linear-gradient(120deg,#172638,#1c3454);border:1px solid #364b66;border-radius:16px}.home-kicker{font-size:10px;letter-spacing:.12em;color:#93cafa;font-weight:800}.home-hero h1{font:800 clamp(30px,4vw,48px) Manrope,sans-serif;letter-spacing:-.035em;margin:12px 0}.home-hero p{max-width:530px;color:#c4d4e4;line-height:1.6}.home-actions{display:flex;gap:10px;margin-top:24px}.home-actions a{padding:11px 15px;border-radius:8px;text-decoration:none;font-weight:700;font-size:12px}.home-primary{background:#72bfff;color:#0b243b}.home-secondary{background:#2b3d53;color:#edf5ff}.home-features{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}.home-features article{padding:22px;border:1px solid #30445e;border-radius:12px;background:#142136}.home-features article>span{font-size:11px;color:#84bfff}.home-features h2{font-size:16px;margin:12px 0 7px}.home-features p{font-size:12px;color:#bacde0;line-height:1.5}.builder-slots{display:grid;grid-template-columns:repeat(5,1fr);gap:9px}.builder-slot,.builder-card{min-width:0;border:1px solid #334d6b;background:#15263e;border-radius:10px;padding:10px;color:#eaf4ff}.builder-slot{min-height:165px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}.builder-slot img{width:100%;height:135px;object-fit:contain}.builder-slot span{font-size:28px;color:#a4c9ec}.builder-slot small{font-size:10px}.builder-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:9px;margin:10px 0 18px}.builder-card img{width:100%;height:145px;object-fit:contain}.builder-card span{display:block;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media(max-width:1050px){header{grid-template-columns:minmax(170px,1fr) minmax(180px,1.4fr) auto}.compact-next,.compact-stats{display:none}}@media(max-width:650px){header{height:auto;min-height:76px;grid-template-columns:1fr auto;gap:8px;padding:8px 12px}.brand-zone{grid-column:1}.header-actions{grid-column:2;grid-row:1;gap:5px}.header-actions .nav-icon{width:32px;height:36px}.header-actions .nav-icon svg{width:19px;height:19px}.header-actions .nav-icon.active:after{bottom:-5px}.header-actions .profile-link{width:34px;height:34px}.header-actions .profile-link .avatar-photo{width:34px;height:34px}.brand-zone .logo span{display:none}.brand-zone .logo{padding:6px}.sport-pill{font-size:9px;padding:7px}.sw{grid-column:1/-1!important;grid-row:2}.player-compact{top:110px;overflow-x:auto;gap:9px}.compact-club{display:none}.home-hero{padding:32px 22px}.home-features{grid-template-columns:1fr}.builder-slots{overflow-x:auto;grid-template-columns:repeat(5,120px)}.builder-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.builder-card img{height:110px}}
/* Optional light appearance */
html[data-theme="light"] body{background:#edf3f9;color:#17283e}html[data-theme="light"] main{color:#17283e}html[data-theme="light"] .panel,html[data-theme="light"] .team-roster,html[data-theme="light"] .home-features article{background:#fff;color:#17283e;border-color:#c8d8e8}html[data-theme="light"] .player-page .panel{background:#fff;color:#17283e;border-color:#c8d8e8}html[data-theme="light"] .player-page .hero,html[data-theme="light"] .player-page .hi{background:#e4edf7;color:#17283e}html[data-theme="light"] .player-page .hi h1,html[data-theme="light"] .player-page .panel .ph b,html[data-theme="light"] .stat b,html[data-theme="light"] td,html[data-theme="light"] .team-row{color:#17283e}html[data-theme="light"] .player-page .player-stat-panel{background:#eaf1f9}html[data-theme="light"] .player-page .player-stat-panel .stat small,html[data-theme="light"] .hint,html[data-theme="light"] .player-page .panel .ph small{color:#526c86}html[data-theme="light"] .team-row:hover{background:#edf4fc}html[data-theme="light"] .upcoming-match{background:#edf4fa;border-color:#cadbea;color:#17283e}html[data-theme="light"] .upcoming-match time,html[data-theme="light"] .upcoming-match small{color:#536c84}html[data-theme="light"] .form-date,html[data-theme="light"] .form-result{color:#344c66}html[data-theme="light"] .form-label{color:#17283e!important}html[data-theme="light"] .player-page .chip{background:#d2e2f4;color:#163453}html[data-theme="light"] .home-features p{color:#526c86}html[data-theme="light"] .builder-slot,html[data-theme="light"] .builder-card{background:#fff;border-color:#c8d8e8;color:#17283e}

.brand-zone .logo>span{display:none}.player-compact{overflow-x:auto;scrollbar-width:thin}.compact-person,.compact-club,.compact-next,.compact-stats,.compact-averages,.compact-odds{flex-shrink:0}@media(max-width:1050px){.compact-next,.compact-stats{display:inline-flex}}@media(max-width:650px){.compact-club{display:inline-flex;align-items:center}}

html[data-theme="light"] .price-summary b{color:#17283e}html[data-theme="light"] .price-summary span,html[data-theme="light"] .price-summary small,html[data-theme="light"] .player-page .foot,html[data-theme="light"] .player-page .form-date{color:#526b84}html[data-theme="light"] .price-line text{fill:#526b84}html[data-theme="light"] .price-line line{stroke:#c9d8e8}html[data-theme="light"] .matches-panel th{color:#526b84}html[data-theme="light"] .matches-panel td{border-color:#d6e2ee}

.sport-pill{display:grid;place-items:center;width:38px;height:38px;padding:7px}.sport-pill img{display:block;width:24px;height:24px;object-fit:contain}.stat-art{display:inline-grid;place-items:center;flex:none;width:28px;height:28px;border-radius:8px;background:#203652}.stat-art svg{display:block;width:23px;height:23px}.player-page .player-stat-panel .stat .stat-art{width:27px;height:27px}.matches-panel th .stat-art{width:23px;height:23px;background:transparent}.matches-panel th .stat-art svg{width:20px;height:20px}.compact-stats{display:inline-flex;align-items:center;gap:3px}.compact-stats .stat-art{width:22px;height:22px;background:transparent}.compact-stats .stat-art svg{width:17px;height:17px}.future-item{opacity:.9}.future-item .form-plot{align-items:flex-end}.future-placeholder{padding:5px 3px;border-radius:5px;background:#293d59;color:#c6d9ee;font:700 8px Manrope,sans-serif}.future-teams{height:25px;display:flex;align-items:center;justify-content:center;gap:2px}.future-teams .bd{width:18px;height:18px;object-fit:contain;border-radius:0}.future-kickoff{font-size:9px;color:#9fc3e6}.future-time{font-size:11px;color:#a9c6e4}.future-row .mc{cursor:default}html[data-theme="light"] .stat-art{background:#dce9f5}html[data-theme="light"] .future-time{color:#3d6286}html[data-theme="light"] .future-placeholder{background:#dceaf8;color:#355d82}

.sport-fallback{width:22px;height:22px;color:#dceafa}
/* SorareDB: shared presentation tokens and component treatment. */
:root{--bg:#0c111b;--card:#141d2c;--line:#2a374b;--ink:#f2f5fa;--mute:#a8b5c8;--g:#141d2c;--si-accent:#4b9bff;--si-radius:16px;--si-header:80px;color-scheme:dark}
body{background:var(--bg);color:var(--ink);font-family:Manrope,sans-serif;font-size:14px;line-height:1.5;font-variant-numeric:tabular-nums}
::selection{background:#285f9d;color:white}*{scrollbar-color:#40516c transparent;scrollbar-width:thin}a,button,input,select{ -webkit-tap-highlight-color:transparent}button,a,input,select{transition:background-color 160ms,color 160ms,border-color 160ms}button:focus-visible,a:focus-visible,select:focus-visible{outline:2px solid var(--si-accent);outline-offset:4px}input{caret-color:var(--si-accent)}button:disabled{opacity:.5;cursor:not-allowed}
header{height:var(--si-header);grid-template-columns:minmax(100px,1fr) minmax(260px,480px) minmax(230px,1fr);padding:0 32px;gap:24px;background:#0f1622;border-bottom:1px solid #253145;box-shadow:none}
.brand-zone .logo{background:#1c293c;border:0;border-radius:12px;padding:12px;box-shadow:0 4px 12px #0003}.brand-zone .logo-icon{width:28px;height:28px}.sport-pill{background:transparent;color:var(--mute)}header .sw{box-shadow:0 4px 14px #0002;border-radius:12px}header .sw input{height:44px;background:#182335;border:1px solid #29384e;border-radius:12px;font-size:12px;padding-left:40px}header .sw input::placeholder{color:var(--mute)}.header-actions{gap:20px}.header-actions .main-nav{gap:6px}.header-actions .nav-icon{width:42px;height:44px;border-radius:10px}.header-actions .nav-icon svg{width:22px;height:22px}.header-actions .nav-icon.active{background:#1a2d46;color:#88bfff}.header-actions .nav-icon.active:after{bottom:-11px;background:var(--si-accent);width:24px}.header-actions .profile-link{width:40px;height:40px;outline:2px solid #354a68;outline-offset:3px}.account-menu,.sug{background:var(--card);border-color:var(--line);border-radius:12px;box-shadow:0 12px 28px #0005}.sug button{padding:12px;min-height:52px}
main{max-width:1440px;margin:0 auto;padding:40px 32px 72px}.panel,.player-page .panel{background:var(--card);border:1px solid var(--line);border-radius:var(--si-radius);box-shadow:none}.ph,.player-page .panel .ph{padding:20px 24px;border-color:var(--line)}.ph b,.player-page .panel .ph b{font-size:16px;font-weight:700;letter-spacing:-.02em}.hint,.ph small{color:var(--mute)}
.player-page .hero{grid-template-columns:220px minmax(240px,1fr) minmax(340px,1.1fr);min-height:290px;margin:24px 0 28px;background:var(--card);border:1px solid var(--line);border-radius:var(--si-radius);overflow:visible}
.player-page .hv{position:relative;height:290px;min-height:290px;background:transparent;overflow:visible}.player-page .hv img{position:absolute;bottom:0;left:0;width:100%;height:calc(100% + 18px);transform:none;object-fit:contain;object-position:bottom}.player-page .hi{padding:28px 24px;justify-content:center;background:transparent}.player-page .hi h1{font-size:clamp(25px,2.5vw,36px);line-height:1.14;letter-spacing:-.035em;margin-bottom:16px}.player-page .meta{gap:8px;color:var(--mute)}.player-page .meta .chip{background:transparent;padding:4px 0;margin-right:8px;font-size:11px}.player-page .role{margin-top:12px;gap:8px}.player-page .tiles{gap:8px;margin-top:20px}.player-page .tile{min-width:62px;min-height:54px;border-radius:10px;padding:7px 12px}.player-page .tile strong{font-size:21px;line-height:1.2}.playing-odds{background:#17362e;color:#b1efce;border:0;font-size:11px}
.player-page .player-stat-panel{background:transparent;border:0;border-left:1px solid var(--line);border-radius:0;align-self:stretch;padding:12px 8px}.player-page .player-stat-panel .ph{padding:14px 16px}.player-page .player-stat-panel .stats{gap:0 20px;padding:0 16px 12px}.player-page .player-stat-panel .stat{padding:10px 0;gap:9px}.player-page .player-stat-panel .stat small{color:var(--mute);font-size:11px;line-height:1.4}.player-page .player-stat-panel .stat b{font-size:15px;font-weight:700}.stat-art{background:#1c293c;border-radius:8px}.player-page .player-stat-panel .stat .stat-art{width:28px;height:28px}.stat-art svg{width:20px;height:20px}
.player-page .form-chart-v2{height:290px;padding:30px 16px 16px;gap:12px}.player-page .form-item{flex-basis:52px;min-width:52px}.player-page .form-plot{height:160px;border-color:#33415a}.player-page .form-column{width:32px;border-radius:6px 6px 0 0;background:var(--form-color);animation:none}.player-page .form-label{font-size:11px;font-weight:700;bottom:calc(100% + 7px)}.player-page .form-date{color:var(--mute);font-size:10px}.player-page .form-actions{min-height:22px}.player-page .form-controls{gap:8px}.insight-tip{background:#1c293c;border:1px solid #415574;border-radius:10px;box-shadow:0 8px 24px #0005}.price-line{display:block;width:100%;max-height:240px}.price-panel{overflow:hidden}.price-summary{padding:16px 24px}.player-page .single-price{margin-top:24px}.player-page .matches-panel{margin-top:24px}.matches-panel td,.matches-panel th{padding:14px 16px;border-color:var(--line)}.matches-panel th{color:var(--mute);font-size:11px;font-weight:600}.player-compact{top:var(--si-header);background:#182335;border-color:#34445c;padding:14px 20px;border-radius:0 0 14px 14px;box-shadow:0 10px 24px #0004}.compact-person b{font-size:13px}.compact-photo{width:42px;height:42px}
.home-hero{background:var(--card);border-color:var(--line);padding:56px;box-shadow:none}.home-kicker,.team-kind{display:none}.home-hero h1{max-width:700px;line-height:1.12}.home-features article{background:transparent;border-color:var(--line)}.home-primary{background:var(--si-accent);color:#081425}.team-hero{background:var(--card);border-color:var(--line)}
html[data-theme="light"]{--bg:#edf2f8;--card:#fff;--line:#c7d3e2;--ink:#16253b;--mute:#52677f;color-scheme:light}html[data-theme="light"] .player-page .hero{background:var(--card)}html[data-theme="light"] .home-hero{background:#fff;color:var(--ink)}
@media(max-width:1150px){header{padding:0 24px;gap:16px;grid-template-columns:100px minmax(200px,1fr) auto}.player-page .hero{grid-template-columns:200px 1fr}.player-page .player-stat-panel{grid-column:1/-1;border-left:0;border-top:1px solid var(--line);padding:8px 12px}.player-page .player-stat-panel .stats{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:700px){:root{--si-header:124px}header{height:124px;grid-template-columns:1fr auto;grid-template-rows:48px 44px;padding:12px 16px;gap:8px}.brand-zone{grid-column:1;grid-row:1}.brand-zone .logo{padding:8px}.brand-zone .logo-icon{width:24px;height:24px}.header-actions{grid-column:2;grid-row:1;gap:12px}.header-actions .main-nav{gap:2px}.header-actions .nav-icon{width:34px;height:38px}.header-actions .nav-icon.active:after{bottom:-3px}.header-actions .profile-link{width:32px;height:32px}.header-actions .profile-link .avatar-photo{width:32px;height:32px}header .sw{grid-column:1/-1!important;grid-row:2}main{padding:28px 16px 48px}.player-page .hero{grid-template-columns:120px minmax(0,1fr);margin-top:16px;min-height:0}.player-page .hv{height:244px;min-height:244px}.player-page .hi{padding:20px 12px}.player-page .hi h1{font-size:24px}.player-page .meta .chip{font-size:10px}.player-page .tiles{gap:5px;flex-wrap:wrap}.player-page .tile{min-width:45px;min-height:46px;padding:6px}.player-page .tile strong{font-size:17px}.player-page .player-stat-panel{padding:8px 0}.player-page .player-stat-panel .stats{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 14px}.ph,.player-page .panel .ph{padding:16px}.player-page .form-chart-v2{padding-left:12px;padding-right:12px}.player-compact{top:var(--si-header);padding:10px 12px;width:calc(100% - 16px)}.home-hero{padding:28px 24px}.home-actions{flex-wrap:wrap}.matches-panel{overflow-x:auto}.player-page .form-controls{flex-wrap:wrap}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}

.gw-picker{position:relative;flex:none}.gw-picker summary{list-style:none;display:flex;align-items:center;gap:12px;cursor:pointer;background:#192b49;color:#e2ebfa;border:1px solid #33496c;border-radius:12px;padding:11px 15px;font-weight:800;box-shadow:0 5px 0 #0b1427,0 9px 18px #0004}.gw-picker summary::-webkit-details-marker{display:none}
.gw-menu{position:absolute;z-index:20;right:0;top:calc(100% + 12px);width:min(270px,85vw);max-height:340px;overflow:auto;border:1px solid #33496c;border-radius:12px;background:#14223b;color:#e2ebfa;padding:5px;box-shadow:0 12px 30px #0007}.gw-option{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:7px;background:none;color:inherit;text-align:left;font:inherit}.gw-option[data-go]{cursor:pointer}.gw-option[data-go]:hover,.gw-option[aria-current]{background:#223758}.gw-option.locked{color:#a5b0c1;background:#ffffff06}.gw-option svg{width:15px;height:15px;flex:none}
.gw-live{display:inline-flex;align-items:center;gap:7px;color:#ff9a9a;text-transform:uppercase;font-size:10px;letter-spacing:.08em}.gw-live::before{content:"";width:7px;height:7px;border-radius:50%;background:#ff515e;animation:gw-pulse 1.8s ease-out infinite}@keyframes gw-pulse{0%{box-shadow:0 0 0 0 #ff515e99}80%,100%{box-shadow:0 0 0 6px #ff515e00}}@media(prefers-reduced-motion:reduce){.gw-live::before{animation:none}}
.gw-lineup .sq{display:flex;flex-wrap:wrap;justify-content:center;overflow:visible}.gw-lineup .sc2{flex:0 0 clamp(86px,14%,132px);min-width:0}.gw-lineup .sc2.bn{opacity:.65}.gw-lineup .ph{flex-wrap:wrap}.gw-lineup .ph .gw-competition-icon{width:32px;height:32px;object-fit:contain}.gw-lineup .ph .r{margin-left:auto}.gw-mode{display:flex;align-items:center;flex-wrap:wrap;gap:5px}.gw-rarity svg{width:13px;height:13px}.gw-card-mark{display:inline-flex;align-items:center;gap:3px;position:absolute;right:3px;padding:3px 5px;border-radius:6px;font-size:10px;font-weight:900;line-height:14px;box-shadow:0 2px 7px #0009}.gw-card-mark svg{width:13px;height:13px;flex:none}.gw-card-mark.captain{top:4px;background:#f9d56e;color:#302100}.gw-card-mark.sub-in{bottom:4px;background:#143b31;color:#a4f5cd;border:1px solid #53d59b}.gw-card-mark.sub-out{bottom:4px;background:#49272d;color:#ffd0d2;border:1px solid #f98f97}
.gw-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;padding:0 16px 14px;margin:0}.gw-stats div{padding:9px 11px;border:1px solid #33496c;border-radius:9px}.gw-stats dt{font-size:11px;color:var(--mute)}.gw-stats dd{margin:4px 0 0;font-weight:750}.gw-stats small{display:block;margin-top:3px;color:var(--mute);font-weight:500}.gw-empty{text-align:center;padding:24px;color:var(--mute)}
.gw-results{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:10px;margin-left:auto}.gw-lineup .gw-results .r{margin:0;white-space:nowrap}.gw-unit{font-size:.58em;text-transform:uppercase;color:var(--mute)}.gw-results .gw-stats{display:flex;flex-wrap:wrap;gap:5px;padding:0}.gw-results .gw-stats div{padding:4px 8px}.gw-results .gw-stats dt{font-size:10px}.gw-results .gw-stats dd{margin-top:2px;font-size:12px}
.gw-lineup .cw{margin-bottom:5px}.gw-player-name{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.gw-lineup .gw-card-events{position:absolute;left:50%;bottom:0;transform:translate(-50%,40%);display:flex;justify-content:center;gap:2px;min-height:0;z-index:2}.gw-lineup .gw-card-events:empty{display:none}.gw-card-events>*{background:#f6f8f9;color:#16281e;border-radius:50%;box-shadow:0 1px 3px #0006;padding:2px}.gw-lineup .gw-card-events img,.gw-lineup .gw-card-events svg{display:block;width:12px;height:12px;object-fit:contain;aspect-ratio:1}
.gw-lineup .gw-card-mark{width:18px;height:18px;justify-content:center;box-sizing:border-box;border-radius:50%;padding:0;top:-3px;bottom:auto;right:auto;left:-2px;z-index:3}.gw-lineup .gw-card-mark.captain{background:#fa288b;color:#fff}.gw-lineup .gw-card-mark.sub-in,.gw-lineup .gw-card-mark.sub-out{left:calc(50% - 9px);border:0;color:#10201b}.gw-lineup .gw-card-mark.sub-in{background:#39e8b1}.gw-lineup .gw-card-mark.sub-out{background:#ff7948}.gw-card-mark svg{width:12px;height:12px}
@media(max-width:620px){.gw-lineup .gw-results{justify-content:flex-start;width:100%;margin-left:0}}
.gw-lineup .ph .gw-results{margin-left:auto;width:auto;justify-content:flex-end}.gw-lineup .gw-results .r{display:flex;align-items:baseline;flex-direction:row;gap:10px;text-align:right}.gw-lineup .gw-results .r small{order:-1}
.gw-footer{display:grid;gap:6px;margin:0 16px;padding:9px 0 11px;border-top:1px solid #8295ad40;font-size:12px}.gw-prize,.gw-outlook{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px}.gw-prize span,.gw-outlook small{color:var(--mute)}.gw-prize b{background:#8295ad25;border-radius:5px;padding:2px 6px}.gw-outlook span+span{border-inline-start:1px solid #8295ad66;padding-inline-start:10px}
.gw-lineup .cw>.gw-card-image{width:100%;aspect-ratio:2/3}.gw-lineup .gw-card-events{bottom:0;transform:translate(-50%,28%);align-items:center;flex-wrap:nowrap;width:max-content;max-width:100%}.gw-lineup .gw-card-events>.event-icon{display:inline-grid;place-items:center;position:relative;box-sizing:border-box;width:16px;height:16px;flex:0 0 16px;padding:0;color:#142d23}.gw-lineup .cw .gw-card-events .event-icon img,.gw-lineup .cw .gw-card-events .event-icon svg{width:11px;height:11px;aspect-ratio:1;object-fit:contain;grid-area:1/1}.gw-lineup .cw .gw-card-events .official-action+.event-fallback{display:none}
.gw-lineup .sc2{flex-basis:clamp(100px,15%,156px)}.gw-lineup .sq{gap:16px}.gw-lineup .gw-footer{padding:14px 16px;margin:0 16px 14px;gap:9px;font-size:13px;border-radius:10px;background:#8295ad12}.gw-outlook{row-gap:6px}.gw-lineup .gw-mode .gw-rarity-icon{width:15px;height:15px;object-fit:contain}
.gw-lineup .gw-card-mark.captain{left:auto;right:0;top:12%;width:25px;height:19px;border-radius:12px 0 0 12px}.gw-lineup .lineup-score .gw-card-mark{position:static;flex:none;width:17px;height:17px}.gw-lineup .gw-card-events .gw-match-sub{background:#cbeaff;color:#183955}
.gw-lineup .gw-card-events{gap:4px;transform:translate(-50%,35%)}.gw-lineup .gw-card-events>.event-icon{width:22px;height:22px;min-width:22px;max-width:22px;min-height:22px;max-height:22px;flex:0 0 22px;aspect-ratio:1;border-radius:50%}.gw-lineup .cw .gw-card-events .event-icon img,.gw-lineup .cw .gw-card-events .event-icon svg{width:15px;height:15px;min-width:15px;min-height:15px;max-width:15px;max-height:15px;padding:0;margin:0;border-radius:0;object-fit:contain}.gw-lineup .gw-card-events>.event-red_card{background:#ffe9ec;color:#a50f24}.gw-lineup .cw{margin-bottom:9px}
.gw-lineup .gw-card-events{inset-inline:0;width:100%;max-width:none;transform:translateY(35%);padding:0;margin:0;box-sizing:border-box;justify-content:center;pointer-events:none}.gw-lineup .gw-card-events>.event-icon{margin:0;pointer-events:auto}.gw-essence{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.gw-essence img{width:16px;height:16px;object-fit:contain}.gw-outlook>span+span{border-inline-start:1px solid #8295ad66}.gw-outlook .gw-essence{border:0;padding:0}
.future-row[data-go]{cursor:pointer}.form-item.future-item{text-decoration:none;color:inherit}.match-status{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;padding:8px 14px;text-align:center;font-size:12px}.match-live-dot{display:inline-block;width:7px;height:7px;flex:none;border-radius:50%;background:#ff515e;animation:gw-pulse 1.8s ease-out infinite}
.upcoming-match{text-decoration:none;color:inherit}.upcoming-match:hover,.upcoming-match:focus-visible{outline:2px solid #5eaaff;outline-offset:-2px}.gw-essence .essence-rare{filter:hue-rotate(309deg) saturate(1.45)}.gw-essence .essence-super_rare{filter:hue-rotate(168deg) saturate(1.35)}.gw-essence .essence-unique{filter:grayscale(1) brightness(.54) drop-shadow(0 0 1px #dce6f5)}
.brand-zone .logo{padding:5px 0;background:none;box-shadow:none;gap:8px;color:var(--ink)}.brand-zone .logo strong{font-size:14px;letter-spacing:.13em}.centre-mark{width:32px;height:32px;flex:none;fill:none;stroke:#47dcb5;stroke-width:1.8}
.football-centre{max-width:1280px;margin:auto}.football-centre h1{margin:0 0 20px;font-size:clamp(25px,4vw,36px)}.centre-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(290px,1fr);gap:16px;align-items:start}.centre-grid .panel{margin:0}.centre-grid h2{font-size:16px;margin:0}.centre-grid h3{margin:0;padding:8px 14px;background:#839abb1a;font-size:12px}.centre-grid .ph{justify-content:space-between;flex-wrap:wrap}.centre-tabs{display:flex;gap:4px}.centre-tabs button{font:inherit;font-size:12px;border:0;border-radius:7px;padding:7px 9px;color:var(--ink);background:#839abb19;cursor:pointer}.centre-tabs button[aria-pressed="true"]{background:#46dcb5;color:#092921;font-weight:750}
.centre-match{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:9px;align-items:center;padding:10px 13px;color:var(--ink);text-decoration:none;border-bottom:1px solid #839abb20;font-size:12px}.centre-match:hover,.centre-players a:hover{background:#839abb20}.centre-match>span{display:flex;align-items:center;gap:6px}.centre-match>span:last-child{justify-content:flex-end;text-align:right}.centre-match .bd{flex:none;width:22px;height:22px}.centre-match>b{text-align:center}.centre-grid table{width:100%;border-collapse:collapse;font-size:12px}.centre-grid td,.centre-grid th{text-align:left;padding:7px 8px;border-bottom:1px solid #839abb20}.centre-grid td img{width:18px;height:18px;object-fit:contain;vertical-align:middle;margin-right:5px}
.centre-form{grid-column:1/-1}.centre-players{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;padding:12px}.centre-players a{display:flex;align-items:center;gap:8px;padding:8px;color:var(--ink);text-decoration:none;border:1px solid #839abb35;border-radius:8px}.centre-players img{width:33px;height:33px;object-fit:cover;border-radius:50%}.centre-players a>b{margin-left:auto;color:#39bb96}
@media(max-width:850px){.centre-grid{grid-template-columns:1fr}.centre-form{grid-column:auto}}
.brand-zone .logo .insights-card-mark{width:34px;height:34px;display:block;flex:none;object-fit:contain}.brand-zone .logo .insights-divider{display:inline;color:var(--mute);font-weight:400}.brand-zone .logo strong{white-space:nowrap;font-size:14px;letter-spacing:0}
.centre-match{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}.centre-match>b{position:relative;white-space:nowrap}.centre-match-status{position:absolute;left:calc(100% + 8px);top:50%;transform:translateY(-50%);white-space:nowrap}.centre-lineups{font-size:10px;color:var(--mute)}.standing-team{color:inherit;text-decoration:none}.standing-team:hover{text-decoration:underline}.team-result{margin-left:5px}.team-result.win{color:#4bd8a5}.team-result.loss{color:#ff9099}
@media(max-width:650px){.centre-match-status{position:static;display:flex;justify-content:center;transform:none;margin-top:4px}.centre-lineups{font-size:9px}}
.player-page .hero{grid-template-columns:clamp(235px,19vw,275px) minmax(225px,1fr) minmax(340px,1.1fr);overflow:visible}
.player-page .hero .hv{height:auto;min-height:290px;overflow:visible;align-self:stretch;z-index:1;pointer-events:none}
.player-page .hero .hv img{left:50%;bottom:-14px;width:calc(100% + 26px);max-width:none;height:calc(100% + 20px);max-height:none;transform:translateX(-50%);object-fit:contain;object-position:center bottom}
.player-page .hero .hi{padding-left:32px}
@media(max-width:1150px){.player-page .hero{grid-template-columns:220px minmax(0,1fr)}}
@media(max-width:700px){.player-page .hero{grid-template-columns:clamp(110px,34vw,170px) minmax(0,1fr)}.player-page .hero .hv{min-height:220px}.player-page .hero .hv img{bottom:-8px;width:calc(100% + 14px)}.player-page .hero .hi{padding-left:18px}.player-page .hero .player-stat-panel{padding-top:14px}}
.football-centre .centre-scroll{height:clamp(320px,54vh,490px);overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.football-centre .centre-scroll:focus-visible{outline:2px solid var(--centre-accent);outline-offset:-2px}.football-centre #centreTable thead th{position:sticky;top:0;background:var(--centre-panel);z-index:1}.football-centre #centreLeague{max-width:100%}.centre-news{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;padding:0 18px}.centre-news a{display:grid;grid-template-columns:1fr auto;gap:4px 10px;padding:12px 0;border-bottom:1px solid var(--centre-line);text-decoration:none;color:var(--centre-ink);font-size:13px}.centre-news small,.centre-news span{color:var(--centre-muted)}.centre-news small:empty{display:none}
@media(max-width:520px){.football-centre .centre-scroll{height:370px}.centre-news{grid-template-columns:1fr}}
.football-centre #centreTable table{min-width:550px}.football-centre #centreTable td:nth-child(2){min-width:135px}.football-centre #centreTable td:last-child{white-space:nowrap}.standing-form{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;margin-left:2px;border-radius:4px;font-size:10px;font-weight:700;background:#66616b;color:white}.standing-form.W{background:#28634d}.standing-form.L{background:#883b46}.standings-team-page dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:16px;padding:16px}.standings-team-page dd{margin:4px 0;font-weight:700}
.football-centre .centre-grid{grid-template-columns:minmax(0,.86fr) minmax(0,1.24fr)}.football-centre #centreTable table{min-width:0;table-layout:fixed}.football-centre #centreTable th,.football-centre #centreTable td{padding:8px 3px;font-size:11px}.football-centre #centreTable :is(th,td):nth-child(1){width:6%;padding-left:8px}.football-centre #centreTable :is(th,td):nth-child(2){width:26%;min-width:0;overflow-wrap:anywhere}.football-centre #centreTable :is(th,td):last-child{width:22%;padding-right:8px;white-space:normal}.football-centre #centreTable td img{width:14px;height:14px}.football-centre .standing-form{width:13px;height:15px;font-size:9px;margin-left:1px}.league-control{display:flex;align-items:center;gap:8px;max-width:100%;min-width:0}.league-control select{min-width:0}.league-control img{width:20px;height:14px;object-fit:contain;flex:none}
@media(max-width:900px){.football-centre .centre-grid{grid-template-columns:minmax(0,1fr)}}@media(max-width:480px){.football-centre #centreTable :is(th,td){font-size:10px;padding-inline:1px}.football-centre #centreTable :is(th,td):last-child{padding-right:3px}.football-centre .standing-form{width:11px;height:13px;font-size:8px}}
#centreLeague[hidden]{display:none}.league-control #leagueMenu{position:relative;width:100%;min-width:0}.league-control #leagueMenu[open]{z-index:5}.league-control #leagueLabel,#leagueOptions button{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;color:var(--centre-ink);font:inherit;font-size:12px;background:var(--centre-bg);cursor:pointer}.league-control #leagueLabel{border:1px solid var(--centre-line);border-radius:5px;list-style:none}.league-control #leagueLabel::-webkit-details-marker{display:none}#leagueOptions{position:absolute;inset:calc(100% + 4px) 0 auto;max-height:260px;overflow:auto;border:1px solid var(--centre-line);border-radius:5px;background:var(--centre-bg)}#leagueOptions button{width:100%;border:0;text-align:left}#leagueOptions button:hover,#leagueOptions button[aria-current="true"]{background:var(--centre-panel);color:var(--centre-accent)}.football-centre .centre-grid>section:nth-child(2){overflow:visible}
.standing-crest{position:relative;display:inline-grid;place-items:center;width:14px;height:14px;margin-right:5px;vertical-align:middle;border-radius:3px;font-size:7px}.football-centre #centreTable .standing-crest img{position:absolute;inset:0;margin:0;object-fit:contain}
.standing-live{display:flex;align-items:center;gap:6px;padding:8px 12px;font-size:12px;font-weight:700}.standing-live small{margin-left:auto;color:var(--mute);font-weight:500}.centre-grid .standing-live-row > td{background-color:#233a55}.centre-grid .standing-live-row > td:nth-last-child(2){color:#ffdb8a}.standing-move{display:inline-block;font-size:11px;line-height:1}.standing-move.up{color:#55c99c}.standing-move.down{color:#f1848e}
.football-centre{--centre-bg:#19181a;--centre-panel:#212023;--centre-ink:#f2eee7;--centre-muted:#bbb5bd;--centre-line:#3b363f;--centre-accent:#d2b5f2}.football-centre .league-control{width:min(100%,260px);flex:0 1 260px}.league-control img{flex:none}.league-dropdown{position:absolute;inset:calc(100% + 4px) 0 auto;border:1px solid var(--centre-line);border-radius:5px;background:var(--centre-bg);padding:5px}.league-dropdown #leagueOptions{position:static;max-height:min(45vh,340px);border:0}.league-dropdown #leagueSearch{display:block;width:100%;margin-bottom:4px;padding:7px;color:var(--centre-ink);background:var(--centre-panel);border:1px solid var(--centre-line);border-radius:4px}.league-dropdown #leagueOptions button[hidden]{display:none}
.league-group-title{padding:6px 10px;color:var(--centre-muted);font-size:10px;font-weight:700;border-bottom:1px solid var(--centre-line)}.league-group+.league-group{margin-top:4px}.league-dropdown .league-group[hidden]{display:none}
.league-world{width:17px;height:17px;flex:none;color:var(--centre-muted)}
.match-pitch-wrap{overflow-x:auto}.match-pitch-wrap .pitch-form{min-width:680px;aspect-ratio:1000/490;min-height:375px;padding-block:16px;box-sizing:border-box}.match-pitch-wrap .pitch-lines{inset:0;width:100%;height:100%}.match-pitch-wrap .pc{justify-content:space-evenly}.match-benches{padding:16px;margin-top:12px}.match-benches h2{margin:0 0 12px;font-size:16px}.match-bench-sides{display:grid;grid-template-columns:1fr 1fr;gap:16px}.match-bench-team{min-width:0}.match-bench-team+.match-bench-team{border-inline-start:1px solid var(--line);padding-inline-start:16px}.match-bench-team h3{display:flex;align-items:center;gap:8px;font-size:13px;margin:0 0 10px}.match-bench-team p{color:var(--mute);font-size:12px}.match-bench-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:10px}.match-bench-grid .pl{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 3px;text-align:center;border:1px solid var(--line);border-radius:8px;cursor:pointer}.match-bench-grid .pl>img,.match-player-placeholder{width:40px;height:40px;border-radius:50%;object-fit:cover}.match-player-placeholder{display:block;background:#78858b55}.match-bench-grid .pitch-events:empty{display:none}.match-sub-marks{display:flex;justify-content:center;flex-wrap:wrap;gap:3px}.match-sub-mark{border-radius:5px;padding:2px 4px;white-space:nowrap;font-size:10px;font-weight:800}.match-sub-mark.in{background:#d5f8e5;color:#145438}.match-sub-mark.out{background:#ffe0e2;color:#862b36}
.match-back{display:inline-flex;align-items:center;gap:7px;margin:0 0 16px;padding:8px 13px;border:1px solid #8f78b6;border-radius:8px;background:#dbc7ff;color:#241738;box-shadow:0 4px 0 var(--key-base);font:700 13px inherit;cursor:pointer}.match-back svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.match-back:active{transform:translateY(2px);box-shadow:0 2px 0 var(--key-base)}
@media(max-width:540px){.match-bench-sides{grid-template-columns:1fr}.match-bench-team+.match-bench-team{border-inline-start:0;padding-inline-start:0;border-top:1px solid var(--line);padding-top:12px}}
.match-back{transition:transform 150ms ease,box-shadow 150ms ease,background-color 150ms ease}.match-back:focus-visible{outline:2px solid #dbc7ff;outline-offset:4px}
header .sw{box-shadow:0 4px 0 #0a101b;transition:box-shadow 150ms ease}header .sw:focus-within{box-shadow:0 4px 0 var(--key-base)}html[data-theme="light"] header .sw{box-shadow:0 4px 0 var(--key-base)}html[data-theme="light"] header .sw:focus-within{box-shadow:0 4px 0 var(--key-base)}
.match-player-face{position:relative;width:46px;height:46px;margin:0 auto 3px}.match-player-face>img,.match-player-face>.match-player-placeholder{width:100%;height:100%;border-radius:50%;object-fit:cover}.match-bench-grid .match-player-face{width:40px;height:40px;margin-bottom:0}.match-player-face .match-sub-marks{position:absolute;top:-3px;left:calc(100% - 12px);z-index:2;display:grid;justify-items:start;gap:4px}.match-player-face .match-sub-mark{line-height:1.1;font-size:9px;box-shadow:0 2px 0 #862b36}.match-player-face .match-sub-mark.in{box-shadow:0 2px 0 #145438}.match-pitch-wrap .pl .pitch-events{min-height:0;margin:2px 0}.match-pitch-wrap .pl small{margin:0 0 3px}
@media(hover:hover) and (prefers-reduced-motion:no-preference){.match-back:hover{transform:translateY(-2px) scale(1.04);box-shadow:0 6px 0 var(--key-base);background:#e7d8ff}.match-back:active{transform:translateY(2px);box-shadow:0 2px 0 var(--key-base)}}
@media(prefers-reduced-motion:reduce){.match-back,header .sw{transition:none}.match-back:active{transform:none}}
.main-nav .nav-icon,.football-centre .centre-tabs button,.gw-picker summary,.league-control #leagueLabel,.public-gw select,.form-controls select,.form-controls button{--control-base:var(--key-base);box-shadow:0 3px 0 var(--control-base);transition:transform 150ms ease,box-shadow 150ms ease,background-color 150ms ease}.main-nav .nav-icon{background:var(--card);border:1px solid var(--line);border-radius:8px}.main-nav .nav-icon.active{background:#dbc7ff;color:#241738}.main-nav .nav-icon.active:after{display:none}.football-centre .centre-tabs button:not([aria-pressed="true"]){--control-base:var(--key-base)}
@media(hover:hover) and (prefers-reduced-motion:no-preference){:is(.main-nav .nav-icon,.football-centre .centre-tabs button,.gw-picker summary,.league-control #leagueLabel,.public-gw select,.form-controls select,.form-controls button):hover{transform:translateY(-2px);box-shadow:0 5px 0 var(--control-base)}:is(.main-nav .nav-icon,.football-centre .centre-tabs button,.gw-picker summary,.league-control #leagueLabel,.public-gw select,.form-controls select,.form-controls button):active{transform:translateY(2px);box-shadow:0 1px 0 var(--control-base)}}
@media(prefers-reduced-motion:reduce){:is(.main-nav .nav-icon,.football-centre .centre-tabs button,.gw-picker summary,.league-control #leagueLabel,.public-gw select,.form-controls select,.form-controls button){transition:none}}
.public-gw{max-width:950px;margin:auto}.public-gw-controls{display:flex;gap:14px;flex-wrap:wrap;margin:18px 0}.public-gw-controls label{display:grid;gap:6px}.public-gw select{max-width:min(85vw,380px)}.public-gw table{width:100%;text-align:left;border-collapse:collapse}.public-gw :is(th,td){padding:9px 7px;border-bottom:1px solid var(--line)}.public-gw td a{color:inherit}
.public-rarity{border:0;margin:0;padding:0;min-width:0}.public-rarity legend{margin-bottom:6px}.public-rarity>div{display:flex;gap:6px;flex-wrap:wrap}.public-rarity button{font:inherit;font-size:12px;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:7px;padding:6px 9px;cursor:pointer;box-shadow:0 3px 0 var(--key-base)}.public-rarity button[aria-pressed=true]{background:#dbc7ff;color:#241738}.public-rarity button:active{box-shadow:0 1px 0 var(--key-base)}.public-gw-controls{align-items:end}
.tier-badge{display:inline-flex;position:relative;overflow:hidden;vertical-align:middle;margin-inline:4px;align-items:center;padding:2px 5px;border:1px solid #87909e;border-radius:999px;background:#2b3039;color:#ecedf1;line-height:1}.tier-stars{display:flex;gap:1px;font:700 10px/1 sans-serif}.tier-icon{background:#332b20;color:#ffde75;border-color:#d6b666}.tier-half{background:linear-gradient(90deg,currentColor 50%,#707681 50%);background-clip:text;-webkit-text-fill-color:transparent}.tier-icon::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#fff8 50%,transparent 65%);transform:translateX(-110%);animation:tier-shine 4s ease-in-out infinite;pointer-events:none}@keyframes tier-shine{0%,65%{transform:translateX(-110%)}85%,100%{transform:translateX(110%)}}
@media(prefers-reduced-motion:reduce){.tier-icon::after{animation:none}}
.tier-stars>span{display:block;flex:none;padding:0!important;margin:0!important;border:0!important}.tier-badge .tier-stars{padding:0!important;border:0!important}.tier-icon{box-shadow:inset 0 0 3px #d9a74555}.reward-player{display:grid;grid-template-columns:38px minmax(0,1fr) auto auto;align-items:center;gap:10px;min-height:56px;padding:8px;color:inherit;text-decoration:none;border-bottom:1px solid var(--line)}.reward-player>img{width:36px;height:36px;border-radius:50%;object-fit:cover}.reward-player>span:nth-child(2){grid-column:2}.reward-player small{display:block;color:var(--mute)}.reward-player>b{font-size:12px;white-space:nowrap}.reward-player:hover{background:var(--card)}
.reward-filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:18px 0}.reward-filter{position:relative}.reward-filter summary,.reward-rarity{color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:999px;cursor:pointer;box-shadow:inset 0 1px 2px #ffffff20,0 2px 0 #090910;font:inherit;font-size:13px;font-weight:700}.reward-filter summary{display:flex;align-items:center;gap:6px;list-style:none;padding:6px 10px;min-height:34px}.reward-filter summary::-webkit-details-marker{display:none}.reward-filter summary::after{content:"";width:6px;height:6px;border-right:2px solid var(--mute);border-bottom:2px solid var(--mute);transform:rotate(45deg);margin-left:4px;margin-top:-3px}.reward-filter[open] summary::after{transform:rotate(225deg);margin-top:3px}.reward-options{display:none;position:absolute;z-index:12;top:calc(100% + 8px);left:0;min-width:max(100%,165px);max-height:55vh;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:4px;box-shadow:0 8px 22px #0005}.reward-filter[open] .reward-options{display:block}.reward-options button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:14px;text-align:left;white-space:nowrap;padding:9px 8px;border:0;border-radius:7px;background:transparent;color:var(--ink);font:inherit;font-size:12px;cursor:pointer}.reward-options button>span{display:flex;align-items:center;gap:5px}.reward-options button:hover,.reward-options button[aria-pressed=true]{background:#8b7aab27}.reward-options i{width:14px;height:14px;border:1px solid var(--mute);border-radius:50%;flex:none}.reward-options button[aria-pressed=true] i{border:2px solid #ac83ff;background:#ac83ff;box-shadow:inset 0 0 0 2px var(--card)}.reward-league-icon{width:17px;height:17px;object-fit:contain;flex:none}
.reward-rarities{display:flex;gap:5px}.reward-rarity{display:grid;place-items:center;width:34px;height:34px;padding:0}.reward-rarity svg{width:15px;height:19px}.reward-rarity.limited{color:#ffb920}.reward-rarity.rare{color:#fa5361}.reward-rarity.super_rare{color:#469bff}.reward-rarity.unique{color:#92929c}.reward-rarity[aria-pressed=true]{border-color:currentColor;background:var(--bg)}.reward-rarity:disabled{opacity:.55}.reward-filters :is(button,summary):focus-visible{outline:2px solid #ac83ff;outline-offset:3px}
.s0{--rating:#f53e38;--rating-ink:#fff}.s1{--rating:#ff921f;--rating-ink:#142414}.s2{--rating:#f8d338;--rating-ink:#142414}.s3{--rating:#a9d632;--rating-ink:#142414}.s4{--rating:#39d9b2;--rating-ink:#142414}.s5{--rating:#13a754;--rating-ink:#142414}.player-page .hero{grid-template-columns:clamp(245px,23vw,335px) minmax(235px,1fr) minmax(320px,1.15fr);min-height:315px;margin-top:48px;overflow:visible;background:#121d31;border-color:#2c3d59;box-shadow:0 5px 0 #090f1c}.player-page .hero .hv img{bottom:0;width:98%;height:auto;aspect-ratio:1;filter:drop-shadow(8px 6px 8px #0307129c)}.player-page .hero .role :is(.position-chip,.rl,.playing-odds),.player-page .hero .stat-art{background:#172a47;border:1px solid #344d73;box-shadow:0 3px 0 #0a1326}.player-page .hero .role :is(.position-chip,.rl,.playing-odds){color:#e8efff}
:is(.sp,.tile,.compact-score,.form-label):is(.s0,.s1,.s2,.s3,.s4,.s5){background:var(--rating);color:var(--rating-ink)}.player-page .hero .tile:not(.sx){background:var(--rating);color:var(--rating-ink);border:0;box-shadow:0 3px 0 #070f22}.player-page .hero .tile:not(.sx) :is(strong,small){color:inherit}.player-page .form-chart-v2 .form-label:not(.sx){background:var(--rating);color:var(--rating-ink)!important;padding:0 3px;border-radius:4px}
@media(max-width:1150px){.player-page .hero{grid-template-columns:clamp(215px,30vw,300px) minmax(0,1fr)}}@media(max-width:700px){.player-page .hero{grid-template-columns:clamp(110px,32vw,155px) minmax(0,1fr);min-height:0;margin-top:30px}.player-page .hero .hv{min-height:175px}.player-page .hero .hv img{width:100%;filter:drop-shadow(5px 4px 5px #03071299)}}
.football-centre .centre-match>b:has(.centre-lineups){display:flex;flex-direction:column-reverse;align-items:center;gap:3px}.football-centre .centre-lineups{display:block;font-size:9px;font-weight:500;line-height:1.1;color:var(--centre-muted,var(--mute));white-space:nowrap}
.match-shirt-number{color:#c0c7ce;font-variant-numeric:tabular-nums;font-size:.86em;font-weight:700}
.tile-appearances{display:block;width:max-content;margin:3px auto 0;padding-bottom:1px;border-bottom:1px solid currentColor;font-size:10px;font-weight:700}
.player-page .form-chart-v2{gap:5px;height:252px}.player-page .form-chart-v2 .form-item{flex:0 0 40px;min-width:40px}.player-page .form-chart-v2 .form-plot{height:130px}.player-page .form-chart-v2 .form-column{width:25px}.player-page .form-chart-v2 .future-placeholder{font-size:7px}.next-match-grade{font-size:16px;line-height:1;color:inherit;padding:0 3px}
.player-page .form-chart-v2{height:340px;gap:5px;padding:34px 16px 14px}.player-page .form-chart-v2 .form-item{position:relative;flex:0 0 32px;min-width:32px}.player-page .form-chart-v2 .form-plot{height:204px;border:0}.player-page .form-chart-v2 .form-column{width:23px;background:linear-gradient(to bottom,var(--form-color),transparent);border-radius:4px 4px 0 0}.player-page .form-chart-v2 .form-label:not(.sx){bottom:auto;top:0;left:50%;width:100%;min-width:0;text-align:center;padding:1px 0}.player-page .form-chart-v2 .form-actions{margin-top:-18px;z-index:1;pointer-events:none}.player-page .form-chart-v2 .form-month-start::before{content:attr(data-month);position:absolute;top:0;bottom:0;left:-3px;padding-left:4px;border-left:1px solid var(--line);color:var(--mute);white-space:nowrap;font-size:9px;pointer-events:none}.player-page .form-chart-v2 .future-placeholder{min-width:22px}.player-page .form-chart-v2 .future-teams .bd{width:13px;height:13px}#olderFormStatus{margin-inline:8px}
.player-page .form-chart-v2{padding-top:22px}.player-page .form-chart-v2 .form-month-start::before{top:-10px}.player-page .form-chart-v2 .form-date{margin-top:-2px}.player-page .form-chart-v2 .form-muted{filter:grayscale(1);opacity:.58}.next-match-grade{display:inline-block;border-radius:4px;padding:2px 4px;color:#12251d}.next-match-grade.grade-A{background:#39d9b2}.next-match-grade.grade-B{background:#a9d632}.next-match-grade.grade-C{background:#e0dc55}.next-match-grade.grade-D{background:#f8d338}.next-match-grade.grade-E{background:#ff921f}.next-match-grade.grade-F{background:#f53e38;color:#151515}
.performance-title,#performanceTotals,.performance-total{display:flex;align-items:center;gap:7px}.performance-title,#performanceTotals{flex-wrap:wrap}.performance-total{gap:3px;font-size:11px;font-variant-numeric:tabular-nums}.performance-total .event-icon{width:17px;height:17px;min-width:17px;box-sizing:border-box;padding:2px}.performance-total .event-icon svg,.performance-total .event-icon img{width:13px;height:13px}.performance-total .event-own_goals,.performance-total .event-penalty_conceded{color:#b42740}
.player-page .form-chart-v2{overflow-anchor:none}.player-page .form-chart-v2 .form-item{flex:0 0 32px}.player-page .form-chart-v2 .form-item .form-column{width:23px}
.event-penalty_won,.event-penalty_save{color:#176747}.event-penalty_conceded,.event-own_goals{color:#b42740}
.event-reference{display:block;flex:none;width:13px;height:13px;border-radius:50%;background-repeat:no-repeat}.event-clearance_off_line .event-reference{background-image:url(data:image/png;base64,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);background-position:-14px -8px}.event-assist_penalty_won .event-reference{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG8AAAAjCAYAAACaX1R3AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAUPSURBVGhD7ZjfaxRXFMc/o/mp2R9N1yaNLlMbU6yO0hqnFuLDPhStxH0otLDQ+rAFKbRYFuYfmMf2YcsipbT4MA8+dAuFPixRK7WkhdAfS0RwxKLdlM2CPzDVWZfU6EbTh7k7SWY3JN3E6sB8YNk759575s5855xzZ6RgMDgHsHnzZny8xTq3wcc7+OJ5GF88D+OL52F88TyML56H8cXzML54HsYXz8P44nkYXzwP44vnYaS1+DDduud52vfLtPR3s74vwMNrFWavTHH/lxLV89fdw33WiNWJt05i44cqnQcH3D0O976/yvTnv7vNPmvAqtJm10evLRJuzvmvtaDz4ABdx/Y5xz5rR9Pite7qoePANud4dvoBpS9/4tLRk0xmzvHAmnZE7DiwjdZdPQtm16MmddLptPNLxd0jVomaJJVU7XY8hV5rP27UJHo6xVKXoyb1pq+1afE6Dg1QvfMPE5+c4dapi/xx7Gv+PnOJnSeOMHOtjPmewe2frzDx6RmmJ6boOLR0aq1RGtXQNA1NG4WYzv91fx8reQNdy5Bz29eApmtet/EW10cuMFO6w3Pv7KGU+ZFNh3dj/TrBpsO7mDpl8uybO6mMTzJbvscLH8S4nfzO7cZBTeoMTelkxFXGUzqRMR0jb/cllAAIgTM5ET2RMpaiELU70OwOUumYbaOCmbV9oCZJKSaZqSHSMbuXismFokw/I+hG3lnH8IJjYURPKIgVMFoTI55yfFXMLLqRb7DWOKkUZNxrE+d+RYydX//KaTrypGA7kiSxcXsv69taaesJ0vlihPJvf/Fw+gEbBnp4dH+WwO4tSG3rkYLtbhdLoyYZjFpM5e0bNMyIiMgs5cH5FBRQQhSE3QwPikjNkdFEBGeLyEOunJTLoI2WqJhZNN3gpDGOJSvYQa6iyBbjC4WjFj3C5ygMJlVbiBiMCrtuP2UMy0WywubWIm5PsP3oBicNnaxZsTOOe/AKaFq8ubv3nXaH3M3d85MUP/uBvWdT3Pz2PJPHzxHcKzccvxTRmKh5CZli1n664/1RAkpC1MIESiBMRKTTijkm0lEes2g5fpz6mVAIhCNCmKXIUbBkFBVQFWSr0DDFxVNibbEogVCvPa8UJaYn5/3nTYooJJYoYrlCiegaloOmxatevkX3Gy/zzP4BpHUSu785Suj1rVz+OMtc9SE7vnqXlq52upQ+et4epHr5lttFHfM1T6S6Ont9Xx3xFInQuFM7S+7+BuQKFrKioioyVqFeOjWpM1jOimg2qQh7LqOhjcBwOi02QHkMXUMr9DfedOUyaPYE0gtFb5KmxZs5fZWOvjDtvUEkJFo629jy/n62H0+w48QRAq/KSEi0dm9kw9YIM6evul2siBvlCtHBlV+oGglTKd+wD+L9ovYtQ66AJQ8xJFs00I7eUABrStRERRa1T5A30LMmhHrnbSI1h2spYhF5DD2LSYgFM5qiafGqF28yc/bPxUYJJPsPaYH53sgVqhdvLrCsnLyhM2opJGqvEcs8sXljHKuWZvtpHHm5gj3G8ZWjYEUJF2tpeDG5MZOwSOnDIUtEXpxUbU0JmeJYTrwW1NIrdbXTSb3pBLI4V94s2r7rwnR5mt5twn/4wvJFHh7Nv7g/fagk9WEYWSYlP2WsTjxB274ttO3to+WliOe+bda29rWtvpdYE/F8ngxN1zyfJ48vnofxxfMwvngexhfPw/jieRhfPA/ji+dh/gUk8hIcKIatewAAAABJRU5ErkJggg==);background-position:-14px -13px}.event-penalty_save .event-reference{background-image:url(data:image/png;base64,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);background-position:-12px -11px}.event-penalty_conceded .event-reference{background-image:url(data:image/png;base64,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);background-position:-5px -14px}.event-own_goals .event-reference{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFUAAAAbCAYAAAANp8NGAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAS5SURBVGhD7ZdNbBtFGIafteP8Oc5uoihxU1w3ClIpLBVStP2REXI5oEJrwQWaAxefkMrFwvRKt9wtRQJaqZeckFJxAGSFihaEi6hQayVUyEjtwWqMSWNCIOs4rR079nLYdX5cVNuhRkXdR/LBM9/M7LzzfvMjHDp0SMfikWKrLbD491iitgBh//79Vvo/YiyntgBL1BZgidoCLFFbQFMH1YvdZY65KjzboeN16KRKAj8XbHyzKvDDfXtt+BNLQ061AWcHS1zYvU5XfpX3frrLqz/e5f2bCwwUV7mwe52zg6XaZk8sDTn1w8ESh9uLnLi+wGtD3QQ9vezpaiOVL6HeWmYuv86XB91cLTj4YNFR2/yJo66oB7sqXBgu4r3yK5m1MpLDxl/HvAiCQEXXEb+a435ZZ1+Pg1+OPkVwvp0b+ToJEAgR8Xs2/6djhCeiWyMeK5RgCDkxwWS8tuafqTN7OCmW+fS3VXz9HXTbBbxdbaxVdDKFdWyCwOu7nAx12Nnb3calxTwnxXJtF9sJhIj4IRYOEzZ/MfxEQoHayP8tdZ363UiRd2YXOLW3F19/J4WKzplby5yfW+HUSC8fPT8AwOcL97i8eB/1uUGO3mmv7cZEIaiOI86E2W5MhaB6HKZVlnwqA9dUJuOgBFXGxRnDxUoQ1beEOpEhqPogJSHLLiBHYsqI306AUMSPByCXJg0k1QmMYbfUAemY+T1KEHVcxmWUEgsb8Y/cqX02Ha1UYdTpwNlmo99h45O5FSrAuTsrG3H7ehyk8uv02R62Rm5EV5rkA5keZ0lzIbohkwWvrAAKstcF0gAKoMhetI2GHrxMG06Paci+B10eCPmRElNGzHQWyVDKXEA/xMxMmUog+UMEAOKTqNUMisFYUNnWZ6PUFXW5IjDcaef2qnG6C4LAu3t7sQGnRnrJFNYpVnRur5bY1dnGckWo7aIp4okUiG5jAbQYMc2LrIBbhGymGpVmpmqbaJL0lvYGAUY9W2LiCVI5s0qR8ZLgWnV94pPMpCUGTP0CoQiRSISI34NLdJtBzVFX1Nm8wIkhJxNJjeGvU7w9u8jHBwaYf2UPp0clXrg6z/DlFOfnsrzh7mY2/zBRM2RzmxPYRGFAyhmixROkpFECgVFIRokmNUR3gFEpRaLB9NspSlBlLGu6eypBdR2apa6oF7N23hp2cnOlyMJamW//yKPrOu7ONrrsAr+vlfmzWGG+UObEUDcXsw97BMSZnNGQx810MwmExpG1GXPPirOkSYyNSYbImSzS2BikEjSuaYZszsNodRBFxltN/3iCFDIbO4YSZMyjsRQHt+hCWzJGUWSvubc2T11Rb+RtfJGzc+XILp7pcbCvx8GlxTxaqcz15QKH+9o50tfB975hprL2+tep6AThGPgjZppFIoY7tpxc0aSGC9OZ8QQpXGBOtjHiTE4nkPzmGMdFtA3b1dSNe0lNGQdS9Npm+XFR27FT657+mMqfGSzxplghmrnHubkV8mUdyWHj9NMSvv5OPsvaOLvooFLb+HFACWJcLiabcPvOaUjUKi87y7zk1DnQWXns3/6BUITN98Xm9ei/oClRLRqjzgZosRMsUVuAJWoLsERtAZaoLeBvrg7gLEWJftkAAAAASUVORK5CYII=);background-position:-8px -8px}
.player-page .form-chart-v2 .form-column>.form-actions{position:absolute;inset:auto 0 2px;margin:0;min-height:0;display:flex;flex-direction:column;align-items:center;gap:2px}.player-page .form-chart-v2 .form-column>.form-actions:empty{display:none}.player-page .form-chart-v2 .form-column>.form-actions .event-icon{width:16px;height:16px;min-width:16px;padding:1px;margin:0;flex:none}.player-page .form-chart-v2 .form-column>.form-actions .event-icon :is(svg,img){max-width:13px;max-height:13px}.player-page .form-chart-v2 .form-column>.form-actions .form-sub{flex:none}
.player-page .form-chart-v2 .form-column>.form-actions{height:auto;min-height:0;width:auto;bottom:4px;transform:none;flex-wrap:nowrap;justify-content:flex-end;align-content:normal;gap:2px}
.player-page .form-chart-v2 .form-column{--sub-space:0px}.player-page .form-chart-v2 .form-column:has(.form-sub){--sub-space:20px}
.player-page .form-chart-v2 .form-column:has(.form-actions:not(:empty)){min-height:min(100%,calc(19px + var(--stack-size,0) * 18px + var(--sub-space)))}
.insight-tip{max-width:min(390px,calc(100vw - 16px));padding:13px 16px;font-size:14px;line-height:1.4}.insight-tip strong{font-size:18px}.insight-tip small{font-size:12px}.insight-tip .event-icon{width:23px;height:23px}.insight-tip .event-icon :is(img,svg){width:16px;height:16px}.tile-appearances:hover{font-size:12px}
.player-page .hero .meta .team-link{display:inline-flex;align-items:center;gap:7px;margin-inline-end:0;padding:6px 9px;min-height:34px;border:1px solid transparent;border-radius:8px;font-size:13px;text-decoration:none}.player-page .hero .meta .team-link img{width:23px;height:19px;object-fit:contain}.player-page .hero .meta .team-link:hover{background:#273c5d!important;border-color:#50688d;color:#fff}.player-page .hero .meta .team-link:focus-visible{outline:2px solid #b6caff;outline-offset:2px}
.insight-tip{max-width:min(460px,calc(100vw - 16px));padding:15px 18px;font-size:15px}.insight-tip strong{font-size:20px}.insight-tip small{font-size:13px}
@media(max-width:700px){.player-page .hero .meta .team-link{font-size:12px;padding:4px 6px}}
/* Phone lineup: five cards across, with additional cards in the same scroll row. */
@media (max-width: 700px) {
  .gw-lineup .sq {
    flex-wrap: nowrap;
    justify-content: flex-start;
    gap: 5px;
    padding: 12px 8px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
  }
  .gw-lineup .sc2 {
    flex-basis: calc((100% - 20px) / 5);
    gap: 4px;
  }
  .gw-lineup .cw { margin-bottom: 5px; }
  .gw-lineup .gw-card-mark.captain { width: 18px; height: 15px; font-size: 10px; }
  .gw-lineup .gw-card-events { gap: 2px; }
  .gw-lineup .gw-card-events > .event-icon {
    width: 14px;
    height: 14px;
    min-width: 14px;
    min-height: 14px;
    flex-basis: 14px;
  }
  .gw-lineup .cw .gw-card-events .event-icon :is(img, svg) {
    width: 10px;
    height: 10px;
    min-width: 10px;
    min-height: 10px;
  }
  .gw-lineup .lineup-score { gap: 2px; }
  .gw-lineup .lineup-mult { order: 1; flex: 0 0 100%; padding: 2px 0; font-size: 9px; }
  .gw-lineup .lineup-score .sp { min-width: 30px; min-height: 24px; padding: 3px 4px; font-size: 11px; }
  .gw-lineup .lineup-score .gw-card-mark { width: 13px; height: 13px; }
  .gw-lineup .gm { gap: 2px; padding: 4px 2px; max-width: 100%; font-size: 9px; white-space: nowrap; }
  .gw-lineup .gm .bd { width: 12px; height: 10px; font-size: 6px; }
  .gw-lineup .gm .match-live-dot { width: 5px; height: 5px; flex: 0 0 5px; }
}
.match-h2h{padding:16px;margin-top:12px}.match-h2h h2{margin:0 0 10px;font-size:16px}
.h2h-row{display:grid;grid-template-columns:minmax(70px,1fr) minmax(0,2fr) auto minmax(0,2fr) minmax(75px,1fr);gap:8px;align-items:center;padding:9px 4px;border-top:1px solid var(--line);color:inherit;text-decoration:none;font-size:12px}
.h2h-row time,.h2h-row small{color:var(--mute)}.h2h-home,.h2h-away{display:flex;align-items:center;gap:5px;min-width:0;overflow-wrap:anywhere}.h2h-home{justify-content:flex-end;text-align:right}.h2h-row .bd{width:17px;height:17px;flex:none}.h2h-row b{white-space:nowrap;text-align:center}.h2h-row small{text-align:right}.h2h-row:is(a):hover,.h2h-row:is(a):focus-visible{background:#8295ad20}
@media(max-width:560px){.h2h-row{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:4px 7px}.h2h-row time{grid-column:1/3;font-size:11px}.h2h-home{grid-row:2;grid-column:1}.h2h-row b{grid-row:2;grid-column:2}.h2h-away{grid-row:2;grid-column:3}.h2h-row small{grid-row:1;grid-column:3}.h2h-row .bd{width:13px;height:13px}}
.form-unknown-teams{display:inline-flex;align-items:center;justify-content:center;gap:2px}.form-unknown-teams .bd{width:13px;height:13px}
.centre-matches .ph{flex-wrap:wrap}.centre-matches .centre-tabs{flex-wrap:wrap;row-gap:7px;min-width:0}.centre-match-day{display:block;color:var(--mute);font-size:9px;line-height:1.2}
.h2h-row .h2h-outcome{display:flex;align-items:center;justify-content:flex-end;gap:4px}.h2h-outcome .bd{margin:0}.h2h-outcome.W b{color:#75daaa}.h2h-outcome.D b{color:var(--mute)}
.centre-form-filter{display:flex;justify-content:flex-end;padding:8px 18px;color:var(--mute);font-size:12px}.centre-form-filter select{margin-inline-start:4px}.centre-form-scores{display:flex;gap:10px;text-align:right}.centre-form-scores>span{display:grid;gap:2px}.centre-form-scores small{color:var(--mute);font-size:9px}
.centre-players{grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px;padding:12px 18px 18px}.centre-players a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;padding:12px}.centre-form-player{display:flex;align-items:center;gap:10px;min-width:0}.centre-form-player img{width:38px;height:38px;flex:none}.centre-form-player strong{display:block;line-height:1.2;overflow-wrap:anywhere}.centre-form-player small{display:block;margin-top:4px;color:var(--mute);font-size:11px}.centre-form-scores{gap:6px}.centre-form-scores .centre-form-score{min-width:41px;padding:5px 6px;border-radius:7px;justify-items:center;line-height:1.1}.centre-form-score.s5{background:var(--rating);color:var(--rating-ink)}.centre-form-score b{font-size:15px}.centre-form-score small{color:inherit;font-size:9px}
.gw-view-controls{display:flex;align-items:center;flex-wrap:wrap;gap:10px}.gw-leaderboards-link{display:inline-flex;align-items:center;padding:8px 13px;border:1px solid #839abb50;border-radius:9px;background:#192b49;color:#edf5ff;text-decoration:none;font-size:13px;font-weight:700;white-space:nowrap}.gw-leaderboards-link:is(:hover,:focus-visible){background:#263a5a}

/* Shared interface: navigation, page structure and controls. */
:root{
  --ui-control:#18263a;--ui-control-hover:#22344e;--ui-focus:#79b7ec;
  --ui-selected:#203b52;--ui-selected-ink:#d8efff;--ui-row:#1a293c;
  --ui-depth:0 3px 8px #060d1b45;--ui-motion:150ms cubic-bezier(.16,1,.3,1);
  --ui-gutter:clamp(14px,2.2vw,32px);--ui-section:clamp(18px,2.2vw,32px);
}
html[data-theme="light"]{
  --ui-control:#f4f8fc;--ui-control-hover:#e7f0f8;--ui-focus:#275c94;
  --ui-selected:#d8eaf8;--ui-selected-ink:#16446b;--ui-row:#ecf4fa;
  --ui-depth:0 3px 8px #29517a19;
}
body{accent-color:var(--ui-focus)}
::selection{background:var(--ui-selected);color:var(--ui-selected-ink)}
:where(button,a,input,select,summary,[tabindex]):focus-visible{outline:2px solid var(--ui-focus);outline-offset:2px}
#app{padding-inline:var(--ui-gutter);padding-bottom:clamp(36px,6vw,80px)}
#app :where(h1){text-wrap:balance}
#app :where(table,.tile,.form-item,.centre-form-score,.lineup-score){font-variant-numeric:tabular-nums}
#app :where(.top,.gallery-head){margin-top:0;margin-bottom:var(--ui-section)}
#app :where(.panel,.team-hero,.trade-side){min-width:0}
#app :where(.err,.empty,.loading-state){overflow-wrap:anywhere}
#app :where(.panel > .ph){gap:10px 16px}
#app :where(.panel > .ph) :is(h2,b){letter-spacing:-.014em}

header .header-actions{min-width:0}
header .header-actions .main-nav{order:0}
header .header-actions .profile-wrap{order:1}
header .header-actions .profile-link{outline:none;border:1px solid var(--line);box-shadow:none}
header .header-actions .profile-link:focus-visible{outline:2px solid var(--ui-focus);outline-offset:2px}
header .main-nav .nav-icon{
  min-width:38px;min-height:40px;border-radius:9px;gap:6px;
  box-shadow:none;transition:background-color var(--ui-motion),color var(--ui-motion);
}
header .main-nav .nav-icon svg{flex:none}
header .main-nav .nav-icon.active{background:var(--ui-selected);color:var(--ui-selected-ink)}
header .main-nav .nav-icon.active::after{display:none}
header .nav-label{display:none}
header .sw{box-shadow:var(--ui-depth);transition:border-color var(--ui-motion),box-shadow var(--ui-motion);min-width:0}
header .sw:focus-within{box-shadow:var(--ui-depth);border-color:var(--ui-focus)}
header #q{caret-color:var(--ui-focus)}
header .sug{max-height:min(60vh,420px);overflow-y:auto}
@media(min-width:1180px){
  header{grid-template-columns:auto minmax(220px,1fr) auto}
  header .main-nav .nav-icon{display:flex;width:auto;padding-inline:9px;flex-direction:row;align-items:center;justify-content:center}
  header .main-nav .nav-icon svg{width:17px;height:17px}
  header .nav-label{display:inline;font-size:12px;font-weight:650;white-space:nowrap}
}
@media(min-width:701px) and (max-width:1179px){
  header{grid-template-columns:max-content minmax(0,1fr) max-content;gap:14px}
  header .brand-zone .logo strong{font-size:12px}
  header .header-actions{gap:10px}
}
@media(max-width:700px){
  :root{--si-header:112px}
  header{height:var(--si-header);grid-template-columns:minmax(0,1fr) auto;grid-template-rows:40px 42px;padding:11px var(--ui-gutter);gap:8px}
  header .header-actions{gap:4px}
  header .main-nav{gap:1px}
  header .main-nav .nav-icon{width:38px;min-width:38px;height:40px;padding:0}
  header .main-nav .nav-icon svg{width:18px;height:18px}
  header .header-actions .profile-link{width:36px;height:36px}
  header .brand-zone .logo{padding:0;gap:5px;font-size:12px}
  header .brand-zone .logo .insights-divider{display:none}
  header .brand-zone .logo img{width:26px;height:26px;flex:none}
  header .brand-zone .logo strong{font-size:11px;overflow:hidden;text-overflow:ellipsis;min-width:0}
}
@media(max-width:365px){
  header .brand-zone .logo :is(.insights-divider,strong){display:none}
  header .main-nav .nav-icon{width:40px}
}

#app :is(.centre-tabs button,.league-control #leagueLabel,.gw-picker summary,.gw-leaderboards-link,.public-gw select,.public-rarity button,.reward-filters summary,.form-controls select,.form-controls button,.market-controls select,.match-back,.centre-form-filter select){
  min-height:36px;border:1px solid var(--line);border-radius:8px;
  background:var(--ui-control);color:var(--ink);box-shadow:var(--ui-depth);
  transition:background-color var(--ui-motion),border-color var(--ui-motion),box-shadow var(--ui-motion),transform var(--ui-motion);
}
#app :is(.centre-tabs button,.gw-picker summary,.gw-leaderboards-link,.public-rarity button,.reward-filters summary,.match-back){padding-inline:12px}
#app :is(.centre-tabs button[aria-pressed="true"],.public-rarity button[aria-pressed="true"],.public-rarity button.active,.league-control details[open] #leagueLabel,.gw-picker[open] summary,.reward-filters details[open] summary){background:var(--ui-selected);color:var(--ui-selected-ink);border-color:var(--ui-focus)}
@media(hover:hover){
  #app :is(.centre-tabs button,.league-control #leagueLabel,.gw-picker summary,.gw-leaderboards-link,.public-rarity button,.reward-filters summary,.form-controls select,.form-controls button,.match-back):hover{background:var(--ui-control-hover);transform:none;box-shadow:var(--ui-depth)}
}
#app :is(.centre-tabs button,.league-control #leagueLabel,.gw-picker summary,.gw-leaderboards-link,.public-rarity button,.reward-filters summary,.form-controls button,.match-back):active{transform:translateY(1px);box-shadow:none}
#app :is(button,select):disabled{opacity:.55;cursor:not-allowed;transform:none}
@keyframes ui-menu-open{from{opacity:.65;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
@media(prefers-reduced-motion:no-preference){
  :is(.gw-picker[open] .gw-menu,#leagueMenu[open] .league-dropdown,.account-menu:not([hidden])){animation:ui-menu-open 160ms cubic-bezier(.16,1,.3,1)}
}
@media(prefers-reduced-motion:reduce){
  #app :is(button,select,summary,.gw-leaderboards-link):active{transform:none}
}

/* Football centre keeps matches and standings equally easy to scan. */
.football-centre > h1{margin:0 0 var(--ui-section);line-height:1.05}
.football-centre .centre-grid{gap:var(--ui-section)}
.centre-grid > .panel > .ph{min-height:64px;padding:12px 16px}
.centre-matches .centre-tabs{gap:6px}
.centre-match{min-height:44px}
.centre-grid .centre-scroll :is(h3,th){letter-spacing:.015em}
.centre-scroll{scrollbar-color:var(--line) transparent}
html[data-theme="light"] .centre-grid .standing-live-row > td{background:#d9ebf8}
html[data-theme="light"] .centre-grid .standing-live-row > td:nth-last-child(2){color:#744908}
.centre-grid .centre-form .centre-players{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 20px}
.centre-grid .centre-form .centre-players a{border:0;border-radius:0;border-top:1px solid var(--line);padding:12px 4px}
.centre-grid .centre-form .centre-players a:hover,.centre-grid .centre-news a:hover{background:var(--ui-row)}
.centre-form-filter{padding-block:8px 3px}
.centre-form-score{font-variant-numeric:tabular-nums}
@media(min-width:901px){
  .football-centre .centre-grid{grid-template-columns:minmax(0,1fr) minmax(0,1.18fr)}
}
@media(max-width:600px){
  .centre-grid > .panel > .ph{min-height:58px;padding:12px}
  .centre-matches .centre-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;width:100%}
  #app .centre-tabs button{padding:4px 2px;min-height:40px;font-size:10px;line-height:1.2;white-space:normal}
  .centre-grid .centre-scroll{height:clamp(270px,48vh,390px)}
  #centreTable table{min-width:0}
  #centreTable :is(th,td):first-child{width:8%;padding-inline:3px;white-space:nowrap}
  #centreTable .standing-move{font-size:8px}
  #centreTable :is(th,td):last-child{width:20%;padding-left:5px}
  #centreTable :is(th,td):nth-child(2) .standing-team{white-space:normal;overflow-wrap:anywhere}
  .centre-grid .centre-form .centre-players{padding-inline:12px}
}

/* Keep related Gameweek filters together, with room for long competition names. */
.public-gw .public-gw-controls{
  display:grid;grid-template-columns:minmax(110px,.8fr) minmax(110px,.8fr) minmax(250px,1.55fr) minmax(150px,1fr);
  gap:12px;align-items:end;padding:14px;border:1px solid var(--line);border-radius:12px;background:var(--card)
}
.public-gw-controls > *{min-width:0;max-width:100%}
.public-gw-controls select{width:100%;max-width:100%}
.public-gw-controls .public-rarity{margin:0}
#publicRanks{overflow-x:auto}
#publicRanks table{min-width:430px}
.gw-view-controls{gap:8px}
@media(max-width:850px){
  .public-gw .public-gw-controls{grid-template-columns:1fr 1fr}
  .public-gw-controls .public-rarity,.public-gw-controls > label:last-child{grid-column:1/-1}
}
@media(max-width:460px){
  .public-gw .public-gw-controls{padding:10px;gap:10px}
  #app .public-rarity button{padding-inline:8px}
}

/* Scoreboards and lineups reflow independently of the pitch artwork. */
.match-dialog-field .gh,.match-dialog-field .match-benches,.match-dialog-field .match-h2h{min-width:0}
.gh{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:12px}
.gh .gt:last-child{justify-self:end;text-align:right}
.gh > b{text-align:center;white-space:nowrap}
.match-pitch-wrap{max-width:100%;overflow-x:auto}
.match-benches,.match-h2h{margin-top:var(--ui-section)}
@media(max-width:650px){
  .gh{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);padding-inline:10px;gap:8px}
  .gh .gt{min-width:0;white-space:normal;overflow-wrap:anywhere}
  .gh .gt .bd{width:26px;height:20px;margin-inline:2px;flex:none}
  .gh > b{font-size:clamp(19px,5.5vw,28px);white-space:nowrap}
  .match-benches,.match-h2h{padding:12px}
}

/* Profiles, saved cards and drafts use the same spacing grid. */
.team-hero{margin-bottom:var(--ui-section)}
.player-page .hero{margin-top:clamp(16px,2vw,30px);margin-bottom:var(--ui-section);box-shadow:none}
.player-page .single-price,.player-page .matches-panel{margin-top:var(--ui-section)}
.player-page .market-controls,.player-page .form-controls{row-gap:8px}
.player-page .performance-title{min-width:0;flex-wrap:wrap}
.player-page #performanceTotals{max-width:100%;flex-wrap:wrap}
.gallery-toolbar,.reward-filters{gap:10px}
.builder-page .builder-slots{grid-template-columns:repeat(5,minmax(0,1fr));overflow:visible}
.builder-page .builder-slot{min-width:0}
.builder-page .builder-slot small{overflow-wrap:anywhere}
@media(max-width:600px){
  .player-page .hero .hi{min-width:0;padding:16px 12px}
  .player-page .hero .hi h1{font-size:clamp(22px,6vw,30px);overflow-wrap:anywhere}
  .player-page .hero .hv{min-height:150px}
  .player-page .form-controls{display:grid;grid-template-columns:1fr 1fr;width:100%}
  .player-page .form-controls > :last-child{grid-column:1/-1}
  .player-page .form-controls select{min-width:0;width:100%}
  .builder-page .builder-slots{gap:5px}
  .builder-page .builder-slot{padding:4px;min-height:84px;min-width:0}
  .builder-page .builder-slot small{font-size:10px}
}


.workspace-page{max-width:1280px;margin-inline:auto}
.workspace-page > h1{margin:0 0 18px}
.workspace-page h2{margin:0 0 12px;font-size:17px;letter-spacing:-.02em}
.workspace-page h2 small{float:right;color:var(--mute);font-size:12px;font-weight:600}
.workspace-block{padding:16px;margin-bottom:16px}
.account-identity{display:flex;align-items:center;flex-wrap:wrap;gap:14px;padding:18px;margin-bottom:18px}
.account-identity h2{margin:0 0 3px}.account-identity small{color:var(--mute)}
.account-identity .account-photo{width:56px;height:56px;border-radius:50%;object-fit:cover}
.account-identity .workspace-actions{margin-left:auto}
.workspace-actions{display:flex;align-items:end;flex-wrap:wrap;gap:8px;margin-block:10px}
.workspace-actions .pill{text-decoration:none}
.workspace-tabs{margin-bottom:14px}
.workspace-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:12px}
.workspace-filters label,.builder-save label{display:grid;gap:5px;font-size:12px;color:var(--mute);font-weight:650}
.workspace-page :is(input,select){min-width:0;width:100%;min-height:37px;padding:7px 9px;background:var(--ui-control);color:var(--ink);border:1px solid var(--line);border-radius:7px;font:inherit}
.workspace-page :is(input,select):focus-visible{outline-color:var(--ui-focus)}
.gallery-rarities{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.gallery-rarity{min-width:40px;min-height:38px;display:grid;place-items:center;background:var(--ui-control);color:var(--ink);border:1px solid var(--line);border-radius:7px;cursor:pointer}
.gallery-rarity svg{width:16px;height:20px}.gallery-rarity.limited{color:#f2b745}.gallery-rarity.rare{color:#ed686c}.gallery-rarity.super_rare{color:#72b9fb}.gallery-rarity.unique{color:#afb9cc}.gallery-rarity.custom_series{color:#c79df6}.gallery-rarity.common{color:#e0e9f3}
.gallery-rarity[aria-pressed="true"]{border-color:var(--ui-focus);background:var(--ui-selected)}
.gallery-count{margin:8px 0 14px;color:var(--mute);font-variant-numeric:tabular-nums}
.workspace-page .gallery-stats{grid-template-columns:repeat(3,minmax(0,1fr))}.workspace-page .gallery-stats>div{min-width:0;padding-inline:3px}.gallery-card-art{display:block}.gallery-card-name{display:block;color:inherit;text-decoration:none}.gallery-card-name:hover{text-decoration:underline}
.builder-layout{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(270px,1fr);gap:16px}
.builder-main,.builder-side{min-width:0}
.builder-main .workspace-filters{margin-bottom:18px}
.builder-workspace .builder-slots{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;overflow:visible}
.builder-draft-player,.builder-workspace .builder-empty-slot{min-width:0;min-height:100px;border:1px solid var(--line);border-radius:8px}
.builder-draft-player{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px 5px;text-align:center}
.builder-draft-player img{width:38px;height:38px;object-fit:contain}
.builder-draft-player strong{font-size:12px;overflow-wrap:anywhere}.builder-draft-player small{font-variant-numeric:tabular-nums;color:var(--mute)}
.builder-workspace .builder-empty-slot{display:grid;place-items:center;text-align:center;background:transparent;color:var(--mute);font-size:12px}
.builder-draft-player .builder-remove{padding:3px 5px;min-height:30px;font-size:11px}
.builder-season{width:100%}.builder-season select{font-size:10px;min-height:30px;padding:3px 0}
.builder-results-list{list-style:none;padding:0;margin:12px 0 0;max-height:350px;overflow:auto}
.builder-results-list li{display:flex;border-top:1px solid var(--line)}
.builder-results-list button{min-height:44px;display:flex;align-items:center;gap:8px;width:100%;padding:8px;background:transparent;color:var(--ink);border:0;text-align:left;cursor:pointer}
.builder-results-list button:hover{background:var(--ui-row)}.builder-results-list button:disabled{opacity:.5;cursor:default}
.builder-results-list button > :last-child{margin-left:auto;font-size:11px;color:var(--mute)}
.builder-results-list button[data-delete]{width:auto;color:var(--mute)}
.builder-results-list img{width:30px;height:30px;object-fit:contain}
.builder-results-list small{display:block;color:var(--mute);font-size:11px}
.builder-summary,.builder-average{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);color:var(--mute)}
.builder-average strong,.builder-summary strong{font-variant-numeric:tabular-nums;color:var(--ink)}
.lineup-history-chart{display:flex;align-items:end;gap:8px;overflow:auto;padding:10px 4px}
.lineup-week{flex:none;width:44px;height:160px;display:grid;grid-template-rows:18px 1fr 20px;align-items:end;text-align:center;font-size:10px;color:var(--mute)}
.lineup-week-value{font-variant-numeric:tabular-nums;color:var(--ink);font-weight:700}
.lineup-week-bar{height:var(--total);background:#4caf9d;border-radius:4px 4px 0 0}
.lineup-week.partial .lineup-week-bar{background:var(--line)}
.visually-hidden{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.settings-link{display:grid;place-items:center;width:34px;height:34px;color:var(--mute);border:1px solid var(--line);border-radius:8px}.settings-link svg{width:17px;height:17px}.settings-link:hover{background:var(--ui-control-hover)}
.header-actions .profile-wrap{display:flex;align-items:center;gap:8px}
@media(max-width:780px){.builder-layout{grid-template-columns:1fr}}
@media(max-width:700px){.header-actions .settings-link{display:none}}
@media(max-width:480px){.builder-workspace .builder-slots{gap:3px}.builder-draft-player{padding:5px 2px}.builder-draft-player strong{font-size:10px}.workspace-block{padding:12px}.account-identity .workspace-actions{margin-left:0}}
html[data-theme="light"]{--centre-ink:var(--ink);--centre-muted:var(--mute);--centre-panel:#fff;--centre-line:#c7d3e2}
html[data-theme="light"] :is(header,.account-menu,.sug,.gw-menu,.league-dropdown,.reward-options,.player-compact,.insight-tip){background:#f6faff;color:var(--ink);border-color:var(--line)}
html[data-theme="light"] :is(.public-gw th,#centreTable thead th,.centre-grid h3,.track-panel th,.gh,.gw-option,.trade-side,.gallery-stats>div,.lineup-mult,.profile-status,.builder-workspace .builder-empty-slot){background:#e8f1f9;color:var(--ink);border-color:var(--line)}
html[data-theme="light"] :is(.centre-match,.centre-match b,.standing-team,.trade-player-text b,.gallery-card-name,.gh .gt,.gh > b,.public-gw a,.profile-tabs a,.gw-results .r){color:var(--ink)}
html[data-theme="light"] :is(.trade-player-text small,.trade-explanation,.gallery-card-type,.gallery-stats small,.profile-tabs a:not(.on),.future-time){color:var(--mute)}
html[data-theme="light"] :is(.pill,.role .position-chip,.role .rl,.market-controls select,.gallery-rarity){background:var(--ui-control);border-color:var(--line)}
html[data-theme="light"] .gallery-rarity.common{color:#53677c}
html[data-theme="light"] .gallery-rarity[aria-pressed="true"]{border-color:var(--ui-focus);background:var(--ui-selected)}

.form-opponent{gap:2px}.form-opponent .form-sub{width:14px;height:14px;flex:none}.form-opponent .form-sub svg{width:10px;height:10px}
a.trade-player{color:inherit;text-decoration:none}a.trade-player:hover .trade-player-text b{text-decoration:underline}a.trade-player:focus-visible{outline-offset:-2px}

.trade-comparison .trade-sides{grid-template-columns:minmax(0,1fr) 32px minmax(0,1fr)}
.trade-comparison .trade-side{padding:clamp(12px,2vw,22px)}
.trade-comparison .trade-side-head{padding-bottom:12px;border-color:var(--line)}
.trade-side-head>span,.trade-cash strong,.trade-player-text b,.trade-total{color:var(--ink)}
.trade-comparison .trade-cash{border:0;padding:12px 0;line-height:1.3;color:var(--mute)}
.trade-comparison .trade-card-list{display:block;padding:0}
.trade-list-head,.trade-comparison .trade-player{display:grid;align-items:center;gap:10px}
.trade-list-head{grid-template-columns:minmax(0,1fr) auto;padding:8px 0;border-block:1px solid var(--line);color:var(--mute);font-size:11px;font-weight:650}
.trade-comparison .trade-player{grid-template-columns:32px minmax(0,1fr) auto;min-height:52px;padding:7px 0;background:transparent;border-radius:0;border-bottom:1px solid var(--line)}
.trade-comparison a.trade-player:hover{background:var(--ui-row)}
.trade-comparison .trade-art img{width:32px;height:45px;object-fit:contain}
.trade-comparison .trade-player-text b{font:700 13px/1.25 Manrope,sans-serif}
.trade-comparison .trade-player-text small{color:var(--mute);font-size:11px}
.trade-card-floor{color:var(--ink);font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums;text-align:right}
.trade-card-floor[data-price-state="priced"]{font-weight:750}
.trade-card-floor[data-price-state="missing"],.trade-card-floor[data-price-state="pending"],.trade-explanation{color:var(--mute)}
.trade-explanation{font-size:11px;line-height:1.4}.trade-explanation:empty{display:none}
.trade-explanation[data-price-state="missing"]{color:#f3cf96}
html[data-theme="light"] .trade-explanation[data-price-state="missing"]{color:#704707}
.trade-comparison .trade-exchange{align-self:start;margin-top:18px}
@media(max-width:700px){
  .trade-comparison .trade-sides{grid-template-columns:minmax(0,1fr)}
  .trade-comparison .trade-exchange{margin-top:0}
  .trade-comparison .trade-side{padding:14px}
}

.price-rarities{display:inline-flex;gap:5px;align-items:center}.price-rarities button{padding:4px 9px;min-height:32px}.price-rarities svg{width:14px;height:18px;display:block}.price-rarities button[aria-pressed="true"]{border-color:currentColor;background:var(--panel2,#1b293d)}.price-legend,.price-summary{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;margin:10px 0}.price-legend span{display:inline-flex;align-items:center;gap:5px}.price-legend svg{width:16px;height:16px;overflow:visible}.price-line{width:100%;display:block}.price-point{cursor:pointer;outline:none}.price-point:is(:hover,:focus-visible){stroke:currentColor;stroke-width:2}.price-detail{min-height:1.5em;margin-top:8px;font-size:.875rem}.price-grid{stroke:currentColor;opacity:.16}.price-axis{fill:currentColor;font-size:11px}.price-rarities .limited{color:#edbd56}.price-rarities .rare{color:#fb7880}.price-rarities .super_rare{color:#77aefa}.price-rarities .unique{color:#aab3c1}
.price-grid line{stroke:currentColor;opacity:.16}.price-grid text,.price-dates{fill:currentColor;font-size:11px}.price-grid{stroke:none;opacity:1}.price-kind-auction{fill:#edbd56}.price-kind-trade{fill:#c29aea}.price-kind-public_offer{fill:#56b4ee}.price-kind-direct_offer,.price-kind-instant_buy,.price-kind-unknown{fill:#a0aebf}.price-kind-unknown{stroke:#a0aebf}
.price-chart-key,.price-overview{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;margin:10px 0}.price-overview{justify-content:space-between}.price-overview div{display:grid;gap:4px}.price-overview strong{font-size:1.4rem}.price-chart-key span{display:inline-flex;align-items:center;gap:5px}.price-chart-key svg{width:16px;height:16px}.price-sale-detail{min-height:1.5em;margin-top:8px;font-size:.875rem}.price-hit{fill:transparent;stroke:none}.price-point.is-selected> :last-child,.price-point:focus-visible> :last-child{stroke:currentColor;stroke-width:2}.price-line>line{stroke:currentColor;opacity:.16}.price-line>text{fill:currentColor;font-size:11px}
.club-roster-labels,.club-player-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(48px,12%) minmax(48px,12%) minmax(65px,15%);align-items:center;gap:8px;padding:9px clamp(8px,2vw,22px);text-align:center}.club-roster-labels{font-size:.75rem;color:var(--muted,#a9bfd3)}.club-roster-labels>:first-child{text-align:left}.club-player-row{border-top:1px solid var(--line,#28374b);color:inherit;text-decoration:none;min-height:48px}.club-player-row:hover{background:#6db3ff16}.club-position{background:#6db3ff18;padding:7px clamp(8px,2vw,22px);font-size:.8rem;font-weight:650}.club-player{display:flex;align-items:center;gap:8px;text-align:left;min-width:0}.club-player img{width:32px;height:32px;object-fit:contain;flex:none}.club-player strong{overflow-wrap:anywhere}.club-player small,.club-form small{display:block;font-size:.7rem;opacity:.8}.club-form,.club-floor{font-variant-numeric:tabular-nums}.price-chart-frame .price-line{min-width:0}.price-trend{fill:none;stroke:#2385f4;stroke-width:2;vector-effect:non-scaling-stroke}.price-chart-key .price-kind-auction,.price-chart-key .price-kind-public_offer,.price-chart-key .price-kind-trade,.price-point{fill:#6db3ff}.price-chart-key .price-kind-unknown,.price-point.price-kind-unknown{stroke:#6db3ff}.price-overview small{color:inherit}
.form-opponent .form-sub.out{background:#ffe4e4;color:#bc414a}.form-opponent:has(.form-sub){overflow:visible}
.player-page .player-lower .price-panel{background:var(--card)}.price-zoom{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:6px;margin:4px 0 8px}.price-zoom button{min-width:34px;min-height:34px}.price-zoom button:disabled{opacity:.5;cursor:default}.price-zoom input{width:100px;accent-color:#2385f4}.price-zoom input:disabled{display:none}.player-page .form-chart-v2 .form-opponent{height:40px;flex-direction:column;gap:0}.form-sub-slot{display:flex;justify-content:center;align-items:center;gap:2px;height:15px;flex:none}.player-page .form-chart-v2 .future-teams{margin-top:15px}.player-page .form-chart-v2{height:355px}
.gallery-valuation{padding:16px 20px;display:grid;gap:4px;margin-bottom:12px}.gallery-valuation span,.gallery-valuation small{color:var(--mute);font-size:12px}.gallery-valuation strong{font-size:clamp(22px,3vw,30px);font-variant-numeric:tabular-nums}.gallery-sales{margin-top:10px;padding-top:9px;border-top:1px solid var(--line);font-size:12px}.gallery-sales summary{cursor:pointer;font-weight:650}.gallery-sales-list{display:grid;gap:6px;margin-top:8px;color:var(--mute)}.gallery-sale{display:flex;align-items:baseline;justify-content:space-between;gap:4px}.gallery-sale span{display:flex;flex-wrap:wrap;align-items:center;gap:4px}.gallery-sale time{font-size:10px}.gallery-sale svg{width:14px;height:14px;flex:none}.gallery-sale b{color:var(--txt,inherit);white-space:nowrap;font-variant-numeric:tabular-nums}
/* Shared navigation, market controls and squad reports */
.quick-settings{position:relative}.quick-settings summary{cursor:pointer;list-style:none}.quick-settings summary::-webkit-details-marker{display:none}.settings-pop{position:absolute;z-index:100;right:0;top:calc(100% + 8px);min-width:195px;padding:12px;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 26px #0004}.settings-pop label,.settings-pop a{display:flex;align-items:center;justify-content:space-between;padding:8px;gap:12px;color:var(--ink)}
.header-actions :is(.nav-icon,.profile-link,.settings-link),.workspace-actions .pill,.market-controls select{border:1px solid var(--line);border-radius:9px;background:var(--card);color:var(--ink);box-shadow:0 2px 0 var(--line)}:where(button,a,select,summary,input):focus-visible{outline:2px solid var(--si-accent);outline-offset:2px}
.favorite{border:0;background:transparent;color:var(--mute);cursor:pointer;font:20px/1 sans-serif;padding:6px}.favorite[aria-pressed=true]{color:#e7b84a}html:not([data-signed-in]) .favorite,.league-option-row:has([data-league][hidden]){display:none}
.league-dropdown #leagueOptions{overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable}
#leagueOptions .league-option-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:2px;width:100%;min-width:0}
#leagueOptions .league-option-row:has([data-league][hidden]){display:none}
#leagueOptions .league-option-row [data-league]{display:grid;grid-template-columns:minmax(0,1fr) 20px;min-width:0;width:100%;gap:8px;align-items:center;min-height:40px;padding:6px 8px}
#leagueOptions .league-option-row [data-league] span{white-space:normal;overflow-wrap:anywhere;text-align:start}
#leagueOptions .league-option-row .favorite{display:grid;place-items:center;width:34px;height:38px;min-width:0;padding:0;background:transparent;color:var(--mute)}
#leagueOptions .favorite[aria-pressed="true"]{color:#e7b84a}
#leagueOptions .league-no-results{margin:0;padding:12px 8px;color:var(--mute)}#leagueOptions .favorite:hover{background:var(--line)}
html:not([data-signed-in]) #leagueOptions .favorite{display:none}
.favorite svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.7;vertical-align:middle}.favorite[aria-pressed="true"] svg{fill:currentColor}
.centre-news .report-row{display:grid;grid-template-columns:40px minmax(0,1fr) 22px;gap:4px 10px;align-items:center;padding:12px}.report-row .report-photo{grid-row:span 3;width:40px;height:46px;object-fit:contain}.report-row>svg,.report-row span svg{width:16px;height:16px;fill:currentColor;color:var(--si-accent)}.report-row small{grid-column:2 / -1}.centre-form-player small .mini-crest,.report-row .mini-crest{width:16px;height:16px;object-fit:contain;vertical-align:middle;margin-right:5px}
.rarity-summary{color:var(--mute);font-size:.86rem;padding-block:6px}.account-identity+.workspace-block #galleryValue{font-size:clamp(1.1rem,2vw,1.5rem);font-weight:700;padding-block:12px;font-variant-numeric:tabular-nums}
.player-page .hero .hv{clip-path:inset(-40% 0 0);align-self:stretch}.player-page .hero .hv img{bottom:0;max-width:100%;object-position:center bottom}
.price-zoom{display:flex;align-items:center;flex-wrap:wrap;gap:8px;color:var(--mute)}.price-zoom:has(input[aria-label="Move across price history"]:disabled)>span{display:none}.price-zoom label{display:inline-flex;align-items:center;gap:6px}.price-zoom input{max-width:100px;accent-color:var(--si-accent)}.price-chart-key{gap:14px;flex-wrap:wrap;font-size:.85rem}.price-chart-key svg{width:18px;height:18px}
#priceChart .price-kind-auction{fill:#e9ae47}#priceChart .price-kind-public_offer{fill:#5ca8ea}#priceChart .price-kind-direct_offer{fill:#c38ee4}#priceChart .price-kind-instant_buy{fill:#53bc9c}#priceChart .price-kind-trade{fill:#ea8768}#priceChart .price-kind-unknown{stroke:var(--mute)}#priceChart .price-point>:last-child{transform:scale(1.18)}
:is(.price-rarities,.gallery-rarities,.reward-rarities) .unique,.gallery-rarity.unique,.reward-rarity.unique{color:#27282d}.unique svg{filter:drop-shadow(0 0 1px #cdd2da)}
@media(max-width:680px){.workspace-actions,.market-controls{flex-wrap:wrap}.settings-pop{max-width:85vw}.price-zoom input{max-width:84px}.league-option-row .favorite,.quick-settings summary{min-height:40px}.price-chart-key{gap:8px 12px}}
.header-actions .quick-settings .settings-link{display:inline-grid;place-items:center;width:40px;height:40px;min-width:40px;padding:0;cursor:pointer}.quick-settings .settings-link[aria-expanded=true]{border-color:var(--si-accent)}.quick-settings .settings-pop[hidden]{display:none}.quick-settings .settings-pop{z-index:110;width:min(240px,calc(100vw - 24px));padding:6px}.quick-settings .settings-pop label,.quick-settings .settings-pop a{min-height:42px}.quick-settings .settings-pop a{border-top:1px solid var(--line);border-radius:0}.quick-settings .settings-pop select{min-width:90px}.quick-settings .settings-link svg{display:block;width:18px;height:18px}
.market-summary{display:flex;align-items:end;flex-wrap:wrap;gap:14px clamp(24px,4vw,60px);padding:0 0 18px;border-bottom:1px solid var(--line)}.market-summary>div{display:grid;gap:4px}.market-summary small,.market-coverage{color:var(--mute)}.market-summary strong{font-size:1.65rem}.market-summary b{font-size:1.16rem}.market-summary :is(strong,b){line-height:1.2;font-variant-numeric:tabular-nums}.market-view{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:14px 0}.market-switch{display:inline-flex;border:1px solid var(--line);border-radius:8px;padding:2px}.market-switch button,.market-range summary{background:transparent;color:var(--mute);font:inherit;font-size:.8rem;padding:7px 10px;border:0;border-radius:6px;cursor:pointer}.market-switch button[aria-pressed=true]{background:var(--line);color:var(--ink)}.market-range{position:relative}.market-range summary{list-style:none}.market-range summary::before{content:none}.market-range .price-zoom{position:absolute;z-index:3;right:0;top:100%;padding:10px;background:var(--card);border:1px solid var(--line);border-radius:8px;min-width:160px}.market-range .price-zoom label{width:100%;justify-content:space-between}.market-range label:has(input:disabled){display:none}.market-range:has([data-scale]:disabled){visibility:hidden}
#priceChart .price-trend{fill:none;stroke:var(--si-accent);stroke-width:2.3;stroke-linejoin:round}#priceChart .price-kind-median{fill:var(--si-accent)}#priceChart .price-point>:last-child{transform:none}#priceChart .price-line{max-height:none;height:auto}#priceChart .price-chart-key{min-height:24px;margin-top:8px}.median-key::before{content:'';display:inline-block;width:20px;height:2px;vertical-align:middle;background:var(--si-accent);margin-right:7px}.market-coverage{display:block;margin-top:6px}
.scarcity-card{width:15px;height:20px;display:inline-block;vertical-align:middle;flex:none}.scarcity-stack{display:inline-flex;align-items:center;padding-right:3px}.scarcity-stack .scarcity-card+.scarcity-card{margin-left:-7px}.gallery-rarity.unique svg,.reward-rarity.unique svg{filter:none}
.collection-view{--surface:#151517;--tile:#222225;--label:#b8bac0;--fg:#f6f6f8;color:var(--fg);display:grid;gap:14px}.collection-view :is(.collection-head,.collection-account,.collection-tools,.gallery-card){background:var(--surface);border:0;border-radius:7px}.collection-head,.collection-account,.collection-tools{padding:14px}.collection-title,.collection-account>summary{display:flex;align-items:center;gap:12px}.collection-title small{display:block;color:var(--label);margin-top:3px}.collection-title [data-owner-image],.collection-account [data-owner-image]{width:42px;height:42px;border-radius:6px;overflow:hidden;display:grid;place-items:center;background:var(--tile)}.collection-view [data-owner-image] img{width:100%;height:100%;object-fit:cover}.collection-view button,.collection-view input,.collection-view select{background:var(--tile);color:var(--fg);border:1px solid transparent;border-radius:5px;font:inherit;min-height:36px}.collection-view button{cursor:pointer;padding:5px 12px}.collection-view input{padding:8px 12px;min-width:0}.collection-refresh,.collection-account>summary>span:last-child{margin-left:auto}.collection-account>summary{cursor:pointer;font-size:1.05rem}.collection-account>summary:before{content:none}.collection-account>summary>span:last-child{font-size:.78rem;color:var(--label)}.collection-account>summary:after{content:'⌄'}.collection-account .gallery-valuation{padding:12px 0 0;background:none}.collection-search-row{display:flex;gap:8px;margin-top:10px}.collection-manager{flex:1;min-width:0;position:relative}.collection-view button:focus-visible,.collection-view input:focus-visible{outline:2px solid var(--si-accent)}.collection-manager input{width:100%}#managerHits{position:absolute;z-index:4;inset:100% 0 auto;padding:8px;background:var(--tile);border-radius:5px}#managerHits a{display:flex;align-items:center;gap:8px;padding:8px;color:inherit}#managerHits img{width:24px;height:24px;border-radius:50%}
.collection-tools{display:grid;grid-template-columns:minmax(120px,1fr) minmax(175px,1fr) auto;gap:8px;padding:9px}.collection-view .gallery-rarities{display:flex;background:var(--tile);gap:2px;padding:2px;border-radius:5px}.collection-tools [data-rarity]{flex:1;padding:4px}.collection-tools [aria-pressed=true]{background:var(--surface);border-color:#ffffff24}.collection-tools #galleryExtra:not([hidden]){grid-column:1/-1;display:flex;gap:14px;align-items:end;flex-wrap:wrap}.collection-tools label{display:grid;gap:3px;color:var(--label);font-size:.8rem}.collection-count{display:flex;align-items:center;justify-content:space-between;padding:0 0 10px}.collection-count small{color:var(--mute)}.collection-count b{color:var(--ink)}
.collection-view .gallery-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;align-items:start}.collection-view .gallery-card-art{padding:9px 10px 0}.collection-view .gallery-card-art img{width:100%;height:auto;aspect-ratio:0.66;object-fit:contain}.collection-view .gallery-card-info{padding:7px 9px 9px}.collection-listing,.collection-metrics>div{background:var(--tile);border-radius:3px;padding:5px;text-align:center}.collection-form,.collection-metrics{display:grid;gap:4px}.collection-form{grid-template-columns:repeat(3,1fr);margin:5px 8%}.collection-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.collection-form small,.collection-metrics small{display:block;color:var(--label);font-size:9px;font-weight:650;text-transform:uppercase}.collection-form .sp{min-width:0;margin:2px auto}.collection-metrics b{font-size:13px;font-variant-numeric:tabular-nums}.collection-view .gallery-sales{margin:6px 0 0}.collection-view .gallery-sales summary{font-size:11px;color:var(--label)}
html[data-theme=light] .collection-view{--surface:#fff;--tile:#edf0f4;--label:#4e5969;--fg:#182331}
@media(max-width:950px){.collection-view .gallery-cards{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(max-width:700px){.collection-view .gallery-cards{grid-template-columns:repeat(3,minmax(0,1fr))}.collection-tools{grid-template-columns:minmax(0,1fr) auto}.collection-tools #galleryPlayer{grid-column:1/-1}}@media(max-width:520px){.collection-view .gallery-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.collection-view .gallery-card-info{padding:5px}.collection-tools [data-rarity]{min-width:30px}}

/* Matchday system: the single source for surfaces, type, radius and controls.
   Floodlit stands at night: charcoal and graphite, chalk-white text, scoreboard amber
   only on the selection and the main action. Rich colour is left to the Sorare cards,
   crests and score ratings. Earlier layers above only set layout; this block wins. */
:root{
  --bg:#1B1B1C;--card:#252526;--raised:#2E2E30;--sunk:#161617;
  --line:rgb(237 237 235 / 8%);--line-strong:rgb(237 237 235 / 14%);
  --ink:#EDEDEB;--mute:#A8A6A1;--quiet:#85837E;
  --accent:#FFD052;--accent-ink:#1F1A0D;--accent-soft:rgb(255 208 82 / 12%);
  --live-ink:#FF7A6E;--good:#4CC38A;--bad:#E5484D;
  --ui-control:var(--raised);--ui-control-hover:#38383A;--ui-selected:var(--accent-soft);--ui-selected-ink:var(--accent);
  --ui-focus:#FFE08A;--ui-row:#2A2A2C;--si-accent:var(--ui-focus);--g:var(--card);
  --stand-amber:var(--accent);--stand-active:var(--accent-soft);--stand-rule:transparent;
  --key-yellow:var(--accent);--key-edge:transparent;--key-base:rgb(0 0 0 / 45%);
  --ground-foot:var(--bg);
  --r-panel:14px;--r-card:12px;--r-ctl:8px;
  --ease:cubic-bezier(.22,1,.36,1);
  --mono:'JetBrains Mono',ui-monospace,monospace;
  --si-header:64px;color-scheme:dark
}
html[data-theme=light]{
  --bg:#F2F1EE;--card:#FFFFFF;--raised:#F4F3EF;--sunk:#EAE8E3;
  --line:rgb(36 36 35 / 9%);--line-strong:rgb(36 36 35 / 16%);
  --ink:#242423;--mute:#5F5D58;--quiet:#77746E;
  --accent:#FFD052;--accent-ink:#1F1A0D;--accent-soft:#FFF2C7;
  --live-ink:#B23A2E;--ui-control-hover:#ECEAE4;--ui-selected-ink:#5A4106;--ui-focus:#7A5600;--ui-row:#F3EFE3;
  --key-base:rgb(36 36 35 / 22%);color-scheme:light
}
html .football-centre,html[data-theme=light] .football-centre{--centre-bg:var(--bg);--centre-panel:var(--card);--centre-line:var(--line);--centre-ink:var(--ink);--centre-muted:var(--mute);--centre-accent:var(--accent)}
html .collection-view,html[data-theme=light] .collection-view{--surface:var(--card);--tile:var(--raised);--label:var(--mute);--fg:var(--ink)}
.s0{--rating:#FF776C;--rating-ink:#2A0E0B}.s1{--rating:#FFA652;--rating-ink:#2A1606}.s2{--rating:#F6D653;--rating-ink:#2A2306}
.s3{--rating:#B5DE58;--rating-ink:#18240A}.s4{--rating:#48D5B0;--rating-ink:#062A20}.s5{--rating:#22BD72;--rating-ink:#062A17}
::selection{background:var(--accent);color:var(--accent-ink)}

/* Ground: one flat colour, no washes or moving light */
html,html body,html[data-theme=light] body{background:var(--bg);color:var(--ink)}
body{font-family:'DM Sans',system-ui,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
body::before{content:none!important;animation:none!important}

/* Type: hierarchy by size and colour, sentence case, figures in mono like a scoreboard */
h1,.top h1,.football-centre>h1,.workspace-page>h1,.public-gw h1{font-size:clamp(24px,2.4vw,32px);line-height:1.15;letter-spacing:-.02em;font-weight:600}
th,.matches-panel th,.public-gw th{text-transform:none!important;letter-spacing:0!important;font-size:12px!important;font-weight:500;color:var(--quiet)!important}
:is(.gallery-stats small,.collection-form small,.collection-metrics small,.gw-unit,.tile small,.profile-status,.home-kicker,.team-kind){text-transform:none!important;letter-spacing:0!important}
:is(.sp,.centre-match>b,.gh>b,.ph .r b,.gw-results .r b,.form-label,.compact-score,.centre-form-score b,.lineup-mult,.tile strong,.stat b,
  .market-summary :is(strong,b),.price-summary b,.trade-total,.trade-card-floor,.team-count,#centreTable td:not(:nth-child(2)),.public-gw td:last-child,.gallery-stats b,.collection-metrics b,.builder-average strong){
  font-family:var(--mono);font-variant-numeric:tabular-nums;letter-spacing:0}
.sp{font-weight:600}

/* Header: quiet chrome, the active page in amber */
html body>header{height:var(--si-header);background:var(--sunk);border-bottom:1px solid var(--line);box-shadow:none}
.brand-zone .logo{gap:10px}.brand-zone .logo .insights-divider{display:none}
.brand-zone .logo strong{font:600 15px 'DM Sans',sans-serif;letter-spacing:-.01em;color:var(--ink)}
.brand-zone .logo .insights-card-mark{width:28px;height:28px}
html body header .sw{box-shadow:none;border-radius:var(--r-ctl)!important;outline:none}
html body header .sw input{height:40px;background:var(--raised);border:1px solid var(--line);border-radius:var(--r-ctl);color:var(--ink);font-size:13px}
html body header .sw:focus-within input{border-color:var(--ui-focus)}
html body header .main-nav .nav-icon,html body header .main-nav .nav-icon:is(:hover,:active,.active){
  background:transparent;border:0;box-shadow:none!important;clip-path:none!important;border-radius:var(--r-ctl)!important;color:var(--mute);transform:none}
html body header .main-nav .nav-icon:hover{background:var(--raised);color:var(--ink)}
html body header .main-nav .nav-icon.active{background:var(--accent-soft);color:var(--accent)}
html[data-theme=light] body header .main-nav .nav-icon.active{color:var(--ui-selected-ink)}
html body header :is(.profile-link,.settings-link){border:1px solid var(--line);background:var(--raised);box-shadow:none;outline:none;clip-path:none!important;border-radius:50%!important;color:var(--mute)}
html body header :is(.profile-link,.settings-link):hover{color:var(--ink);border-color:var(--line-strong)}
.nav-icon svg,.settings-link svg{stroke-width:1.5}
html body header .main-nav{border-top:0;padding-top:0}

/* Surfaces: radius by size, hairlines instead of shadows */
html body :is(.panel,.hero,.player-page .hero,.team-hero,.home-hero,.public-gw-controls,.trade-comparison,.collection-head,.collection-account,.collection-tools){
  background:var(--card);border:1px solid var(--line);border-radius:var(--r-panel);box-shadow:none}
html body :is(.gallery-card,.builder-slot,.builder-card,.builder-draft-player,.upcoming-match,.centre-players a,.stat,.gw-stats div){border-radius:var(--r-card);border-color:var(--line)}
html body :is(.sug,.settings-pop,.account-menu,.league-dropdown,.gw-menu,.reward-options,.insight-tip,.market-range .price-zoom){
  background:var(--card);border:1px solid var(--line-strong);border-radius:var(--r-card);box-shadow:0 12px 32px rgb(0 0 0 / 40%);color:var(--ink)}
html body :is(.collection-listing,.collection-metrics>div,.gallery-stats>div,.gallery-rarities,.market-switch,.trade-player,.lineup-mult,.tag,.chip){border-radius:var(--r-ctl)}
html body :is(input[type=search],input[type=text],input[type=date],select){border-radius:var(--r-ctl);background:var(--raised);border:1px solid var(--line);color:var(--ink)}
.ph,.player-page .panel .ph{padding:16px 20px;border-color:var(--line)}
.ph b,.ph h2,.centre-grid h2{font-size:15px;font-weight:600;letter-spacing:-.01em}
.ph small,.hint{color:var(--quiet)}

/* Keys: the one signature, square buttons with the bottom-right corner cut and a short bevel */
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,
  .connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button){
  --key-face:var(--raised);--key-text:var(--ink);--lift:2px;
  background:var(--key-face);color:var(--key-text);border:0;border-radius:0!important;
  clip-path:polygon(0 0,100% 0,100% calc(100% - 7px),calc(100% - 7px) 100%,0 100%)!important;
  box-shadow:inset 0 calc(-1 * var(--lift)) 0 var(--key-base)!important;
  min-height:36px;padding:0 14px;font-weight:500;font-size:13px;transform:none;
  transition:background-color 150ms var(--ease),color 150ms var(--ease),transform 120ms var(--ease)}
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,
  .connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button):is([aria-pressed=true],[aria-current=page],.on,.active),
html body .connect-button,html body .gw-picker[open] summary,html body #leagueMenu[open] #leagueLabel{--key-face:var(--accent);--key-text:var(--accent-ink)}
@media(hover:hover) and (pointer:fine){
  html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,
    .connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button):not(:disabled):hover{
    background:color-mix(in srgb,var(--key-face) 88%,white);color:var(--key-text);transform:none}
}
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,
  .connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button):not(:disabled):active{--lift:0px;transform:translateY(1px)}
html body :is(button,a,summary,select,input):focus-visible{outline:2px solid var(--ui-focus)!important;outline-offset:2px!important}
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.workspace-tabs a,.pill,.match-back,.connect-button):focus-visible{outline-offset:-3px!important}
.market-switch{padding:0;border:0;gap:4px}.market-switch button{min-height:32px}
.match-back svg{width:16px;height:16px}

/* Football centre: one row height, the score centred, crests aligned */
.football-centre>h1{margin-bottom:24px}
html .football-centre .panel{background:transparent;border:0}
.football-centre .centre-scroll{background:var(--card);border:1px solid var(--line);border-radius:var(--r-panel)}
.centre-grid h3{padding:8px 16px!important;background:var(--sunk)!important;color:var(--mute)!important;font-size:12px!important;font-weight:500}
.centre-match{min-height:48px;padding:8px 16px;gap:12px;border-bottom:1px solid var(--line);font-size:13px}
.centre-match>b{font-weight:500;font-size:14px}
.centre-match:hover{background:var(--ui-row)}
#centreTable td,#centreTable th{padding:10px 6px}
html .football-centre .centre-grid .standing-live-row>td{background:var(--ui-row)}
html .football-centre .centre-grid .standing-live-row>td:nth-last-child(2){color:var(--accent);font-weight:600}
.centre-grid .centre-form .centre-players a{border-radius:0;border-top:1px solid var(--line)}
.standing-form{border-radius:4px}

/* Gameweek: cards are the bright moment, everything around them stays calm */
.gw-lineup .ph{gap:12px}
.gw-lineup .sq{gap:16px;padding:20px}
.gw-lineup .gm{background:var(--raised);border:1px solid var(--line);border-radius:var(--r-ctl)}
.gw-lineup .gw-footer{background:var(--sunk);border:0;border-radius:var(--r-ctl)}
.gw-live{color:var(--live-ink)}
.gw-lineup .tag.gw-missed{background:transparent;border:1px solid var(--line-strong);color:var(--live-ink)}

/* Player: neutral stat icons so the score colours carry the meaning */
.stat-art{background:var(--raised)!important;color:var(--mute)!important}
.player-page .hero{background:var(--card)!important;border:1px solid var(--line)!important;box-shadow:none!important}
.player-page .hero .role :is(.position-chip,.rl,.playing-odds),.player-page .hero .stat-art{background:var(--raised);border:1px solid var(--line);box-shadow:none;color:var(--ink)}
.player-page .hero .tile:not(.sx){box-shadow:none;border-radius:10px}
.player-page .hero .meta .team-link:hover{background:var(--raised)!important;border-color:var(--line-strong)}
.player-page .hero .hv img{filter:drop-shadow(0 8px 12px rgb(0 0 0 / 35%))}
.player-compact{background:var(--card);border-color:var(--line-strong);box-shadow:0 12px 32px rgb(0 0 0 / 40%)}
.insight-tip{font-size:13px}

/* Calm motion: no loops, no lifts on hover */
.tier-icon::after{content:none!important;animation:none!important}
:is(.stat,.gallery-card,.gm,.chart .col,.form-item):hover{transform:none!important}
.gallery-card:hover{box-shadow:none;border-color:var(--line-strong)}
:is(.gallery-card-art,.gallery-card):hover img{transform:none!important}
.loading-spinner{border-color:var(--line-strong);border-top-color:var(--accent)}
.tiny-loading{background:var(--raised)}
@keyframes ui-menu-open{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
@media(max-width:700px){:root{--si-header:112px}}

/* Structural pieces kept from the earlier layers */
.header-actions .profile-name{display:none}
#settingsPopup #offerNotice{padding:8px 0;border-bottom:1px solid var(--line);margin-bottom:8px;color:var(--mute)}
.football-centre .centre-match>span{min-width:0}
.fixture-name{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bd.match-crest{position:relative;display:inline-grid;flex:none;place-items:center;width:22px;height:22px;background:none}
.match-crest svg,.match-crest img{grid-area:1/1;width:100%;height:100%;object-fit:contain}
.match-crest:has(img) svg{visibility:hidden}
#sug [data-portrait]{display:inline-flex;flex:none}
html .centre-match-status{color:var(--live-ink)}
html body header #sug button:is(:hover,:focus-visible){background:var(--ui-control-hover);color:var(--ink)}
html body header #sug .search-avatar,html body header #sug .search-avatar img{background:var(--raised);color:var(--ink)}

/* Reserve equal space either side of a live score so the clock clears both clubs. */
.football-centre .centre-match>b:has(.centre-match-status){margin-inline:3.6em}
.football-centre .centre-match .centre-match-status{position:absolute;left:calc(100% + 4px);top:50%;transform:translateY(-50%);margin:0;white-space:nowrap}
#sug{max-height:min(65vh,520px);overflow-y:auto;overscroll-behavior:contain}
#sug .recent-group>strong{display:block;font-size:11px;padding:8px 12px 3px;color:var(--mute)}
#sug .recent-group+.recent-group{border-top:1px solid var(--line)}
/* Gallery: one hero with the value up front, one toolbar, cards with sales inline */
.collection-view{display:flex;flex-direction:column;gap:16px}
.collection-view .gallery-hero{display:grid;gap:20px;padding:20px 24px;background:var(--card);border:1px solid var(--line);border-radius:var(--r-panel)}
.collection-view .gh-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(200px,280px) 40px;gap:12px;align-items:center}
.collection-view .gh-id{display:flex;align-items:center;gap:12px;min-width:0}
.collection-view .gh-avatar{width:48px;height:48px;flex:none;display:grid;place-items:center;border-radius:10px;overflow:hidden;background:var(--raised);color:var(--ink);font-size:18px}
.collection-view .gh-avatar img{width:100%;height:100%;object-fit:cover}
.collection-view .gh-id h2{margin:0;font-size:20px;font-weight:500;line-height:1.2}
.collection-view .gh-id small{color:var(--quiet);font-size:12px}
.collection-view .collection-manager{position:relative}
.collection-view .collection-manager input,.collection-view .collection-tools input{width:100%;height:40px;padding:0 12px;background:var(--sunk);border:1px solid var(--line);border-radius:var(--r-ctl);color:var(--ink);font-size:13px;box-sizing:border-box}
.collection-view #managerHits{position:absolute;top:44px;left:0;right:0;z-index:30;padding:4px;background:var(--raised);border:1px solid var(--line-strong);border-radius:var(--r-ctl)}
.collection-view #managerHits a{display:flex;align-items:center;gap:8px;padding:8px;color:var(--ink);text-decoration:none;font-size:13px;border-radius:6px}
.collection-view #managerHits a:hover{background:var(--ui-control-hover)}
.collection-view #managerHits img{width:24px;height:24px;border-radius:6px}
.collection-view .gh-icon{width:40px;height:40px;display:grid;place-items:center;padding:0;background:var(--raised);border:0;border-radius:var(--r-ctl);color:var(--mute);cursor:pointer;clip-path:none}
.collection-view .gh-icon:hover{color:var(--ink);background:var(--ui-control-hover)}
.collection-view .gh-icon svg{width:18px;height:18px}
.collection-view .gh-body{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:end}
.collection-view .gh-value{display:flex;flex-direction:column;gap:4px}
.collection-view .gh-value small{color:var(--mute);font-size:12px}
.collection-view .gh-value small#galleryCoverage{color:var(--quiet)}
.collection-view .gh-values{display:flex;flex-wrap:wrap;gap:12px 32px}.collection-view .gh-values>div{display:flex;flex-direction:column;gap:4px}
.collection-view #gallerySalesValue{font:500 40px/1.05 var(--mono);font-variant-numeric:tabular-nums;color:var(--mute);letter-spacing:-.02em}
@media(max-width:760px){.collection-view #gallerySalesValue{font-size:36px}}
.collection-view #galleryValue{font:500 40px/1.05 var(--mono);font-variant-numeric:tabular-nums;color:var(--ink);letter-spacing:-.02em;padding:0}
.collection-view #retryGalleryPrices{align-self:start;margin-top:8px;height:32px;padding:0 12px;background:var(--raised);border:0;border-radius:var(--r-ctl);color:var(--ink);font-size:12px}
.collection-view .gh-chart{min-height:120px;display:flex;flex-direction:column;justify-content:flex-end}
.collection-view .gh-chart svg{width:100%;height:120px;display:block}
.collection-view .gh-line{fill:none;stroke:var(--accent);stroke-width:2}
.collection-view .gh-area{fill:var(--accent-soft)}
.collection-view .gh-chart-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.collection-view .gh-chart-head small{color:var(--quiet);font-size:12px}
.collection-view .gh-chart-head b{font:500 13px var(--mono)}
.collection-view .gh-chart-head .up{color:var(--good)}.collection-view .gh-chart-head .down{color:var(--bad)}
.collection-view .gh-chart-empty{margin:0;padding:16px;border:1px dashed var(--line-strong);border-radius:var(--r-card);color:var(--quiet);font-size:12px;text-align:center}
.collection-view .gh-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px;margin:0;background:var(--line);border:1px solid var(--line);border-radius:var(--r-card);overflow:hidden}
.collection-view .gh-stats>div{padding:12px 16px;background:var(--card)}
.collection-view .rarity-dot{flex:none}.collection-view .gallery-rarities button{white-space:nowrap}
.collection-view .gh-stats dt{color:var(--quiet);font-size:12px;margin-bottom:4px}
.collection-view .gh-stats dd{margin:0;font:500 18px var(--mono);font-variant-numeric:tabular-nums;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.collection-view .gh-stats dd a{font-family:inherit;color:var(--ink);text-decoration:none;font-size:14px}
.collection-view .gh-stats dd a:hover{text-decoration:underline}
.collection-view .gh-stats dd span{color:var(--accent);font-size:14px}
.collection-view .collection-tools{display:flex;flex-wrap:wrap;gap:12px;align-items:end;padding:16px;background:var(--card);border:1px solid var(--line);border-radius:var(--r-panel)}
.collection-view .collection-tools>input{flex:1 1 220px;width:auto}
.collection-view .collection-tools label{display:flex;flex-direction:column;gap:4px;color:var(--quiet);font-size:12px}
.collection-view .collection-tools select{height:40px;min-width:128px;padding:0 12px;background:var(--sunk);border:1px solid var(--line);border-radius:var(--r-ctl);color:var(--ink);font-size:13px}
.collection-view .gallery-rarities{display:flex;flex-wrap:wrap;gap:2px;padding:2px;background:var(--sunk);border-radius:var(--r-ctl)}
.collection-view .gallery-rarities button{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 12px;margin:0;background:none;border:0;border-radius:6px;color:var(--mute);font-size:13px;line-height:1;cursor:pointer;clip-path:none;box-shadow:none;min-width:0;width:auto}
.collection-view .gallery-rarities button:hover{color:var(--ink)}
.collection-view .gallery-rarities button[aria-pressed=true]{background:var(--raised);color:var(--ink)}
.collection-view .rarity-dot{width:8px;height:8px;border-radius:2px;background:var(--quiet)}
.collection-view .rarity-limited{background:#F5B230}.collection-view .rarity-rare{background:#E3393F}.collection-view .rarity-super_rare{background:#3A7BEA}.collection-view .rarity-unique{background:#8E5BD9}.collection-view .rarity-custom_series{background:#3FB59B}.collection-view .rarity-common{background:#A8A6A1}
.collection-view .rarity-all{background:linear-gradient(90deg,#F5B230 0 25%,#E3393F 0 50%,#3A7BEA 0 75%,#8E5BD9 0)}
.collection-view .collection-count{display:flex;justify-content:space-between;align-items:baseline;margin:0 0 12px}
.collection-view .collection-count b{font-size:16px;font-weight:500}
.collection-view .collection-count small{color:var(--quiet);font:400 12px var(--mono)}
.collection-view .gallery-card{align-self:start}
.collection-view .gallery-card-info{display:flex;flex-direction:column;gap:8px}
.collection-view .collection-listing{display:flex;justify-content:space-between;align-items:center;height:36px;padding:0 12px;background:var(--sunk);border-radius:var(--r-ctl);color:var(--quiet);font-size:12px;text-align:left}
.collection-view .collection-listing b{font:500 14px var(--mono);color:var(--ink)}
.collection-view .collection-listing.is-listed span{color:var(--mute)}
.collection-view .collection-metrics>div,.collection-view .collection-form>div{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px}
.collection-view .collection-metrics b{font-family:var(--mono);font-variant-numeric:tabular-nums}
.collection-view .gallery-sales{display:flex;flex-direction:column;gap:4px;padding-top:8px;border-top:1px solid var(--line)}
.collection-view .gallery-sales>small{color:var(--quiet);font-size:12px}
.collection-view .gallery-sale{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:8px;align-items:center;height:24px;font-size:12px}
.collection-view .gallery-sale time{color:var(--quiet);font:400 11px var(--mono)}
.collection-view .gallery-sale span{color:var(--mute);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.collection-view .gallery-sale b{font:500 12px var(--mono);color:var(--ink)}
.collection-view .gallery-sales-empty{margin:0;height:24px;line-height:24px;color:var(--quiet);font-size:12px}
@media(max-width:760px){.collection-view .gh-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.collection-view .gallery-hero{padding:16px}.collection-view .gh-top{grid-template-columns:minmax(0,1fr) 40px}.collection-view .gh-top .collection-manager{grid-column:1/-1;grid-row:2}.collection-view .gh-body{grid-template-columns:1fr}.collection-view #galleryValue{font-size:36px}.collection-view .gallery-rarities{width:100%;overflow-x:auto;flex-wrap:nowrap}.collection-view .collection-tools label{flex:1 1 30%}.collection-view .collection-tools select{min-width:0;width:100%}}
/* Gallery pass 2: floating layout, cards without panels, sales on hover */
.collection-view{gap:24px}
.collection-view .gallery-hero{padding:8px 0 24px;background:none;border:0;border-bottom:1px solid var(--line);border-radius:0}
.collection-view .gh-stats{background:none;border:0;border-radius:0;gap:16px 24px;grid-template-columns:repeat(8,minmax(0,auto));justify-content:start}
.collection-view .gh-stats>div{padding:0;background:none}
.collection-view .gh-chart-empty{border:0;padding:0;text-align:right}
.collection-view .collection-tools{padding:0;background:none;border:0;border-radius:0;gap:12px 16px}
.collection-view .collection-tools>input{flex:1 1 100%;max-width:none}
.collection-view .gallery-rarities{flex:1 1 auto;background:none;padding:0;gap:4px}
.collection-view .gallery-rarities button{height:32px;padding:0 12px;border:1px solid var(--line);border-radius:16px}
.collection-view .gallery-rarities button[aria-pressed=true]{background:var(--raised);border-color:var(--line-strong)}
.collection-view .collection-tools label{flex-direction:row;align-items:center;gap:8px}
.collection-view .collection-tools select{height:32px;min-width:0;max-width:168px;padding:0 8px;background:transparent;border-color:var(--line)}
.collection-view .collection-count{margin-bottom:16px}
.collection-view .gallery-cards{grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:32px 20px}
.collection-view .gallery-card{background:none;border:0;border-radius:0;overflow:visible;box-shadow:none}
.collection-view .gallery-card:hover{box-shadow:none}
.collection-view .gallery-card-art{position:relative;padding:0;border-radius:12px}
.collection-view .gallery-card-art img{border-radius:10px}
.collection-view .gallery-card.is-listed .gallery-card-art img{box-shadow:0 0 0 2px var(--accent)}
.collection-view .gc-listing{position:absolute;top:8px;right:8px;padding:4px 8px;background:var(--accent);color:var(--accent-ink);border-radius:6px;font:600 12px/1 var(--mono);font-variant-numeric:tabular-nums}
.collection-view .gc-xp{display:flex;align-items:center;gap:8px;height:16px;margin-top:12px}
.collection-view .gc-xp-bar{flex:1;height:3px;background:var(--line-strong);border-radius:2px;overflow:hidden}
.collection-view .gc-xp-bar i{display:block;height:100%;background:var(--ink);opacity:.7}
.collection-view .gc-xp small{font:500 11px var(--mono);color:var(--mute);min-width:32px;text-align:right}
.collection-view .gallery-card-info{padding:8px 0 0;gap:12px}
.collection-view .collection-form{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:0;padding:0;background:none}
.collection-view .gc-prices{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);padding-top:12px}
.collection-view .gc-prices>div{display:flex;flex-direction:column;gap:4px;text-align:left}
.collection-view .gc-prices>div+div{text-align:right;align-items:flex-end}
.collection-view .gc-prices small{color:var(--quiet);font-size:11px}
.collection-view .gc-prices b{font:500 15px var(--mono);font-variant-numeric:tabular-nums;color:var(--ink)}
.collection-view .gc-sales{position:relative;cursor:default;outline:none}
.collection-view .gc-sales>small{border-bottom:1px dotted var(--quiet)}
.collection-view .gc-pop{position:absolute;right:-8px;bottom:calc(100% + 8px);z-index:20;width:248px;padding:12px;background:var(--raised);border:1px solid var(--line-strong);border-radius:var(--r-card);box-shadow:0 12px 32px rgb(0 0 0 / 45%);text-align:left;opacity:0;visibility:hidden;transform:translateY(4px);transition:opacity .15s var(--ease),transform .15s var(--ease),visibility 0s .15s}
.collection-view .gc-sales:hover .gc-pop,.collection-view .gc-sales:focus .gc-pop,.collection-view .gc-sales:focus-within .gc-pop{opacity:1;visibility:visible;transform:none;transition-delay:0s}
.collection-view .gc-sales:focus-visible{box-shadow:0 0 0 2px var(--ui-focus);border-radius:4px}
.collection-view .gc-pop>small{display:block;margin-bottom:4px;color:var(--quiet);font-size:11px}
.collection-view .gc-pop .gallery-sale{height:24px}
.collection-view .gc-extra{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;margin:12px 0 0;padding-top:12px;border-top:1px solid var(--line)}
.collection-view .gc-pop>.gc-extra:first-child{margin:0;padding:0;border:0}
.collection-view .gc-extra dt{color:var(--quiet);font-size:11px}
.collection-view .gc-extra dd{margin:2px 0 0;font:500 13px var(--mono);color:var(--ink)}
@media(max-width:760px){.collection-view .gh-stats{grid-template-columns:repeat(4,minmax(0,1fr))}.collection-view .gallery-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}.collection-view .gc-pop{width:220px}}

/* Football centre: match scope */
.centre-matches .ph{flex-wrap:wrap;row-gap:8px}
.centre-scope{display:flex;gap:2px;padding:2px;background:var(--sunk);border-radius:var(--r-ctl)}
.centre-scope button{height:28px;padding:0 12px;border:0;border-radius:6px;background:none;color:var(--mute);font-size:12px;cursor:pointer;clip-path:none;box-shadow:none}
.centre-scope button[aria-pressed=true]{background:var(--raised);color:var(--ink)}
.centre-follow-empty{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:24px 16px;color:var(--mute);font-size:13px}
.centre-follow-empty p{margin:0}
.centre-follow-empty button{height:36px;padding:0 16px;background:var(--accent);color:var(--accent-ink);border:0;font-size:13px;font-weight:500;cursor:pointer}
.centre-form-filter{display:flex;gap:16px;flex-wrap:wrap}

/* Motion: one curve, three durations. Everything below is off with reduced motion. */
:root{--dur-fast:140ms;--dur-mid:240ms;--dur-in:420ms;--ease-out:cubic-bezier(.22,1,.36,1)}
header{view-transition-name:site-header}
::view-transition-group(site-header){animation:none}
::view-transition-old(root){animation:vt-out var(--dur-fast) ease-in both}
::view-transition-new(root){animation:vt-in var(--dur-mid) var(--ease-out) both}
@keyframes vt-out{to{opacity:0}}
@keyframes vt-in{from{opacity:0;transform:translateY(8px)}}
.centre-match .sc-n{display:inline-block;min-width:.6em;text-align:center}
.centre-match .sc-n.is-roll{animation:score-roll 520ms var(--ease-out) both}
@keyframes score-roll{0%{transform:translateY(-70%);opacity:0;filter:blur(2px)}60%{transform:translateY(8%);opacity:1;filter:none}100%{transform:none}}
.centre-match.is-goal{animation:goal-flash 1600ms var(--ease-out) both}
@keyframes goal-flash{0%,18%{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}100%{background:transparent;box-shadow:inset 0 0 0 transparent}}
@keyframes live-clock{from{transform:scaleX(0)}to{transform:scaleX(1)}}
#centreGames.is-entering .centre-match,#centreGames.is-entering h3{animation:row-in var(--dur-in) var(--ease-out) both;animation-delay:calc(var(--i,12) * 28ms)}
@keyframes row-in{from{opacity:0;transform:translateY(6px)}}
#centreTable tr.is-moving{transition:transform 560ms var(--ease-out),background-color 900ms ease;background:var(--accent-soft)}
.centre-tabs button,.centre-scope button{transition:background-color var(--dur-fast) ease,color var(--dur-fast) ease}
@media (prefers-reduced-motion: reduce){
  ::view-transition-old(root),::view-transition-new(root){animation:none}
  .centre-match .sc-n.is-roll,.centre-match.is-goal,#centreGames.is-entering .centre-match,#centreGames.is-entering h3{animation:none}
  .centre-match.is-live .centre-match-status:after{animation:none;transform:none;opacity:.3}
  #centreTable tr.is-moving{transition:none}
}

/* Gallery motion */
.collection-view #galleryValue,.collection-view #gallerySalesValue{font-variant-numeric:tabular-nums}
.collection-view .gallery-card-art{transform:perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform 480ms var(--ease-out);will-change:transform}
.collection-view .gallery-card-art.is-tilting{transition:transform 90ms linear}
.collection-view .gallery-card-art:after{content:'';position:absolute;inset:0;border-radius:10px;pointer-events:none;background:radial-gradient(circle at var(--gx,50%) var(--gy,0%),rgb(255 255 255 / 16%),transparent 55%);opacity:0;transition:opacity 300ms ease;mix-blend-mode:screen}
.collection-view .gallery-card-art.is-tilting:after{opacity:1}
.collection-view .gallery-card-art img,.collection-view .gallery-card-art:hover img{transform:none}
.collection-view .gallery-card-art.is-tilting img{box-shadow:0 18px 32px rgb(0 0 0 / 45%)}
.collection-view .gallery-card.is-listed .gallery-card-art.is-tilting img{box-shadow:0 0 0 2px var(--accent),0 18px 32px rgb(0 0 0 / 45%)}
.collection-view .gc-pop{transform-origin:calc(100% - 24px) 100%;transform:translateY(6px) scale(.94)}
.collection-view .gc-sales:hover .gc-pop,.collection-view .gc-sales:focus .gc-pop,.collection-view .gc-sales:focus-within .gc-pop{transform:none}
.collection-view .gc-pop{transition:opacity var(--dur-mid) var(--ease-out),transform var(--dur-mid) var(--ease-out),visibility 0s var(--dur-mid)}
@media (prefers-reduced-motion: reduce){.collection-view .gallery-card-art{transform:none;transition:none}.collection-view .gc-pop{transform:none;transition:none}}

/* Details: skeletons, sliding nav, pressed keys */
.visually-hidden{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.skeleton{display:flex;flex-direction:column;gap:12px;padding:16px}
.sk{display:block;background:var(--raised);border-radius:4px;animation:sk-pulse 1400ms ease-in-out infinite}
.sk-row{display:flex;align-items:center;gap:12px;height:28px}
.sk-dot{width:24px;height:24px;border-radius:6px;flex:none}
.sk-line{height:10px}
.sk-tag{width:40px;height:10px;margin-left:auto;flex:none}
.sk-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:32px 20px;padding:0}
.sk-card{display:flex;flex-direction:column;gap:12px}
.sk-art{aspect-ratio:2/3;border-radius:10px}
.sk-short{width:60%}
.sk-row:nth-child(2) .sk,.sk-card:nth-child(2) .sk{animation-delay:90ms}.sk-row:nth-child(3) .sk,.sk-card:nth-child(3) .sk{animation-delay:180ms}.sk-row:nth-child(4) .sk,.sk-card:nth-child(4) .sk{animation-delay:270ms}.sk-row:nth-child(5) .sk,.sk-card:nth-child(5) .sk{animation-delay:360ms}
@keyframes sk-pulse{0%,100%{opacity:.55}50%{opacity:1}}
header .main-nav{position:relative}
header .main-nav .nav-pill{position:absolute;left:0;top:0;border-radius:var(--r-ctl);background:var(--accent-soft);pointer-events:none;transition:transform 320ms var(--ease-out),width 320ms var(--ease-out),opacity 160ms ease;z-index:0}
header .main-nav .nav-icon{position:relative;z-index:1}
html body header .main-nav .nav-icon.active{background:transparent}
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,.connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button){transition:background-color 150ms var(--ease),color 150ms var(--ease),transform 90ms var(--ease),box-shadow 90ms var(--ease)}
html body :is(.football-centre .centre-tabs button,#leagueLabel,.gw-picker summary,.gw-leaderboards-link,.workspace-tabs a,.workspace-actions .pill,.match-back,.connect-button,#showGalleryFilters,.form-controls button,.public-rarity button,.reward-filter summary,.pill,.market-switch button,.price-zoom button):not(:disabled):active{transform:translateY(2px)}
:is(.centre-scope button,.collection-view .gallery-rarities button,.collection-view .gh-icon,.centre-follow-empty button){transition:background-color 150ms ease,color 150ms ease,transform 90ms ease}
:is(.centre-scope button,.collection-view .gallery-rarities button,.collection-view .gh-icon,.centre-follow-empty button):active{transform:scale(.96)}
@media (prefers-reduced-motion: reduce){.sk{animation:none}header .main-nav .nav-pill{transition:none}:is(.centre-scope button,.collection-view .gallery-rarities button,.collection-view .gh-icon):active{transform:none}}
/* Matte backdrop with a broad, warm wash behind the header. */
html{background:var(--bg)}
html body{
  min-height:100vh;
  background:radial-gradient(ellipse 75% 570px at 84% 0%,rgb(156 124 77 / 16%),transparent 100%),var(--bg);
}
html[data-theme=light] body{
  background:radial-gradient(ellipse 75% 570px at 84% 0%,rgb(182 140 74 / 12%),transparent 100%),var(--bg);
}

/* Panels become open sections */
html body .panel,html body .collection-tools,html body .gallery-hero{background:transparent!important;border:0!important;border-top:1px solid var(--line-strong)!important;border-radius:0!important;box-shadow:none!important;overflow:visible}
html body .panel>.ph,html body .ph{background:transparent!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;padding-left:0!important;padding-right:0!important}
html body .panel>.ph h2,html body .ph h2{font-size:16px}
html body .centre-grid{gap:40px 32px!important}
html body .centre-grid h3,html body .football-centre .centre-grid h3{background:transparent!important;padding-left:0!important}
html body .centre-match{padding-left:0!important;padding-right:0!important}
html body #centreTable :is(th,td):first-child{padding-left:0!important}

/* Square corners everywhere except people, dots and Sorare card art */
html body :is(.ph,input,select,textarea,summary,.pill,.chip,.tile,.stat,.sug,.sug button,.account-menu,.settings-pop,.league-dropdown,#managerHits,.gc-pop,.gc-listing,.centre-scope,.centre-scope button,.gallery-rarities,.gallery-rarities button,.gh-icon,.gh-avatar,#retryGalleryPrices,.collection-listing,.centre-match>b,.sp,.centre-form-score,.standing-form,.workspace-block,.trade,.report-row,.centre-players a,.upcoming-match,.builder-slot,.builder-card,.home-features article,.gw-menu,.gw-option,.loading-state,.sk,.skeleton,.nav-pill,.header-actions .nav-icon,.settings-link,.empty,.err,.hint){border-radius:2px!important}
html body :is(header .sw input,.collection-view .collection-tools input,.collection-view .collection-manager input,.collection-view .collection-tools select){border-radius:0!important;background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;padding-left:0!important}
html body header .sw input{padding-left:32px!important}
html body :is(header .sw input,.collection-view .collection-tools input,.collection-view .collection-manager input,.collection-view .collection-tools select):focus{border-bottom-color:var(--accent)!important;outline:none!important}
html body .collection-view .gallery-rarities button{border:0!important;border-bottom:2px solid transparent!important;background:transparent!important;padding:0 8px!important;height:32px}
html body .collection-view .gallery-rarities button[aria-pressed=true]{border-bottom-color:var(--accent)!important;color:var(--ink)}
html body .centre-scope{background:transparent!important;padding:0!important;gap:16px}
html body .centre-scope button{background:transparent!important;padding:0!important;border-bottom:2px solid transparent!important;height:28px}
html body .centre-scope button[aria-pressed=true]{border-bottom-color:var(--accent)!important;color:var(--ink)}
html body .collection-view .gh-avatar{border-radius:2px!important}
html body .gc-pop{box-shadow:0 16px 40px rgb(0 0 0 / 55%)!important}
html body .centre-scroll,html body #centreGames,html body #centreTable{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important}
html body #centreTable thead th{background:transparent!important}
html body header div.sw input[id]{padding-left:40px!important}
html body :is(.header-actions .nav-icon,.settings-link,.profile-link,.quick-settings button,#leagueLabel,.league-control select){border-radius:2px!important}
html body .header-actions .profile-link{border-radius:50%!important}
html body .player-page .hero,html body .hero{background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;border-radius:0!important;box-shadow:none!important}
html body .player-compact{border-radius:0!important}

/* Standings: short table on phones, movement reference on tap */
.full-table-toggle{display:none}
.standing-move{cursor:help}
.move-tip{position:absolute;z-index:80;max-width:228px;padding:8px 12px;background:var(--raised);border:1px solid var(--line-strong);color:var(--ink);font-size:12px;line-height:1.4;box-shadow:0 12px 28px rgb(0 0 0 / 45%)}
.move-tip[hidden]{display:none}
@media(max-width:600px){
  .full-table-toggle{display:inline-flex;align-items:center;height:32px;margin:8px 0;padding:0;background:none;border:0;border-bottom:2px solid var(--accent);color:var(--ink);font-size:13px;cursor:pointer}
  #centreTable:not(.is-full) :is(th,td):nth-child(n+4):nth-child(-n+9){display:none}
  #centreTable:not(.is-full) table{table-layout:auto!important}
}
@media(max-width:480px){html body header .brand-zone .logo :is(strong,.insights-divider){display:none}}

/* League leaders */
.centre-leaders{grid-column:1/-1}
.leader-cols{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding-top:8px}
.leader-col h3{margin:0 0 8px!important;padding:0!important;border:0!important;font-size:13px;font-weight:500;color:var(--mute)}
.leader-col h3:before{display:none!important}
.leader-col ol{list-style:none;margin:0;padding:0}
.leader-col li{position:relative;display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:12px;align-items:center;min-height:44px;border-bottom:1px solid var(--line)}
.leader-rank{font:500 12px var(--mono);color:var(--quiet)}
.leader-name{min-width:0;display:flex;flex-direction:column}
.leader-name strong{font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.leader-name small{font-size:11px;color:var(--quiet)}
.leader-value{font:500 18px var(--mono);font-variant-numeric:tabular-nums}
.leader-col li:first-child .leader-value{color:var(--accent)}
.leader-bar{position:absolute;left:36px;bottom:-1px;height:1px;width:calc((100% - 36px) * var(--w) / 100);background:var(--ink);opacity:.35;transform-origin:left;animation:bar-in 700ms var(--ease-out) both}
.leader-col li:first-child .leader-bar{background:var(--accent);opacity:.8}
@keyframes bar-in{from{transform:scaleX(0)}}
.leader-note{margin:12px 0 0;color:var(--quiet);font-size:12px}
@media(max-width:700px){.leader-cols{grid-template-columns:1fr}}
@media (prefers-reduced-motion: reduce){.leader-bar{animation:none}}

/* Team page: open rows from the team's perspective */
html body .team-hero,html body .club-hero{background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;border-radius:0!important;box-shadow:none!important}
.team-game-list{display:flex;flex-direction:column}
.team-game time{white-space:nowrap}.team-game{display:grid;grid-template-columns:156px 20px minmax(0,1fr) auto auto;gap:12px;align-items:center;min-height:52px;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;transition:background-color var(--dur-fast) ease}
.team-game:hover{background:var(--ui-row)}
.team-game time{font:400 12px var(--mono);color:var(--mute)}
.tg-venue{font:500 11px var(--mono);color:var(--quiet);text-align:center}
.tg-opp{display:flex;align-items:center;gap:8px;min-width:0}
.tg-opp>span{display:flex;flex-direction:column;min-width:0}
.tg-opp strong{font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tg-opp small{font-size:11px;color:var(--quiet)}
.tg-score{font:500 15px var(--mono);font-variant-numeric:tabular-nums}
.team-game .standing-form{width:20px;height:20px;display:inline-grid;place-items:center}
.club-market{display:flex;align-items:center;gap:8px;margin-left:auto;font-size:12px;color:var(--quiet)}
.club-market select{height:32px;background:transparent;border:0;border-bottom:1px solid var(--line-strong);color:var(--ink);font-size:13px}
.bd svg path:first-child{fill:var(--raised);stroke:var(--quiet)}.bd svg path:nth-child(2){fill:var(--line-strong)}
@media(max-width:600px){.team-game{grid-template-columns:56px 16px minmax(0,1fr) auto auto;gap:8px}}
html body .club-position{background:transparent!important;border-radius:0!important;border-bottom:1px solid var(--line-strong);color:var(--mute);font-size:12px;font-weight:500}

/* Match page */
html body .gh{background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;border-radius:0!important;box-shadow:none!important}
.gh-kickoff{display:flex;flex-direction:column;align-items:center;gap:2px;font-family:var(--mono)}
.gh-kickoff small{font:400 12px var(--mono);color:var(--mute)}
.h2h-comp{display:block;font-size:11px;color:var(--quiet)}
.match-h2h>div>.h2h-row:nth-child(n+6){display:none}
.match-h2h>div.is-all>.h2h-row{display:grid}
.match-h2h>div.is-all>a.h2h-row{display:grid}
.h2h-more{margin-top:12px;height:32px;padding:0;background:none;border:0;border-bottom:2px solid var(--accent);color:var(--ink);font-size:13px;cursor:pointer}
.usage-sides{display:grid;grid-template-columns:1fr 1fr;gap:32px;padding-top:8px}
.usage-sides h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:14px;font-weight:500}
.usage-sides h3 small{margin-left:auto;font:400 12px var(--mono);color:var(--quiet)}
.usage-pos{margin:12px 0 4px;font-size:12px;color:var(--quiet)}
.usage-row{position:relative;display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;align-items:center;min-height:40px;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none}
.usage-row img{width:28px;height:28px;object-fit:cover}
.usage-row span{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.usage-row b{font:500 13px var(--mono);font-variant-numeric:tabular-nums}
.usage-row i{position:absolute;left:36px;bottom:-1px;height:1px;width:calc((100% - 36px) * var(--w) / 100);background:var(--accent);opacity:.7;animation:bar-in 700ms var(--ease-out) both}
@media(max-width:700px){.usage-sides{grid-template-columns:1fr}}
section:has(#priceRarity){scroll-margin-top:calc(var(--si-header) + 80px)}

.market-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px 24px}
.market-summary>div{display:flex;flex-direction:column;gap:4px}
.market-summary .ms-note{font-size:11px;color:var(--quiet)}
#playerFloor{font-family:var(--mono);cursor:help}

.collection-view .gh-why{margin-top:8px;font-size:12px}
.collection-view .gh-why summary{cursor:pointer;color:var(--mute);list-style:none;display:inline-flex;border-bottom:1px dotted var(--quiet)}
.collection-view .gh-why summary::-webkit-details-marker{display:none}
.collection-view .gh-why[open] summary{color:var(--ink)}
.collection-view .why-list{display:grid;gap:4px;margin:12px 0 0;max-width:420px}
.collection-view .why-list>div{display:grid;grid-template-columns:minmax(0,1fr) 72px 88px;gap:8px;padding:4px 0;border-bottom:1px solid var(--line)}
.collection-view .why-list dt{color:var(--mute)}
.collection-view .why-list dd{margin:0;text-align:right;font-family:var(--mono);color:var(--ink)}
.collection-view .why-total{margin:8px 0 0;font-family:var(--mono);color:var(--ink)}
.collection-view .why-note{margin:8px 0 0;color:var(--quiet);max-width:420px;line-height:1.5}
.collection-view .gh-inv{display:block;margin-bottom:4px;color:var(--quiet);font-size:11px;text-align:right}

/* Trades verdict and simulator */
.trade-verdict{margin:12px 0 0;font-size:13px;color:var(--mute);font-family:var(--mono)}
.trade-verdict.is-up{color:var(--good)}.trade-verdict.is-down{color:var(--bad)}.trade-verdict.is-unsure{color:var(--accent)}
.sim-intro{color:var(--mute);font-size:13px;max-width:560px}
.sim-grid{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:24px}
.sim-side{display:flex;flex-direction:column;gap:12px;border-top:1px solid var(--line-strong)}
.sim-side .ph{display:flex;justify-content:space-between;align-items:baseline}
.sim-total{font:500 24px var(--mono);font-variant-numeric:tabular-nums}
.sim-field{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--quiet)}
html body .sim-field input{height:36px;background:transparent!important;border:0!important;padding:0!important;border-bottom:1px solid var(--line-strong);color:var(--ink);font-size:14px}
html body .sim-field input{border-bottom:1px solid var(--line-strong)!important}html body .sim-field input:focus{outline:none!important;border-bottom-color:var(--accent)!important}
.sim-hits,.sim-results{display:flex;flex-direction:column}
.sim-hits button,.sim-add{display:flex;align-items:center;gap:8px;min-height:40px;padding:4px 0;background:none;border:0;border-bottom:1px solid var(--line);color:var(--ink);text-align:left;font-size:13px;cursor:pointer}
.sim-hits img{width:24px;height:24px}
.sim-add img{width:28px;height:42px;object-fit:contain}
.sim-add small,.sim-card small{display:block;font-size:11px;color:var(--quiet);text-transform:capitalize}
.sim-card{display:grid;grid-template-columns:32px minmax(0,1fr) auto 24px;gap:8px;align-items:center;min-height:52px;border-bottom:1px solid var(--line)}
.sim-card img{width:32px;height:48px;object-fit:contain}
.sim-card strong{font-size:13px;font-weight:500}
.sim-card b{font:500 13px var(--mono)}
.sim-card button{background:none;border:0;color:var(--quiet);font-size:18px;cursor:pointer}
.sim-verdict{font-size:15px;margin:24px 0 12px}
@media(max-width:700px){.sim-grid{grid-template-columns:1fr}}

/* Gameweek overview */
.gw-summary{display:flex;flex-wrap:wrap;gap:8px 32px;margin:0 0 24px;padding:12px 0;border-top:1px solid var(--line-strong);border-bottom:1px solid var(--line);font-size:13px;color:var(--mute)}
.gw-summary b{font:500 18px var(--mono);color:var(--ink);margin-right:4px}
.gw-summary .is-live b{color:var(--live-ink)}
.gw-meta{display:inline-flex;align-items:center;gap:8px;margin-left:12px}
.gw-left{font:500 12px var(--mono);color:var(--accent)}
.gw-left.is-done{color:var(--quiet)}
.gw-pin{width:28px;height:28px;display:grid;place-items:center;padding:0;background:none;border:0;color:var(--quiet);cursor:pointer;transition:color var(--dur-fast) ease,transform 90ms ease}
.gw-pin:hover{color:var(--ink)}.gw-pin[aria-pressed=true]{color:var(--accent)}.gw-pin:active{transform:scale(.9)}
.gw-pin svg{width:16px;height:16px}
.gw-lineup.is-pinned{box-shadow:inset 3px 0 0 var(--accent)!important}

.reward-position{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--quiet)}
html body .reward-position select{height:36px;background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;color:var(--ink);font-size:13px;padding:0 4px}
.gw-rewards-link{font-size:12px;color:var(--mute);text-decoration:none;border-bottom:1px solid var(--line-strong)}
.gw-rewards-link:hover{color:var(--ink);border-bottom-color:var(--accent)}

.builder-budget{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;align-items:end}
.builder-budget>div{display:flex;flex-direction:column;gap:4px}
.builder-budget span{font-size:12px;color:var(--quiet)}
.builder-budget strong{font:500 20px var(--mono);font-variant-numeric:tabular-nums}
.builder-budget strong.is-over{color:var(--bad)}
.builder-budget p{grid-column:1/-1;margin:0}
.builder-fits{flex-direction:row!important;align-items:center;gap:8px}
@media(max-width:600px){.builder-budget{grid-template-columns:1fr 1fr}}

.sim-controls{display:flex;flex-wrap:wrap;gap:16px;align-items:end;margin:16px 0 8px}
.sim-controls label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--quiet)}
html body .sim-controls :is(select,input){height:32px;background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;color:var(--ink);font-size:13px;padding:0 4px}
.week-gap{display:block;font-size:10px;color:var(--accent)}
.plan-compare{margin-top:24px;border-top:1px solid var(--line-strong);padding-top:12px}
.plan-compare h3{font-size:14px;font-weight:500;margin:0 0 8px}.plan-compare h3 small{color:var(--quiet);font-weight:400;margin-left:8px}
.plan-compare table{width:100%;border-collapse:collapse;font-size:13px}
.plan-compare th,.plan-compare td{text-align:left;padding:8px 8px 8px 0;border-bottom:1px solid var(--line);vertical-align:top}
.plan-compare td{font-family:var(--mono)}.plan-compare tbody th{color:var(--mute);font-weight:400}
.plan-compare tr:first-child td{font-family:inherit;color:var(--mute);font-size:12px}
.plan-compare .pill{margin-top:12px}

/* Watchlists and alerts */
.watch-box{margin:8px 0}
.watch-box form{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-top:8px}
.watch-box label,.watch-intro{font-size:12px;color:var(--quiet)}
.watch-box label{display:flex;flex-direction:column;gap:4px}
html body .watch-box input{height:32px;background:transparent!important;border:0!important;border-bottom:1px solid var(--line-strong)!important;color:var(--ink);font-size:13px;padding:0 4px}
.watch-intro{max-width:560px;line-height:1.5;font-size:13px}
.watch-list{margin-top:24px;border-top:1px solid var(--line-strong)}
.watch-list .ph{display:flex;align-items:baseline;gap:12px}
.watch-row{display:grid;grid-template-columns:minmax(0,1fr) 120px 140px 72px;gap:12px;align-items:center;min-height:52px;border-bottom:1px solid var(--line)}
.watch-row a{color:var(--ink);text-decoration:none;display:flex;flex-direction:column}
.watch-row small{font-size:11px;color:var(--quiet);display:block}
.watch-target,.watch-now{font:500 13px var(--mono)}
.watch-row.is-hit .watch-now{color:var(--good)}
.watch-del{background:none;border:0;color:var(--quiet);font-size:12px;cursor:pointer;margin-left:auto}
.watch-del:hover{color:var(--bad)}
#watchNow{margin-top:24px}
.bell-dot{position:absolute;top:8px;right:8px;width:8px;height:8px;border-radius:50%;background:var(--accent)}
.settings-link{position:relative}
.bell-title{display:block;margin:8px 0 4px;font-size:12px;color:var(--mute);font-weight:500}
.bell-alert{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:12px}
.bell-alert span{font-family:var(--mono)}
.bell-alert small{color:var(--quiet);font-size:11px}
.bell-alert.is-new b{color:var(--accent)}
.bell-manage{display:block;margin-top:8px;font-size:12px;color:var(--mute)}
@media(max-width:600px){.watch-row{grid-template-columns:minmax(0,1fr) auto;row-gap:4px;padding:8px 0}}

.fresh{margin-left:8px;font:400 11px var(--mono);color:var(--quiet);letter-spacing:0}
.fresh.is-stale{color:var(--accent)}

.local-data{display:flex;flex-direction:column;margin-top:8px}
.local-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:16px;align-items:center;min-height:48px;border-bottom:1px solid var(--line);font-size:13px}
.local-row small{font:400 12px var(--mono);color:var(--quiet)}

.over-budget{margin-top:16px;border-top:1px solid var(--line-strong);padding-top:8px}
.over-budget h3{font-size:13px;font-weight:500;color:var(--mute);margin:0 0 4px}
.over-budget ul{list-style:none;margin:0;padding:0}
.over-budget li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:48px;border-bottom:1px solid var(--line)}
.over-budget li span{display:flex;flex-direction:column;font-size:13px}
.over-budget small{font:400 11px var(--mono);color:var(--quiet)}

/* Look pass from the references: wide scoreboard type, drifting outline word, match tiles */
h1,.football-centre h1,.workspace-page h1,.public-gw h1,.top h1{font-family:'Archivo','DM Sans',sans-serif;font-stretch:125%;font-weight:600;letter-spacing:-.01em;line-height:1.02}
.football-centre h1{font-size:clamp(32px,5.4vw,64px)}
.bg-word{position:fixed;z-index:-1;left:0;right:0;top:calc(var(--si-header) + 8px);overflow:hidden;pointer-events:none;white-space:nowrap;display:flex;opacity:1}
.bg-word span{flex:none;font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:600;font-size:clamp(120px,19vw,300px);line-height:.9;color:transparent;-webkit-text-stroke:1px rgb(237 237 235 / 6%);animation:bg-drift 80s linear infinite}
html[data-theme=light] .bg-word span{-webkit-text-stroke-color:rgb(36 36 35 / 7%)}
@keyframes bg-drift{from{transform:translate3d(0,0,0)}to{transform:translate3d(-100%,0,0)}}
.fc-feature{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:24px;margin:0 0 40px}
.fc-feature:empty{display:none}
.ff-tile{display:flex;flex-direction:column;gap:16px;padding:20px 0;border-top:2px solid var(--line-strong);color:var(--ink);text-decoration:none;transition:border-color var(--dur-fast) ease}
.ff-tile:hover{border-top-color:var(--accent)}
.ff-tile.is-live{border-top-color:var(--live-ink)}
.ff-label{font-size:13px;color:var(--mute)}
.ff-label small{margin-left:8px;color:var(--quiet);font-size:12px}
.ff-row{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:16px}
.ff-team{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;min-width:0}
.ff-team .bd{width:56px;height:56px}
.ff-team .bd img,.ff-team .bd svg{width:56px;height:56px}
.ff-team b{font-weight:500;font-size:14px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ff-mid{display:flex;flex-direction:column;align-items:center;gap:6px}
.ff-score,.ff-vs{font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:600;font-size:clamp(36px,5vw,60px);line-height:1;font-variant-numeric:tabular-nums}
.ff-score i{font-style:normal;color:var(--quiet);margin:0 .15em}
.ff-vs{color:var(--quiet);font-size:clamp(28px,4vw,44px)}
.ff-when{font:400 12px var(--mono);color:var(--mute)}
.ff-live{font:500 12px var(--mono);color:var(--live-ink)}
.ff-last .ff-team .bd,.ff-last .ff-team .bd img,.ff-last .ff-team .bd svg{width:40px;height:40px}
.ff-last .ff-score{font-size:clamp(30px,3.6vw,44px)}
@media(max-width:700px){.fc-feature{grid-template-columns:1fr;gap:8px}.ff-team .bd,.ff-team .bd img,.ff-team .bd svg{width:44px;height:44px}}
@media (prefers-reduced-motion: reduce){.bg-word span{animation:none}}
.fc-feature .ff-team b{font-family:'DM Sans',system-ui,sans-serif;color:var(--ink)}
.fc-feature .ff-tile.is-live .ff-score{color:var(--ink)}
.fc-feature .ff-label{font-family:'DM Sans',system-ui,sans-serif}
/* Polish pass (apple-design, find-animation-opportunities, break-ui) */
/* Type: large display text gets negative tracking; long names wrap instead of overflowing */
h1,.football-centre h1,.workspace-page h1,.public-gw h1,.top h1{letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.player-page .hi h1{font-family:'Archivo','DM Sans',sans-serif;font-stretch:112%;font-weight:600;letter-spacing:-.015em;overflow-wrap:anywhere;text-wrap:balance}
.ff-team b,.collection-view .gh-id h2,.watch-row strong,.usage-row span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

/* Header as a material: content and the drifting word pass underneath it */

/* Popovers grow from their trigger (occasional, so they earn motion) */
#leagueMenu .league-dropdown,#settingsPopup,.account-menu,.gw-menu,.reward-options,.gc-pop{transform-origin:top center}
#settingsPopup,.account-menu{transform-origin:top right}
#leagueMenu[open] .league-dropdown,.gw-picker[open] .gw-menu,.reward-filter[open] .reward-options,#settingsPopup:not([hidden]),.account-menu:not([hidden]){transition:opacity 160ms cubic-bezier(.23,1,.32,1),transform 160ms cubic-bezier(.23,1,.32,1)}
@starting-style{
  #leagueMenu[open] .league-dropdown,.gw-picker[open] .gw-menu,.reward-filter[open] .reward-options,#settingsPopup:not([hidden]),.account-menu:not([hidden]){opacity:0;transform:translateY(-4px) scale(.97)}
}
/* "Why this value?" and the watch form open with a short settle instead of snapping */
.collection-view .gh-why[open] #galleryWhy,#watchForm:not([hidden]){transition:opacity 200ms cubic-bezier(.23,1,.32,1),transform 200ms cubic-bezier(.23,1,.32,1)}
@starting-style{.collection-view .gh-why[open] #galleryWhy,#watchForm:not([hidden]){opacity:0;transform:translateY(-4px)}}

/* Press feedback on pointer-down for the big tappable things */
.ff-tile,.team-game,.h2h-row,.usage-row,.reward-player,.watch-row a{transition:transform 120ms cubic-bezier(.23,1,.32,1),background-color 150ms ease,border-color 150ms ease}
.ff-tile:active,.team-game:active,.h2h-row:active,.usage-row:active,.reward-player:active{transform:scale(.985)}

@media (prefers-reduced-motion: reduce){
  #leagueMenu[open] .league-dropdown,.gw-picker[open] .gw-menu,.reward-filter[open] .reward-options,#settingsPopup:not([hidden]),.account-menu:not([hidden]),.collection-view .gh-why[open] #galleryWhy,#watchForm:not([hidden]){transition:opacity 120ms ease}
  .ff-tile:active,.team-game:active,.h2h-row:active,.usage-row:active,.reward-player:active{transform:none}
}

.bg-word{display:none}

/* Football centre, visible pass: competition beside the title, bigger match board, dated tabs, form dots */
.fc-head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 32px;margin-bottom:32px}
.fc-head h1{margin:0!important}
.fc-head .league-control{min-width:240px}
html body .fc-head #leagueLabel{min-height:44px;font-size:15px}
.fc-feature{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:40px;margin-bottom:48px}
.ff-tile{padding:24px 0 8px}
.ff-next .ff-team .bd,.ff-next .ff-team .bd img,.ff-next .ff-team .bd svg,.ff-live .ff-team .bd,.ff-tile.is-live .ff-team .bd,.ff-tile.is-live .ff-team .bd img,.ff-tile.is-live .ff-team .bd svg{width:72px;height:72px}
.ff-tile:not(.ff-last) .ff-team b{font-size:16px}
.ff-tile:not(.ff-last) .ff-score{font-size:clamp(44px,6.4vw,80px)}
.ff-count{font:500 13px var(--mono);color:var(--accent)}
.ff-clock{display:block;width:96px;height:2px;background:var(--line-strong);overflow:hidden}
.ff-clock i{display:block;height:100%;background:var(--live-ink);transition:width 600ms cubic-bezier(.23,1,.32,1)}
.centre-matches .centre-tabs button{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.1}
#centreTable .standing-form{width:10px!important;height:10px!important;min-width:0;padding:0!important;border-radius:50%!important;font-size:0!important;margin:0 2px;vertical-align:middle;border:0!important}
#centreTable .standing-form.W{background:var(--good)!important}
#centreTable .standing-form.D{background:var(--quiet)!important}
#centreTable .standing-form.L{background:var(--bad)!important}
@media(max-width:700px){.fc-head{align-items:flex-start;flex-direction:column}.fc-head .league-control{width:100%}.fc-feature{gap:16px}.ff-next .ff-team .bd,.ff-next .ff-team .bd img,.ff-next .ff-team .bd svg,.ff-tile.is-live .ff-team .bd,.ff-tile.is-live .ff-team .bd img,.ff-tile.is-live .ff-team .bd svg{width:52px;height:52px}}
@media (prefers-reduced-motion: reduce){.ff-clock i{transition:none}}
html body .football-centre .centre-matches .centre-tabs{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;gap:4px}
html body .football-centre .centre-matches .centre-tabs button{flex:none;padding:0 10px}
@media(max-width:760px){html body .fc-feature{grid-template-columns:1fr;gap:8px;margin-bottom:32px}html body .fc-head{margin-bottom:16px;gap:12px}}
html body .fc-head .league-control{flex:0 0 auto}

/* Gallery, visible pass: scoreboard value, rarity composition, counted rarity tabs */
.collection-view .gh-id h2{font-family:'Archivo','DM Sans',sans-serif;font-stretch:125%;font-weight:600;font-size:clamp(26px,3.6vw,44px);letter-spacing:-.02em;line-height:1.05}
.collection-view .gh-avatar{width:64px;height:64px}
.collection-view #galleryValue{font-family:'Archivo',sans-serif!important;font-stretch:125%;font-weight:600!important;font-size:clamp(44px,6.2vw,80px)!important;letter-spacing:-.03em!important;line-height:.95!important}
.collection-view #gallerySalesValue{font-family:'Archivo',sans-serif!important;font-stretch:125%;font-weight:500!important;font-size:clamp(28px,3.4vw,44px)!important;letter-spacing:-.02em!important;color:var(--mute)}
.collection-view .gh-values{align-items:flex-end;gap:12px 40px}
.rarity-bar{display:flex;gap:2px;height:40px;margin:8px 0 0}
.rarity-bar:empty{display:none}
.rb-seg{display:flex;align-items:center;gap:6px;min-width:0;padding:0 10px;overflow:hidden;white-space:nowrap;color:#141414;font-size:12px;transition:flex-grow 600ms cubic-bezier(.23,1,.32,1)}
.rb-seg b{font:600 14px var(--mono)}
.rb-seg small{font-size:12px;opacity:.8}
.rb-seg.rarity-unique,.rb-seg.rarity-super_rare,.rb-seg.rarity-rare{color:#fff}
.collection-view .rb-seg.rarity-limited{background:#F5B230}.collection-view .rb-seg.rarity-rare{background:#D8353B}.collection-view .rb-seg.rarity-super_rare{background:#3A72D6}.collection-view .rb-seg.rarity-unique{background:#2B2B2D;color:#EDEDEB;outline:1px solid var(--line-strong)}.collection-view .rb-seg.rarity-custom_series{background:#3FB59B}
.collection-view .gallery-rarities .rc{margin-left:6px;font:400 11px var(--mono);color:var(--quiet)}
.collection-view .gallery-rarities button.is-empty{opacity:.45}
@media (prefers-reduced-motion: reduce){.rb-seg{transition:none}}
@media(max-width:600px){.rb-seg small{display:none}.rarity-bar{height:32px}}
.rarity-bar{height:28px!important}
.collection-view .gh-stats{grid-template-columns:repeat(4,minmax(0,auto))!important;gap:16px 48px}
@media(max-width:600px){.collection-view .gh-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px 24px}}

/* Gameweek, visible pass: scoreboard numbers, open squad footers, progress to the next reward */
.gw-summary b{font-family:'Archivo',sans-serif!important;font-stretch:125%;font-weight:600!important;font-size:clamp(24px,3vw,36px)!important;letter-spacing:-.02em;margin-right:8px!important}
.gw-summary{align-items:baseline;gap:12px 40px!important;padding:16px 0!important}
html body .gw-lineup .gw-results .r b{font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:600;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.02em;line-height:1}
html body .gw-lineup .gw-results .r b .gw-unit{font-family:'DM Sans',sans-serif;font-stretch:100%;font-size:13px;font-weight:400;color:var(--mute);letter-spacing:0}
html body .gw-lineup .gw-results .r small{font:500 13px var(--mono);color:var(--mute)}
html body .gw-lineup{margin-bottom:48px!important}
html body .gw-lineup .gw-footer{display:grid!important;grid-template-columns:auto minmax(0,1fr);gap:12px 32px;align-items:center;background:transparent!important;border:0!important;border-top:1px solid var(--line)!important;border-radius:0!important;margin:16px 0 0!important;padding:16px 0 0!important}
html body .gw-lineup .gw-prize{background:transparent!important;padding:0!important}
.gw-progress{grid-column:1/-1;position:relative;height:6px;background:var(--line-strong)}
.gw-progress i{display:block;height:100%;background:var(--accent);transition:width 600ms cubic-bezier(.23,1,.32,1)}
.gw-progress span{position:absolute;right:0;top:10px;font:400 11px var(--mono);color:var(--quiet)}
@media (prefers-reduced-motion: reduce){.gw-progress i{transition:none}}
@media(max-width:600px){html body .gw-lineup .gw-footer{grid-template-columns:1fr}}
/* Player page, visible pass: big name, plain meta line, scoreboard form, open statistics */
html body .player-page .hero{grid-template-columns:minmax(200px,320px) minmax(0,1fr)!important;align-items:end!important;gap:32px!important;min-height:0!important;padding:16px 0 0!important}
html body .player-page .hv{height:300px!important;min-height:0!important;display:flex;align-items:flex-end;justify-content:center}
html body .player-page .hv img{height:100%!important;width:auto!important;max-width:100%;object-fit:contain!important;transform:none!important}
html body .player-page .hi{padding:0 0 24px!important;display:flex;flex-direction:column;gap:16px}
html body .player-page .hi h1{font-size:clamp(40px,6vw,80px)!important;line-height:.95!important;margin:0!important;font-stretch:118%!important}
html body .player-page .meta{display:flex;flex-wrap:wrap;gap:8px 24px;margin:0!important}
html body .player-page .meta .chip{background:transparent!important;border:0!important;padding:0!important;min-height:0!important;box-shadow:none!important;clip-path:none!important;font-size:14px;color:var(--ink);gap:8px;display:inline-flex;align-items:center}
html body .player-page .meta .chip img{width:20px;height:20px;object-fit:contain}
html body .player-page .meta span.chip{color:var(--mute)}
html body .player-page .role{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin:0!important}
html body .player-page .role .position-chip,html body .player-page .role .rl{background:transparent!important;border:0!important;padding:0!important;min-height:0!important;clip-path:none!important;box-shadow:none!important;font-size:14px;color:var(--mute)}
html body .player-page .role .position-chip{color:var(--ink)}
html body .player-page .tiles{display:flex;gap:4px!important;margin:8px 0 0!important}
html body .player-page .tile{min-width:104px!important;min-height:0!important;padding:12px 16px!important;border-radius:2px!important;display:grid!important;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:10px;align-items:end;text-align:left!important}
html body .player-page .tile strong{grid-row:1/3;font-family:'Archivo',sans-serif;font-stretch:125%;font-weight:600;font-size:40px!important;line-height:.9;letter-spacing:-.02em}
html body .player-page .tile small{font-size:12px!important;font-weight:500;opacity:.85}
html body .player-page .tile .tile-appearances{font:500 11px var(--mono);opacity:.8;border:0!important;padding:0!important}
html body .player-stat-panel .stats{gap:0 40px!important}
html body .player-stat-panel .stat{background:transparent!important;border:0!important;border-bottom:1px solid var(--line)!important;border-radius:0!important;padding:12px 0!important;min-height:0!important}
html body .player-stat-panel .stat-art{background:transparent!important;border:0!important;width:20px!important;height:20px!important;color:var(--quiet)!important}
html body .player-stat-panel .stat-art svg{width:20px;height:20px}
html body .player-stat-panel .stat b{font-family:var(--mono);font-size:16px}
@media(max-width:700px){
  html body .player-page .hero{grid-template-columns:1fr!important;gap:0!important}
  html body .player-page .hv{height:220px!important;order:-1}
  html body .player-page .hi{padding:16px 0 24px!important}
  html body .player-page .tile{min-width:0!important;flex:1;padding:10px 12px!important}
  html body .player-page .tile strong{font-size:32px!important}
}
html body .player-page .hv img{position:static!important;left:auto!important;right:auto!important;margin:0 auto!important;height:100%!important;width:auto!important;max-width:100%!important}
html body .player-page .hero>.player-stat-panel{grid-column:1/-1!important}
html body .player-page .hero{max-width:1280px;margin-left:auto;margin-right:auto}
#leagueOptions .league-option-row .favorite{justify-content:center!important;justify-items:center!important}

/* Football centre: readable standings, room around crests, competition headings that stand apart */
html body .football-centre #centreTable table{font-size:14px}
html body .football-centre #centreTable :is(th,td){font-size:14px;padding-top:11px;padding-bottom:11px}
html body .football-centre #centreTable th{font-size:12px}
html body .football-centre #centreTable td img{width:20px;height:20px}
html body .football-centre #centreTable .standing-move{font-size:10px}
html body .football-centre #centreTable :is(th,td):first-child{padding-left:4px!important}
html body .football-centre #centreTable{max-height:760px;padding-right:8px}
html body .football-centre #centreGames{padding-right:8px}
html body .football-centre .centre-match{padding-left:12px!important;padding-right:12px!important}
html body .football-centre #centreGames h3{padding:20px 12px 8px;color:var(--ink);font-size:14px;font-weight:600;border-bottom:1px solid var(--line-strong)}
.centre-none{margin:0;padding:16px 12px 0;color:var(--mute);font-size:13px}
@media(max-width:700px){html body .football-centre #centreTable :is(th,td){font-size:13px}html body .football-centre #centreTable td img{width:16px;height:16px}html body .football-centre .centre-match{padding-left:4px!important;padding-right:4px!important}html body .football-centre #centreGames h3{padding-left:4px}}
html body .football-centre #centreTable .standing-crest{width:20px!important;height:20px!important;min-width:20px;flex:none;margin-right:8px!important}
html body .football-centre #centreTable td:last-child{white-space:nowrap!important}
@media(max-width:700px){html body .football-centre #centreTable .standing-crest{width:16px!important;height:16px!important;min-width:16px;margin-right:6px!important}html body .football-centre #centreTable .standing-form{width:8px!important;height:8px!important;margin:0 1px!important}html body .football-centre #centreTable:not(.is-full) :is(th,td):last-child{width:64px!important;padding-left:0;padding-right:0}}
html body .football-centre #centreTable .standing-team{display:flex;align-items:center;min-width:0}
@media(max-width:700px){html body .football-centre #centreTable:not(.is-full) :is(th,td):nth-child(2){width:auto!important}html body .football-centre #centreTable:not(.is-full) :is(th,td):nth-child(3),html body .football-centre #centreTable:not(.is-full) :is(th,td):nth-last-child(2){width:34px!important}}

/* Top bar, clean pass: one material, text tabs with a sliding line, quiet search, same in dark and light */
html{--bar-fill:color-mix(in srgb,var(--bg) 78%,transparent);--bar-line:var(--line);--bar-field:color-mix(in srgb,var(--ink) 7%,transparent);--bar-field-hover:color-mix(in srgb,var(--ink) 11%,transparent);--bar-mark:var(--accent);--bar-h:var(--si-header)}
html[data-theme=light]{--bar-fill:color-mix(in srgb,var(--bg) 80%,transparent);--bar-mark:#B58500;--bar-field:color-mix(in srgb,var(--ink) 6%,transparent);--bar-field-hover:color-mix(in srgb,var(--ink) 10%,transparent)}
html body>header{height:var(--bar-h);display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,420px) minmax(0,1fr);align-items:stretch;gap:24px;padding:0 32px;background:transparent!important;border-bottom:1px solid transparent!important;box-shadow:none!important;-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);transition:background-color 200ms var(--ease-out),border-color 200ms var(--ease-out)}
html body>header.is-stuck{background:var(--bar-fill)!important;border-bottom-color:var(--bar-line)!important}
html body>header .brand-zone{display:flex;align-items:center;min-width:0}
html body>header .brand-zone .logo{display:inline-flex;align-items:center;gap:10px;padding:0;border-radius:2px;transition:transform 120ms var(--ease-out),opacity 120ms var(--ease-out)}
html body>header .brand-zone .logo:active{transform:scale(.97)}
html body>header .brand-zone .logo strong{font:600 15px 'DM Sans',sans-serif;letter-spacing:0;color:var(--ink)}
html body>header .sw{position:relative;align-self:center;width:100%;margin:0;box-shadow:none!important}html body>header .sw:focus-within{box-shadow:none!important}
html body>header .sw .search-icon{position:absolute;left:12px;top:50%;width:16px;height:16px;margin-top:-8px;color:var(--quiet);pointer-events:none}
html body header .sw input#q{border-bottom:0!important;height:36px;width:100%;box-sizing:border-box;padding:0 12px 0 36px!important;border:0!important;border-radius:2px!important;background:var(--bar-field)!important;color:var(--ink);font-size:14px;transition:background-color 150ms var(--ease-out),box-shadow 150ms var(--ease-out)}
html body header .sw input::placeholder{color:var(--quiet)}
html body header .sw input:hover{background:var(--bar-field-hover)!important}
html body header .sw input:focus,html body header .sw input:focus-visible{background:var(--card)!important;box-shadow:inset 0 0 0 1px var(--ui-focus)!important;outline:none!important}
html body>header .header-actions{display:flex;align-items:stretch;justify-content:flex-end;gap:8px;min-width:0}
html body>header .main-nav{position:relative;display:flex;align-items:stretch;gap:0;margin:0}
html body header .main-nav .nav-icon,html body header .main-nav .nav-icon:is(:hover,:active,.active){position:relative;display:flex;align-items:center;justify-content:center;gap:0;width:auto;min-width:44px;height:auto;padding:0 14px;border:0;border-radius:2px!important;background:transparent;box-shadow:none!important;color:var(--mute);transform:none!important;transition:color 180ms ease,background-color 180ms ease}
@media(hover:hover){html body header .main-nav .nav-icon:hover{background:var(--bar-field);color:var(--ink)}}
html body header .main-nav .nav-icon.active,html body header .main-nav .nav-icon.active:hover{background:transparent;color:var(--ink)}
html body header .main-nav .nav-icon:is(:hover,:active){transform:none!important}
html body header .main-nav .nav-icon svg{width:20px;height:20px;stroke-width:1.5}
html body header .main-nav .nav-label{display:none}
html body header .main-nav .nav-pill{position:absolute;left:0;top:0;width:1px;height:2px;border-radius:0;background:var(--bar-mark);transform-origin:0 0;transition:transform 380ms cubic-bezier(.32,.72,0,1),opacity 160ms var(--ease-out);z-index:2}
html body>header .profile-wrap{display:flex;align-items:center;gap:4px;margin-left:8px}
html body header .header-actions :is(.profile-link,.settings-link){display:grid;place-items:center;width:36px;height:36px;min-width:36px;padding:0;border:0;background:transparent;box-shadow:none!important;outline:none;color:var(--mute);border-radius:2px!important;transition:background-color 150ms var(--ease-out),color 150ms var(--ease-out),transform 100ms var(--ease-out)}
html body header .header-actions :is(.profile-link,.settings-link):hover{background:var(--bar-field);color:var(--ink)}
html body header .header-actions :is(.profile-link,.settings-link):active{transform:scale(.94)}
html body header .header-actions .profile-link [hidden]{display:none!important}
html body header .header-actions .profile-link .avatar-photo{width:28px;height:28px;border-radius:50%!important;position:static}
html body header .header-actions :is(.profile-link,.settings-link) svg{width:20px;height:20px;stroke-width:1.5}
html body header .header-actions :is(.nav-icon,.profile-link,.settings-link):focus-visible,html body header .logo:focus-visible{outline:2px solid var(--ui-focus)!important;outline-offset:-2px}
html body header .header-actions .settings-link[aria-expanded=true]{background:var(--bar-field);color:var(--ink)}
html body header .sug:not([hidden]),html body header .settings-pop:not([hidden]){animation:bar-pop 160ms var(--ease-out);transform-origin:top center}
html body header .settings-pop:not([hidden]){transform-origin:top right}
@keyframes bar-pop{from{opacity:0;transform:translateY(-4px) scale(.98)}to{opacity:1;transform:none}}
html body header .header-actions .profile-link{border-radius:2px!important}
@media(min-width:1180px){
  html body>header{grid-template-columns:minmax(max-content,1fr) minmax(180px,420px) minmax(max-content,1fr)}
  html body header .main-nav .nav-icon:is(:link,:visited){gap:7px;padding-inline:11px}
  html body header .main-nav .nav-icon svg{width:18px;height:18px}
  html body header .main-nav .nav-label{display:inline;font:500 14px 'DM Sans',sans-serif;letter-spacing:0;white-space:nowrap}
}
@media(min-width:701px) and (max-width:1179px){
  html body>header{grid-template-columns:max-content minmax(120px,1fr) max-content;gap:16px;padding:0 24px}
  html body>header .brand-zone .logo strong{font-size:14px}
}
@media(max-width:700px){
  html body>header{height:var(--bar-h);grid-template-columns:minmax(0,1fr) auto;grid-template-rows:56px 44px;align-items:center;gap:0 8px;padding:0 16px}
  html body>header .brand-zone{grid-column:1;grid-row:1}
  html body>header .header-actions{grid-column:2;grid-row:1;align-self:center;align-items:center;gap:0}
  html body>header .main-nav{align-self:center}
  html body header .main-nav .nav-icon,html body header .main-nav .nav-icon:is(:hover,:active,.active){height:44px;min-width:44px;padding:0 6px}
  html body>header .sw{grid-column:1/-1;grid-row:2}
  html body>header .profile-wrap{margin-left:2px}
  html body header .header-actions .profile-link{width:44px;height:44px}
  html body header .header-actions .quick-settings .settings-link{display:none}
}
@media(prefers-reduced-motion:reduce){
  html body>header,html body header .main-nav .nav-pill,html body header .main-nav .nav-icon,html body header .header-actions :is(.profile-link,.settings-link),html body header .sw input{transition-duration:1ms}
  html body header .sug:not([hidden]),html body header .settings-pop:not([hidden]){animation:bar-fade 120ms linear}
  html body header .header-actions :is(.nav-icon,.profile-link,.settings-link):active,html body header .logo:active{transform:none!important}
}
@keyframes bar-fade{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-transparency:reduce){html body>header,html body>header.is-stuck{background:var(--bg)!important;-webkit-backdrop-filter:none;backdrop-filter:none}}
@media(prefers-contrast:more){html body>header{border-bottom-color:var(--line-strong)}}

/* Top bar menus: floating panels follow the theme (the search results were pale text on white in light mode) */
html body header .sug,html body header .settings-pop{background:var(--card)!important;color:var(--ink)!important;border:1px solid var(--line-strong)!important;border-radius:2px!important;box-shadow:0 12px 32px rgb(0 0 0 / 22%)!important;margin-top:6px}
html body header .sug button{color:var(--ink)!important}
html body header .sug button small,html body header .sug small{color:var(--mute)!important}
html body header .settings-pop :is(strong,a,p,span,small,div){color:var(--ink)}
html body header .settings-pop :is(small,p,.muted,.hint){color:var(--mute)}
@media (min-width: 901px) {
  .football-centre .centre-grid > section:has(> #centreTable) {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  html body .football-centre #centreTable {
    flex: 1 1 0px;
    height: 0;
    min-height: 0;
    max-height: none;
  }
}
/* Upcoming fixtures strip */
html body header .profile-link .avatar-initials{font-size:10px;font-weight:650}
html body .fc-feature{display:block;min-width:0}
.ff-strip-head h2{margin:0 0 12px;font-size:16px}
.ff-strip{--ff-gap:24px;display:flex;align-items:flex-start;gap:var(--ff-gap);min-width:0;overflow-x:auto;padding-bottom:8px;overscroll-behavior-x:contain}
.ff-strip.is-draggable,.ff-strip.is-draggable a{cursor:grab}
.ff-strip.is-dragging,.ff-strip.is-dragging a{cursor:grabbing;user-select:none}
.ff-item{flex:0 0 calc((100% - 2 * var(--ff-gap)) / 3);min-width:0}
.ff-hero{flex-basis:calc((200% - var(--ff-gap)) / 3)}
.ff-hero:only-child{flex-basis:100%;max-width:760px}
.ff-item:not(.ff-hero) .ff-tile{padding:10px 0 4px;gap:8px}
.ff-item:not(.ff-hero) .ff-row{gap:6px}
.ff-item:not(.ff-hero) .ff-team .bd,.ff-item:not(.ff-hero) .ff-team .bd img,.ff-item:not(.ff-hero) .ff-team .bd svg{width:32px;height:32px}
.ff-item:not(.ff-hero) .ff-team b{font-size:12px}
.ff-item:not(.ff-hero) .ff-vs{font-size:20px}
.ff-item:not(.ff-hero) .ff-when,.ff-item:not(.ff-hero) .ff-count{font-size:10px}
.ff-owned{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:8px}
.ff-owned a{display:inline-flex;align-items:center;justify-content:center;min-width:36px;min-height:44px}
.ff-owned a.ff-player{flex-direction:column;gap:4px}
.ff-owned img,.ff-face-fallback{width:36px;height:36px;object-fit:cover;border-radius:50%}
.ff-face-fallback{display:grid;place-items:center;background:var(--raised);font-size:11px}
.ff-portrait{display:inline-grid;place-items:center;padding:2px;border-radius:50%;background:var(--ff-ring,var(--line-strong))}
.ff-portrait img,.ff-portrait .ff-face-fallback{display:block;border:1px solid var(--card);background:var(--card)}
.ff-portrait .ff-face-fallback{display:grid}
.ff-more{font:500 12px var(--mono);color:var(--mute)}
.ff-strip-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.ff-drag-hint{font:400 11px var(--mono);color:var(--mute)}
@media(max-width:700px){
  .ff-strip{--ff-gap:10px}
  .ff-item{flex-basis:calc((100% - var(--ff-gap)) * .42)}
  .ff-hero{flex-basis:calc((100% - var(--ff-gap)) * .58)}
  .ff-strip .ff-row{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px}
  .ff-strip .ff-mid{grid-column:1/-1;grid-row:2}
  .ff-strip .ff-team .bd,.ff-strip .ff-team .bd img,.ff-strip .ff-team .bd svg{width:32px;height:32px}
  .ff-strip .ff-vs{display:none}
  .fc-feature .ff-item .ff-team b{font-size:11px}
  .ff-strip .ff-when,.ff-strip .ff-count{font-size:10px;white-space:nowrap}
  .ff-owned{gap:4px}
  .ff-owned img,.ff-face-fallback{width:26px;height:26px}
  .ff-owned a{min-width:27px}
}
</style></head><body><header><div class="brand-zone"><a class="logo" href="/" data-go="/" aria-label="SorareDB home"><img class="insights-card-mark" alt="" width="34" height="34" src="data:image/png;base64,${SITE_ICON_PNG}"><span class="insights-divider" aria-hidden="true">|</span><strong>SorareDB</strong></a></div><div class="sw"><svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 4.4 4.4"/></svg><input id="q" aria-label="Search" placeholder="Search managers, players, clubs" autocomplete="off"><div id="sug" class="sug" hidden></div></div><div class="header-actions"><nav class="main-nav" aria-label="Main navigation"><a class="nav-icon" href="/" data-go="/" title="Home" aria-label="Home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v11h5v-6h4v6h5V9"/></svg><span class="nav-label" aria-hidden="true">Home</span></a><a class="nav-icon gameweek-link" href="/gameweeks" data-go="/gameweeks" title="Gameweek" aria-label="Gameweek"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3m-10 3h3"/></svg><span class="nav-label" aria-hidden="true">Gameweek</span></a><a class="nav-icon" href="/gallery" data-go="/gallery" title="Gallery" aria-label="Gallery"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="5" width="12" height="16" rx="2"/><path d="m5 17-2-2V5a2 2 0 0 1 2-2h10m-4 14h6m-6-3h3"/></svg><span class="nav-label" aria-hidden="true">Gallery</span></a><a class="nav-icon" href="/rewards" data-go="/rewards" title="Rewards" aria-label="Rewards"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0V3Zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 3h8m-7 0 1-3h4l1 3"/></svg><span class="nav-label" aria-hidden="true">Rewards</span></a><a class="nav-icon" href="/builder" data-go="/builder" title="Builder" aria-label="Builder"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="14" r="1.5"/><circle cx="15.5" cy="9" r="1.5"/><path d="m12 16 4-2m-2 0 2 0v2"/></svg><span class="nav-label" aria-hidden="true">Builder</span></a></nav><div class="profile-wrap"><div class="quick-settings"><button type="button" class="settings-link" aria-controls="settingsPopup" aria-expanded="false" aria-label="Notifications" title="Notifications"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20q2 2 4 0"/></svg></button><div id="settingsPopup" hidden class="settings-pop"><strong>Notifications</strong><div id="offerNotice" role="status"></div><div id="priceAlerts"></div><a class="bell-manage" href="/watchlists" data-go="/watchlists">Watchlists and price alerts</a></div></div><a class="profile-link" href="/profile" data-go="/profile" aria-label="Your profile"><span class="avatar-initials">Profile</span></a></div></div></header>
<main id="app"></main><dialog id="dlg"></dialog>
<script>
var $=function(s){return document.querySelector(s)};var loader=function(label,kind){var sr='<span class="visually-hidden">'+label+'…</span>',i,h='';
  if(kind==='cards'){for(i=0;i<10;i++)h+='<div class="sk-card"><i class="sk sk-art"></i><i class="sk sk-line"></i><i class="sk sk-line sk-short"></i></div>';return '<div class="skeleton sk-cards" role="status" aria-busy="true">'+sr+h+'</div>'}
  for(i=0;i<5;i++)h+='<div class="sk-row"><i class="sk sk-dot"></i><i class="sk sk-line" style="width:'+[62,48,70,54,40][i]+'%"></i><i class="sk sk-tag"></i></div>';
  return '<div class="skeleton" role="status" aria-busy="true">'+sr+h+'</div>'};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var f=function(x){return Number(x).toLocaleString('en-GB',{maximumFractionDigits:1})};
var sc=function(v){return v==null?'sx':v>=80?'s5':v>=60?'s4':v>=50?'s3':v>=40?'s2':v>=25?'s1':'s0'};
var api=function(p){return fetch(p).then(function(r){return r.json().then(function(d){if(!r.ok)throw Error(d.error||'Request failed');return d})})};
var img=function(u,c){return typeof u==='string'&&/^https:\/\//.test(u)?'<img class="'+c+'" src="'+esc(u)+'" alt="" onerror="this.remove()">':''};
function crestInitials(name){var w=String(name||'').replace(/[^\p{L}\p{N} ]/gu,' ').split(/\s+/).filter(function(x){return x&&!/^(fc|afc|sc|cf|cd|ac|fk|sk|de|the|club)$/i.test(x)});var t=w.length>1?w[0][0]+w[1][0]:(w[0]||'?').slice(0,2);return t.toUpperCase()}
function crestMono(name){return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M3 3h18v11c0 4-4 7-9 8-5-1-9-4-9-8z" fill="#333335" stroke="#8a8a8d"/><text x="12" y="14.5" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#EDEDEB">'+crestInitials(name)+'</text></svg>')}
function crestImg(urls,name,cls){var list=[].concat(urls).filter(function(u){return typeof u==='string'&&/^(https:\/\/|\/api\/)/.test(u)});if(name)list.push('/api/crest?n='+encodeURIComponent(name));list.push(crestMono(name));return '<img class="'+(cls||'')+'" src="'+esc(list[0])+'" data-next="'+esc(JSON.stringify(list.slice(1)))+'" alt="" loading="lazy" onerror="crestNext(this)">'}
window.crestNext=function(el){var list=[];try{list=JSON.parse(el.dataset.next||'[]')}catch(e){}var next=list.shift();if(!next){el.onerror=null;el.remove();return}el.dataset.next=JSON.stringify(list);el.src=next};
var eventMap={goals:['football','Goal'],goal_assist:['assist','Assist'],last_man_tackle:['tackle','Last man tackle'],clean_sheet_60:['shield','Clean sheet'],penalty_save:['penaltysave','Penalty saved'],red_card:['redcard','Red card'],clearance_off_line:['clearance','Clearance off line'],assist_penalty_won:['penaltywon','Penalty assist'],penalty_conceded:['penaltyconceded','Penalty conceded'],own_goals:['owngoal','Own goal']};var sorareIcons={goals:'https://sorare.com/assets/goal-BdNTseIF.svg',goal_assist:'https://sorare.com/assets/assist-UY6L0aw4.svg',last_man_tackle:'https://sorare.com/assets/last_man_tackle-Bh728fRz.svg',clean_sheet_60:'https://sorare.com/assets/clean_sheet_gk-GmWhhNlK.svg'};function eventIcon(k,v){var z=eventMap[k];if(!z)return '';var label=z[1]+(v>1?' ×'+f(v):''),fallback='<svg class="event-fallback" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+IC[z[0]]+'</svg>',icon=/^(clearance_off_line|assist_penalty_won|penalty_save|penalty_conceded|own_goals)$/.test(k)?'<span class="event-reference" aria-hidden="true"></span>':sorareIcons[k]?'<img class="official-action" src="'+sorareIcons[k]+'" alt="" onerror="this.style.display=&quot;none&quot;;this.nextElementSibling.style.display=&quot;block&quot;">'+fallback:fallback;return '<span class="event-icon event-'+k+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+icon+(v>1?'<b class="event-count">'+f(v)+'</b>':'')+'</span>'}var IC={clearance:"<circle cx=\"5\" cy=\"6\" r=\"2.5\"/><path d=\"M5 13l-2 2m19-6-5 6-5 2-3-2-3 2 4 4 9-3 4-5\"/>",penaltywon:"<circle cx=\"7\" cy=\"16\" r=\"3\"/><path d=\"M3 21h9m6-15v8m-4-4h8\"/>",penaltyconceded:"<circle cx=\"7\" cy=\"16\" r=\"3\"/><path d=\"M3 21h9m3-12 6 6m0-6-6 6\"/>",penaltysave:"<circle cx=\"18\" cy=\"5\" r=\"2.7\"/><path d=\"M5 13V9a1.3 1.3 0 0 1 2.6 0v3-6a1.3 1.3 0 0 1 2.6 0v5-3a1.3 1.3 0 0 1 2.6 0v6l2-2a1.3 1.3 0 0 1 2 1.5L14 18v3H8v-3z\"/>",owngoal:"<circle cx=\"8\" cy=\"15\" r=\"4.5\"/><path d=\"m8 13 2 1.5-.8 2.5H7l-1-2.5zM21 15v-4a4 4 0 0 0-4-4h-4m3-3-3 3 3 3\"/>",football:'<circle cx="12" cy="12" r="9"/><path d="m12 7 3.5 2.5-1.3 4.1h-4.4L8.5 9.5zM12 3v4m8 3-4.5-.5M17.5 18l-3.3-4.4M6.5 18l3.3-4.4M4 10l4.5-.5"/>',tackle:'<path d="M12 3 20 6v5c0 5-3 8-8 10-5-2-8-5-8-10V6z"/><path d="m8 12 2.5 2.5L16 9"/>',glove:'<path d="M7 12V7a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v6c0 4-3 7-7 7-3 0-5-2-6-4l-2-3a1.5 1.5 0 0 1 2-2z"/>',redcard:'<rect x="6" y="3" width="12" height="18" rx="2" fill="#db233b" stroke="#a50f24"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',goal:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10z"/>',assist:'<path d="M3 10l3-5 5 4 1 3 7 2q3 1 2 4H3zm2 8v2m4-2v2m7-2v2m3-2v2M10 10l-2 2m5 0-2 2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',pass:'<path d="M4 8h12l-3-3M20 16H8l3 3"/>',shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>',duel:'<path d="M6 6l12 12M18 6L6 18"/>',hand:'<path d="M12 3v9M8 7v7a4 4 0 0 0 8 0V7"/>',bolt:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'};
var ico=function(n,c){return '<span class="ic" style="background:'+c+'26;color:'+c+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg></span>'};
var st=function(g,k){var d=(g.playerGameScore&&g.playerGameScore.detailedScore)||[];for(var i=0;i<d.length;i++)if(d[i].stat===k)return d[i].statValue;return 0};
var played=function(g){var s=g.playerGameScore;return g.playedInGame&&s&&s.scoreStatus!=='DID_NOT_PLAY'&&s.score!=null};
var avg=function(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:null};
var sum=function(a){return a.reduce(function(x,y){return x+y},0)};
var dlg=$('#dlg');dlg.addEventListener('click',function(e){if(e.target!==dlg)return;var r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()});
function reducedMotion(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function transition(fn){if(document.startViewTransition&&!reducedMotion()){try{document.startViewTransition(fn);return}catch(e){}}fn()}
function go(p){history.pushState({},'',p);transition(route)}
function setBgWord(){var p=location.pathname,w=p==='/'?'Matchday':p.indexOf('/gameweeks')===0?'Gameweek':p.indexOf('/gallery')===0||p==='/trades'||p==='/trade-simulator'?'Gallery':p==='/rewards'?'Rewards':p==='/builder'?'Builder':p.indexOf('/players/')===0?'Market':p.indexOf('/games/')===0?'Kick-off':/^\/(teams|clubs)\//.test(p)?'Squad':p==='/watchlists'?'Watchlist':'Insights';document.querySelectorAll('.bg-word span').forEach(function(s){s.textContent=w+' '+w+' '})}
function placeNavPill(){var nav=document.querySelector('.main-nav');if(!nav)return;var pill=nav.querySelector('.nav-pill');if(!pill){pill=document.createElement('span');pill.className='nav-pill';pill.setAttribute('aria-hidden','true');nav.prepend(pill)}
  var a=nav.querySelector('.nav-icon.active');if(!a||!a.offsetWidth){pill.style.opacity='0';return}
  var first=!pill.dataset.ready;pill.dataset.ready='1';if(first)pill.style.transition='none';
  pill.style.opacity='1';pill.style.transform='translate('+a.offsetLeft+'px,'+(a.offsetTop+a.offsetHeight-2)+'px) scaleX('+a.offsetWidth+')';
  if(first){pill.offsetWidth;pill.style.transition=''}}
window.addEventListener('resize',function(){var pill=document.querySelector('.nav-pill');if(pill)delete pill.dataset.ready;placeNavPill()});
(function(){var h=document.querySelector('body>header');if(!h)return;function edge(){h.classList.toggle('is-stuck',window.scrollY>4)}window.addEventListener('scroll',edge,{passive:true});edge()})();
function tweenMoney(el,cents,fallback){
  if(!el)return;if(!Number.isFinite(cents)){cancelAnimationFrame(el._raf);el._v=null;el.textContent=fallback;return}
  var from=Number.isFinite(el._v)?el._v:0;el._v=cents;cancelAnimationFrame(el._raf);
  if(reducedMotion()||Math.abs(cents-from)<1){el.textContent=euro(cents);return}
  var start=performance.now(),dur=from===0?700:420;
  (function step(now){var t=Math.min(1,(now-start)/dur),e=1-Math.pow(1-t,3);el.textContent=euro(from+(cents-from)*e);if(t<1)el._raf=requestAnimationFrame(step)})(start);
}
document.addEventListener('click',function(e){document.querySelectorAll(".reward-filter[open]").forEach(function(menu){if(!menu.contains(e.target))menu.open=false});var leagueMenu=$("#leagueMenu");if(leagueMenu?.open&&!leagueMenu.contains(e.target))leagueMenu.open=false;var a=e.target.closest('[data-go]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();go(a.dataset.go)}if(!e.target.closest('.sw')){clearTimeout(t);n++;$('#sug').hidden=true}});
window.addEventListener('popstate',function(){transition(route)});
function route(){clearTimeout(t);n++;$("#sug").hidden=true;hideChartTip();var p=location.pathname,m;window.scrollTo(0,0);document.querySelectorAll('.main-nav .nav-icon').forEach(function(a){var on=(a.title==='Home'&&p==='/')||(a.title==='Gameweek'&&(p==='/gameweeks'||p.indexOf('/gameweeks/')===0))||(a.title==='Gallery'&&(p==='/gallery'||p==='/trades'))||(a.title==='Builder'&&p==='/builder')||(a.title==='Rewards'&&p==='/rewards');a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});placeNavPill();if(p==='/')return home();if(p==='/gameweeks')return publicGameweeks();if(p==='/rewards')return rewardsPage();if(p==='/builder')return builder();if(p==='/profile')return profile();if(/^\/managers\/[\w-]+$/.test(p))return profile(p.slice(10));if(p==='/settings')return settingsPage();if(p==='/trade-simulator')return tradeSimulator();if(p==='/watchlists')return watchlistsPage();if(p==='/gallery'||p==='/trades')return galleryWorkspace(p.slice(1));if(p.startsWith('/gallery/')&&/^[\w-]+$/.test(p.slice(9)))return galleryWorkspace('gallery',p.slice(9));if(m=p.match(/^\/players\/([\w-]+)$/))return player(m[1]);if(m=p.match(/^\/(?:clubs|teams)\/([\w-]+)$/))return club(m[1]);if(m=p.match(/^\/games\/([\w-]+)$/))return game(m[1]);m=p.match(/^\/gameweeks\/([\w-]+)$/);if(m)return manager(m[1]);$('#app').innerHTML='<section class="panel workspace-block"><h1>Page not found</h1><a class="pill" href="/" data-go="/">Football centre</a></section>'}
/* search */
var t,n=0;function searchFold(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}function searchAvatar(url,name,kind){return '<span class="search-avatar '+kind+'">'+img(url,'')+'<span aria-hidden="true">'+esc((name||'?').slice(0,1).toUpperCase())+'</span></span>'}var featuredPlayers=[['Jude Bellingham','jude-bellingham'],['Erling Haaland','erling-haland'],['Kylian Mbappé','kylian-mbappe-lottin'],['Lamine Yamal','lamine-yamal-nasraoui-ebana']];function featured(q){return featuredPlayers.filter(p=>searchFold(p[0]).includes(searchFold(q))).map(p=>({slug:p[1],displayName:p[0]}))}
$('.sw').addEventListener('keydown',function(e){var box=$('#sug');if(e.key==='Escape'){clearTimeout(t);n++;$('#q').focus();box.hidden=true;return}if(box.hidden||!['ArrowDown','ArrowUp'].includes(e.key))return;var choices=Array.from(box.querySelectorAll('button'));if(!choices.length)return;e.preventDefault();var idx=choices.indexOf(document.activeElement);choices[(idx+(e.key==='ArrowDown'?1:-1)+choices.length)%choices.length].focus()});
var portraitBySlug={
  "jude-bellingham": "https://assets.sorare.com/playerpicture/2de730dc-8fb4-4aa7-9a81-aece950318c2/picture/squared-229f4aa0b441aaa32bdcbf26a996a654.png",
  "erling-haland": "https://assets.sorare.com/playerpicture/3ccda44e-dcfe-4452-8d9a-738959e48af3/picture/squared-2185d9bf4ed7a6133d8dbf8c56e5174c.png",
  "kylian-mbappe-lottin": "https://assets.sorare.com/playerpicture/65245bc1-e684-43c6-aabe-6377c5bedcc8/picture/squared-c2181fe33903b3d3669d80f64e02a540.png",
  "lamine-yamal-nasraoui-ebana": "https://assets.sorare.com/playerpicture/fdbab6f4-dce7-4db6-80f8-dca82a74f5b7/picture/squared-741bc57b37a35420b8d4fdde9ac2be55.png"
};
function searchItem(name,path,url,type,kind){return '<button data-go="'+esc(path)+'">'+searchAvatar(url,name,kind)+'<span class="search-result-name">'+esc(name)+'</span><small>'+type+'</small></button>'}
var recentGroups={players:'Recent players',teams:'Recent clubs & national teams',managers:'Recent managers'};
function recentKey(){return 'si-recent-search-v1:'+ (myAccount?.slug||'guest')}
function readRecent(){
  try{var rows=JSON.parse(localStorage.getItem(recentKey()));return Array.isArray(rows)?rows.filter(r=>r&&typeof r.name==='string'&&/^\/(players|teams|managers)\/[\w%-]+$/.test(r.path)):[]}catch(e){return []}
}
function recordRecent(entry){
  var group=entry.path.split('/')[1],rows=readRecent().filter(r=>r.path!==entry.path);
  var same=rows.filter(r=>r.path.split('/')[1]===group).slice(0,2);
  var rest=rows.filter(r=>r.path.split('/')[1]!==group);
  try{localStorage.setItem(recentKey(),JSON.stringify([entry,...same,...rest]))}catch(e){}
}
$('#sug').addEventListener('click',function(e){
  var button=e.target.closest('button[data-go]');if(!button)return;
  recordRecent({path:button.dataset.go,name:button.querySelector('.search-result-name').textContent,type:button.querySelector('small').textContent,url:button.querySelector('img')?.getAttribute('src')||''});
});
function suggestPlayers(q){
  var box=$('#sug'),history=q?[]:readRecent();
  if(history.length){
    box.innerHTML=Object.entries(recentGroups).map(function(pair){
      var group=pair[0],rows=history.filter(r=>r.path.split('/')[1]===group).slice(0,3);if(!rows.length)return '';
      return '<div class="recent-group"><strong>'+pair[1]+'</strong>'+rows.map(r=>searchItem(r.name,r.path,r.url||portraitBySlug[r.path.split('/')[2]],['Club','National team','Player','Manager'].includes(r.type)?r.type:'',group==='teams'?'team':group==='players'?'player':'manager')).join('')+'</div>'
    }).join('');
  }else{
    box.innerHTML=featured(q).map(p=>searchItem(p.displayName,'/players/'+p.slug,portraitBySlug[p.slug],'Player','player')).join('');
  }
  box.hidden=!box.innerHTML;
}
$('#q').addEventListener('focus',function(){if(!this.value.trim())suggestPlayers('')});
$('#q').addEventListener('input',function(){clearTimeout(t);var q=this.value.trim(),k=++n,box=$('#sug');if(q.length<2){suggestPlayers(q);return}box.hidden=false;if(featured(q).length)suggestPlayers(q);else box.innerHTML='<p style="padding:8px">Searching…</p>';t=setTimeout(function(){Promise.allSettled([api('/api/search?q='+encodeURIComponent(q)),api('/api/managers?q='+encodeURIComponent(q)),api('/api/clubs?q='+encodeURIComponent(q)),api('/api/nations?q='+encodeURIComponent(q))]).then(function(r){if(k!==n)return;var term=searchFold(q.replace(/^@/,'')),seen={},pl=r[0].status==='fulfilled'?((r[0].value.searchPlayers||{}).hits||[]).map(function(h){return h.anyPlayer}).filter(function(x){return x&&!seen[x.slug]&&(seen[x.slug]=1)}):[],mg=r[1].status==='fulfilled'?((r[1].value.usersPaginated||{}).nodes||[]):[],cl=r[2].status==='fulfilled'?(r[2].value.clubs||[]):[],nt=r[3].status==='fulfilled'?(r[3].value.teams||[]):[];function rank(name){var x=searchFold(name);return x===term?0:x.startsWith(term)?1:x.split(/\s+/).some(function(w){return w.startsWith(term)})?2:x.includes(term)?3:4}var priority=featured(q);priority.forEach(function(p){if(!pl.some(x=>searchFold(x.displayName)===searchFold(p.displayName)))pl.push(p)});function order(p){return rank(p.displayName)===0?-2:priority.some(x=>searchFold(x.displayName)===searchFold(p.displayName))?-1:rank(p.displayName)}pl.sort(function(a,b){return order(a)-order(b)});var teams=nt.map(function(v){return {v:v,kind:'National team'}}).concat(cl.map(function(v){return {v:v,kind:'Club'}})).sort(function(a,b){return rank(a.v.name)-rank(b.v.name)});var exactTeams=teams.filter(function(t){return rank(t.v.name)===0}).slice(0,1),otherTeams=teams.filter(function(t){return exactTeams.indexOf(t)<0}).slice(0,2),namePlayers=pl.filter(function(p){return rank(p.displayName)<4}).slice(0,3),otherPlayers=pl.filter(function(p){return rank(p.displayName)>=4}).slice(0,2);function teamItems(a){return a.map(function(t){return searchItem(t.v.name,'/teams/'+encodeURIComponent(t.v.slug),t.v.pictureUrl,t.kind,'team')}).join('')}function playerItems(a){return a.map(function(p){return searchItem(p.displayName,'/players/'+encodeURIComponent(p.slug),p.squaredPictureUrl||portraitBySlug[p.slug],'Player','player')}).join('')}function managerItems(users){return users.map(function(u){return searchItem(u.nickname||u.slug,'/managers/'+encodeURIComponent(u.slug),(u.profile||{}).pictureUrl,'Manager','manager')}).join('')}var exactManagers=mg.filter(function(u){return rank(u.slug)===0||rank(u.nickname)===0}),otherManagers=mg.filter(function(u){return exactManagers.indexOf(u)<0});box.innerHTML=managerItems(exactManagers.slice(0,5))+teamItems(exactTeams)+playerItems(namePlayers)+managerItems(otherManagers.slice(0,Math.max(0,5-exactManagers.length)))+teamItems(otherTeams)+playerItems(otherPlayers);if(r[1].status==='rejected'&&!r.every(function(x){return x.status==='rejected'}))box.insertAdjacentHTML('beforeend','<p style="padding:8px">Manager search unavailable</p>');if(!box.innerHTML)box.innerHTML='<p style="padding:8px">'+(r.every(function(x){return x.status==='rejected'})?'Search unavailable':'No results')+'</p>'})},300)});
function favorites(){try{return JSON.parse(localStorage.getItem('si-stars-'+myAccount.slug))||{}}catch(e){return {}}}
function favoriteButton(kind,key,label){var id=kind+':'+key,active=!!favorites()[id];return '<button type="button" class="favorite" data-fav="'+esc(id)+'" data-label="'+esc(label)+'" aria-label="Favourite '+esc(label)+'" aria-pressed="'+active+'">'+'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3L12 17.4l-5.6 3 1.1-6.3-4.6-4.5 6.3-.9Z"/></svg></button>'}
function paintFavorite(b){var active=!!favorites()[b.dataset.fav];b.setAttribute('aria-pressed',active)}
document.addEventListener('click',function(e){var b=e.target.closest('[data-fav]');if(!b||!myAccount)return;var all=favorites(),id=b.dataset.fav;if(all[id])delete all[id];else all[id]=b.dataset.label;try{localStorage.setItem('si-stars-'+myAccount.slug,JSON.stringify(all));document.querySelectorAll('[data-fav]').forEach(paintFavorite);$('#leagueOptions')?.dispatchEvent(new Event('favoriteschanged'))}catch(err){}});
function applyTheme(theme){document.documentElement.dataset.theme=theme==='light'?'light':'dark'}try{applyTheme(localStorage.getItem('si-theme')||'dark')}catch(e){applyTheme('dark')}
var quick=$('.quick-settings'),settingsTrigger=quick.querySelector('button'),settingsPopup=$('#settingsPopup');
var noticeCache=null;
function showOfferNotice(){
  var target=$('#offerNotice'),owner=myAccount?.slug;
  if(!owner){target.textContent='Connect your account to see trade activity.';return}
  if(!noticeCache||noticeCache.owner!==owner||Date.now()>noticeCache.until){
    noticeCache={owner:owner,until:Date.now()+60000,request:api('/api/offers')};
  }
  target.textContent='Checking offers…';
  noticeCache.request.then(function(d){
    if(myAccount?.slug!==owner)return;
    target.innerHTML=(d.received||[]).length?'<a href="/trades" data-go="/trades">View received offers →</a>':'No received offers.';
  }).catch(function(){target.textContent='Trade activity unavailable.';noticeCache=null});
}
function toggleSettings(open){settingsTrigger.setAttribute('aria-expanded',String(open));settingsPopup.hidden=!open;if(open){showOfferNotice();showAlerts(true)}}
function readJSON(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function writeJSON(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function acct(){return myAccount&&myAccount.slug?myAccount.slug:'guest'}
function wKey(){var k='si-watchlists:'+acct();try{if(localStorage.getItem('si-watchlists')&&!localStorage.getItem(k)){localStorage.setItem(k,localStorage.getItem('si-watchlists'));localStorage.setItem('si-alerts:'+acct(),localStorage.getItem('si-alerts')||'[]');localStorage.removeItem('si-watchlists');localStorage.removeItem('si-alerts')}}catch(e){}return k}
function aKey(){return 'si-alerts:'+acct()}
function watchlists(){var w=readJSON(wKey(),[]);return Array.isArray(w)?w:[]}
function alertsList(){var a=readJSON(aKey(),[]);return Array.isArray(a)?a:[]}
function marketLink(x){return '/players/'+encodeURIComponent(x.slug)+'?rarity='+x.rarity+(x.season?'&season='+x.season:'')+'&market=1'}
function watchLabel(x){return gwRarity(x.rarity)+' '+(x.season==='in'?'In-season':x.season==='classic'?'Classic':'any season')}
function showAlerts(markRead){var box=$('#priceAlerts'),list=alertsList(),unread=list.filter(function(a){return !a.read}).length;
  var dot=settingsTrigger.querySelector('.bell-dot');if(unread&&!dot)settingsTrigger.insertAdjacentHTML('beforeend','<span class="bell-dot" aria-hidden="true"></span>');if(!unread&&dot)dot.remove();
  settingsTrigger.setAttribute('aria-label',unread?'Notifications, '+unread+' new price alerts':'Notifications');
  if(box)box.innerHTML=list.length?'<strong class="bell-title">Price alerts</strong>'+list.slice(0,5).map(function(a){var path=marketLink(a);return '<a class="bell-alert'+(a.read?'':' is-new')+'" href="'+path+'" data-go="'+path+'"><b>'+esc(a.name)+'</b><span>'+esc(watchLabel(a))+' at '+euro(a.price)+' · target '+euro(a.max)+'</span><small>'+esc(new Date(a.at).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))+' · open the market to check it is still listed</small></a>'}).join(''):'';
  if(markRead&&unread&&myAccount)fetch('/api/alerts',{method:'POST',credentials:'same-origin'}).catch(function(){});
  if(markRead&&unread){writeJSON(aKey(),list.map(function(a){a.read=true;return a}));setTimeout(function(){var d=settingsTrigger.querySelector('.bell-dot');if(d)d.remove()},1500)}}
var watchBusy=false;
async function runWatch(){if(watchBusy||document.hidden)return;watchBusy=true;try{var lists=watchlists(),items=[];lists.forEach(function(l){l.items.forEach(function(it){items.push(it)})});
  for(var it of items.slice(0,25)){var q=await fetchMarketQuote(it.slug,it.rarity,it.season||'',false);if(q.value==null){it.last=null;continue}it.last=q.value;it.checkedAt=Date.now();
    if(q.value<=it.max){if(!it.below&&!myAccount){it.below=true;var al=alertsList();al.unshift({slug:it.slug,name:it.name,rarity:it.rarity,season:it.season,price:q.value,max:it.max,at:Date.now(),read:false});writeJSON(aKey(),al.slice(0,30))}}else it.below=false}
  writeJSON(wKey(),lists);showAlerts(false);if(location.pathname==='/watchlists'&&$('#watchBody'))drawWatchlists()}finally{watchBusy=false}}
setTimeout(runWatch,5000);setTimeout(function(){try{var old=[],now=Date.now();for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('si-p:')===0){var v=JSON.parse(localStorage.getItem(k)||'null');if(!v||now-v.t>6*3600000)old.push(k)}}old.forEach(function(k){localStorage.removeItem(k)})}catch(e){}},15000);setInterval(runWatch,300000);document.addEventListener('visibilitychange',function(){if(!document.hidden)runWatch()});setTimeout(function(){showAlerts(false)},0);
function stripLists(lists){return lists.map(function(l){return {name:l.name,items:l.items.map(function(it){return {slug:it.slug,name:it.name,rarity:it.rarity,season:it.season||'',max:it.max}})}})}
function pushLists(lists){if(!myAccount)return;fetch('/api/watchlists',{method:'PUT',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({lists:stripLists(lists)})}).catch(function(){})}
function serverSync(){if(!myAccount)return Promise.resolve();return api('/api/watchlists').then(function(d){var local=watchlists();
  if(!(d.lists||[]).some(function(l){return l.items.length})&&local.some(function(l){return l.items.length})){pushLists(local)}
  else{var seen={};local.forEach(function(l){l.items.forEach(function(it){seen[it.slug+'|'+it.rarity+'|'+(it.season||'')]=it})});writeJSON(wKey(),(d.lists||[]).map(function(l){return {name:l.name,items:l.items.map(function(it){var o=seen[it.slug+'|'+it.rarity+'|'+(it.season||'')];return o?{...it,last:o.last,checkedAt:o.checkedAt}:it})}}))}
  writeJSON(aKey(),d.alerts||[]);showAlerts(false);if(location.pathname==='/watchlists'&&$('#watchBody'))drawWatchlists()}).catch(function(){})}
setTimeout(serverSync,3000);setInterval(function(){if(!document.hidden)serverSync()},300000);
function addToWatchlist(entry,listName){var lists=watchlists(),name=(listName||'My watchlist').trim().slice(0,60)||'My watchlist',l=lists.find(function(x){return x.name===name});if(!l){l={name:name,items:[]};lists.push(l)}
  var found=l.items.find(function(x){return x.slug===entry.slug&&x.rarity===entry.rarity&&x.season===entry.season});if(found){found.max=entry.max;found.below=false}else l.items.push({...entry,below:false});writeJSON(wKey(),lists);pushLists(lists);setTimeout(runWatch,500)}
function drawWatchlists(){var body=$('#watchBody');if(!body)return;var lists=watchlists();
  body.innerHTML=lists.length?lists.map(function(l,li){return '<section class="watch-list"><div class="ph"><h2>'+esc(l.name)+'</h2><small>'+l.items.length+' '+(l.items.length===1?'player':'players')+'</small><button type="button" class="watch-del" data-del-list="'+li+'">Delete list</button></div>'+(l.items.length?l.items.map(function(it,ii){var path=marketLink(it),hit=Number.isFinite(it.last)&&it.last<=it.max;return '<div class="watch-row'+(hit?' is-hit':'')+'"><a href="'+path+'" data-go="'+path+'"><strong>'+esc(it.name)+'</strong><small>'+esc(watchLabel(it))+'</small></a><span class="watch-target">Target '+euro(it.max)+'</span><span class="watch-now">'+(it.last===undefined?'Not checked yet':it.last==null?'No listing':'Floor '+euro(it.last))+(it.checkedAt?'<small>'+esc(new Date(it.checkedAt).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))+'</small>':'')+'</span><button type="button" class="watch-del" data-del-item="'+li+':'+ii+'" aria-label="Remove '+esc(it.name)+'">Remove</button></div>'}).join(''):'<p class="hint">No players yet. Use Watch price on a player page.</p>')+'</section>'}).join(''):'<p class="empty">No watchlists yet. Open a player, choose the rarity and season in the price history and use Watch price.</p>'}
function watchlistsPage(){var A=$('#app');A.onclick=null;A.innerHTML='<div class="workspace-page"><h1>Watchlists</h1><p class="watch-intro">'+(myAccount?'Your lists are saved with your Sorare account and checked on our server every 15 minutes, even when the site is closed. A new alert appears in the bell the first time a floor drops to your target.':'You are not signed in, so lists stay in this browser and are only checked while the site is open. Connect your Sorare account to keep them and get alerts with the site closed.')+'</p><div id="watchBody"></div><button type="button" class="pill" id="watchNow">Check now</button></div>';drawWatchlists();
  $('#watchNow').onclick=function(){this.textContent='Checking…';var b=this;runWatch().then(function(){b.textContent='Check now'})};
  A.onclick=function(e){var b=e.target.closest('button');if(!b)return;var lists=watchlists();if(b.dataset.delList!=null){lists.splice(Number(b.dataset.delList),1)}else if(b.dataset.delItem){var p2=b.dataset.delItem.split(':');lists[+p2[0]].items.splice(+p2[1],1)}else return;writeJSON(wKey(),lists);pushLists(lists);drawWatchlists()}}
settingsTrigger.onclick=()=>toggleSettings(settingsPopup.hidden);
quick.addEventListener('focusout',e=>{if(e.relatedTarget&&!quick.contains(e.relatedTarget))toggleSettings(false)});
document.addEventListener('click',e=>{if(!quick.contains(e.target)||e.target.closest('[data-go]'))toggleSettings(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!settingsPopup.hidden){toggleSettings(false);settingsTrigger.focus()}});
var myAccount=null;function updateAvatar(user){document.documentElement.toggleAttribute('data-signed-in',!!user);document.querySelectorAll('[data-fav]').forEach(paintFavorite);$('#leagueOptions')?.dispatchEvent(new Event('favoriteschanged'));var gw=document.querySelector('.gameweek-link');if(gw){var dest=user&&user.slug?'/gameweeks/'+encodeURIComponent(user.slug):'/gameweeks';gw.href=dest;gw.dataset.go=dest}var a=document.querySelector('.profile-link');if(!a)return;var old=a.querySelector('.avatar-photo');if(old)old.remove();var name=a.querySelector('.avatar-initials');name.textContent=user?(user.nickname||user.slug||'?').slice(0,2).toUpperCase():'Profile';name.hidden=false;if(user&&/^https:\/\//.test(user.pictureUrl||'')){var im=document.createElement('img');im.className='avatar-photo';im.src=user.pictureUrl;im.alt='';im.onerror=function(){if(im.isConnected){im.remove();name.hidden=false}};a.insertBefore(im,a.firstChild);name.hidden=true}}var initialAccount=api('/api/account').then(function(d){myAccount=d.user;updateAvatar(d.user);return d.user}).catch(function(){updateAvatar(null);return null});
function lastFive(slug,rarity,season){if(!['limited','rare','super_rare','unique'].includes(rarity))return Promise.resolve(null);return api('/api/prices?slug='+encodeURIComponent(slug)+'&rarity='+encodeURIComponent(rarity)+'&season='+encodeURIComponent(season||'all')+'&v=2').then(function(d){var a=(d.prices||[]).filter(function(x){return x.amounts&&x.amounts.eurCents!=null}).sort(function(a,b){return new Date(b.date)-new Date(a.date)}).slice(0,5);return a.length?a.reduce(function(n,x){return n+x.amounts.eurCents},0)/a.length/100:null})}
function estimateSide(side){var cash=side.amounts&&side.amounts.eurCents,cards=side.anyCards||[];if(cash==null||cards.length>12)return Promise.resolve(null);return Promise.all(cards.map(function(c){return lastFive(c.anyPlayer.slug,c.rarityTyped)})).then(function(v){return v.some(function(x){return x==null})?null:cash/100+v.reduce(function(a,b){return a+b},0)})}
function chartTip(html,x,y){var tip=document.getElementById('chartHoverTip');if(!tip){tip=document.createElement('div');tip.id='chartHoverTip';tip.className='insight-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip)}tip.innerHTML=html;tip.hidden=false;var r=tip.getBoundingClientRect(),left=Math.max(8,Math.min(window.innerWidth-r.width-8,x-r.width/2)),top=y-r.height-12;if(top<8)top=y+15;tip.style.left=left+'px';tip.style.top=top+'px'}function hideChartTip(){var tip=document.getElementById('chartHoverTip');if(tip)tip.hidden=true}
function scarcityCard(kind){
  if(kind==='all')return '<span class="scarcity-stack" aria-hidden="true">'+['limited','rare','super_rare','unique'].map(scarcityCard).join('')+'</span>';
  var colours={limited:['#ffbf08','#9d5700'],rare:['#ff2337','#850012'],super_rare:['#168eff','#10349d'],unique:['#b148e1','#43076b'],common:['#cad0d7','#68727d'],custom_series:['#68cbbb','#21665d']};
  var c=colours[kind]||colours.common;
  return '<svg class="scarcity-card" viewBox="0 0 16 21" aria-hidden="true"><path fill="'+c[0]+'" d="M2 1h12v16l-3 3H2z"/><path fill="'+c[1]+'" d="M12 1h2v16l-3 3H2v-2l10-3z"/><path fill="'+c[1]+'" d="M7 4a2.1 2.1 0 1 1 0 4.2A2.1 2.1 0 0 1 7 4Zm-4 9c.2-2.2 1.8-3.4 4-3.4s3.9 1.2 4 3.4z"/><path fill="#fff" opacity=".45" d="M3 2h6v1H3z"/></svg>'
}
function priceRarityButtons(){
  var labels=[['limited','Limited'],['rare','Rare'],['super_rare','Super Rare'],['unique','Unique']];
  return '<div id="priceRarity" data-rarity="limited" class="price-rarities" role="group" aria-label="Card rarity">'+labels.map(function(r){
    return '<button type="button" class="gallery-rarity '+r[0]+'" data-rarity="'+r[0]+'" title="'+r[1]+'" aria-label="'+r[1]+'" aria-pressed="'+(r[0]==='limited')+'">'+scarcityCard(r[0])+'</button>';
  }).join('')+'</div>';
}
var priceKinds={auction:'Auction',public_offer:'Public offer',trade:'Trade',direct_offer:'Direct offer',instant_buy:'Instant buy',unknown:'Other sale'};
function priceMarker(type){
  if(type==='auction')return '<path d="M0 -5 5 0 0 5 -5 0Z"/>';
  if(type==='trade')return '<rect x="-4" y="-4" width="8" height="8" rx="1"/>';
  if(type==='direct_offer')return '<path d="M0 -5 5 4 -5 4Z"/>';
  if(type==='instant_buy')return '<path d="M-4 -2 0 -5 4 -2 4 2 0 5 -4 2Z"/>';
  if(type==='unknown')return '<circle r="4" fill="none"/>';
  return '<circle r="4"/>';
}
function loadPriceChart(slug,rarity){
  var box=$('#priceChart'),season=$('#priceSeason')?.value||'all',label=marketSeasonLabel(season);
  if(!box)return;
  var run=String((Number(box.dataset.request)||0)+1);box.dataset.request=run;
  function active(){return box.isConnected&&box.dataset.request===run}
  var floor=$('#playerFloor');floor.textContent='Checking floor…';
  fetchMarketQuote(slug,rarity,season==='all'?'':season,false).then(function(q){
    if(!active())return;
    var when=q.checkedAt?new Date(q.checkedAt):null;
    floor.textContent=q.value==null?(q.status==='no_listing'?'No active listing':'Floor unavailable'):'Floor '+euro(q.value)+(when?' · checked '+when.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):'');
    floor.title=q.value==null?'':'Lowest live single-card offer for '+rarity.replace('_',' ')+' · '+label+(q.converted?' · listed in another currency, converted to EUR':'')+(when?' · prices can change seconds after this check':'');
  });
  box.innerHTML=loader('Loading sales');
  api('/api/prices?slug='+encodeURIComponent(slug)+'&rarity='+encodeURIComponent(rarity)+'&season='+encodeURIComponent(season)+'&types=1&months='+($('#pricePeriod')?.value||'3')+'&v=5').then(function(data){
    if(!active())return;
    var all=(data.prices||[]).filter(function(p){return Number.isFinite(p.amounts?.eurCents)&&Number.isFinite(Date.parse(p.date))});
    var excluded=all.filter(function(p){return p.bundle||p.type==='trade'}).length;
    var rows=all.filter(function(p){return !p.bundle&&p.type!=='trade'}).sort(function(a,b){return Date.parse(a.date)-Date.parse(b.date)});
    if(!rows.length){box.innerHTML='<p class="empty">No recorded sales for this rarity and season.</p>';return}
    var normalized=rows.map(function(p){return {value:p.amounts.eurCents,time:Date.parse(p.date),type:Object.hasOwn(priceKinds,p.type)?p.type:'unknown'}});
    function date(t,year){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',...(year?{year:'numeric'}:{})})}
    function description(p){return priceKinds[p.type]+' · '+euro(p.value)+' · '+date(p.time,true)}
    var types=[...new Set(normalized.map(function(p){return p.type}))],legend=Object.keys(priceKinds).filter(function(k){return types.includes(k)}).map(function(k){
      return '<span><svg class="price-kind-'+k+'" viewBox="-7 -7 14 14" aria-hidden="true">'+priceMarker(k)+'</svg>'+priceKinds[k]+'</span>';
    }).join('');
    function median(values){values.sort((a,b)=>a-b);var m=Math.floor(values.length/2);return values.length%2?values[m]:(values[m-1]+values[m])/2}
    var buckets=new Map();normalized.forEach(function(p){var day=Math.floor(p.time/86400000);if(!buckets.has(day))buckets.set(day,[]);buckets.get(day).push(p)});
    var daily=Array.from(buckets.values(),sales=>({time:sales[Math.floor(sales.length/2)].time,value:median(sales.map(p=>p.value)),count:sales.length}));
    var recent=normalized.at(-1),mode='trend',fullStart=normalized[0].time,fullEnd=recent.time;
    function group(kinds,title){var list=normalized.filter(function(p){return kinds.includes(p.type)}).slice(-5);if(!list.length)return '<div><small>'+title+'</small><b>—</b><small class="ms-note">No sales</small></div>';
      var avg=list.reduce(function(n,p){return n+p.value},0)/list.length,span=list.length===1?date(list[0].time,false):date(list[0].time,false)+' – '+date(list[list.length-1].time,false);
      return '<div><small>'+(list.length===1?title.replace('L5 avg','Last sale'):title)+'</small><b>'+euro(avg)+'</b><small class="ms-note">'+list.length+(list.length===1?' sale':' sales')+' · '+span+'</small></div>'}
    box.innerHTML='<div class="market-summary"><div><small>Latest recorded sale</small><strong>'+euro(recent.value)+'</strong><small class="ms-note">'+priceKinds[recent.type]+' · '+date(recent.time,false)+'</small></div>'+group(['public_offer','direct_offer'],'L5 avg · manager sales')+group(['auction','instant_buy'],'L5 avg · auctions and instant buys')+'<div><small>Median sale</small><b>'+euro(median(normalized.map(p=>p.value)))+'</b><small class="ms-note">'+normalized.length+' sales'+(excluded?' · '+excluded+' swaps or bundles left out':'')+'</small></div></div><div class="market-view"><div class="market-switch" role="group" aria-label="Price chart view"><button type="button" data-view="trend" aria-pressed="true">Daily median</button><button type="button" data-view="sales" aria-pressed="false">Individual sales</button></div><details class="market-range"><summary>Zoom</summary><div class="price-zoom"><label>Zoom <input type="range" data-scale min="1" max="8" step="0.25" value="1"></label><label>Position <input type="range" min="0" max="100" value="100" aria-label="Move across price history"></label></div></details></div><div class="price-chart-frame"></div><div class="price-chart-key"></div><div class="price-sale-detail" aria-live="polite"></div>'+(data.limited?'<small class="market-coverage">Partial history · '+date(fullStart,true)+' – '+date(fullEnd,true)+'</small>':'');
    var frame=box.querySelector('.price-chart-frame'),detail=box.querySelector('.price-sale-detail'),key=box.querySelector('.price-chart-key');
    var zoom=1,pan=100,maxZoom=normalized.length>1?Math.max(1,Math.min(8,(fullEnd-fullStart)/86400000)):1;
    var toolbar=box.querySelector('.price-zoom'),slider=toolbar.querySelector('input:not([data-scale])');
    var scaleControl=toolbar.querySelector('[data-scale]');scaleControl.max=maxZoom;scaleControl.disabled=maxZoom===1;
    function redraw(){
      var width=(fullEnd-fullStart)/zoom,first=fullStart+(fullEnd-fullStart-width)*pan/100,last=zoom===1?fullEnd:first+width;
      var series=mode==="trend"?daily:normalized,visible=series.filter(p=>p.time>=first&&p.time<=last);
      key.innerHTML=mode==="trend"?'<span class="median-key">Daily median sale price</span>':legend;
      var scale=visible.length?visible:series;
      slider.disabled=zoom===1;slider.value=String(pan);
      var W=Math.max(280,Math.min(box.clientWidth||650,1800)),H=220,L=61,R=21,T=13,B=28;
      var highest=Math.max.apply(null,scale.map(function(p){return p.value})),lowest=Math.min.apply(null,scale.map(function(p){return p.value}));
      var target=Math.max((highest-lowest)/3,highest*.065,25),power=Math.pow(10,Math.floor(Math.log10(target)));
      var step=([1,2,2.5,5,10].find(function(x){return x*power>=target})||10)*power;
      var bottom=Math.max(0,Math.floor((lowest-step*.4)/step)*step),top=Math.ceil((highest+step*.4)/step)*step;
      function x(t){return first===last?(L+W-R)/2:L+(t-first)/(last-first)*(W-L-R)}
      var trend=mode!=='trend'||visible.length<2?'':'<polyline class="price-trend" points="'+visible.map(function(p){return x(p.time)+','+y(p.value)}).join(' ')+'"/>';
      function y(v){return T+(top-v)/(top-bottom)*(H-T-B)}
      var ticks=[];for(var v=bottom;v<=top;v+=step)ticks.push(v);
      var grid=ticks.map(function(v){return '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'"/><text x="'+(L-8)+'" y="'+(y(v)+4)+'" text-anchor="end">'+esc(euro(v).replace(/\.00$/,''))+'</text>'}).join('');
      var count=last-first<86400000?1:W<500?3:6,dates='';
      for(var k=0;k<count;k++){var t=count===1?(first+last)/2:first+k*(last-first)/(count-1);dates+='<text x="'+x(t)+'" y="'+(H-5)+'" text-anchor="'+(count===1?'middle':k===0?'start':k===count-1?'end':'middle')+'">'+esc(date(t,false))+'</text>'}
      function pointLabel(p){return mode==='trend'?date(p.time,true)+' · Median '+euro(p.value)+' · '+p.count+(p.count===1?' sale':' sales'):description(p)}
      var points=visible.map(function(p,i){
        var pointX=x(p.time);
        return '<g class="price-point price-kind-'+(mode==='trend'?'median':p.type)+'" transform="translate('+pointX+' '+y(p.value)+')" tabindex="0" role="button" data-price-i="'+i+'" aria-label="'+esc(pointLabel(p))+'"><title>'+esc(pointLabel(p))+'</title><circle class="price-hit" r="9"/>'+(mode==='trend'?'<circle r="3"/>':priceMarker(p.type))+'</g>';
      }).join('');
      frame.innerHTML='<svg class="price-line" viewBox="0 0 '+W+' '+H+'" role="group" aria-label="Prices by transaction date">'+grid+dates+trend+points+'</svg>';
      var svg=frame.querySelector('.price-line');
      detail.textContent=visible.length?pointLabel(visible.at(-1)):'No sales in this view';
      function select(e){
        var point=e.target.closest('[data-price-i]');if(!point)return;
        svg.querySelector('.price-point.is-selected')?.classList.remove('is-selected');
        point.classList.add('is-selected');detail.textContent=pointLabel(visible[Number(point.dataset.priceI)]);
      }
      svg.addEventListener('pointerover',select);svg.addEventListener('focusin',select);svg.addEventListener('click',select);
      svg.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(e)}});

    }
    box.querySelector('.market-switch').onclick=function(e){var b=e.target.closest('[data-view]');if(!b)return;mode=b.dataset.view;this.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));redraw()};
    scaleControl.oninput=function(){zoom=Number(this.value);redraw()};
    slider.oninput=function(){pan=Number(slider.value);redraw()};
    redraw();
  }).catch(function(e){if(active())box.innerHTML='<p class="err">'+esc(e.message)+'</p>'});
}

${marketCents.toString()}
var displayCurrency='EUR',marketRates={};try{displayCurrency=localStorage.getItem('si-currency')||'EUR';marketRates=JSON.parse(localStorage.getItem('si-rates'))||{}}catch(e){}
async function refreshRates(){if(marketRates.time>Date.now()-3600000)return;var data=await api('/api/exchange-rates');if(!(data.USD>0&&data.ETH>0))throw Error('Missing rates');marketRates={USD:data.USD,ETH:data.ETH,time:Date.now()};localStorage.setItem('si-rates',JSON.stringify(marketRates))}
if(displayCurrency!=='EUR')refreshRates().catch(function(){});
function marketCurrency(){return marketRates.time>Date.now()-86400000&&marketRates[displayCurrency]>0?displayCurrency:'EUR'}
function euro(cents){if(!Number.isFinite(cents))return '—';var unit=marketCurrency(),amount=cents/100*(unit==='EUR'?1:marketRates[unit]);return unit==='ETH'?new Intl.NumberFormat('en-GB',{maximumFractionDigits:7}).format(amount)+' ETH':new Intl.NumberFormat('en-IE',{style:'currency',currency:unit}).format(amount)}
var marketRarities=['limited','rare','super_rare','unique'],positionsList=['Goalkeeper','Defender','Midfielder','Forward'];
var floorRequests=new Map();
function cardMarketSeason(card){return card.inSeasonEligible===true?'in':card.inSeasonEligible===false?'classic':null}
function marketSeasonLabel(season){return season==='in'?'In-season':season==='classic'?'Classic':'All seasons'}
function fetchMarketQuote(slug,rarity,season,listings,cardSlug){
  var key=[slug,rarity,season||'',listings?'listings':'floor',cardSlug||''].join('|'),existing=floorRequests.get(key);
  if(existing&&existing.until>Date.now())return existing.promise;
  var entry={until:Date.now()+120000,promise:api('/api/floor?slug='+encodeURIComponent(slug)+'&rarity='+encodeURIComponent(rarity)+(season?'&season='+encodeURIComponent(season):'')+(listings?'&listings=1':'')+(cardSlug?'&card='+encodeURIComponent(cardSlug):'')+'&v=5').then(function(d){return {value:marketCents(d.eurCents),source:d.source,status:d.status,checkedAt:d.checkedAt||null,converted:!!d.converted}}).catch(function(){floorRequests.delete(key);return {value:null,source:null,status:'incomplete'}})};
  floorRequests.set(key,entry);return entry.promise;
}
function fetchFloor(slug,rarity,season){return fetchMarketQuote(slug,rarity,season,false).then(function(q){return q.value})}
function accountConnect(){return '<section class="panel connect-panel"><h2>Connect your Sorare account</h2><p>Sign in on Sorare to see your cards and offers.</p><a class="connect-button" href="/auth/login">Connect with Sorare</a></section>'}
function settingsPage(){
  var A=$('#app');A.onclick=null;
  A.innerHTML='<div class="workspace-page"><h1>Settings</h1><section class="panel workspace-block"><h2>Appearance</h2><label for="settingsTheme">Colour theme</label> <select id="settingsTheme"><option value="dark">Dark</option><option value="light">Light</option></select></section><section class="panel workspace-block"><h2>Market prices</h2><label>Display currency <select id="settingsCurrency"><option>EUR</option><option>USD</option><option>ETH</option></select></label><p class="hint" id="currencyStatus" role="status">Converted at the current exchange rate.</p></section><section class="panel workspace-block"><h2>Data on this device</h2><p class="hint">SorareDB keeps some things only in this browser. Clearing them does not touch your Sorare account.</p><div class="local-data" id="localData"></div></section><section class="panel workspace-block"><h2>Sorare account</h2><div id="settingsAccount" aria-live="polite">'+loader('Loading account')+'</div></section></div>';
  function localGroups(){var keys=[];try{for(var i=0;i<localStorage.length;i++)keys.push(localStorage.key(i))}catch(e){}
    return [['Watchlists and price alerts',keys.filter(function(k){return /^si-(watchlists|alerts)/.test(k)})],['Gallery value history',keys.filter(function(k){return k.indexOf('si-gallery-value:')===0})],['Saved prices (6 hours)',keys.filter(function(k){return k.indexOf('si-p:')===0})],['Lineup and trade drafts',keys.filter(function(k){return k==='si-lineup-drafts-v1'||k==='si-trade-draft'})],['Pinned squads and page choices',keys.filter(function(k){return ['si-pinned-lineups','si-centre-scope','si-club-market','si-selected-league'].includes(k)})]]}
  function drawLocal(){var box=$('#localData');if(!box)return;box.innerHTML=localGroups().map(function(g,i){return '<div class="local-row"><span>'+g[0]+'</span><small>'+(g[1].length?g[1].length+' saved':'Nothing saved')+'</small><button type="button" class="pill" data-clear-local="'+i+'"'+(g[1].length?'':' disabled')+'>Clear</button></div>'}).join('')}
  drawLocal();$('#localData').onclick=function(e){var b=e.target.closest('[data-clear-local]');if(!b)return;localGroups()[Number(b.dataset.clearLocal)][1].forEach(function(k){try{localStorage.removeItem(k)}catch(x){}});drawLocal();if(typeof showAlerts==='function')showAlerts(false)};
  var currency=$('#settingsCurrency');currency.value=displayCurrency;currency.onchange=async function(){var choice=this.value;this.disabled=true;try{if(choice!=='EUR')await refreshRates();localStorage.setItem('si-currency',choice);displayCurrency=choice;$('#currencyStatus').textContent='Preference saved.'}catch(e){this.value=displayCurrency;$('#currencyStatus').textContent='Exchange rates unavailable. Try again.'}finally{this.disabled=false}};
  var theme=$('#settingsTheme'),account=$('#settingsAccount');theme.value=document.documentElement.dataset.theme||'dark';
  theme.onchange=function(){applyTheme(theme.value);try{localStorage.setItem('si-theme',theme.value)}catch(e){}};
  api('/api/account').then(function(d){if(!account.isConnected)return;account.innerHTML='<p>Connected as <b>'+esc(d.user.nickname)+'</b></p><button type="button" class="pill" id="signout">Disconnect</button>';$('#signout').onclick=async function(){this.disabled=true;try{var r=await fetch('/auth/logout',{method:'POST',headers:{'X-Requested-With':'SorareInsights'}});if(!r.ok)throw Error();myAccount=null;updateAvatar(null);if(account.isConnected)settingsPage()}catch(e){if(account.isConnected){this.disabled=false;account.insertAdjacentHTML('beforeend','<p class="err" role="alert">Could not disconnect. Try again.</p>')}}}}).catch(function(){if(account.isConnected)account.innerHTML='<a class="connect-button" href="/auth/login">Connect with Sorare</a>'});
}
function profile(owner){
  var A=$('#app');A.onclick=null;A.innerHTML='<div class="workspace-page"><div class="top"><h1>Your profile</h1><a class="pill" href="/settings" data-go="/settings">Settings</a></div><div id="accountBody">'+loader('Loading account')+'</div></div>';
  var body=$('#accountBody');
  (owner?api('/api/public-gallery?slug='+encodeURIComponent(owner)).then(d=>({user:{nickname:d.owner,slug:owner,pictureUrl:d.pictureUrl}})):api('/api/account')).then(function(d){
    if(!body.isConnected)return;var user=d.user;if(owner){A.querySelector('h1').textContent='Manager profile';A.querySelector('.top a').remove()}else{myAccount=user;updateAvatar(user)}
    if(!user){body.innerHTML=accountConnect();return}var galleryPath=owner?'/gallery/'+encodeURIComponent(owner):'/gallery',week='/gameweeks/'+encodeURIComponent(user.slug),external='https://sorare.com/football/managers/'+encodeURIComponent(user.slug);
    body.innerHTML='<section class="panel account-identity">'+img(user.pictureUrl,'account-photo')+'<div><h2>'+esc(user.nickname||user.slug)+'</h2><small>@'+esc(user.slug)+'</small></div><div class="workspace-actions"><a class="pill" href="'+week+'" data-go="'+week+'">Gameweeks</a><a class="pill" href="'+external+'" target="_blank" rel="noopener">Sorare profile</a></div></section><section class="panel workspace-block"><h2>Gallery value</h2><p class="hint">Estimate based on current floor prices for each player, rarity and season.</p><div id="galleryValue" aria-live="polite"></div><div class="workspace-actions"><button type="button" class="pill" id="valueGallery">Refresh value</button><a class="pill" href="'+galleryPath+'" data-go="'+galleryPath+'">Open gallery</a></div></section>';
    if(!owner){var saved=Object.entries(favorites());if(saved.length)body.insertAdjacentHTML('beforeend','<section class="panel workspace-block"><h2>Favourites</h2><div class="workspace-actions">'+saved.map(function(entry){var club=entry[0].startsWith('club:'),key=entry[0].split(':').slice(1).join(':'),url=club?'/teams/'+encodeURIComponent(key):'/?league='+encodeURIComponent(key);return '<a class="pill" href="'+esc(url)+'">'+esc(entry[1])+'</a>'}).join('')+'</div></section>')}var status=$('#galleryValue'),button=$('#valueGallery');
    button.onclick=async function(){
      button.disabled=true;status.textContent='Counting cards…';
      try{
        var cards=await readGallery('', '',function(){return status.isConnected},owner);
        if(!status.isConnected)return;
        cards=cards.filter(c=>marketRarities.includes(c.rarityTyped));var summary=document.createElement('div');summary.className='rarity-summary';summary.textContent=marketRarities.map(r=>r.replace('_',' ')+' · '+cards.filter(c=>c.rarityTyped===r).length).join('   /   ');body.querySelector('.rarity-summary')?.remove();status.before(summary);var groups=new Map();cards.forEach(function(c){if(marketRarities.includes(c.rarityTyped)&&c.anyPlayer?.slug){var season=cardMarketSeason(c);if(season===null)return;var k=c.anyPlayer.slug+'|'+c.rarityTyped+'|'+season;var group=groups.get(k)||{count:0,card:c.slug};group.count++;groups.set(k,group)}});
        var queue=[...groups],total=0,priced=0,index=0;
        async function quote(){while(status.isConnected&&index<queue.length){var [key,group]=queue[index++],count=group.count,parts=key.split('|');var value=await fetchFloor(parts[0],parts[1],parts[2]);if(value==null&&group.card&&status.isConnected)value=(await fetchMarketQuote(parts[0],parts[1],parts[2],false,group.card)).value;if(value!=null){total+=value*count;priced+=count}status.textContent=euro(total)+' · '+priced+' / '+cards.length+' cards priced'}}
        await Promise.all([quote(),quote()]);
        if(status.isConnected)status.textContent=priced?euro(total)+' · '+priced+' of '+cards.length+' cards priced'+(priced<cards.length?' (partial estimate)':''):cards.length?'No market floors available for these '+cards.length+' cards.':'No cards in your gallery.';
      }catch(e){if(status.isConnected)status.textContent=e.message}finally{if(status.isConnected)button.disabled=false}
    };button.click();
  }).catch(function(e){if(body.isConnected)body.innerHTML=e.message==='Not connected'?accountConnect():'<p class="err">'+esc(e.message)+'</p>'});
}
async function readGallery(rarity,season,active,owner,onPage){
  var cursor='',seen=new Set(),cards=[];
  do{
    if(!active())return cards;
    var d=await api((owner?'/api/public-gallery?slug='+encodeURIComponent(owner)+'&':'/api/gallery?')+'rarity='+encodeURIComponent(rarity===null?'':rarity||'all')+'&season='+encodeURIComponent(season||'')+(onPage?'&details=1':'')+(cursor?'&after='+encodeURIComponent(cursor):'')),p=d.cards||{};
    if(onPage&&active())onPage(p.nodes||[],d);
    cards.push.apply(cards,p.nodes||[]);
    cursor=p.pageInfo?.hasNextPage?p.pageInfo.endCursor:'';
    if(p.pageInfo?.hasNextPage&&!cursor)throw Error('The gallery could not finish loading.');
    if(cursor&&seen.has(cursor))throw Error('The gallery could not finish loading.');
    if(cursor)seen.add(cursor);
  }while(cursor);
  return cards;
}
function galleryWorkspace(tab,owner){
  var A=$('#app');A.onclick=null;
  A.innerHTML='<div class="workspace-page"><h1>'+ (tab==='gallery'?'Gallery':'Trades')+'</h1><nav class="profile-tabs workspace-tabs" aria-label="Cards"><a href="/gallery" data-go="/gallery" '+(tab==='gallery'?'class="on" aria-current="page"':'')+'>Gallery</a><a href="/trades" data-go="/trades" '+(tab==='trades'?'class="on" aria-current="page"':'')+'>Trades</a><a href="/trade-simulator" data-go="/trade-simulator">Simulator</a></nav><div id="accountBody">'+loader('Loading '+tab)+'</div></div>';
  var body=$('#accountBody');
  if(owner){A.querySelector('h1').textContent=owner+' · Gallery';A.querySelector('.workspace-tabs').remove();gallery(owner);return}
  api('/api/account').then(function(d){if(!body.isConnected)return;myAccount=d.user;updateAvatar(d.user);if(tab==='gallery')gallery();else trades()}).catch(function(e){if(body.isConnected)body.innerHTML=e.message==='Not connected'?accountConnect():'<p class="err">'+esc(e.message)+'</p>'});
}
function positionOptions(){return '<option value="">All positions</option>'+positionsList.map(function(p){return '<option>'+p+'</option>'}).join('')}
function gallery(owner){
  var box=$('#accountBody'),cards=[],rarity='all',run=0,timer,loaded,floors=new Map(),averages=new Map(),lastSales=new Map(),reasons=new Map(),histories=new Map(),indexes=new Map();
  var rarities=[['all','All'],['limited','Limited'],['rare','Rare'],['super_rare','Super Rare'],['unique','Unique'],['custom_series','Custom'],['common','Common']];
  var label=owner||myAccount?.nickname||'My gallery',identityPicture=owner?'':myAccount?.pictureUrl;
  box.classList.add('collection-view');var pageHeading=box.closest('.workspace-page')?.querySelector('h1');if(pageHeading)pageHeading.classList.add('visually-hidden');
  function rarityButton(r){return '<button type="button" data-rarity="'+r[0]+'" aria-pressed="'+(r[0]==='all')+'"><span class="rarity-dot rarity-'+r[0]+'" aria-hidden="true"></span>'+r[1]+'</button>'}
  box.innerHTML='<section class="gallery-hero"><div class="gh-top"><div class="gh-id"><span class="gh-avatar" data-owner-image></span><div><h2 data-owner-name></h2><small id="galleryUpdated" role="status">Loading collection…</small></div></div><div class="collection-manager"><input id="managerLookup" type="search" aria-label="Search another manager" placeholder="Another manager’s gallery"><div id="managerHits" hidden></div></div><button type="button" class="collection-refresh gh-icon" aria-label="Refresh gallery" title="Refresh gallery"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button></div><div class="gh-body"><div class="gh-value"><div class="gh-values"><div><small>Floor value</small><strong id="galleryValue">Calculating…</strong></div><div><small>L5 sales value</small><strong id="gallerySalesValue">Calculating…</strong></div></div><small id="galleryCoverage"></small><details class="gh-why"><summary>Why this value?</summary><div id="galleryWhy"></div></details><button type="button" id="retryGalleryPrices" hidden>Retry failed prices</button></div><div class="gh-chart" id="galleryChart"></div></div><div class="rarity-bar" id="rarityBar" aria-label="Cards by rarity"></div><dl class="gh-stats" id="galleryStats"></dl></section><section class="collection-tools"><input id="galleryPlayer" type="search" aria-label="Search players or teams" placeholder="Search players or clubs"><div class="gallery-rarities" role="group" aria-label="Card rarity">'+rarities.map(rarityButton).join('')+'</div><label>Position<select id="galleryPosition">'+positionOptions()+'</select></label><label>Season<select id="gallerySeason"><option value="">All</option><option value="in">In-season</option><option value="classic">Classic</option></select></label><label>Club<select id="galleryClub"><option value="">All clubs</option></select></label><label>Status<select id="galleryStatus"><option value="">All cards</option><option value="listed">Listed</option><option value="unlisted">Not listed</option></select></label><label>Sort<select id="gallerySort"><option value="value">Floor price</option><option value="l5">L5 score</option><option value="l40">L40 score</option><option value="name">Name</option></select></label></section><div id="galleryResults">'+loader('Loading cards','cards')+'</div>';
  function identity(){box.querySelector('[data-owner-name]').textContent=label;box.querySelectorAll('[data-owner-image]').forEach(n=>n.innerHTML=img(identityPicture,'')||esc(label[0]||''))}
  identity();
  var results=$('#galleryResults'),player=$('#galleryPlayer'),pos=$('#galleryPosition'),season=$('#gallerySeason'),observer,loadSeq=0;
  var sortedFor=-1,sortBy=$('#gallerySort'),clubSel=$('#galleryClub'),statusSel=$('#galleryStatus'),historyKey='si-gallery-value:'+(owner||myAccount?.slug||'me');
  function readHistory(){try{var h=JSON.parse(localStorage.getItem(historyKey)||'[]');return Array.isArray(h)?h.filter(x=>x&&x.d&&Number.isFinite(x.v)):[]}catch(e){return []}}
  function saveHistory(total){var day=new Date().toISOString().slice(0,10),h=readHistory().filter(x=>x.d!==day);h.push({d:day,v:total,n:cards.filter(quoted).length});h.sort((a,b)=>a.d<b.d?-1:1);h=h.slice(-180);try{localStorage.setItem(historyKey,JSON.stringify(h))}catch(e){}return h}
  function drawChart(h){var el=box.querySelector('#galleryChart');if(!el)return;if(h.length<2){el.innerHTML='<p class="gh-chart-empty">Value history starts today. Each visit adds a point.</p>';return}
    var W=480,H=120,P=4,vals=h.map(x=>x.v),min=Math.min(...vals),max=Math.max(...vals),span=max-min||1,t0=Date.parse(h[0].d),t1=Date.parse(h[h.length-1].d);
    var pts=h.map(x=>[P+(W-2*P)*((Date.parse(x.d)-t0)/((t1-t0)||1)),P+(H-2*P)*(1-(x.v-min)/span)]);
    var line=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(''),last=pts[pts.length-1],diff=vals[vals.length-1]-vals[0];
    var n0=h[0].n,n1=h[h.length-1].n,inv=Number.isFinite(n0)&&Number.isFinite(n1)&&n0!==n1?'<small class="gh-inv">'+(n1>n0?'+':'')+(n1-n0)+' cards since then, so not all of the change is price</small>':'';
    el.innerHTML=inv+'<div class="gh-chart-head"><small>Since '+esc(new Date(h[0].d).toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+'</small><b class="'+(diff>=0?'up':'down')+'">'+(diff>=0?'+':'−')+euro(Math.abs(diff))+'</b></div><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" role="img" aria-label="Gallery value over time"><path d="'+line+'L'+last[0].toFixed(1)+' '+H+'L'+pts[0][0].toFixed(1)+' '+H+'Z" class="gh-area"/><path d="'+line+'" class="gh-line" vector-effect="non-scaling-stroke"/></svg>'}
  drawChart(readHistory());
  function drawStats(top){var el=box.querySelector('#galleryStats');if(!el)return;var real=cards.filter(c=>c.rarityTyped!=='common'),n=k=>real.filter(c=>c.rarityTyped===k).length,ins=real.filter(c=>c.inSeasonEligible===true).length,l5=real.map(c=>c.l5).filter(Number.isFinite),avg=l5.length?l5.reduce((a,b)=>a+b,0)/l5.length:null;
    var items=[['Cards',real.length],['In-season',ins],['Average L5',avg===null?'—':Math.round(avg)]];
    if(top){var tp='/players/'+encodeURIComponent(top.c.anyPlayer.slug);items.push(['Most valuable','<a href="'+tp+'" data-go="'+tp+'">'+esc(top.c.anyPlayer.displayName)+'</a> <span>'+euro(top.v)+'</span>'])}
    el.innerHTML=items.map(i=>'<div><dt>'+i[0]+'</dt><dd>'+i[1]+'</dd></div>').join('');
    var kinds=[['limited','Limited'],['rare','Rare'],['super_rare','Super Rare'],['unique','Unique'],['custom_series','Custom']],all=cards.filter(c=>c.rarityTyped!=='common'),tot=all.length,bar=box.querySelector('#rarityBar');
    if(bar)bar.innerHTML=tot?kinds.map(function(k){var n=all.filter(c=>c.rarityTyped===k[0]).length;return n?'<span class="rb-seg rarity-'+k[0]+'" style="flex-grow:'+n+'" title="'+k[1]+' · '+n+' cards"><b>'+n+'</b><small>'+k[1]+'</small></span>':''}).join(''):'';
    box.querySelectorAll('.gallery-rarities [data-rarity]').forEach(function(b){var k=b.dataset.rarity,n=k==='all'?tot:cards.filter(c=>c.rarityTyped===k).length,sm=b.querySelector('.rc');if(!sm){sm=document.createElement('small');sm.className='rc';b.appendChild(sm)}sm.textContent=n?n:'';b.classList.toggle('is-empty',!n&&k!=='all')})}
  var manager=$('#managerLookup'),hits=$('#managerHits'),request=0,debounce;
  manager.oninput=function(){var q=this.value.trim(),seq=++request;clearTimeout(debounce);hits.hidden=q.length<2;if(hits.hidden)return;hits.textContent='Searching…';debounce=setTimeout(async()=>{try{var d=await api('/api/managers?q='+encodeURIComponent(q));if(!hits.isConnected||seq!==request)return;hits.innerHTML=(d.usersPaginated?.nodes||[]).slice(0,8).map(m=>{var path='/gallery/'+encodeURIComponent(m.slug);return '<a href="'+path+'" data-go="'+path+'">'+img(m.profile?.pictureUrl,'')+esc(m.nickname||m.slug)+'</a>'}).join('')||'No managers found'}catch(e){if(seq===request)hits.textContent='Search unavailable'}},220)};
  manager.closest('.collection-manager').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))hits.hidden=true});manager.onfocus=()=>{if(manager.value.trim().length>=2)hits.hidden=false};manager.onkeydown=e=>{if(e.key==='Escape')hits.hidden=true};
  function quoted(c){return !!c.anyPlayer?.slug&&marketRarities.includes(c.rarityTyped)&&cardMarketSeason(c)!==null}
  function priceKey(c){return [c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c)].join('|')}
  var totalTimer=0;
  function updateTotal(){if(!totalTimer)totalTimer=setTimeout(function(){totalTimer=0;updateTotalNow()},250)}
  function refreshFloors(){results.querySelectorAll('.market-floor[data-card]:not([data-done])').forEach(function(node){var c=cards[Number(node.dataset.card)];if(!c||!quoted(c))return;var key=priceKey(c);if(floors.has(key)){node.textContent=euro(floors.get(key));node.title=floors.get(key)==null?'No live single-card offer for this player, rarity and season':'Lowest live single-card offer · '+c.rarityTyped.replace('_',' ')+' '+marketSeasonLabel(cardMarketSeason(c))+' · checked within the last 10 minutes';node.dataset.done='1'}})}
  function updateTotalNow(){
    if(!box.isConnected)return;
    var eligible=cards.filter(quoted),priced=0,counted=0,total=0,missing=0,failed=0,unconverted=0;
    eligible.forEach(function(c){
      var key=priceKey(c);if(!floors.has(key))return;
      counted++;var value=floors.get(key);if(value===null){var reason=reasons.get(key);if(reason==='no_listing')missing++;else if(reason==='missing_amount')unconverted++;else failed++;return}
      total+=value;priced++;
    });
    var sum=box.querySelector('#galleryValue'),coverage=box.querySelector('#galleryCoverage'),salesTotal=0,salesCounted=0,salesPriced=0;
    eligible.forEach(function(c){var k=priceKey(c);if(!averages.has(k))return;salesCounted++;var v=averages.get(k);if(Number.isFinite(v)){salesTotal+=v;salesPriced++}});
    var bigGallery=pqSet.size>BIG_GALLERY;
    tweenMoney(box.querySelector('#gallerySalesValue'),!bigGallery&&salesPriced?salesTotal:NaN,bigGallery||salesCounted===eligible.length?'—':'Calculating…');
    if(bigGallery)salesPriced=0;
    box.querySelector('#gallerySalesValue').title=bigGallery?'Not calculated for galleries this large, to keep within Sorare limits. Hover a card for its sales.':salesPriced+' of '+eligible.length+' cards with recent sales';
    tweenMoney(sum,priced?total:NaN,counted===eligible.length?'—':'Calculating…');
    var label=!galleryDone?'Loading and pricing cards':counted<eligible.length?'Pricing cards':priced<eligible.length?'Partial estimate':'Sum of floor prices';
    coverage.textContent=eligible.length?label+(counted<eligible.length?' · '+counted+' of '+eligible.length:' · '+priced+' of '+eligible.length+' cards priced')+(missing?' · '+missing+' not listed':'')+(unconverted?' · '+unconverted+' without a quote':'')+(failed?' · '+failed+' failed':'')+(Date.now()<pausedUntil?' · paused for a minute, Sorare is busy':''):'No cards eligible for market pricing';
    box.querySelector('#retryGalleryPrices').hidden=!failed||counted!==eligible.length;
    var ext=0,extN=0,none=0;eligible.forEach(function(c){var k=priceKey(c);if(!floors.has(k)||floors.get(k)!==null)return;var ls=lastSales.get(k);if(ls&&Number.isFinite(ls.v)){ext+=ls.v;extN++}else if(reasons.get(k)==='no_listing')none++});
    var other=cards.length-eligible.length,why=box.querySelector('#galleryWhy');
    if(why)why.innerHTML='<dl class="why-list"><div><dt>Floor confirmed</dt><dd>'+priced+' cards</dd><dd>'+euro(total)+'</dd></div>'+(extN?'<div><dt>No listing, last sale used</dt><dd>'+extN+' cards</dd><dd>'+euro(ext)+'</dd></div>':'')+(none?'<div><dt>No listing and no recent sale</dt><dd>'+none+' cards</dd><dd>not valued</dd></div>':'')+(unconverted?'<div><dt>No price in a known currency</dt><dd>'+unconverted+' cards</dd><dd>not valued</dd></div>':'')+(failed?'<div><dt>Check failed, to retry</dt><dd>'+failed+' cards</dd><dd>not valued</dd></div>':'')+(counted<eligible.length?'<div><dt>Still checking</dt><dd>'+(eligible.length-counted)+' cards</dd><dd>…</dd></div>':'')+(other?'<div><dt>Common and custom cards</dt><dd>'+other+' cards</dd><dd>not valued</dd></div>':'')+'</dl>'+(extN?'<p class="why-total">Floor subtotal '+euro(total)+' · with last sales '+euro(total+ext)+'</p>':'')+'<p class="why-note">Floor is the lowest live single-card offer for the same player, rarity and In-season or Classic. Last sales leave out swaps and bundles.</p>';
    var top=null;eligible.forEach(function(c){var v=floors.get(priceKey(c));if(Number.isFinite(v)&&(!top||v>top.v))top={c:c,v:v}});drawStats(top);
    if(galleryDone&&priced&&counted===eligible.length&&!failed)drawChart(saveHistory(total));
    if(galleryDone&&counted===eligible.length&&sortedFor!==loadSeq){sortedFor=loadSeq;if(sortBy.value==="value"&&window.scrollY<600)render()}
    refreshFloors();
  }
  var PRICE_TTL=6*3600000;
  function cachedPrice(key){try{var v=JSON.parse(localStorage.getItem('si-p:'+key)||'null');return v&&Date.now()-v.t<PRICE_TTL?v:null}catch(e){return null}}
  function storePrice(key){try{localStorage.setItem('si-p:'+key,JSON.stringify({t:Date.now(),f:floors.has(key)?floors.get(key):undefined,r:reasons.get(key),a:averages.has(key)?averages.get(key):undefined,l:lastSales.has(key)?lastSales.get(key):undefined}))}catch(e){}}
  var pq=[],aq=[],pqSet=new Set(),pActive=0,pRun=-1;
  function resetPricing(){pq=[];aq=[];pqSet=new Set();pRun=loadSeq}
  function enqueuePrices(list){
    if(pRun!==loadSeq)resetPricing();
    list.forEach(function(c){if(!quoted(c))return;var key=priceKey(c);if(pqSet.has(key))return;pqSet.add(key);
      var hit=cachedPrice(key);
      if(hit&&hit.f!==undefined&&hit.r!=='incomplete'){floors.set(key,hit.f);reasons.set(key,hit.r);if(hit.l!==undefined)lastSales.set(key,hit.l);if(hit.a!==undefined)averages.set(key,hit.a);else if(pqSet.size<=BIG_GALLERY)aq.push([key,c]);return}
      pq.push([key,c])});
    if(pqSet.size>BIG_GALLERY)aq=[];
    pump();updateTotal();
  }
  var failStreak=0,pausedUntil=0,pauseTimer=0,BIG_GALLERY=300;
  function pump(){
    var runId=loadSeq;
    if(document.hidden){if(!pump.wake){pump.wake=function(){if(!document.hidden){document.removeEventListener("visibilitychange",pump.wake);pump.wake=null;pump()}};document.addEventListener("visibilitychange",pump.wake)}return}
    if(Date.now()<pausedUntil){if(!pauseTimer)pauseTimer=setTimeout(function(){pauseTimer=0;if(runId===loadSeq)pump()},pausedUntil-Date.now());return}
    while(pActive<(pqSet.size>BIG_GALLERY?2:3)&&(pq.length||aq.length)&&box.isConnected&&!document.hidden){
      var floorJob=pq.length>0,pair=floorJob?pq.shift():aq.shift();pActive++;
      (floorJob?priceFloor(pair[0],pair[1],runId):priceAverage(pair[0],pair[1],runId)).catch(function(){}).finally(function(){pActive--;if(runId===loadSeq)pump()});
    }
  }
  async function priceFloor(key,c,runId){
    var quote=await fetchMarketQuote(c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c),false);
    if(quote.value===null&&c.slug&&runId===loadSeq){var fallback=await fetchMarketQuote(c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c),false,c.slug);if(fallback.value!==null)quote=fallback}
    if(runId!==loadSeq)return;
    if(quote.status==='incomplete'&&quote.value===null){failStreak++;if(failStreak>=4){failStreak=0;pausedUntil=Date.now()+60000;pq.unshift([key,c]);updateTotal();return}}else failStreak=0;
    floors.set(key,quote.value);reasons.set(key,quote.status||'incomplete');storePrice(key);updateTotal();
    if(!averages.has(key)&&pqSet.size<=BIG_GALLERY)aq.push([key,c]);
  }
  async function priceAverage(key,c,runId){var sales=await salesFor(c);if(runId!==loadSeq||!sales)return;averages.set(key,sales.length?sales.reduce(function(n,p){return n+p.amounts.eurCents},0)/sales.length:null);lastSales.set(key,sales.length?{v:sales[0].amounts.eurCents,d:sales[0].date}:null);storePrice(key);updateTotal()}
  function priceGallery(retry){
    if(!retry){enqueuePrices(cards);return}
    var seen=new Set();cards.forEach(function(c){if(!quoted(c))return;var key=priceKey(c);if(seen.has(key)||reasons.get(key)!=='incomplete')return;seen.add(key);floors.delete(key);pq.push([key,c])});pump();updateTotal();
  }
  function salesFor(c){
    var key=priceKey(c);
    if(!histories.has(key)){
      histories.set(key,api('/api/prices?types=1&v=6&slug='+encodeURIComponent(c.anyPlayer.slug)+'&rarity='+encodeURIComponent(c.rarityTyped)+'&season='+encodeURIComponent(cardMarketSeason(c))).then(function(d){
        return (d.prices||[]).filter(function(p){return Number.isFinite(p.amounts?.eurCents)&&p.amounts.eurCents>0&&!p.bundle&&p.type!=='trade'}).sort(function(a,b){return Date.parse(b.date)-Date.parse(a.date)}).slice(0,5);
      }).catch(function(){histories.delete(key);return null}));
    }
    return histories.get(key);
  }
  function updateSales(c,article){
    return salesFor(c).then(function(sales){
      if(!article?.isConnected)return;
      var average=article.querySelector('.market-average');
      var list=article.querySelector('.gallery-sales-list');
      average.textContent=sales?.length?euro(sales.reduce(function(n,p){return n+p.amounts.eurCents},0)/sales.length):'—';
      if(!sales?.length){list.innerHTML='<p class="gallery-sales-empty">'+(sales?'No recent sales':'Sales unavailable')+'</p>';return}
      var labels={auction:'Auction',public_offer:'Manager sale',instant_buy:'Instant buy',trade:'Trade',direct_offer:'Direct offer',unknown:'Other sale'};
      list.innerHTML=sales.map(function(p){
        var kind=Object.hasOwn(labels,p.type)?p.type:'unknown';
        return '<div class="gallery-sale"><time datetime="'+esc(p.date)+'">'+esc(new Date(p.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+'</time><span>'+labels[kind]+'</span><b>'+euro(p.amounts.eurCents)+'</b></div>';
      }).join('');
    });
  }
  function matches(c){var q=searchFold(player.value.trim()),p=pos.value,x=c.anyPlayer||{};return (rarity==='all'?c.rarityTyped!=='common':c.rarityTyped===rarity)&&(!season.value||cardMarketSeason(c)===season.value)&&(!q||searchFold(x.displayName).includes(q)||searchFold(x.activeClub?.name).includes(q))&&(!p||x.cardPositions?.includes(p))&&(!clubSel.value||x.activeClub?.name===clubSel.value)&&(!statusSel.value||(statusSel.value==='listed')===!!c.liveSingleSaleOffer)}
  var galleryDone=false,currentList=[],shownCount=0,moreObs,salesQueue=[],salesRunning=0;
  function render(){
    if(!loaded||!box.isConnected)return;
    var list=cards.filter(matches);
    var clubs=[...new Set(cards.map(c=>c.anyPlayer?.activeClub?.name).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
    if(clubSel.options.length!==clubs.length+1){var cv=clubSel.value;clubSel.innerHTML='<option value="">All clubs</option>'+clubs.map(n=>'<option>'+esc(n)+'</option>').join('');clubSel.value=clubs.includes(cv)?cv:''}
    var sv=sortBy.value,fv=c=>{var v=quoted(c)?floors.get(priceKey(c)):null;return Number.isFinite(v)?v:-1};
    list.sort(sv==='name'?(a,b)=>String(a.anyPlayer.displayName).localeCompare(b.anyPlayer.displayName):sv==='l5'?(a,b)=>(b.l5??-1)-(a.l5??-1):sv==='l40'?(a,b)=>(b.l40??-1)-(a.l40??-1):(a,b)=>fv(b)-fv(a));
    var seq=++run;if(observer)observer.disconnect();if(moreObs)moreObs.disconnect();
    currentList=list;shownCount=0;salesQueue=[];salesRunning=0;
    results.innerHTML='<div class="collection-count"><b>Cards</b><small>'+list.length+(list.length===1?' card':' cards')+'</small></div><div class="cards gallery-cards"></div><div class="gallery-more" aria-hidden="true"></div>'+(list.length?'':'<p class="empty">No cards match these filters.</p>');
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(seq===run&&entry.isIntersecting){observer.unobserve(entry.target);salesQueue.push(entry.target)}});drainSales(seq)},{rootMargin:'250px'});
      moreObs=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)&&seq===run)appendCards(seq)},{rootMargin:'900px'});moreObs.observe(results.querySelector('.gallery-more'));
    }
    appendCards(seq);updateTotal();
  }
  function cardHtml(x,i){
      var player=x.anyPlayer;if(!player?.slug)return '';
      var path='/players/'+encodeURIComponent(player.slug)+(quoted(x)?'?rarity='+x.rarityTyped+'&season='+cardMarketSeason(x)+'&market=1':'');
      var last=Array.isArray(x.rawSo5Scores)?x.rawSo5Scores.slice(0,10):[],played=last.filter(Number.isFinite),l10=played.length?played.reduce((a,b)=>a+b,0)/played.length:null;
      function form(n,value,count){return '<div><small>L'+n+'</small><b class="sp '+sc(value)+'">'+(Number.isFinite(value)?Math.round(value):'—')+'</b><small>'+ (Number.isInteger(count)?Math.round(count/n*100)+'%':'—')+'</small></div>'}
      function metric(name,value){return '<div><small>'+name+'</small><b>'+esc(value??'—')+'</b></div>'}
      var bp=x.powerBreakdown,listPrice=marketCents(x.liveSingleSaleOffer?.receiverSide?.amounts?.eurCents);
      var cellPrice='<div><small>Floor</small><b class="market-floor" data-card="'+indexes.get(x)+'">'+(quoted(x)?'…':'—')+'</b></div><div><small>L5 avg sale</small><b class="market-average">'+(quoted(x)?'…':'—')+'</b></div>';
      var listed=listPrice!==null||!!x.liveSingleSaleOffer,need=Number.isFinite(x.xpNeededForNextGrade)&&Number.isFinite(x.xp)?Math.max(0,x.xpNeededForNextGrade-x.xp):null,xpPct=need===null||!x.xpNeededForNextGrade?null:Math.max(0,Math.min(100,x.xp/x.xpNeededForNextGrade*100)),bonus=bp?'+'+f((bp.xpBasisPoints+bp.seasonBasisPoints)/100)+'%':null;
      var extra='<dl class="gc-extra">'+[['XP to level',need],['Bonus',bonus],['Sealed',x.sealedFor],['Seal now',x.sealableFor]].map(function(m){return '<div><dt>'+m[0]+'</dt><dd>'+esc(m[1]??'—')+'</dd></div>'}).join('')+'</dl>';
      return '<article data-row="'+i+'" class="card gallery-card'+(listed?' is-listed':'')+'"><a class="gallery-card-art" href="'+path+'" data-go="'+path+'" title="'+esc(player.displayName)+'" aria-label="'+esc(player.displayName)+'">'+img(x.pictureUrl,'')+(!x.pictureUrl?esc(player.displayName):'')+(listed?'<span class="gc-listing" title="Listed for sale">'+(listPrice!==null?euro(listPrice):'Listed')+'</span>':'')+'</a><div class="gc-xp" title="'+(need===null?'XP unavailable':need+' XP to next level')+'"><span class="gc-xp-bar"><i style="width:'+(xpPct===null?0:xpPct.toFixed(1))+'%"></i></span><small>'+(bonus||'')+'</small></div><div class="gallery-card-info"><div class="collection-form">'+form(5,x.l5,player.games5)+(Number.isFinite(x.l15)?form(15,x.l15,player.games15):form(10,l10,last.length?played.length:null))+form(40,x.l40,player.games40)+'</div><div class="gc-prices"><div><small>Floor</small><b class="market-floor" data-card="'+indexes.get(x)+'">'+(quoted(x)?'…':'—')+'</b></div><div class="gc-sales" tabindex="0"><small>L5 avg sale</small><b class="market-average">'+(quoted(x)?'…':'—')+'</b><div class="gc-pop" role="tooltip">'+(quoted(x)?'<small>Recent sales</small><div class="gallery-sales-list"><p class="gallery-sales-empty">Loading</p></div>':'')+extra+'</div></div></div></div></article>';
  }
  function appendCards(seq){
    var grid=results.querySelector('.gallery-cards');if(!grid||seq!==run)return;
    var from=shownCount,to=Math.min(currentList.length,from+(observer?48:currentList.length));if(from>=to)return;shownCount=to;
    var html='';for(var i=from;i<to;i++)html+=cardHtml(currentList[i],i);grid.insertAdjacentHTML('beforeend',html);
    grid.querySelectorAll('.gallery-card[data-row]:not([data-seen])').forEach(n=>{n.dataset.seen='1';if(observer)observer.observe(n);else salesQueue.push(n)});
    drainSales(seq);refreshFloors();
  }
  function drainSales(seq){while(salesQueue.length&&salesRunning<3&&seq===run&&results.isConnected){var article=salesQueue.shift(),card=currentList[Number(article.dataset.row)];if(!card||!quoted(card))continue;salesRunning++;updateSales(card,article).finally(()=>{salesRunning--;drainSales(seq)})}}
  function addLoaded(batch){
    if(!results.querySelector('.gallery-cards')){render();return}
    var fresh=batch.filter(matches);if(!fresh.length)return;currentList.push(...fresh);
    var count=results.querySelector('.collection-count small');if(count)count.textContent=currentList.length+(currentList.length===1?' card':' cards');
    var more=results.querySelector('.gallery-more');if(more&&more.getBoundingClientRect().top<innerHeight+900)appendCards(run);
  }
  async function load(){
    var seq=++loadSeq;loaded=false;galleryDone=false;cards=[];indexes.clear();run++;observer?.disconnect();box.querySelector('.collection-refresh').disabled=true;$('#galleryUpdated').textContent='Loading collection…';results.innerHTML=loader('Loading cards','cards');
    try{
      var active=()=>box.isConnected&&loadSeq===seq;
      await readGallery('all','',active,owner,function(batch,d){if(!active())return;if(owner&&d.owner){label=d.owner;identityPicture=d.pictureUrl;identity()}var added=[];batch.forEach(c=>{if(c.anyPlayer?.slug){indexes.set(c,cards.length);cards.push(c);added.push(c)}});var first=!loaded;loaded=true;if(first)render();else addLoaded(added);enqueuePrices(added);$('#galleryUpdated').textContent='Loading collection · '+cards.length+' cards';updateTotal()});
      if(!active())return;galleryDone=true;$('#galleryUpdated').textContent='Last updated: '+new Date().toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});priceGallery();
    }catch(e){if(box.isConnected&&seq===loadSeq){$('#galleryUpdated').textContent='Could not load the full collection';box.querySelector('#galleryValue').textContent='—';results.insertAdjacentHTML('beforeend','<p class="err">'+esc(e.message)+'</p>')}}finally{if(box.isConnected&&seq===loadSeq)box.querySelector('.collection-refresh').disabled=false}
  }
  box.querySelector('#retryGalleryPrices').onclick=()=>priceGallery(true);
  if(window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches&&!reducedMotion()){
    var tiltEl=null;
    results.addEventListener('pointermove',function(e){var art=e.target.closest('.gallery-card-art');if(tiltEl&&tiltEl!==art){tiltEl.classList.remove('is-tilting');tiltEl.style.removeProperty('--rx');tiltEl.style.removeProperty('--ry')}tiltEl=art;if(!art)return;
      var r=art.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      art.classList.add('is-tilting');art.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');art.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');art.style.setProperty('--gx',(x*100).toFixed(1)+'%');art.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
    results.addEventListener('pointerleave',function(){if(tiltEl){tiltEl.classList.remove('is-tilting');tiltEl.style.removeProperty('--rx');tiltEl.style.removeProperty('--ry');tiltEl=null}});
  }
  box.querySelector('.collection-refresh').onclick=()=>{floors.clear();averages.clear();reasons.clear();histories.clear();load()};
  box.querySelectorAll('.gallery-rarities').forEach(group=>group.onclick=e=>{var b=e.target.closest('[data-rarity]');if(!b)return;rarity=b.dataset.rarity;box.querySelectorAll('[data-rarity]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));render()});
  player.oninput=()=>{clearTimeout(timer);timer=setTimeout(render,100)};pos.onchange=season.onchange=sortBy.onchange=clubSel.onchange=statusSel.onchange=render;load();
}
var tradeSequence=0;
function tradeSimulator(){
  var A=$('#app');A.onclick=null;var state={a:{slug:'',cards:[],picked:[],cash:0},b:{slug:'',cards:[],picked:[],cash:0}},quotes={};
  try{var saved=JSON.parse(localStorage.getItem('si-trade-draft')||'null');if(saved&&saved.a&&saved.b){['a','b'].forEach(function(k){state[k].slug=saved[k].slug||'';state[k].picked=saved[k].picked||[];state[k].cash=saved[k].cash||0})}}catch(e){}
  function save(){try{localStorage.setItem('si-trade-draft',JSON.stringify({a:{slug:state.a.slug,picked:state.a.picked,cash:state.a.cash},b:{slug:state.b.slug,picked:state.b.picked,cash:state.b.cash}}))}catch(e){}}
  function sideHtml(k,title){return '<section class="sim-side" data-side="'+k+'"><div class="ph"><h2>'+title+'</h2><span class="sim-total" data-total="'+k+'">€0.00</span></div><label class="sim-field">Manager<input data-manager="'+k+'" type="search" placeholder="Manager name" autocomplete="off" value="'+esc(state[k].slug)+'"></label><div class="sim-hits" data-hits="'+k+'" hidden></div><label class="sim-field">Cash (€)<input data-cash="'+k+'" type="number" min="0" step="0.5" value="'+(state[k].cash?state[k].cash/100:'')+'"></label><div class="sim-picked" data-picked="'+k+'"></div><label class="sim-field">Add a card<input data-find="'+k+'" type="search" placeholder="Player in this gallery" autocomplete="off"></label><div class="sim-results" data-results="'+k+'"></div></section>'}
  A.innerHTML='<div class="workspace-page sim-page"><h1>Trade simulator</h1><p class="sim-intro">Pick two managers, add cards from each gallery and some cash. Nothing is sent to Sorare; the draft stays in this browser.</p><div class="sim-grid">'+sideHtml('a','Side A gives')+sideHtml('b','Side B gives')+'</div><p class="trade-verdict sim-verdict"></p><button type="button" class="pill" data-reset>Clear draft</button></div>';
  function quoteFor(c){var k=[c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c)].join('|');if(!quotes[k]){quotes[k]={loading:true};fetchMarketQuote(c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c),false).then(function(q){quotes[k]=q;draw()})}return quotes[k]}
  function draw(){var totals={};['a','b'].forEach(function(k){var st=state[k],box=A.querySelector('[data-picked="'+k+'"]'),total=st.cash||0,missing=0,pending=0;
      box.innerHTML=st.picked.map(function(c,i){var q=marketRarities.includes(c.rarityTyped)&&cardMarketSeason(c)?quoteFor(c):{value:null};if(q.loading)pending++;else if(q.value==null)missing++;else total+=q.value;
        return '<div class="sim-card">'+img(c.pictureUrl,'')+'<span><strong>'+esc(c.anyPlayer.displayName)+'</strong><small>'+esc(c.rarityTyped.replace('_',' '))+' · '+esc(marketSeasonLabel(cardMarketSeason(c)))+'</small></span><b>'+(q.loading?'…':q.value==null?'No price':euro(q.value))+'</b><button type="button" data-remove="'+k+':'+i+'" aria-label="Remove card">×</button></div>'}).join('')||'<p class="hint">No cards added.</p>';
      A.querySelector('[data-total="'+k+'"]').textContent=euro(total);totals[k]={v:total,missing:missing,pending:pending}});
    var v=A.querySelector('.sim-verdict'),a=totals.a,b=totals.b,d=b.v-a.v,pct=a.v>0?Math.round(d/a.v*100):null;
    if(!state.a.picked.length&&!state.b.picked.length&&!state.a.cash&&!state.b.cash){v.textContent='';return}
    if(a.pending||b.pending){v.textContent='Comparing…';v.className='trade-verdict sim-verdict';return}
    var text=d===0?'Both sides are even':(d>0?'Side A receives ':'Side B receives ')+euro(Math.abs(d))+' more'+(pct!==null?' ('+(d>0?'+':'−')+Math.abs(pct)+'% of side A)':'');
    v.textContent=(a.missing||b.missing?'Comparison inconclusive · '+(a.missing+b.missing)+' cards without a price · ':'')+text;v.className='trade-verdict sim-verdict '+(a.missing||b.missing?'is-unsure':d>0?'is-up':d<0?'is-down':'');save()}
  function loadGallery(k){var st=state[k];st.cards=[];var res=A.querySelector('[data-results="'+k+'"]');if(!st.slug)return;res.innerHTML=loader('Loading gallery');var seq=(st.seq||0)+1;st.seq=seq;
    readGallery('all','',function(){return A.isConnected&&st.seq===seq},st.slug,function(batch){st.cards.push.apply(st.cards,batch.filter(function(c){return c.anyPlayer&&c.rarityTyped!=='common'}))}).then(function(){if(st.seq===seq)res.innerHTML='<p class="hint">'+st.cards.length+' cards loaded. Search to add one.</p>'}).catch(function(e){res.innerHTML='<p class="err">'+esc(e.message)+'</p>'})}
  A.addEventListener('input',function(e){var t=e.target;
    if(t.dataset.cash){state[t.dataset.cash].cash=Math.max(0,Math.round((Number(t.value)||0)*100));draw();return}
    if(t.dataset.manager){var k=t.dataset.manager,hits=A.querySelector('[data-hits="'+k+'"]'),q=t.value.trim();clearTimeout(t._d);if(q.length<2){hits.hidden=true;return}t._d=setTimeout(function(){api('/api/managers?q='+encodeURIComponent(q)).then(function(d){hits.hidden=false;hits.innerHTML=(d.usersPaginated?.nodes||[]).slice(0,6).map(function(m){return '<button type="button" data-pick-manager="'+k+'" data-slug="'+esc(m.slug)+'">'+img(m.profile?.pictureUrl,'')+esc(m.nickname||m.slug)+'</button>'}).join('')||'<p class="hint">No managers found</p>'})},220);return}
    if(t.dataset.find){var k2=t.dataset.find,res=A.querySelector('[data-results="'+k2+'"]'),q2=searchFold(t.value.trim());if(q2.length<2){res.innerHTML='';return}
      var list=state[k2].cards.filter(function(c){return searchFold(c.anyPlayer.displayName).includes(q2)}).slice(0,8);
      res.innerHTML=list.map(function(c){return '<button type="button" class="sim-add" data-add="'+k2+'" data-card="'+esc(c.slug)+'">'+img(c.pictureUrl,'')+'<span>'+esc(c.anyPlayer.displayName)+'<small>'+esc(c.rarityTyped.replace('_',' '))+' · '+esc(marketSeasonLabel(cardMarketSeason(c)))+'</small></span></button>'}).join('')||'<p class="hint">'+(state[k2].cards.length?'No matching cards':'Choose a manager first')+'</p>'}});
  A.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    if(b.dataset.pickManager){var k=b.dataset.pickManager;state[k].slug=b.dataset.slug;state[k].picked=[];var mi=A.querySelector('[data-manager="'+k+'"]');clearTimeout(mi._d);mi.value=b.dataset.slug;A.querySelector('[data-hits="'+k+'"]').hidden=true;loadGallery(k);draw()}
    else if(b.dataset.add){var st=state[b.dataset.add],c=st.cards.find(function(x){return x.slug===b.dataset.card});if(c&&!st.picked.some(function(x){return x.slug===c.slug})){st.picked.push({slug:c.slug,pictureUrl:c.pictureUrl,rarityTyped:c.rarityTyped,inSeasonEligible:c.inSeasonEligible,anyPlayer:{slug:c.anyPlayer.slug,displayName:c.anyPlayer.displayName}});draw()}}
    else if(b.dataset.remove){var parts=b.dataset.remove.split(':');state[parts[0]].picked.splice(Number(parts[1]),1);draw()}
    else if(b.hasAttribute('data-reset')){try{localStorage.removeItem('si-trade-draft')}catch(x){}tradeSimulator()}});
  ['a','b'].forEach(function(k){if(state[k].slug)loadGallery(k)});draw();
}
function trades(receivedAfter,sentAfter){var seq=++tradeSequence,box=$('#accountBody');box.innerHTML=loader('Loading offers');var param='?'+(receivedAfter?'receivedAfter='+encodeURIComponent(receivedAfter)+'&':'')+(sentAfter?'sentAfter='+encodeURIComponent(sentAfter):'');api('/api/offers'+param).then(function(d){if(seq!==tradeSequence||!document.body.contains(box))return;var L=[].concat((d.received||[]).map(function(x){x.direction='Received';return x}),(d.sent||[]).map(function(x){x.direction='Sent';return x})),prices={},jobs=[];function key(c){return c.anyPlayer?.slug&&marketRarities.includes(c.rarityTyped)&&cardMarketSeason(c)!==null?[c.anyPlayer.slug,c.rarityTyped,cardMarketSeason(c),c.slug||''].join('|'):null}function money(n){return euro(n)}function cashValue(side){return side.amounts==null?0:marketCents(side.amounts.eurCents)}function side(x,label,i,sideName){x=x||{};var cash=cashValue(x),cards=x.anyCards||[];return '<div class="trade-side" data-offer="'+i+'" data-side="'+sideName+'"><div class="trade-side-head"><span>'+label+'</span><strong class="trade-total" aria-live="polite">'+(cards.length?'Calculating…':cash==null?'Unavailable':money(cash))+'</strong></div><div class="trade-explanation"></div><div class="trade-cash"><span>Cash</span><strong>'+money(cash)+'</strong></div>'+(cards.length?'<div class="trade-card-list"><div class="trade-list-head"><span>Cards ('+cards.length+')</span><span>Floor price</span></div>'+cards.map(function(c,j){var p=c.anyPlayer||{},k=key(c);if(k&&!Object.prototype.hasOwnProperty.call(prices,k)){prices[k]={loading:true};jobs.push({key:k,slug:p.slug,rarity:c.rarityTyped,season:cardMarketSeason(c),cardSlug:c.slug})}var playerPath=p.slug?'/players/'+encodeURIComponent(p.slug)+(k?'?rarity='+c.rarityTyped+'&season='+cardMarketSeason(c)+'&market=1':''):'',tag=playerPath?'a':'div';return '<'+tag+' class="trade-player"'+(playerPath?' href="'+playerPath+'" data-go="'+playerPath+'"':'')+'><div class="trade-art">'+img(c.pictureUrl,'')+'</div><div class="trade-player-text"><b>'+esc(p.displayName||'Unknown player')+'</b><small>'+esc((c.rarityTyped||'').replace('_',' ')+(cardMarketSeason(c)?' · '+marketSeasonLabel(cardMarketSeason(c)):' · Season unavailable'))+'</small></div><span class="trade-card-floor" data-card="'+j+'">'+(k?'Checking…':'Unavailable')+'</span></'+tag+'>'}).join('')+'</div>':'')+'</div>'}box.innerHTML='<div class="trade-intro"><div><h2>Open trades</h2><p>Compare both sides at a glance</p></div><span>'+L.length+' '+(L.length===1?'offer':'offers')+'</span></div>'+ (L.map(function(x,i){var giving=x.direction==='Sent'?x.senderSide:x.receiverSide,receiving=x.direction==='Sent'?x.receiverSide:x.senderSide;return '<section class="panel trade trade-comparison"><div class="trade-header"><span class="trade-direction '+(x.direction==='Received'?'received':'sent')+'">'+esc(x.direction)+'</span><span class="trade-status">'+esc(x.status||'Open')+'</span></div><div class="trade-sides">'+side(giving,'You give',i,'give')+'<div class="trade-exchange" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/></svg></div>'+side(receiving,'You receive',i,'receive')+'</div><p class="trade-verdict" data-verdict="'+i+'"></p></section>'}).join('')||'<p class="empty">No open offers.</p>')+'<div class="trade-pagination">'+(d.receivedPage&&d.receivedPage.hasNextPage?'<button class="pill" id="nextReceived">Next received →</button>':'')+(d.sentPage&&d.sentPage.hasNextPage?'<button class="pill" id="nextSent">Next sent →</button>':'')+'</div>';if($('#nextReceived'))$('#nextReceived').onclick=function(){trades(d.receivedPage.endCursor,sentAfter)};if($('#nextSent'))$('#nextSent').onclick=function(){trades(receivedAfter,d.sentPage.endCursor)};function refresh(){if(seq!==tradeSequence||!document.body.contains(box))return;box.querySelectorAll('.trade-side').forEach(function(el){var offer=L[+el.dataset.offer],side=el.dataset.side==='give'?(offer.direction==='Sent'?offer.senderSide:offer.receiverSide):(offer.direction==='Sent'?offer.receiverSide:offer.senderSide);side=side||{};var cash=cashValue(side),cards=side.anyCards||[],pending=false,missing=cash==null,total=cash==null?0:cash,knownCards=0;cards.forEach(function(c,j){var k=key(c),v=k&&prices[k],node=el.querySelector('[data-card="'+j+'"]');if(v&&v.loading){pending=true;if(node){node.textContent='Checking…';node.dataset.priceState='pending'}}else if(!v||v.value==null){missing=true;if(node){node.textContent='Unavailable';node.dataset.priceState='missing'}}else{knownCards++;total+=v.value;if(node){node.textContent=money(v.value);node.dataset.priceState='priced';if(v.source==='card_floor')node.title='Floor for this edition'}}});el.dataset.total=String(total);el.dataset.pending=pending?'1':'';el.dataset.missing=missing?'1':'';el.querySelector('.trade-total').textContent=pending?'Calculating…':missing?(cash>0||knownCards?money(total):'—'):(cards.length?'≈ ':'')+money(total);var note=el.querySelector('.trade-explanation');if(note){note.dataset.priceState=!pending&&missing?'missing':'';note.textContent=pending?'Checking floor prices…':missing?(cash>0||knownCards?'Partial total · ':'')+(cards.length?knownCards+' / '+cards.length+' cards priced':'')+(cards.length&&cash==null?' · ':'')+(cash==null?'Cash value unavailable':''):cards.length?'Estimated from floors and cash':''}});
box.querySelectorAll('[data-verdict]').forEach(function(v){var i=v.dataset.verdict,give=box.querySelector('.trade-side[data-offer="'+i+'"][data-side="give"]'),get=box.querySelector('.trade-side[data-offer="'+i+'"][data-side="receive"]');if(!give||!get)return;
  if(give.dataset.pending||get.dataset.pending){v.textContent='Comparing…';v.className='trade-verdict';return}
  var a=Number(give.dataset.total)||0,b=Number(get.dataset.total)||0,d=b-a,pct=a>0?Math.round(d/a*100):null;
  if(give.dataset.missing||get.dataset.missing){v.textContent='Comparison inconclusive · some cards have no price, so the gap of '+(d>=0?'+':'−')+money(Math.abs(d))+' could change';v.className='trade-verdict is-unsure';return}
  v.textContent=(d===0?'Even on floor prices':(d>0?'You receive ':'You give ')+money(Math.abs(d))+' more'+(pct!==null?' ('+(d>0?'+':'−')+Math.abs(pct)+'% of what you give)':''))+' · based on current floors and cash';v.className='trade-verdict '+(d>0?'is-up':d<0?'is-down':'')})}refresh();var next=0;async function worker(){while(next<jobs.length&&seq===tradeSequence&&document.body.contains(box)){var job=jobs[next++];var quote=await fetchMarketQuote(job.slug,job.rarity,job.season,false);if(quote.value==null&&job.cardSlug)quote=await fetchMarketQuote(job.slug,job.rarity,job.season,false,job.cardSlug);prices[job.key]=quote;refresh()}}for(var n=0;n<Math.min(4,jobs.length);n++)worker()}).catch(function(e){if(seq===tradeSequence&&document.body.contains(box))box.innerHTML='<div class="err">'+esc(e.message)+'</div>'})}
/* manager */
/* player */
function cameOnAsSubstitute(game){
  if(!game||game.playerGameScore?.scoreStatus==='DID_NOT_PLAY'||(game.playedInGame!==true&&!(game.minsPlayed>0)))return false;
  var stats=game.playerGameScore?.detailedScore||[];
  var started=game.gameStarted??stats.find(function(item){return item.stat==='game_started'})?.statValue;
  var minutes=game.minsPlayed??stats.find(function(item){return item.stat==='mins_played'})?.statValue;
  return started===0&&(minutes==null||minutes>0);
}
function performanceSubBadge(game,slug){
  var events=[...(game?.anyGame?.homeStats?.decisiveEvents||[]),...(game?.anyGame?.awayStats?.decisiveEvents||[])];
  var entered=events.some(function(event){return event.entered?.slug===slug});
  var exited=events.some(function(event){return event.exited?.slug===slug});
  function arrow(direction,label,path){return '<span class="form-sub '+direction+'" title="'+label+'" aria-label="'+label+'"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="'+path+'"/></svg></span>'}
  return (entered||cameOnAsSubstitute(game)?arrow('in','Came on as a substitute','M8 13V3M4 7l4-4 4 4'):'')+(exited?arrow('out','Substituted off','M8 3v10M4 9l4 4 4-4'):'');
}
function historicalMatchTeams(games){
  var evidence=new Map(),day=86400000;
  games.forEach(function(entry){
    var match=entry.anyGame||{},date=Date.parse(match.date),known=entry.anyTeam?.slug;
    if(!Number.isFinite(date))return;
    [match.homeTeam?.slug,match.awayTeam?.slug].forEach(function(slug){
      if(!slug||(known&&known!==slug))return;
      if(!evidence.has(slug))evidence.set(slug,[]);
      evidence.get(slug).push({date:date,known:known===slug});
    });
  });
  return games.map(function(entry){
    var match=entry.anyGame||{},date=Date.parse(match.date),home=match.homeTeam?.slug,away=match.awayTeam?.slug;
    if(entry.anyTeam?.slug)return entry.anyTeam.slug;
    if(!home||!away||!Number.isFinite(date))return "";
    function support(slug){
      var nearby=(evidence.get(slug)||[]).filter(function(x){return x.date!==date&&Math.abs(x.date-date)<=60*day});
      return nearby.reduce(function(n,x){return n+(x.known?3:1)},0);
    }
    var h=support(home),a=support(away);
    return h>=3&&h>=a+3&&h>=2*a?home:a>=3&&a>=h+3&&a>=2*h?away:"";
  });
}
function opp(g){var gm=g.anyGame||{},tm=g.anyTeam&&g.anyTeam.slug,h=gm.homeTeam||{},a=gm.awayTeam||{};var o=tm&&tm===h.slug?a:tm&&tm===a.slug?h:null;return (o&&o.name)||((h.name||'')+' / '+(a.name||''))}
var dt=function(g){return g.anyGame&&g.anyGame.date?new Date(g.anyGame.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short'}):'—'};
var LB={mins_played:'Mins played',yellow_card:'Yellow card',fouls:'Foul',was_fouled:'Was fouled',error_lead_to_shot:'Error leading to shot',penalty_kick_missed:'Penalty kick missed',penalty_won:'Penalty won',clean_sheet_60:'Clean sheet',goals_conceded:'Goal conceded',effective_clearance:'Clearance',won_tackle:'Tackle won',blocked_cross:'Blocked cross',outfielder_block:'Outfielder block',double_double:'Double double',triple_double:'Triple double',triple_triple:'Triple triple',poss_lost_ctrl:'Possession lost',poss_won:'Possession won',duel_lost:'Duel lost',duel_won:'Duel won',interception_won:'Interception won',big_chance_created:'Big chance created',adjusted_total_att_assist:'Attempted assist',accurate_pass:'Accurate pass',successful_final_third_passes:'Successful final third pass',accurate_long_balls:'Accurate long ball',long_pass_own_to_opp_success:'Long pass to opposition half',missed_pass:'Missed pass',ontarget_scoring_att:'Shot on goal',won_contest:'Won contest',pen_area_entries:'Penalty area entry',big_chance_missed:'Big chance missed',saves:'Save',saved_ibox:'Save inside box',good_high_claim:'Good high claim',punches:'Punch',dive_save:'Dive save',dive_catch:'Dive catch',cross_not_claimed:'Cross not claimed',six_second_violation:'Six second violation',gk_smother:'GK smother',accurate_keeper_sweeper:'Accurate keeper sweeper',goals:'Goal',goal_assist:'Assist',assist_penalty_won:'Penalty assist',clearance_off_line:'Clearance off line',last_man_tackle:'Last man tackle',penalty_save:'Penalty saved',red_card:'Red card',own_goals:'Own goal',penalty_conceded:'Penalty conceded',error_lead_to_goal:'Error leading to goal'};
var GR=[['General',['mins_played','yellow_card','fouls','was_fouled','error_lead_to_shot','penalty_kick_missed','penalty_won']],['Defending',['clean_sheet_60','goals_conceded','effective_clearance','won_tackle','blocked_cross','outfielder_block','double_double','triple_double','triple_triple']],['Possession',['poss_lost_ctrl','poss_won','duel_lost','duel_won','interception_won']],['Passing',['big_chance_created','adjusted_total_att_assist','accurate_pass','successful_final_third_passes','accurate_long_balls','long_pass_own_to_opp_success','missed_pass']],['Attacking',['ontarget_scoring_att','won_contest','pen_area_entries','big_chance_missed']],['Goalkeeping',['saves','saved_ibox','good_high_claim','punches','dive_save','dive_catch','cross_not_claimed','six_second_violation','gk_smother','accurate_keeper_sweeper']]];
var DP=['goals','goal_assist','assist_penalty_won','clearance_off_line','last_man_tackle','penalty_save'],DN=['red_card','own_goals','penalty_conceded','error_lead_to_goal'];
var pts=function(x){x=Math.round(x*100)/100;return x>0?'+'+f(x):x<0?'−'+f(-x):'–'};
var cl=function(x){return x>0?'up':x<0?'dn':'z'};
function actionIcons(list,position,stacked){var isGoalkeeper=/^(goalkeeper|gk)$/i.test(String(position||''));return (list||[]).filter(function(x){return x.statValue>0&&eventMap[x.stat]&&(x.stat!=='clean_sheet_60'||isGoalkeeper)}).map(function(x){return stacked?eventIcon(x.stat,1).repeat(Math.max(0,Math.floor(x.statValue))):eventIcon(x.stat,x.statValue)}).join('')}
function scoreMarkup(o){var D=o.detailed||[],M={};D.forEach(function(x){M[x.stat]=x});var pl=o.status!=='DID_NOT_PLAY'&&o.status!=='NO_GAME'&&M.mins_played&&M.mins_played.statValue>0;
var h='<div class="dh"><div><b>'+esc(o.name)+'</b><small>'+esc(o.sub||'')+'</small></div><span class="sp '+(pl?sc(o.score):'sx')+'" style="margin-left:auto">'+(pl?f(o.score):o.status==='NO_GAME'?'No game':'DNP')+'</span><button onclick="dlg.close()" class="x">✕</button></div>';
if(!pl){h+='<p class="empty">'+(o.status==='NO_GAME'?'No game this gameweek':'Did not play')+'</p>'}
else{var gk=M.clean_sheet_60&&M.clean_sheet_60.points===0,dec=M.level_score?M.level_score.totalScore:0,hit=function(k){return M[k]&&M[k].statValue>0},pos=DP.concat(gk?['clean_sheet_60']:[]).filter(hit),neg=DN.filter(hit),all=0;
var decisive=DP.concat(DN).concat(gk?['clean_sheet_60']:[]);D.forEach(function(x){if(x.stat!=='level_score'&&decisive.indexOf(x.stat)<0)all+=x.totalScore});
var row=function(k,sign){var x=M[k];return '<div class="dr"><span>'+esc(LB[k]||k.replace(/_/g,' '))+' <small>'+(sign?'':'('+f(x.statValue)+')')+'</small></span><b class="'+(sign||cl(x.totalScore))+'">'+(sign?f(x.statValue):x.stat==='mins_played'&&!x.totalScore?'–':pts(x.totalScore))+'</b></div>'};
h+='<div class="sec"><div class="sh"><b>Decisive score</b><b class="'+cl(dec-35)+'">'+f(dec)+' pts</b></div><div class="dr"><span>Positive decisive</span><b class="up">'+pos.length+'</b></div>'+pos.map(function(k){return row(k,'up')}).join('')+'<div class="dr"><span>Negative decisive</span><b class="dn">'+neg.length+'</b></div>'+neg.map(function(k){return row(k,'dn')}).join('')+'</div>';
h+='<div class="sec"><div class="sh"><b>All around score</b><b class="'+cl(all)+'">'+f(all)+' pts</b></div>'+GR.map(function(g){var ks=g[1].filter(function(k){return M[k]&&decisive.indexOf(k)<0&&(M[k].statValue!==0||M[k].totalScore!==0)});if(!ks.length)return '';var t=ks.reduce(function(a,k){return a+M[k].totalScore},0);return '<details><summary><span>'+g[0]+'</span><b class="'+cl(t)+'">'+pts(t)+'</b></summary>'+ks.map(function(k){return row(k)}).join('')+'</details>'}).join('')+'</div>';
if(o.bonus)h+='<div class="dr"><span>Card bonus</span><b class="up">+'+f(o.bonus)+'</b></div>'}
return h}
function scoreDialog(o){dlg.classList.remove('match-dialog');dlg.innerHTML=scoreMarkup(o);dlg.showModal()}
function breakdown(g,name){var s=g.playerGameScore||{};scoreDialog({name:name,sub:opp(g)+' · '+dt(g),score:s.score,status:s.scoreStatus,detailed:s.detailedScore})}
var RC={limited:'#f5c542',rare:'#ef4444',super_rare:'#3b82f6',unique:'#e5e7eb',common:'#9ca3af'};
var gem=function(r){return '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 3h12l4 6-10 12L2 9z" fill="'+(RC[r]||'#9ca3af')+'"/><path d="M2 9h20M9 3l3 18M15 3l-3 18" stroke="#0006" fill="none"/></svg>'};
var leaf='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/></svg>';
var isIS=function(o){return Object.keys(o||{}).some(function(k){var v=o[k];return /season/i.test(k)&&(v===true||/in.?season/i.test(String(v)))})};
function gwIcon(path){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'}
var gwLock=gwIcon("M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4m-4 4v2"),gwLive='<span class="gw-live">Live</span>';
function gwTitle(value){return value.replace(/\s*\(?\bAll Seasons\b\)?/gi,'').replace(/[–—]/g,'-').replace(/\s*-\s*$/,'').trim()}
function gwRank(value){return value==null?"—":"#"+value.toLocaleString("en-GB")}
function gwRarity(value){return (value||"").replace(/_/g," ").replace(/\b\w/g,function(c){return c.toUpperCase()})}
function gwEssence(shard,rarity){var icon="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAPCAYAAADUFP50AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAADOSURBVDhPY2AYVKA/g+1/sifnf3RxnCDHn+P/halM/79vZADjT2sZ/q+tZSFsQEsCO1wTDN+dz0hY475OZgyNIHx6EjN+zV/XM/zP8uP4H+nE+X9lFev/D2sgGtHVoQCQ/76sQ1W0qpr1/+EeArbtaGX5v60ZNSDerWL4XxrGgV8jyLZsf4SiKGfO/982EHBmqjcn2C8nJjD/39sBwXfmMf0/0EXAmXfnI+IOGReFEHDm4V7s0YCuDicoDOb4v6eD5T8oWkjSiAwSPbCnVQBaNpb4ZRP5EQAAAABJRU5ErkJggg==";return '<span class="gw-essence" title="Essence">'+esc(shard.quantity)+(icon?' <img class="essence-'+esc(rarity||"limited")+'" src="'+esc(icon)+'" alt="Essence" onerror="this.replaceWith(document.createTextNode(this.alt))">':" Essence")+'</span>'}
function tierBadge(tier,stars){
  var value=Number(stars);if(stars==null||!Number.isFinite(value)||value<1||value>5)return "";
  var label=["Reserve","Roster","Key","Star","Icon"][Math.ceil(value)-1],icon=tier==="GOAT"||value===5;
  return '<span class="tier-badge'+(icon?" tier-icon":"")+'" title="'+label+' · '+value+' stars" role="img" aria-label="'+label+' · '+value+' stars"><span class="tier-stars" aria-hidden="true">'+Array.from({length:Math.ceil(value)},function(_,i){return '<span class="'+(i+1>value?"tier-half":"")+'">★</span>'}).join("")+'</span></span>';
}
function gwReward(rewards,rarity,tierRatings){return (rewards||[]).flatMap(function(reward){var labels=[],cardLabels=[],money=reward.amount||{};if(money.eurCents>0)labels.push("€"+f(money.eurCents/100));else if(money.usdCents>0)labels.push("$"+f(money.usdCents/100));else if(reward.usdAmount>0)labels.push("$"+f(reward.usdAmount));else if(reward.ethAmount>0)labels.push(reward.ethAmount+" ETH");var credit=(reward.conversionCredit||{}).maxDiscount||{};if(credit.eurCents>0)labels.push("€"+f(credit.eurCents/100)+" credit");else if(credit.usdCents>0)labels.push("$"+f(credit.usdCents/100)+" credit");(reward.deliverableItems||[]).forEach(function(item){labels.push(item.quantity+" × item")});if(reward.coinAmount>0)labels.push(reward.coinAmount+" coins");(reward.rewardCards||[]).forEach(function(card){var c=card.anyCard||{};var player=c.anyPlayer||{};cardLabels.push(esc([gwRarity(c.rarity),player.displayName].filter(Boolean).join(" ")||"Card")+tierBadge(player.gameplayTier,player.gameplayTierStars))});(reward.cards||[]).forEach(function(card){cardLabels.push(esc(card.quantity+" × "+(card.title||[gwRarity(card.rarity),"card"].filter(Boolean).join(" ")))+tierBadge(card.gameplayTier,(tierRatings||{})[card.gameplayTier]))});var essence=(reward.cardShardRewardConfigs||[]).concat((reward.rewards||[]).filter(function(item){return item&&item.quantity!=null}));(reward.experiences||[]).forEach(function(item){if(item.title)labels.push(item.title)});var parts=labels.map(esc).concat(cardLabels,essence.map(function(shard){return gwEssence(shard,rarity)}));return parts.length?parts:["Reward details unavailable"]}).join(" · ")}
function gwStats(r,state,projection,rarity,tierRatings){
  if(state==="upcoming"||r.score==null)return "";
  var reward=gwReward(r.eligibleOrSo5Rewards,rarity,tierRatings),next=r.nextEligibleRewards,details=[],prog='';
  if(next&&next.score>0&&r.score!=null){var pct=Math.max(0,Math.min(100,r.score/next.score*100));prog='<div class="gw-progress" role="img" aria-label="'+esc(f(r.score))+' of '+esc(f(next.score))+' points for the next reward"><i style="width:'+pct.toFixed(1)+'%"></i><span>'+esc(f(next.score))+'</span></div>'}
  var prize=reward?'<div class="gw-prize"><span>'+(state==="live"?"Current reward":"Reward won")+'</span><b>'+reward+'</b></div>':"";
  if(state==="live"||next?.score!=null||r.liveProjectedRanking!=null||r.liveBestRanking!=null||r.liveWorstRanking!=null){
    if(next&&next.score!=null){var target=gwReward(next.eligibleRewards,rarity,tierRatings);details.push("<span><b>"+esc(f(Math.max(0,next.score-r.score)))+" pts</b>"+(target?" to "+target:" to next reward")+"</span>")}
    if(projection.liveProjectedRanking!=null||projection.liveBestRanking!=null||projection.liveWorstRanking!=null){var range=projection.liveBestRanking==null?gwRank(projection.liveWorstRanking):projection.liveWorstRanking==null?gwRank(projection.liveBestRanking):gwRank(projection.liveBestRanking)+" to "+gwRank(projection.liveWorstRanking);details.push("<span>Projected finish <b>"+gwRank(projection.liveProjectedRanking)+"</b>"+(range==="—"?"":" <small>("+range+")</small>")+"</span>")}
    else if(state==="live")details.push("<span>Projected finish unavailable</span>");
  }
  return prize||details.length?'<div class="gw-footer">'+prize+(details.length?'<div class="gw-outlook">'+details.join("")+"</div>":"")+prog+"</div>":"";
}
function gwMatchSub(game,slug){if(!game)return '';var bench=((game.homeFormation||{}).bench||[]).concat((game.awayFormation||{}).bench||[]);if(!bench.some(function(p){return p.slug===slug}))return '';return '<span class="event-icon gw-match-sub" title="On the bench in the match" aria-label="On the bench in the match">'+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="5" r="2"/><path d="M9 9v5h6l2 5M5 10v7h8m-7 0v3"/></svg>'+'</span>'}
function gwCardMark(kind){var captain=kind==="captain",subIn=kind==="sub-in",title=captain?"Captain":subIn?"Subbed in":"Subbed out",path=captain?"m3 6 4 5 5-6 5 6 4-5-2 12H5z":subIn?"M12 19V5m-5 5 5-5 5 5":"M12 5v14m-5-5 5 5 5-5";return '<span class="gw-card-mark '+kind+'" title="'+title+'" aria-label="'+title+'">'+(captain?"C":gwIcon(path))+'</span>'}
function rewardsPage(){
  var app=$("#app"),seq=0,tiers=[],selectedTier="",selectedLeague="",selectedRarity="limited",selectedPosition="",params=new URLSearchParams(location.search),lastRows=[],lastTier=null;
  if(["limited","rare","super_rare","unique"].includes(params.get("rarity")))selectedRarity=params.get("rarity");
  if(["Goalkeeper","Defender","Midfielder","Forward"].includes(params.get("position")))selectedPosition=params.get("position");
  var rarities=[["limited","Limited"],["rare","Rare"],["super_rare","Super Rare"],["unique","Unique"]];
  app.onclick=null;app.innerHTML='<section class="public-gw rewards-page"><h1>Rewards</h1><div class="reward-filters"><details id="rewardTier" class="reward-filter"><summary aria-label="Reward tier">Tier</summary><div class="reward-options"></div></details><details id="rewardLeague" class="reward-filter"><summary aria-label="Competition">All competitions</summary><div class="reward-options"></div></details><label class="reward-position">Position <select id="rewardPosition" aria-label="Position"><option value="">All</option><option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option></select></label><div id="rewardRarity" class="reward-rarities" role="group" aria-label="Rarity">'+rarities.map(function(item){return '<button type="button" class="reward-rarity '+item[0]+'" data-rarity="'+item[0]+'" aria-label="'+item[1]+'" title="'+item[1]+'" aria-pressed="false" disabled>'+scarcityCard(item[0])+'</button>'}).join("")+'</div></div><div id="rewardPlayers" aria-live="polite"></div></section>';
  var list=$("#rewardPlayers"),tier=$("#rewardTier"),league=$("#rewardLeague"),rarity=$("#rewardRarity");
  list.innerHTML=loader("Loading reward pools");
  function paint(menu,items,selected,onChoose){
    var summary=menu.querySelector("summary"),options=menu.querySelector(".reward-options");
    summary.innerHTML=items.find(function(x){return x.key===selected})?.label||"Choose";
    options.innerHTML=items.map(function(x,i){return '<button type="button" data-index="'+i+'" aria-pressed="'+(x.key===selected)+'"><span>'+x.label+'</span><i aria-hidden="true"></i></button>'}).join("");
    options.onclick=function(e){var button=e.target.closest("button[data-index]");if(!button)return;menu.open=false;summary.focus();onChoose(items[Number(button.dataset.index)].key)};
    summary.onclick=function(){if(!menu.open)(menu===tier?league:tier).open=false};
    menu.onkeydown=function(e){if(e.key==="Escape"&&menu.open){menu.open=false;summary.focus()}};
  }
  function showRarity(){rarity.querySelectorAll("button").forEach(function(b){b.disabled=false;b.setAttribute("aria-pressed",b.dataset.rarity===selectedRarity)})}
  api("/api/reward-pools").then(function(d){
    if(!list.isConnected)return;tiers=d.tiers;
    if(!tiers.length){list.textContent="No reward tiers available.";return}
    selectedTier=tiers[0].gameplayTier;
    var tierItems=tiers.map(function(t){return {key:t.gameplayTier,label:tierBadge(t.gameplayTier,t.stars)+esc(["Reserve","Roster","Key","Star","Icon"][Math.ceil(t.stars)-1])}});
    var leagueItems=[{key:"",label:"All competitions"}].concat(d.leagues.map(function(l){return {key:l.slug,label:img(l.iconUrl,"reward-league-icon")+esc(l.displayName)}}));
    function chooseTier(key){selectedTier=key;paint(tier,tierItems,key,chooseTier);load()}
    function chooseLeague(key){selectedLeague=key;paint(league,leagueItems,key,chooseLeague);load()}
    var wanted=searchFold(params.get("league")||"");if(wanted){var hit=d.leagues.find(function(l){return searchFold(l.displayName)===wanted})||d.leagues.find(function(l){return searchFold(l.displayName).includes(wanted)||wanted.includes(searchFold(l.displayName))});if(hit)selectedLeague=hit.slug}
    var posSel=$("#rewardPosition");posSel.value=selectedPosition;posSel.onchange=function(){selectedPosition=this.value;drawRows()};
    paint(tier,tierItems,selectedTier,chooseTier);paint(league,leagueItems,selectedLeague,chooseLeague);showRarity();
    rarity.onclick=function(e){var b=e.target.closest("button[data-rarity]");if(b&&b.dataset.rarity!==selectedRarity){selectedRarity=b.dataset.rarity;showRarity();load()}};
    load();
  }).catch(function(){if(list.isConnected)list.textContent="Reward pools unavailable."});
  function drawRows(){var selected=lastTier;if(!selected)return;var rows=lastRows.filter(function(row){return !selectedPosition||(row.anyPlayer.cardPositions||[]).includes(selectedPosition)});
    list.innerHTML=rows.map(function(row){var p=row.anyPlayer,path="/players/"+encodeURIComponent(p.slug);return '<a class="reward-player" href="'+path+'" data-go="'+path+'">'+img(p.squaredPictureUrl,"")+'<span><strong>'+esc(p.displayName)+'</strong><small>'+esc(p.activeClub?.name||"")+((p.cardPositions||[])[0]?' · '+esc(p.cardPositions[0]):'')+'</small></span>'+tierBadge(selected.gameplayTier,selected.stars)+'<b>'+(row.availableSupply==null?"—":esc(row.availableSupply)+" left")+'</b></a>'}).join("")||'<p class="empty">'+(lastRows.length&&selectedPosition?'No '+selectedPosition.toLowerCase()+'s in this reward pool.':'No players in this reward pool.')+'</p>'}
  function load(){
    var run=++seq,selected=tiers.find(function(t){return t.gameplayTier===selectedTier});if(!selected){list.textContent="No reward tiers available.";return}
    list.innerHTML=loader("Loading players");
    api("/api/reward-pools?tier="+encodeURIComponent(selectedTier)+"&rarity="+encodeURIComponent(selectedRarity)+"&league="+encodeURIComponent(selectedLeague)).then(function(d){
      if(run!==seq||!list.isConnected)return;
      lastRows=d.players;lastTier=selected;drawRows();
      if(d.partial)list.insertAdjacentHTML("beforeend",'<p class="empty">Some competition pools are unavailable.</p>');
    }).catch(function(){if(run===seq&&list.isConnected)list.textContent="Reward pool unavailable."});
  }
}
function publicGameweeks(){
  var A=$("#app"),page=location.href,requested=new URLSearchParams(location.search).get("fixture");A.onclick=null;A.innerHTML=loader("Loading gameweeks");
  api("/api/public-gameweeks").then(function(data){
    if(location.href!==page)return;
    A.innerHTML='<section class="public-gw"><h1>Gameweek leaderboards</h1><div class="public-gw-controls"><label>Gameweek <select id="publicFixture"></select></label><label>Mode <select id="publicMode"><option value="classic">Classic</option><option value="in">In-Season</option><option value="rooms">Rooms</option></select></label><fieldset class="public-rarity"><legend>Rarity</legend><div id="publicRarity"><button type="button" data-rarity="limited">'+scarcityCard('limited')+' Limited</button><button type="button" data-rarity="rare">'+scarcityCard('rare')+' Rare</button><button type="button" data-rarity="super_rare">'+scarcityCard('super_rare')+' Super Rare</button><button type="button" data-rarity="unique">'+scarcityCard('unique')+' Unique</button></div></fieldset><label>Competition <select id="publicBoard"></select></label></div><div id="publicRanks" aria-live="polite"></div></section>';
    var fixture=$("#publicFixture"),board=$("#publicBoard"),ranks=$("#publicRanks"),mode=$("#publicMode"),rarityBar=$("#publicRarity"),rarity="limited",allBoards=[],seq=0;
    data.fixtures.forEach(function(f){fixture.add(new Option(f.displayName,f.slug))});
    if(!fixture.options.length){ranks.textContent="No gameweeks available.";return}
    if(requested&&data.fixtures.some(function(f){return f.slug===requested}))fixture.value=requested;
    function loadRanks(){
      if(!board.value)return;
      var run=++seq;ranks.innerHTML=loader("Loading rankings");
      api("/api/public-gameweeks?fixture="+encodeURIComponent(fixture.value)+"&board="+encodeURIComponent(board.value)).then(function(d){
        if(run!==seq||!ranks.isConnected)return;
        ranks.innerHTML=d.rows.length?'<table><thead><tr><th>Rank</th><th>Manager</th><th>Lineup</th><th>PTS</th></tr></thead><tbody>'+d.rows.map(function(r){var u=r.user||{},path="/gameweeks/"+encodeURIComponent(u.slug||"")+"?fixture="+encodeURIComponent(fixture.value);return "<tr><td>"+esc(r.ranking??"—")+'</td><td><a href="'+path+'" data-go="'+path+'">'+esc(u.nickname||u.slug||"Manager")+"</a></td><td>"+esc(r.so5Lineup?.name||"—")+"</td><td>"+esc(r.score??"—")+"</td></tr>"}).join("")+"</tbody></table>":'<p class="empty">No rankings yet.</p>';
      }).catch(function(){if(run===seq&&ranks.isConnected)ranks.textContent="Rankings unavailable."});
    }
    function filterBoards(){
      var prev=board.value;++seq;board.replaceChildren();
      var filtered=allBoards.filter(function(b){return b.mode===mode.value&&b.mainRarityType===rarity});
      filtered.sort(function(a,b){return (a.displayName||a.slug).localeCompare(b.displayName||b.slug)}).forEach(function(b){board.add(new Option(b.displayName||b.slug,b.slug))});
      rarityBar.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.rarity===rarity?"true":"false")});
      if(filtered.some(function(b){return b.slug===prev}))board.value=prev;
      board.disabled=!filtered.length;
      if(filtered.length)loadRanks();else{board.add(new Option("No competitions",""));ranks.textContent="No competitions for this mode and rarity.";}
    }
    mode.onchange=filterBoards;
    rarityBar.onclick=function(e){var b=e.target.closest("button[data-rarity]");if(b){rarity=b.dataset.rarity;filterBoards()}};
    function loadBoards(){
      var run=++seq;allBoards=[];mode.disabled=true;rarityBar.inert=true;board.disabled=true;board.replaceChildren();ranks.innerHTML=loader("Loading competitions");
      api("/api/public-gameweeks?fixture="+encodeURIComponent(fixture.value)).then(function(d){
        if(run!==seq||!ranks.isConnected)return;
        allBoards=d.boards;mode.disabled=false;rarityBar.inert=false;filterBoards();
      }).catch(function(){if(run===seq&&ranks.isConnected)ranks.textContent="Competitions unavailable."});
    }
    fixture.onchange=loadBoards;board.onchange=loadRanks;loadBoards();
  }).catch(function(){if(location.href===page)A.innerHTML='<p class="empty">Gameweeks unavailable.</p>'});
}
function manager(slug){var A=$('#app'),page=location.href,fx=new URLSearchParams(location.search).get('fixture')||'';A.onclick=null;A.innerHTML=loader('Loading gameweek');api('/api/manager?slug='+encodeURIComponent(slug)+(fx?'&fixture='+encodeURIComponent(fx):'')).then(function(d){if(location.href!==page)return;var F=d.fixture,fl=d.fixtures||[],ls=F.lineups||[],u=function(x){return x?'/gameweeks/'+encodeURIComponent(slug)+'?fixture='+encodeURIComponent(x.slug):''};
var label=function(x){return esc(x.displayName||"GW "+x.gameWeek)},live=fl.find(function(x){return x.state==="live"}),selected=fl.find(function(x){return x.slug===d.current})||F;
var nav='<details class="gw-picker"><summary>'+label(selected)+(live&&selected.slug===live.slug?gwLive:"")+'</summary><div class="gw-menu">'+fl.map(function(x){if(x.state==="upcoming"&&!d.owner)return '<div class="gw-option locked" aria-disabled="true" title="Gameweek has not started">'+label(x)+gwLock+'</div>';return '<button type="button" class="gw-option" data-go="'+u(x)+'"'+(x.slug===d.current?' aria-current="true"':"")+'>'+label(x)+(x.state==="live"?gwLive:"")+'</button>'}).join("")+'</div></details>';
var boardPath="/gameweeks?fixture="+encodeURIComponent(selected.slug);
var pinKey='si-pinned-lineups',pins={};try{pins=JSON.parse(localStorage.getItem(pinKey)||'{}')||{}}catch(e){}
function lineupKey(l){var lb=l.so5Leaderboard||{};return (lb.slug||lb.displayName||'')+'|'+(l.so5Appearances||[]).map(function(a){return a.anyPlayer?.slug||''}).sort().join(',')}
function bestRanking(l){var rk=l.so5Rankings||[];return rk.find(function(x){return x.ranking!=null&&(x.liveProjectedRanking!=null||x.liveBestRanking!=null||x.liveWorstRanking!=null)})||rk.find(function(x){return x.ranking!=null})||rk[0]||{}}
function toPlay(l){var left=0,playing=0;(l.so5Appearances||[]).forEach(function(a){var g=a.firstGame,st=g&&g.statusTyped;if(a.scoreStatus==='DID_NOT_PLAY')return;if(st==='playing')playing++;else if(st&&st!=='played')left++});return {left:left,playing:playing}}
function rewardScore(l){var r=bestRanking(l),has=(r.eligibleOrSo5Rewards||[]).length>0,gap=r.nextEligibleRewards&&r.nextEligibleRewards.score!=null&&r.score!=null?r.nextEligibleRewards.score-r.score:Infinity;return {has:has,gap:gap,score:r.score||0}}
ls.sort(function(a,b){var pa=pins[lineupKey(a)]?1:0,pb=pins[lineupKey(b)]?1:0;if(pa!==pb)return pb-pa;var ra=rewardScore(a),rb=rewardScore(b);if(ra.has!==rb.has)return ra.has?-1:1;if(ra.has)return rb.score-ra.score;if(ra.gap!==rb.gap)return ra.gap-rb.gap;return rb.score-ra.score});
var sum={squads:ls.length,rewards:ls.filter(function(l){return rewardScore(l).has}).length,left:0,playing:0};ls.forEach(function(l){var t=toPlay(l);sum.left+=t.left;sum.playing+=t.playing});
var summary=ls.length?'<div class="gw-summary"><span><b>'+sum.squads+'</b> squads</span><span><b>'+sum.rewards+'</b> in a reward</span>'+(sum.playing?'<span class="is-live"><b>'+sum.playing+'</b> playing now</span>':'')+'<span><b>'+sum.left+'</b> still to play</span></div>':'';
A.innerHTML='<div class="top"><h1>'+esc(slug)+'</h1><div class="gw-view-controls">'+nav+'<a class="gw-leaderboards-link" href="/gallery/'+encodeURIComponent(slug)+'" data-go="/gallery/'+encodeURIComponent(slug)+'">Gallery</a><a class="gw-leaderboards-link" href="'+boardPath+'" data-go="'+boardPath+'">Leaderboards</a></div></div>'+summary+(ls.map(function(l,li){var rankings=l.so5Rankings||[],r=rankings.find(function(x){return x.ranking!=null&&(x.liveProjectedRanking!=null||x.liveBestRanking!=null||x.liveWorstRanking!=null)})||rankings.find(function(x){return x.ranking!=null})||rankings[0]||{},lb=l.so5Leaderboard||{},ins=lb.seasonality==='IN_SEASON';var rwPath='/rewards?league='+encodeURIComponent((lb.so5League||{}).displayName||lb.displayName||'')+'&rarity='+encodeURIComponent(String(lb.mainRarityType||'limited').toLowerCase());var tp=toPlay(l),pinned=!!pins[lineupKey(l)],tag='<a class="gw-rewards-link" href="'+rwPath+'" data-go="'+rwPath+'">Rewards</a><span class="gw-left'+(tp.left||tp.playing?'':' is-done')+'">'+(tp.playing?tp.playing+' playing · ':'')+(tp.left?tp.left+' to play':tp.playing?'':'All played')+'</span><button type="button" class="gw-pin" data-pin="'+esc(lineupKey(l))+'" aria-pressed="'+pinned+'" title="'+(pinned?'Unpin squad':'Pin squad to the top')+'"><svg viewBox="0 0 24 24" fill="'+(pinned?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></button>';return '<section class="panel gw-lineup'+(pinned?' is-pinned':'')+'" data-tp="'+esc(tag)+'"><div class="ph">'+img((lb.so5LeaderboardGroup||{}).iconUrl||lb.divisionIconUrl,'gw-competition-icon')+'<div class="gw-mode" role="group" aria-label="'+esc(gwTitle(lb.displayName||l.name||'Lineup'))+'">'+(lb.isArena&&lb.so5LineupsCount<=20?'<span class="tag gw-room">Room'+(lb.so5League?.displayName?' · '+esc(lb.so5League.displayName):'')+(lb.so5LineupsCount?' · '+esc(lb.so5LineupsCount)+' managers':'')+'</span>':'')+(l.missed?'<span class="tag gw-missed" title="Sorare marks this team as missed this Gameweek">Missed · '+esc(l.name||'Team')+'</span>':'')+(lb.seasonality?'<span class="tag">'+(ins?leaf+' ':'')+(ins?'In-Season':'Classic')+'</span>':'')+(lb.mainRarityType?'<span class="tag gw-rarity">'+scarcityCard(String(lb.mainRarityType).toLowerCase())+esc(gwRarity(lb.mainRarityType))+'</span>':'')+'</div><div class="gw-results"><div class="r"><b>'+(r.score!=null?f(r.score)+' <span class="gw-unit">pts</span>':'—')+'</b><small>'+(r.ranking?'#'+r.ranking.toLocaleString('en-GB'):'')+'</small></div></div></div><div class="sq">'+l.so5Appearances.map(function(p,pi){var gm=p.firstGame,bn=p.substitutionState==='ON_BENCH',pl=p.scoreStatus!=='DID_NOT_PLAY'&&p.scoreStatus!=='NO_GAME'&&p.scoreComBonus!=null,stt=p.substitutionState==='SUBBED_IN'?gwCardMark('sub-in'):p.substitutionState==='SUBBED_OUT'?gwCardMark('sub-out'):'';
return '<div class="sc2'+(bn?' bn':'')+'"><div class="cw" title="'+esc(p.anyPlayer.displayName)+'" data-go="/players/'+esc(p.anyPlayer.slug)+'">'+img(p.pictureUrl,'gw-card-image')+(p.captain?gwCardMark('captain'):'')+(isIS(p)?'<span class="tg is">'+leaf+'</span>':'')+'<span class="gw-player-name">'+esc(p.anyPlayer.displayName)+'</span><div class="card-events gw-card-events">'+gwMatchSub(gm,p.anyPlayer.slug)+actionIcons((p.playerGameScore||{}).detailedScore,p.position)+'</div></div><div class="lineup-score">'+stt+(pl&&p.scoreSemBonus!=null&&p.scoreSemBonus>0?'<span class="lineup-mult">'+f(p.scoreSemBonus)+' × '+(p.scoreComBonus/p.scoreSemBonus).toFixed(3)+'</span>':'')+'<button class="sp '+(pl?sc(p.scoreComBonus):'sx')+'" data-ap="'+li+'-'+pi+'">'+(pl?f(p.scoreComBonus):p.scoreStatus==='NO_GAME'?'No game':'DNP')+'</button></div>'+(gm?'<div class="gm" data-go="/games/'+esc(String(gm.id).replace('Game:',''))+'">'+badge(gm.homeTeam)+'<b>'+(gm.homeScore==null?'–':gm.homeScore)+'–'+(gm.awayScore==null?'–':gm.awayScore)+'</b>'+badge(gm.awayTeam)+(isMatchLive(gm)?'<span class="match-live-dot" title="Live" aria-label="Live"></span>':'')+'</div>':'<div class="gm z">No game</div>')+'</div>'}).join('')+'</div>'+gwStats(r,F.state,rankings.find(function(x){return x.ranking===r.ranking&&(x.liveProjectedRanking!=null||x.liveBestRanking!=null||x.liveWorstRanking!=null)})||r,lb.mainRarityType,d.tierRatings)+'</section>'}).join('')||'<p>No lineups this gameweek.</p>');
A.querySelectorAll('.gw-lineup[data-tp]').forEach(function(sec){var ph=sec.querySelector('.ph')||sec.firstElementChild;if(ph)ph.insertAdjacentHTML('beforeend','<span class="gw-meta">'+sec.dataset.tp+'</span>');sec.removeAttribute('data-tp')});
A.addEventListener('click',function(e){var b=e.target.closest('[data-pin]');if(!b)return;e.stopPropagation();if(pins[b.dataset.pin])delete pins[b.dataset.pin];else pins[b.dataset.pin]=1;try{localStorage.setItem(pinKey,JSON.stringify(pins))}catch(x){}manager(slug)},true);
var picker=A.querySelector('.gw-picker');picker.onkeydown=function(e){if(e.key==='Escape'&&picker.open){picker.open=false;picker.querySelector('summary').focus()}};picker.onfocusout=function(e){if(!picker.contains(e.relatedTarget))picker.open=false};A.onclick=function(e){var b=e.target.closest('[data-ap]');if(!b)return;var q=b.dataset.ap.split('-'),p=ls[+q[0]].so5Appearances[+q[1]],gm=p.firstGame;scoreDialog({name:p.anyPlayer.displayName,sub:gm?(gm.homeTeam||{}).name+' '+gm.homeScore+'–'+gm.awayScore+' '+(gm.awayTeam||{}).name:'',score:p.scoreSemBonus,bonus:p.scoreComBonus-p.scoreSemBonus,status:p.scoreStatus,detailed:(p.playerGameScore||{}).detailedScore})}}).catch(function(e){if(location.href!==page)return;A.innerHTML='<div class="top"><h1>'+esc(slug)+'</h1></div><div class="err">Could not load lineups: '+esc(e.message)+'</div>'})}
function badge(t){
  t=t||{};return '<span class="bd match-crest" title="'+esc(t.name||'')+'">'+crestImg([...(t.crestSources||[t.pictureUrl,t.crest,t.logo])],t.name,'')+'</span>'
}
function fixtureTeam(t,fallback){var name=t.name||fallback;return '<span class="fixture-name" title="'+esc(name)+'">'+esc(t.shortName||name)+'</span>'}
var POS={goalkeeper:12,defender:36,midfielder:62,forward:86};
function mini(pos){var d=pos.map(function(x){var k=POS[String(x).toLowerCase()];return k?'<circle cx="'+k+'" cy="40" r="6" fill="#fbbf24"/>':''}).join('');return '<svg viewBox="0 0 100 80" class="mini"><rect x="1" y="1" width="98" height="78" rx="4" fill="#1f8f5b" stroke="#ffffff88"/><path d="M50 1v78M1 22h16v36H1M99 22H83v36h16" fill="none" stroke="#ffffff88"/><circle cx="50" cy="40" r="10" fill="none" stroke="#ffffff88"/>'+d+'</svg>'}
var statArtPaths={"goals":"<path d=\"M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 6 5 4-2 5h-6l-2-5zM16 5v6m10 2-5 2m1 10-3-5m-9 5 3-5m-7-7 5 2\"/>","assists":"<path d=\"m5 20 4-8 5 2 1 4 7 2c3 1 4 3 3 5H5zM5 25v2m7-2v2m8-2v2\"/>","shots":"<path d=\"M4 25V8h19v17M4 8l5 4h19v13H4m19-17 5 4M9 12v13m7-13v13M9 18h19\"/>","ontarget":"<path d=\"M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z\"/>","tackles":"<path d=\"m5 8 7 6 4 7h9l3 4H14l-6-7-5-3m1 12h6\"/>","interceptions":"<path d=\"m4 7 8 7 3 6 6 2v4h-8l-5-7-5-4m22-1a3 3 0 1 0 0 6 3 3 0 0 0 0-6z\"/>","clearances":"<path d=\"M7 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm21 6-7 8-7 2-4-3-3 2 5 6 11-2 6-7M3 15l4-2\"/>","passes":"<path d=\"M9 17a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm-3 3 3 2 3-2m-3 2v5M15 16l11-10m-8 0h8v8\"/>","clean":"<path d=\"M16 4 26 8v7c0 6-4 10-10 13C10 25 6 21 6 15V8zM11 16l3 3 7-8\"/>","gloves":"<path d=\"M8 18v-6a2 2 0 0 1 4 0v3-7a2 2 0 0 1 4 0v6-9a2 2 0 0 1 4 0v9-6a2 2 0 0 1 4 0v9l2-3a2 2 0 0 1 3 2l-4 8v4H12v-4z\"/>","minutes":"<path d=\"M16 8a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM13 3h6m-3 0v5m7 2 3-3m-10 6v6l4 2\"/>"};function statArtwork(key,color){var shared=key==='clearances',shapes=shared?IC.clearance:statArtPaths[key]||statArtPaths.ontarget;return '<span class="stat-art" style="color:'+color+'"><svg viewBox="'+(shared?'0 0 24 24':'0 0 32 32')+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+shapes+'</svg></span>'}
function player(slug){var A=$('#app');A.innerHTML=loader('Loading player');api('/api/player?slug='+encodeURIComponent(slug)).then(function(d){var p=d.anyPlayer,G=(p.anyGameStats||[]).filter(Boolean),P=G.filter(played),S=P.map(function(g){return g.playerGameScore.score}),c=p.country||{},cc=(c.code||'').toLowerCase(),club=p.activeClub||{},national=p.activeNationalTeam||{},upcoming=(club.upcomingAnyGames||[]).filter(function(g){return g&&g.date&&new Date(g.date)>=new Date()});if(p.nextGame&&p.nextGame.date&&new Date(p.nextGame.date)>=new Date()&&!upcoming.some(function(g){return g.id===p.nextGame.id}))upcoming.push(p.nextGame);if(p.nextMatchGrade?.game&&!upcoming.some(function(g){return matchPath(g)===matchPath(p.nextMatchGrade.game)}))upcoming.push(p.nextMatchGrade.game);upcoming.sort(function(a,b){return new Date(a.date)-new Date(b.date)});
var L=function(n){var value=p.performance?.["l"+n]?.averageValueTotal;return Number.isFinite(value)?value:null};
var tile=function(l,n){var v=L(n),playedRate=p.performance?.['l'+n]?.percentageOfGamesPlayed,percent=Number.isFinite(playedRate)?Math.round(playedRate*100):null;return '<div class="tile '+sc(v)+'"><strong>'+(v==null?'—':Math.round(v))+'</strong><small>'+l+'</small>'+(percent==null?'':'<span class="tile-appearances" title="'+percent+'% of games played over the last '+n+'">'+percent+'%</span>')+'</div>'};
var tot=function(k){return sum(P.map(function(g){return st(g,k)}))};
var per=function(k){return P.length?f(tot(k)/P.length):'—'};
var pos=[].concat(p.positions&&p.positions.length?p.positions:p.position||[]).filter(Boolean);
var mn=avg(P.slice(0,10).map(function(g){return st(g,'mins_played')})),role=mn==null?null:mn>=60?['Starter','#34d399']:mn>=25?['Rotation','#fbbf24']:['Bench','#94a3b8'];
var season=p.seasonStats||{},seasonGames=(season.games||[]).filter(played),seasonTotal=function(k){return sum(seasonGames.map(function(g){return st(g,k)}))},seasonPer=function(k){return seasonGames.length?f(seasonTotal(k)/seasonGames.length):"—"};var rawStats=seasonGames;function rawMean(field){var v=rawStats.map(function(g){return g[field]}).filter(function(x){return typeof x==='number'&&Number.isFinite(x)});return v.length?f(v.reduce(function(a,b){return a+b},0)/v.length):'—'}var chips=[['goal','#34d399',seasonGames.length?f(seasonTotal('goals')):'—','Goals'],['assist','#fbbf24',seasonGames.length?f(seasonTotal('goal_assist')):'—','Assists'],['target','#f87171',rawMean('totalScoringAtt'),'Shots / game'],['target','#60a5fa',seasonPer('ontarget_scoring_att'),'On target / game'],['duel','#2dd4bf',rawMean('totalTackle'),'Tackles / game'],['bolt','#fb923c',seasonPer('interception_won'),'Interceptions / game'],['shield','#8ac6ff',seasonPer('effective_clearance'),'Clearances / game'],['pass','#a78bfa',seasonPer('accurate_pass'),'Accurate passes / game'],['shield','#38bdf8',seasonGames.length?f(seasonGames.filter(function(g){return st(g,'clean_sheet_60')>0}).length):'—','Clean sheets'],['clock','#60a5fa',seasonPer('mins_played'),'Minutes / game']];
A.innerHTML='<div class="player-page"><div class="player-layout"><aside class="player-side"><div class="hero"><div class="hv">'+img(p.squaredPictureUrl,'')+'</div><div class="hi"><h1>'+esc(p.displayName)+'</h1><div class="meta">'+(national.slug?'<a class="chip team-link" href="/teams/'+esc(national.slug)+'" data-go="/teams/'+esc(national.slug)+'">'+img(national.pictureUrl,'')+esc(national.name)+'</a>':c.name||cc?'<span class="chip">'+(cc?'<img src="https://flagcdn.com/w40/'+esc(cc)+'.png" alt="">':'')+esc(c.name||cc.toUpperCase())+'</span>':'')+(club.name?(club.slug?'<a class="chip team-link" href="/teams/'+esc(club.slug)+'" data-go="/teams/'+esc(club.slug)+'">'+crestImg(club.pictureUrl,club.name)+esc(club.name)+'</a>':'<span class="chip">'+crestImg(club.pictureUrl,club.name)+esc(club.name)+'</span>'):'')+(p.birthDate?'<span class="chip">Born '+esc(new Date(p.birthDate).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}))+(p.age!=null?' ('+esc(p.age)+')':'')+'</span>':p.age!=null?'<span class="chip">'+esc(p.age)+' yrs</span>':'')+'</div>'+
('<div class="role">'+tierBadge(p.gameplayTier,p.gameplayTierStars)+pos.map(function(v){return '<span class="position-chip">'+esc(v)+'</span>'}).join('')+(role?'<span class="rl" title="Based on average recent minutes">'+role[0]+'</span>':'')+'</div>')+
'<div class="tiles">'+tile('L5',5)+tile('L15',15)+tile('L40',40)+'</div></div></div>'+
'</aside><div class="player-main">'+
'<section class="panel ch"><div class="ph" style="padding:0 0 14px;border:0"><div class="performance-title"><b>Performance</b><div id="performanceTotals" aria-label="Cumulative match statistics"></div></div><div class="form-controls"><select id="formCount" aria-label="Number of games"><option value="all">All games</option><option value="15">Last 15 games</option><option value="40">Last 40 games</option><option value="80">Last 80 games</option><option value="120">Last 120 games</option></select><select id="formVenue" aria-label="Match venue"><option value="all">All venues</option><option value="home">At home</option><option value="away">Away</option></select><select id="m" aria-label="Form metric"><option value="score">Sorare score</option><option value="mins_played">Minutes</option><option value="ontarget_scoring_att">Shots on target</option><option value="accurate_pass">Accurate passes</option><option value="interception_won">Interceptions</option><option value="won_tackle">Tackles won</option><option value="duel_won">Duels won</option></select></div></div><div class="form-chart-v2" id="chart" tabindex="0" aria-label="Performance chart. Drag sideways or use arrow keys to browse matches."></div><div class="foot"><span>Older games ←</span><span id="olderFormStatus" role="status"></span><span>Upcoming →</span></div></section>'+
'<div class="player-lower"><section class="panel ch price-panel"><div class="ph" style="padding:0 0 14px;border:0"><b>Price history</b><small>'+marketCurrency()+' · recorded prices</small><div class="market-controls"><select id="pricePeriod" aria-label="Price history period"><option value="1">1 month</option><option value="3" selected>3 months</option><option value="6">6 months</option><option value="12">1 year</option></select><select id="priceSeason" aria-label="Price season"><option value="all">All seasons</option><option value="in">In-season</option><option value="classic">Classic</option></select>'+priceRarityButtons()+'</div></div><p id="playerFloor" class="hint" aria-live="polite"></p><div class="price-chart" id="priceChart">Loading…</div></section>'+
'<section class="panel player-stat-panel"><div class="ph"><b>Statistics</b><small>'+(season.label?esc(season.label)+' · Club':'Current season')+'</small></div><div class="stats">'+chips.map(function(x){return '<div class="stat" title="Based on available games from Sorare">'+statArtwork(({'Goals':'goals','Assists':'assists','Shots / game':'shots','On target / game':'ontarget','Tackles / game':'tackles','Interceptions / game':'interceptions','Clearances / game':'clearances','Accurate passes / game':'passes','Clean sheets':pos.some(function(v){return /goalkeeper|^gk$/i.test(v)})?'gloves':'clean','Minutes / game':'minutes'})[x[3]],x[1])+'<div><small>'+x[3]+'</small><b>'+x[2]+'</b></div></div>'}).join('')+'</div></section></div>'+
'<section class="panel matches-panel"><div class="ph"><b>All matches</b><small>'+G.length+' past · '+upcoming.length+' upcoming</small></div><div class="sc"><table><tr><th>Date</th><th>Match</th><th>Min</th><th title="Goals" aria-label="Goals">'+statArtwork('goals','#9db9db')+'</th><th title="Assists" aria-label="Assists">'+statArtwork('assists','#9db9db')+'</th><th title="Shots on target" aria-label="Shots on target">'+statArtwork('ontarget','#9db9db')+'</th><th>Score</th></tr>'+G.map(function(g,i){var s=g.playerGameScore||{},gm=g.anyGame||{},pl=played(g),gid=(gm.id||'').replace('Game:','');return '<tr><td>'+dt(g)+'</td><td><div class="mc"'+(gid?' data-match-i="'+i+'"':'')+'>'+badge(gm.homeTeam)+'<b>'+(gm.homeScore==null?'–':gm.homeScore)+' – '+(gm.awayScore==null?'–':gm.awayScore)+'</b>'+badge(gm.awayTeam)+'</div></td><td>'+(pl?f(st(g,'mins_played')):'—')+'</td><td>'+(pl?f(st(g,'goals')):'—')+'</td><td>'+(pl?f(st(g,'goal_assist')):'—')+'</td><td>'+(pl?f(st(g,'ontarget_scoring_att')):'—')+'</td><td><span class="sp '+(pl?sc(s.score):'sx')+'" data-i="'+i+'" style="cursor:pointer">'+(s.scoreStatus==='DID_NOT_PLAY'?'DNP':s.score==null?'—':f(s.score))+'</span></td></tr>'}).join('')+upcoming.map(function(g){return '<tr class="future-row" data-go="'+matchPath(g)+'"><td>'+esc(new Date(g.date).toLocaleDateString('en-GB',{day:'2-digit',month:'short'}))+'</td><td><div class="mc">'+badge(g.homeTeam)+'<b>vs</b>'+badge(g.awayTeam)+'</div></td><td colspan="5"><span class="future-time">'+esc(new Date(g.date).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))+' · Upcoming</span></td></tr>'}).join('')+'</table></div></section></div></div></div>';
var hero=A.querySelector('.hero'),statsPanel=A.querySelector('.player-stat-panel'),lower=A.querySelector('.player-lower');if(hero&&statsPanel){hero.appendChild(statsPanel);if(lower)lower.classList.add('single-price')}var compact=document.createElement('div');compact.className='player-compact';compact.setAttribute('aria-hidden','true');compact.innerHTML='<div class="compact-person">'+img(p.squaredPictureUrl,'compact-photo')+'<span><b>'+esc(p.displayName)+'</b><small>'+esc(pos.join(' · ')||'Player')+'</small></span></div><span class="compact-club">'+(club.name?crestImg(club.pictureUrl,club.name):'')+esc(club.name||'—')+'</span><span class="compact-next">'+(upcoming.length?esc((upcoming[0].homeTeam||{}).name||'Home')+' vs '+esc((upcoming[0].awayTeam||{}).name||'Away'):'No upcoming game')+'</span><span class="compact-stats">'+statArtwork('goals','#b8d9f9')+(P.length?f(tot('goals')):'—')+statArtwork('assists','#b8d9f9')+(P.length?f(tot('goal_assist')):'—')+statArtwork('clean','#b8d9f9')+(P.length?f(P.filter(function(g){return st(g,'clean_sheet_60')>0}).length):'—')+'</span><div class="compact-averages">'+['L5','L15','L40'].map(function(label,i){var v=L([5,15,40][i]);return '<span><small>'+label+'</small><b class="compact-score '+sc(v)+'">'+(v==null?'—':f(v))+'</b></span>'}).join('')+'</div>';A.prepend(compact);(function watchCompact(){var ticking=false;function update(){ticking=false;if(!compact.isConnected){window.removeEventListener('scroll',onScroll);return}var hdr=document.querySelector('header'),show=hero.getBoundingClientRect().bottom<(hdr?hdr.getBoundingClientRect().bottom:72);compact.classList.toggle('visible',show);compact.setAttribute('aria-hidden',show?'false':'true')}function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}window.addEventListener('scroll',onScroll,{passive:true});update()})();var historyCursor="",historySeen=new Set(G.map(function(g){return matchPath(g.anyGame||{})}));function offVenue(home,away,team){var venue=$("#formVenue").value;return venue!=="all"&&!(venue==="home"?home:away).some(function(slug){return slug&&team.includes(slug)});}function draw(m,anchor){var historicalTeams=historicalMatchTeams(G),values=G.map(function(g){if(!played(g))return null;if(m==='score')return (g.playerGameScore||{}).score;var stat=((g.playerGameScore||{}).detailedScore||[]).find(function(z){return z.stat===m});return stat?stat.statValue:null}),max=m==='score'?100:Math.max(1,Math.max.apply(null,values.map(function(x){return x||0}))),colors={"s0":"#f53e38","s1":"#ff921f","s2":"#f8d338","s3":"#a9d632","s4":"#39d9b2","s5":"#13a754","sx":"#536b87"};$('#chart').innerHTML=G.map(function(g,i){return {g:g,i:i}}).sort(function(a,b){var x=Date.parse((a.g.anyGame||{}).date),y=Date.parse((b.g.anyGame||{}).date);return Number.isFinite(x)&&Number.isFinite(y)?x-y:b.i-a.i}).slice($('#formCount').value==='all'?0:-Number($('#formCount').value)).map(function(o,index,rows){var x=values[o.i],gm=o.g.anyGame||{},team=historicalTeams[o.i],home=gm.homeTeam||{},away=gm.awayTeam||{},op=team&&team===home.slug?away:team&&team===away.slug?home:null,d=(o.g.playerGameScore||{}).detailedScore||[],event=actionIcons(d,pos.length===1?pos[0]:'',true) ,color=x==null?'sx':m==='score'?sc(x):'s3',status=x==null?((o.g.playerGameScore||{}).scoreStatus==='DID_NOT_PLAY'?'DNP':'—'):Math.round(x),height=x==null?0:Math.max(2,Math.min(100,x/max*100)),hs=gm.homeScore,as=gm.awayScore,known=hs!=null&&as!=null&&(team===home.slug||team===away.slug),outcome=known?(hs===as?'D':(team===home.slug?hs>as:as>hs)?'W':'L'):'',result=hs!=null&&as!=null?hs+'–'+as:'—';var date=new Date(gm.date),previous=new Date(rows[index-1]?.g.anyGame?.date),month=Number.isFinite(+date)&&(date.getMonth()!==previous.getMonth()||date.getFullYear()!==previous.getFullYear())?date.toLocaleDateString('en-GB',{month:'short',year:'2-digit'}):'';return '<button class="form-item'+(month?' form-month-start':'')+(offVenue([home.slug],[away.slug],[team])?' form-muted':'')+'" data-month="'+esc(month)+'" data-i="'+o.i+'" aria-label="'+esc((op?op.name:opp(o.g))+' · '+dt(o.g)+' · '+status)+'"><span class="form-plot"><span class="form-column" style="height:'+height+'%;--stack-size:'+(event.match(/class="event-icon /g)||[]).length+';--form-color:'+colors[color]+'"><span class="form-label '+color+'">'+status+'</span><span class="bar-events form-actions">'+event+'</span></span></span><span class="form-opponent"><span class="form-sub-slot">'+performanceSubBadge(o.g,slug)+'</span>'+(op?badge(op):home.name&&away.name?'<span class="form-unknown-teams">'+badge(home)+badge(away)+'</span>':'<span class="bd ab">—</span>')+'</span><span class="form-result">'+result+'</span><span class="form-outcome '+(outcome?'outcome-'+outcome:'')+'">'+(outcome||'—')+'</span><span class="form-date">'+dt(o.g)+'</span></button>'}).join('')+upcoming.slice(0,4).map(function(g){var names=((g.homeTeam||{}).name||'Home')+' vs '+((g.awayTeam||{}).name||'Away'),date=new Date(g.date);return '<a class="form-item future-item'+(offVenue([(g.homeTeam||{}).slug],[(g.awayTeam||{}).slug],[club.slug,national.slug])?' form-muted':'')+'" href="'+matchPath(g)+'" data-go="'+matchPath(g)+'" title="'+esc(names)+'"><span class="form-plot"><span class="future-placeholder">'+(p.nextMatchGrade&&matchPath(g)===matchPath(p.nextMatchGrade.game)?'<b class="next-match-grade grade-'+esc(p.nextMatchGrade.grade)+'" aria-label="Sorare grade '+esc(p.nextMatchGrade.grade)+'">'+esc(p.nextMatchGrade.grade)+'</b>':"UPCOMING")+'</span></span><span class="bar-events form-actions"></span><span class="future-teams">'+badge(g.homeTeam)+badge(g.awayTeam)+'</span><span class="form-result">vs</span><span class="future-kickoff">'+esc(date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))+'</span><span class="form-date">'+esc(date.toLocaleDateString('en-GB',{day:'2-digit',month:'short'}))+'</span></a>'}).join('');var ch=$('#chart');var item=anchor&&ch.querySelector('[data-i="'+anchor.index+'"]');ch.scrollLeft=item?ch.scrollLeft+item.getBoundingClientRect().left-ch.getBoundingClientRect().left-anchor.offset:ch.scrollWidth;lastChartScroll=ch.scrollLeft;updatePerformanceTotals()} 
var historyBusy=false,historyDone=false,chart=$('#chart');
async function loadOlder(fillViewport){
  var status=$('#olderFormStatus');if(historyBusy||historyDone||!chart.isConnected||$('#formCount').value!=='all')return;historyBusy=true;status.textContent='Loading older games…';
  try{
    var found=[],more=true;
    for(var page=0;page<4&&more&&!found.length;page++){
      var data=await api('/api/player-history?slug='+encodeURIComponent(slug)+(historyCursor?'&after='+encodeURIComponent(historyCursor):''));
      if(!chart.isConnected)return;
      historyCursor=data.next||'';more=Boolean(historyCursor);
      var oldest=Math.min.apply(null,G.map(function(g){return Date.parse(g.anyGame?.date)}).filter(Number.isFinite));
      found=data.games.filter(function(g){var key=matchPath(g.anyGame);if(historySeen.has(key)||Date.parse(g.anyGame.date)>=oldest)return false;historySeen.add(key);return true});
    }
    if(found.length){G.push.apply(G,found);if($('#formCount').value==='all'){var bounds=chart.getBoundingClientRect(),visible=Array.from(chart.querySelectorAll('[data-i]')).find(function(item){var rect=item.getBoundingClientRect();return rect.right>bounds.left&&rect.left<bounds.right});var anchor=visible?{index:Number(visible.dataset.i),offset:visible.getBoundingClientRect().left-bounds.left}:null;draw($('#m').value,fillViewport&&chart.scrollWidth<=chart.clientWidth+1?null:anchor);}}
    status.textContent=found.length?found.length+' older games loaded.':more?'Continue to load earlier games.':'No more games available.';
    historyDone=!more;
  }catch(e){if(chart.isConnected)status.textContent='Could not load older games.'}
  finally{historyBusy=false}
}
var oldestSeen=Infinity;
var performanceEvents=["goals","goal_assist","last_man_tackle","clearance_off_line","clean_sheet_60","assist_penalty_won","penalty_save","penalty_conceded","red_card","own_goals"];
function updatePerformanceTotals(){
  var box=$("#performanceTotals");if(!box||!chart.isConnected)return;
  var bounds=chart.getBoundingClientRect(),items=Array.from(chart.querySelectorAll("[data-i]"));
  var visible=items.find(function(el){var rect=el.getBoundingClientRect();return rect.right>bounds.left&&rect.left<bounds.right});
  var date=visible?Date.parse(G[Number(visible.dataset.i)]?.anyGame?.date):NaN;
  if(Number.isFinite(date))oldestSeen=Math.min(oldestSeen,date);
  var totals=Object.create(null);
  items.forEach(function(el){var g=G[Number(el.dataset.i)];if(!g||!played(g)||Date.parse(g.anyGame?.date)<oldestSeen)return;
    (g.playerGameScore.detailedScore||[]).forEach(function(e){if(performanceEvents.includes(e.stat)&&Number.isFinite(e.statValue)&&e.statValue>0)totals[e.stat]=(totals[e.stat]||0)+e.statValue});
  });
  var markup=performanceEvents.map(function(k){var n=totals[k]||0;return '<span class="performance-total" title="'+esc(eventMap[k][1])+'"><span aria-hidden="true">'+eventIcon(k,1)+'</span><span aria-label="'+esc(eventMap[k][1]+" "+n)+'">'+esc(f(n))+'</span></span>'}).join("");
  if(box.innerHTML!==markup)box.innerHTML=markup;
}
var lastChartScroll=0;
chart.addEventListener('scroll',function(){var current=chart.scrollLeft;if(current<lastChartScroll&&current<=96)loadOlder();lastChartScroll=current;updatePerformanceTotals()},{passive:true});
chart.addEventListener('wheel',function(e){if(chart.scrollLeft<=96&&(e.deltaX<0||e.shiftKey&&e.deltaY<0))loadOlder()},{passive:true});
var touchStart=null;
chart.addEventListener('touchstart',function(e){touchStart=e.touches[0]?.clientX??null},{passive:true});
chart.addEventListener('touchend',function(e){if(touchStart!==null&&e.changedTouches[0]?.clientX-touchStart>35&&chart.scrollLeft<=96)loadOlder();touchStart=null},{passive:true});
draw('score');
(async function fillPerformance(){
  for(var batch=0;batch<4&&chart.isConnected&&!historyDone&&chart.scrollWidth<=chart.clientWidth+1;batch++){
    if($('#formCount').value!=='all'||historyBusy||!chart.clientWidth)break;
    var count=G.length,cursor=historyCursor;
    await loadOlder(true);
    if(count===G.length&&cursor===historyCursor)break;
  }
})();
(function enableMatchTips(){var chart=$('#chart');function show(el,x,y){var g=G[+el.dataset.i],gm=g&&g.anyGame||{},score=g&&g.playerGameScore||{},h=gm.homeTeam||{},a=gm.awayTeam||{},result=(gm.homeScore==null?'–':gm.homeScore)+' – '+(gm.awayScore==null?'–':gm.awayScore),events=actionIcons(score.detailedScore,pos.length===1?pos[0]:'');chartTip('<strong>'+(score.score==null?'DNP':f(score.score)+' pts')+'</strong><span class="tip-match">'+badge(h)+'<span>'+esc(h.name||'Home')+' '+esc(result)+' '+esc(a.name||'Away')+'</span>'+badge(a)+'</span><small>'+esc(dt(g))+'</small>'+(events?'<span class="tip-actions">'+events+'</span>':''),x,y)}chart.addEventListener('pointerover',function(e){var bar=e.target.closest('.form-column'),el=bar&&bar.closest('.form-item');if(el&&!chart.classList.contains('dragging'))show(el,e.clientX,e.clientY)});chart.addEventListener('pointermove',function(e){var bar=e.target.closest('.form-column'),el=bar&&bar.closest('.form-item');if(el&&!chart.classList.contains('dragging'))show(el,e.clientX,e.clientY);else hideChartTip()});chart.addEventListener('pointerleave',hideChartTip);chart.addEventListener('focusin',function(e){var el=e.target.closest('.form-item');if(el&&e.target.matches(':focus-visible')){var r=el.getBoundingClientRect();show(el,r.left+r.width/2,r.top)}});chart.addEventListener('focusout',hideChartTip);chart.addEventListener('click',hideChartTip)})();(function enableChartDrag(){var chart=$('#chart'),startX=0,startScroll=0,pressed=false,moved=false,suppress=false;chart.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;pressed=true;moved=false;startX=e.clientX;startScroll=chart.scrollLeft});window.addEventListener('pointermove',function(e){if(!pressed||!document.body.contains(chart))return;var dx=e.clientX-startX;if(moved||Math.abs(dx)>5){moved=true;chart.classList.add('dragging');chart.scrollLeft-=dx;startX=e.clientX;e.preventDefault()}});window.addEventListener('pointerup',function(){if(!pressed)return;pressed=false;chart.classList.remove('dragging');if(moved){if(chart.scrollLeft<=96&&chart.scrollLeft<=startScroll)loadOlder();suppress=true;setTimeout(function(){suppress=false},0)}});chart.addEventListener('click',function(e){if(suppress){e.preventDefault();e.stopImmediatePropagation()}},true)})();(function(){var q=new URLSearchParams(location.search),r=q.get('rarity'),se=q.get('season'),box=$('#priceRarity');if(r&&box&&box.querySelector('button[data-rarity="'+r+'"]')){box.dataset.rarity=r;box.querySelectorAll('button[data-rarity]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.rarity===r))})}if(se&&['in','classic'].includes(se)&&$('#priceSeason'))$('#priceSeason').value=se;loadPriceChart(slug,box?box.dataset.rarity:'limited');
var fl=$('#playerFloor');if(fl&&!$('#watchPrice')){fl.insertAdjacentHTML('afterend','<div class="watch-box"><button type="button" class="pill" id="watchPrice">Watch price</button><form id="watchForm" hidden><label>Target price (€)<input name="max" type="number" min="0.01" step="0.01" required></label><label>List<input name="list" list="watchNames" placeholder="My watchlist"></label><datalist id="watchNames">'+watchlists().map(function(l){return '<option value="'+esc(l.name)+'">'}).join('')+'</datalist><button class="pill" type="submit">Save</button><span class="hint" id="watchNote"></span></form></div>');
  $('#watchPrice').onclick=function(){var f=$('#watchForm');f.hidden=!f.hidden;if(!f.hidden)f.max.focus()};
  $('#watchForm').onsubmit=function(e){e.preventDefault();var r=$('#priceRarity').dataset.rarity,se=$('#priceSeason').value,nm=(document.querySelector('.player-page h1, .hi h1, h1')||{}).textContent||slug,max=Math.round(Number(this.max.value)*100);if(!(max>0))return;addToWatchlist({slug:slug,name:nm.trim(),rarity:r,season:se==='all'?'':se,max:max},this.list.value);$('#watchNote').innerHTML='Saved. <a href="/watchlists" data-go="/watchlists">See watchlists</a>'}}if(q.get('market')==='1')setTimeout(function(){var panel=$('#priceRarity')?.closest('section');if(panel)panel.scrollIntoView({block:'start',behavior:reducedMotion()?'auto':'smooth'})},400)})();$('#priceRarity').onclick=function(e){var b=e.target.closest('button[data-rarity]');if(!b||b.dataset.rarity===this.dataset.rarity)return;this.dataset.rarity=b.dataset.rarity;this.querySelectorAll('button').forEach(function(btn){btn.setAttribute('aria-pressed',String(btn===b))});loadPriceChart(slug,b.dataset.rarity)};$('#priceSeason').onchange=$('#pricePeriod').onchange=function(){loadPriceChart(slug,$('#priceRarity').dataset.rarity)};$('#m').onchange=function(){draw(this.value)};$('#formCount').onchange=function(){draw($('#m').value)};$('#formVenue').onchange=function(){var left=chart.scrollLeft;draw($('#m').value);chart.scrollLeft=left;updatePerformanceTotals()};A.onclick=function(e){var b=e.target.closest('[data-i],[data-match-i]');if(b){var g=G[+(b.dataset.i!=null?b.dataset.i:b.dataset.matchI)];if(g)matchDialog(g,p)}};}).catch(function(e){A.innerHTML='<div class="err">Could not load player: '+esc(e.message)+'</div>'})}
  function teamKey(name) {
    var key=searchFold(name).replace(/&/g," and ").replace(/[^a-z0-9 ]/g," ").replace(/\b(fc|afc|sc|cf|cd|ac|club|clube|futebol|de)\b/g,"").replace(/\s/g,"");
    return ({bosnia:"bosniaandherzegovina",bosniaherzegovina:"bosniaandherzegovina",turkey:"turkiye",czechrepublic:"czechia",republicofireland:"ireland",korearepublic:"southkorea",manutd:"manchesterunited",mancity:"manchestercity",tottenham:"tottenhamhotspur",slbenfica:"benfica",nacionalfunchal:"nacional",mineiro:"atleticomineiro",catleticomineiro:"atleticomineiro"})[key]||key;
  }
  function findStandingTeam(rows,team){
      if(!team)return;
      var exact=team.slug&&rows.filter(function(row){return row.team.slug===team.slug});
      if(exact?.length===1)return exact[0];
      var key=teamKey(team.name);
      var names=key&&rows.filter(function(row){return [row.team.name,row.team.shortName].some(function(name){return teamKey(name)===key})});
      if(names?.length===1)return names[0];
    }
function sameStandingCompetition(game,competition,keyForCompetition){
  return [game.competition?.displayName,game.competition?.slug].some(function(name){return Boolean(name)&&keyForCompetition(name)===competition});
}
function projectStandings(groups, games, competition, keyForCompetition) {
  var live=games.filter(function(game){
    return isMatchLive(game)&&sameStandingCompetition(game,competition,keyForCompetition)&&
      Number.isInteger(game.homeScore)&&Number.isInteger(game.awayScore)&&game.homeScore>=0&&game.awayScore>=0;
  });
  var projected=false;
  var tables=groups.map(function(group){
    var rows=group.table, updated=new Map();
    var matches=live.map(function(game){return {game:game,home:findStandingTeam(rows,game.homeTeam),away:findStandingTeam(rows,game.awayTeam)}})
      .filter(function(match){return match.home&&match.away&&match.home!==match.away});
    var appearances=new Map();
    matches.forEach(function(match){
      [match.home,match.away].forEach(function(row){appearances.set(row,(appearances.get(row)||0)+1)});
    });
    function apply(row,gf,ga){
      var next={...row,liveMatch:true};
      var changes={playedGames:1,won:Number(gf>ga),draw:Number(gf===ga),lost:Number(gf<ga),goalsFor:gf,goalsAgainst:ga,goalDifference:gf-ga,points:gf>ga?3:gf===ga?1:0};
      Object.keys(changes).forEach(function(key){
        if(row[key]!=null&&row[key]!==""&&Number.isFinite(Number(row[key])))next[key]=Number(row[key])+changes[key];
      });
      updated.set(row,next);
    }
    matches.forEach(function(match){
      if(appearances.get(match.home)!==1||appearances.get(match.away)!==1)return;
      if([match.home,match.away].some(function(row){return row.points==null||row.points===""||!Number.isFinite(Number(row.points))}))return;
      apply(match.home,match.game.homeScore,match.game.awayScore);
      apply(match.away,match.game.awayScore,match.game.homeScore);
    });
    if(!updated.size)return group;
    projected=true;
    var positions=rows.map(function(row){return Number(row.position)}).sort(function(a,b){return a-b});
    var table=rows.map(function(row){return updated.get(row)||row}).sort(function(a,b){
      return Number(b.points)-Number(a.points)||
        (Number(b.goalDifference)-Number(a.goalDifference))|| (Number(b.goalsFor)-Number(a.goalsFor))||Number(a.position)-Number(b.position);
    }).map(function(row,i){
      return {...row,position:positions[i],movement:Number(row.position)-positions[i],movementSource:"live"};
    });
    return {...group,table:table};
  });
  return {groups:tables,live:projected};
}
function movementFromLastRound(group){
  var rows=group.table.slice().sort(function(a,b){return a.position-b.position});
  var played=rows.map(function(row){return row.playedGames==null||row.playedGames===""?NaN:Number(row.playedGames)});
  if(rows.length<2||played.some(function(total){return !Number.isInteger(total)||total<0}))return group;
  var mostPlayed=Math.max(...played), uneven=Math.min(...played)!==mostPlayed;
  if(!mostPlayed)return group;
  var previous=rows.map(function(row,i){
    var form=String(row.form||"").match(/[WDL]/g)||[];
    var points=Number(row.points), latest=form.at(-1);
    if(Number(row.position)!==i+1||row.points==null||row.points===""||!Number.isInteger(points))return null;
    if(played[i]!==mostPlayed)return {row:row,points:points};
    if(!latest||form.length>Math.min(played[i],5)||
      ["W","D","L"].some(function(result,j){
        var count=form.filter(function(x){return x===result}).length,total=Number(row[["won","draw","lost"][j]]);
        return !Number.isInteger(total)||count>total||(form.length===played[i]&&count!==total);
      }))return null;
    return {row:row,latest:latest,points:points-({W:3,D:1,L:0})[latest]};
  });
  if(previous.some(function(x){return !x})||
    previous.filter(function(x){return x.latest==="W"}).length!==previous.filter(function(x){return x.latest==="L"}).length||
    previous.filter(function(x){return x.latest==="D"}).length%2)return group;
  return {...group,table:previous.map(function(entry){
    var highest=1+previous.filter(function(other){return other.points>entry.points}).length;
    var lowest=previous.filter(function(other){return other.points>=entry.points}).length;
    var now=Number(entry.row.position);
    var movement=highest>now?highest-now:lowest<now?lowest-now:0;
    return {...entry.row,movement:movement,movementSource:uneven?"unevenRoundPoints":"lastRoundPoints"};
  })};
}
function estimateLastMatchMovement(groups,games,competition,keyForCompetition,asOf){
  if(!Number.isFinite(asOf))return groups.map(function(group){return group.table.some(function(row){return row.movementSource==="latestUpdate"})?group:movementFromLastRound(group)});
  var recent=games.filter(function(game){
    var kickoff=Date.parse(game.date), age=asOf-kickoff;
    return game.statusTyped==="played"&&age>=90*60000&&age<=36*3600000&&
      sameStandingCompetition(game,competition,keyForCompetition)&&
      Number.isInteger(game.homeScore)&&Number.isInteger(game.awayScore)&&game.homeScore>=0&&game.awayScore>=0;
  }).sort(function(a,b){return Date.parse(b.date)-Date.parse(a.date)});
  return groups.map(function(group){
    var rows=group.table.slice().sort(function(a,b){return a.position-b.position});
    if(rows.some(function(row){return row.movementSource==="latestUpdate"}))return group;
    var matches=recent.map(function(game){return {game:game,home:findStandingTeam(rows,game.homeTeam),away:findStandingTeam(rows,game.awayTeam)}})
      .filter(function(match){return match.home&&match.away&&match.home!==match.away});
    if(!matches.length)return movementFromLastRound({...group,table:rows});
    var latestKickoff=Date.parse(matches[0].game.date);
    var latest=matches.filter(function(match){return Date.parse(match.game.date)===latestKickoff});
    function reverse(row,gf,ga){
      var result=gf>ga?"W":gf===ga?"D":"L", total=row[{W:"won",D:"draw",L:"lost"}[result]];
      var points=gf>ga?3:gf===ga?1:0;
      if(String(row.form||"").match(/[WDL]/g)?.at(-1)!==result||Number(total)<1||total==null||
        Number(row.points)<points||Number(row.goalsFor)<gf||Number(row.goalsAgainst)<ga)return null;
      return {...row,points:Number(row.points)-points,goalDifference:Number(row.goalDifference)-gf+ga,goalsFor:Number(row.goalsFor)-gf};
    }
    if(rows.some(function(row,i){return Number(row.position)!==i+1||["points","goalsFor","goalsAgainst","goalDifference"].some(function(key){return row[key]==null||row[key]===""||!Number.isFinite(Number(row[key]))})}))return movementFromLastRound({...group,table:rows});
    var previous=new Map();
    for(var match of latest){
      var h=match.game.homeScore,a=match.game.awayScore;
      var home=reverse(match.home,h,a),away=reverse(match.away,a,h);
      if(!home||!away||previous.has(match.home)||previous.has(match.away))return movementFromLastRound({...group,table:rows});
      previous.set(match.home,home);
      previous.set(match.away,away);
    }
    var prior=rows.map(function(row){return previous.get(row)||row}).sort(function(a,b){
      return b.points-a.points||b.goalDifference-a.goalDifference||b.goalsFor-a.goalsFor||a.position-b.position;
    });
    var rankByPosition=new Map(prior.map(function(row,i){return [row.position,i+1]}));
    return {...group,table:rows.map(function(row){return {...row,movement:rankByPosition.get(row.position)-row.position,movementSource:"estimatedLastMatch"}})};
  });
}
${eligiblePlayerForm.toString()}
function centreDateRange(day,now){
  var start=new Date(now),end=new Date(now);
  start.setHours(0,0,0,0);end.setHours(0,0,0,0);
  start.setDate(start.getDate()+(day===7?0:day));
  end.setDate(end.getDate()+(day===-7?0:day===7?7:day+1));
  return {start:start,end:end};
}
function home(){
  var app=$("#app"),day=0,games=[],previousGames=null,previousRequest=null,previousExpiry=0,tableRequest=0,ready=false,activeTable=null,lastTableMarkup="";
  app.onclick=null;app.innerHTML='<div class="football-centre"><h1>Football centre</h1><section class="fc-feature" id="fcFeature" aria-live="polite"></section><div class="centre-grid"><section class="panel centre-matches"><div class="ph"><h2>Matches <small class="fresh" id="matchesFresh"></small></h2><div class="centre-tabs" aria-label="Match dates" role="group"><button data-day="-7" aria-pressed="false">Last 7 days</button><button data-day="-1" aria-pressed="false">Yesterday</button><button data-day="0" aria-pressed="true">Today</button><button data-day="1" aria-pressed="false">Tomorrow</button><button data-day="7" aria-pressed="false">Next 7 days</button></div><div class="centre-scope" role="group" aria-label="Which matches"><button type="button" data-scope="all" aria-pressed="true">All matches</button><button type="button" data-scope="following" aria-pressed="false">Following</button></div></div><div id="centreGames" class="centre-scroll" tabindex="0" role="region" aria-label="Match list"></div></section><section class="panel"><div class="ph"><h2>Standings <small class="fresh" id="tableFresh"></small></h2><div class="league-control"><select id="centreLeague" aria-label="Competition" disabled><option>Loading competitions…</option></select><details id="leagueMenu" hidden><summary id="leagueLabel"></summary><div class="league-dropdown"><input id="leagueSearch" type="search" aria-label="Search competitions" placeholder="Search competitions"><div id="leagueOptions"></div></div></details></div></div><button type="button" class="full-table-toggle" aria-controls="centreTable" aria-expanded="false">Full table</button><div id="centreTable" class="centre-scroll" tabindex="0" role="region" aria-label="Standings" aria-live="polite"></div></section><section class="panel centre-form"><div class="ph"><h2>Players in form</h2><small>Sorare scores</small></div><div id="centreForm" aria-live="polite"></div></section><section class="panel centre-leaders"><div class="ph"><h2>League leaders</h2><small id="leadersMeta"></small></div><div id="centreLeaders" aria-live="polite"></div></section><section class="panel centre-form"><div class="ph"><h2>Availability</h2><small>Injuries and suspensions</small></div><div id="centreNews" aria-live="polite"></div></section></div></div>';
  var matches=$("#centreGames"),table=$("#centreTable"),form=$("#centreForm"),league=$("#centreLeague");
  (function(){var h=app.querySelector('.football-centre > h1'),ctl=app.querySelector('.league-control');if(h&&ctl){var head=document.createElement('div');head.className='fc-head';h.replaceWith(head);head.append(h,ctl)}})();
  function tickFeature(){document.querySelectorAll('.ff-count[data-kick]').forEach(function(el){var ms=Date.parse(el.dataset.kick)-Date.now();if(ms<=0){el.textContent='Kick-off';return}var m=Math.round(ms/60000),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;el.textContent='in '+(d?d+' d '+h+' h':h?h+' h '+mm+' min':mm+' min')})}
  var featureBox=$("#fcFeature"),ownedByClub=new Map(),featureMarkup='',countdownTimer=setInterval(function(){
    if(featureBox.isConnected)tickFeature();else clearInterval(countdownTimer);
  },30000);
  initialAccount.then(async function(){
    if(!myAccount||!featureBox.isConnected)return;
    try{
      var cards=await readGallery(null, '', function(){return featureBox.isConnected});
      if(!featureBox.isConnected)return;
      for(var card of cards){
        var club=card.anyPlayer?.activeClub?.slug;
        if(!club||!card.anyPlayer.slug)continue;
        if(!ownedByClub.has(club))ownedByClub.set(club,[]);
        ownedByClub.get(club).push(card);
      }
      renderFeature();
    }catch(error){/* Fixtures remain available while the gallery is unavailable. */}
  });
  function empty(msg){return '<p class="empty">'+esc(msg)+"</p>"}
  var lastScores=new Map(),firstPaint=true;
  function centreBadge(team,game){
    if(!team||!activeTable)return badge(team);
    var keyForCompetition=function(value){
      var norm=searchFold;
      return (${competitionKey.toString()})(value);
    };
    var selected=league.selectedOptions[0];
    if(!selected||!sameStandingCompetition(game,keyForCompetition(selected.text),keyForCompetition))return badge(team);
    var row=findStandingTeam(activeTable.groups.flatMap(function(group){return group.table}),team);
    if(!row)return badge(team);
    var record=row.team,picture=team.pictureUrl,placeholder=picture?.includes('/unlicensed_picture/');
    var provider=record.sportLogoId?'/api/standing-crest?id='+encodeURIComponent(record.sportLogoId):'';
    return badge({...team,crestSources:[nationalFlag(record),placeholder?'':picture,record.crest,provider,picture]});
  }
  function featureTile(g,kind){if(!g)return '';var h=g.homeTeam||{},a=g.awayTeam||{},path=matchPath(g),comp=((g.competition||{}).displayName)||'',live=isMatchLive(g);comp=({'English League Players':'Premier League'})[comp]||comp;
    var mid=kind==='next'?'<span class="ff-vs">vs</span><span class="ff-when">'+esc(new Date(g.date).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}))+' · '+esc(new Date(g.date).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}))+'</span><span class="ff-count" data-kick="'+esc(g.date)+'"></span>':'<span class="ff-score">'+esc(g.homeScore)+'<i>:</i>'+esc(g.awayScore)+'</span>'+(live?'<span class="ff-live">'+(g.minute?esc(g.minute)+'′':'Live')+'</span>':'<span class="ff-when">'+esc(new Date(g.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'}))+'</span>');
    return '<a class="ff-tile ff-'+kind+(live?' is-live':'')+'" href="'+path+'" data-go="'+path+'"><span class="ff-label">'+(live?'Live now':kind==='next'?'Scheduled':'Full time')+(comp?' <small>'+esc(comp)+'</small>':'')+'</span><span class="ff-row"><span class="ff-team">'+centreBadge(h,g)+'<b>'+esc(h.name||'Home')+'</b></span><span class="ff-mid">'+mid+'</span><span class="ff-team">'+centreBadge(a,g)+'<b>'+esc(a.name||'Away')+'</b></span></span></a>'}
  function featureCards(game){
    var owned=[game.homeTeam?.slug,game.awayTeam?.slug].flatMap(function(slug){return ownedByClub.get(slug)||[]});
    var players=new Map();
    for(var card of owned){
      var player=card.anyPlayer,entry=players.get(player.slug);
      if(!entry){entry={player:player,rarities:new Set()};players.set(player.slug,entry)}
      if(['limited','rare','super_rare','unique','custom_series'].includes(card.rarityTyped))entry.rarities.add(card.rarityTyped);
    }
    if(!players.size)return '';
    var preview=[...players.values()].slice(0,3).map(function(entry){
      var player=entry.player,path='/players/'+encodeURIComponent(player.slug);
      var name=player.displayName||player.slug,photo=player.squaredPictureUrl;
      var rarities=[...entry.rarities],label=name+(rarities.length?' · '+rarities.map(gwRarity).join(', '):'');
      var colors={limited:'#f5b230',rare:'#eb5156',super_rare:'#508df5',unique:'#a681ea',custom_series:'#53c3a9'};
      var stops=rarities.map(function(rarity,index){
        return colors[rarity]+' '+(index/rarities.length*100)+'% '+((index+1)/rarities.length*100)+'%';
      });
      var ring=stops.length>1?'conic-gradient('+stops.join(',')+')':colors[rarities[0]];
      return '<a class="ff-player" href="'+path+'" data-go="'+path+'" title="'+esc(label)+'" aria-label="'+esc(label)+'">'+
        '<span class="ff-portrait"'+(ring?' style="--ff-ring:'+ring+'"':'')+'>'+
        (photo?'<img loading="lazy" draggable="false" src="'+esc(photo)+'" alt="">':'<span class="ff-face-fallback" aria-hidden="true">'+esc(name.split(' ').map(function(word){return word[0]}).slice(0,2).join(''))+'</span>')+
        '</span></a>';
    }).join('');
    var extra=players.size-3;
    return '<div class="ff-owned" aria-label="Your cards">'+preview+(extra>0?'<a class="ff-more" href="/gallery" data-go="/gallery" aria-label="'+extra+' more players, open your gallery">+'+extra+'</a>':'')+'</div>';
  }
  var featureLeague='';
  function renderFeature(){
    if(!featureBox.isConnected||!ready||league.disabled)return;
    var selected=league.selectedOptions[0];
    if(!selected)return;
    var keyForCompetition=function(value){
      var norm=searchFold;
      return (${competitionKey.toString()})(value);
    };
    var competition=keyForCompetition(selected.text),now=Date.now();
    var upcoming=games.filter(function(game){
      return game.statusTyped==='scheduled'&&Date.parse(game.date)>now&&sameStandingCompetition(game,competition,keyForCompetition);
    }).sort(function(a,b){return Date.parse(a.date)-Date.parse(b.date)});
    // The match feed has no round number. A gap over three days ends the current run of fixtures.
    var roundBreak=upcoming.findIndex(function(game,index){
      return index>0&&Date.parse(game.date)-Date.parse(upcoming[index-1].date)>72*3600000;
    });
    if(roundBreak>0)upcoming=upcoming.slice(0,roundBreak);
    function tile(game,hero){
      return '<article class="ff-item'+(hero?' ff-hero':'')+'">'+featureTile(game,'next')+featureCards(game)+'</article>';
    }
    var multiple=upcoming.length>2;
    var content=upcoming.length?'<div class="ff-strip'+(multiple?' is-draggable':'')+'"'+
      (multiple?' tabindex="0" role="region" aria-label="Upcoming fixtures"':'')+'>'+
      upcoming.map(function(game,index){return tile(game,index===0)}).join('')+'</div>':
      empty('No upcoming matches for '+selected.text+'.');
    if(content===featureMarkup)return;
    var previous=featureBox.querySelector('.ff-strip');
    var scroll=previous&&featureLeague===league.value?previous.scrollLeft:0;
    featureLeague=league.value;
    featureMarkup=content;
    featureBox.innerHTML='<div class="ff-strip-head"><h2>Up next</h2>'+(multiple?'<span class="ff-drag-hint">Swipe or drag</span>':'')+'</div>'+content;
    var strip=featureBox.querySelector('.ff-strip');
    if(strip)strip.scrollLeft=scroll;
    tickFeature();
  }
  var fixtureDrag=null,suppressFixtureClick=false;
  featureBox.addEventListener('pointerdown',function(event){
    suppressFixtureClick=false;
    var strip=event.target.closest('.ff-strip.is-draggable');
    if(!strip||event.pointerType!=='mouse'||event.button!==0)return;
    fixtureDrag={strip:strip,id:event.pointerId,x:event.clientX,left:strip.scrollLeft,started:false};
  });
  featureBox.addEventListener('dragstart',function(event){
    if(event.target.closest('.ff-strip'))event.preventDefault();
  });
  featureBox.addEventListener('pointermove',function(event){
    var drag=fixtureDrag;
    if(!drag||drag.id!==event.pointerId)return;
    var delta=event.clientX-drag.x;
    if(!drag.started){
      if(Math.abs(delta)<6)return;
      drag.started=true;
      drag.strip.classList.add('is-dragging');
      drag.strip.setPointerCapture(event.pointerId);
    }
    drag.strip.scrollLeft=drag.left-delta;
  });
  function endFixtureDrag(event){
    var drag=fixtureDrag;
    if(!drag||drag.id!==event.pointerId)return;
    fixtureDrag=null;
    if(!drag.started)return;
    suppressFixtureClick=event.type==='pointerup';
    drag.strip.classList.remove('is-dragging');
  }
  featureBox.addEventListener('pointerup',endFixtureDrag);
  featureBox.addEventListener('pointercancel',endFixtureDrag);
  featureBox.addEventListener('pointerleave',function(){if(!fixtureDrag?.started)fixtureDrag=null});
  featureBox.addEventListener('click',function(event){
    if(!suppressFixtureClick||event.detail===0)return;
    suppressFixtureClick=false;
    event.preventDefault();
    event.stopPropagation();
  },true);
  function animateMatches(){renderFeature();
    var rows=matches.querySelectorAll(".centre-match[data-key]"),calm=reducedMotion();
    rows.forEach(function(r,i){
      var nums=r.querySelectorAll(".sc-n"),now=Array.from(nums).map(function(x){return x.textContent}).join("-"),old=lastScores.get(r.dataset.key);
      if(now){if(old&&old!==now&&!calm){var was=old.split("-");r.classList.add("is-goal");nums.forEach(function(x,j){if(was[j]!==x.textContent){x.dataset.was=was[j]||"";x.classList.add("is-roll")}})}lastScores.set(r.dataset.key,now)}
      if(firstPaint&&!calm)r.style.setProperty("--i",Math.min(i,12));
    });
    if(firstPaint&&rows.length){firstPaint=false;if(!calm){matches.classList.add("is-entering");setTimeout(function(){matches.classList.remove("is-entering")},1000)}}
  }
  function render(){
    var past=day<0;
    if(past?(!previousGames||Date.now()>=previousExpiry):!ready)return;
    var range=centreDateRange(day,Date.now());
    var ckey=function(value){var norm=searchFold;return (${competitionKey.toString()})(value)};
    var selKey=league.selectedOptions[0]&&!league.disabled?ckey(league.selectedOptions[0].text):"",stars=favorites(),starKeys=new Set(Array.from(league.options).filter(function(o){return stars["league:"+o.value]}).map(function(o){return ckey(o.text)}));
    var rank=function(name){var k=ckey(name);return k&&k===selKey?0:starKeys.has(k)?1:2};
    var groups=new Map();(past?previousGames:games).filter(function(g){var time=Date.parse(g.date);return time>=range.start&&time<range.end&&(scope!=="following"||starKeys.has(ckey((g.competition||{}).displayName)))}).sort(function(a,b){return past?Date.parse(b.date)-Date.parse(a.date):Number(isMatchLive(b))-Number(isMatchLive(a))||Date.parse(a.date)-Date.parse(b.date)}).forEach(function(g){var name=(g.competition||{}).displayName||"Other matches";if(!groups.has(name))groups.set(name,[]);groups.get(name).push(g)});
    var ordered=[...groups].map(function(e,i){return [e,i]}).sort(function(a,b){return rank(a[0][0])-rank(b[0][0])||a[1]-b[1]}).map(function(e){return e[0]});
    var chosen=selKey&&scope!=="following"&&ordered.length&&rank(ordered[0][0])!==0?league.selectedOptions[0].text:"",dayName={"-7":"in the last 7 days","-1":"yesterday","0":"today","1":"tomorrow","7":"in the next 7 days"}[day];
    matches.innerHTML=(chosen?'<p class="centre-none">No '+esc(chosen)+' matches '+dayName+'. Other competitions below.</p>':'')+ordered.map(function(group){return "<h3>"+esc(group[0])+"</h3>"+group[1].map(function(g){var h=g.homeTeam||{},a=g.awayTeam||{},path=matchPath(g),live=isMatchLive(g),time=new Date(g.date).toLocaleString("en-GB",day===7?{weekday:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}:{hour:"2-digit",minute:"2-digit"});return '<a class="centre-match'+(live?' is-live':'')+'" data-key="'+esc(path)+'" href="'+path+'" data-go="'+path+'"><span>'+centreBadge(h,g)+fixtureTeam(h,"Home")+'</span><b>'+(live||g.statusTyped==="played"?'<span class="sc-n">'+esc(g.homeScore)+'</span> - <span class="sc-n">'+esc(g.awayScore)+'</span>':esc(time))+(day===-7?'<small class="centre-match-day">'+esc(new Date(g.date).toLocaleDateString("en-GB",{day:"numeric",month:"short"}))+"</small>":"")+(live?'<span class="gw-live centre-match-status">'+(g.minute?esc(g.minute)+"′":"Live")+"</span>":g.statusTyped==="scheduled"&&g.homeFormation?.startingLineupAvailable&&g.awayFormation?.startingLineupAvailable?'<span class="centre-lineups">Lineups announced</span>':"")+'</b><span>'+fixtureTeam(a,"Away")+centreBadge(a,g)+'</span></a>'}).join("")}).join("")||(scope==="following"?(starKeys.size?empty("No matches from the leagues you follow in this period."):'<div class="centre-follow-empty"><p>You are not following any league yet.</p><button type="button" data-open-leagues>Choose leagues to follow</button></div>'):empty("No matches in this period."));animateMatches();
  }
  var gamesMeta={asOf:null,stale:false};
  function ago(t){var m=Math.round((Date.now()-t)/60000);return m<1?'just now':m<60?m+' min ago':Math.round(m/60)+' h ago'}
  function paintFresh(){var a=$("#matchesFresh"),b=$("#tableFresh");if(a&&gamesMeta.asOf)a.textContent=(gamesMeta.stale?'Source unavailable · showing data from ':'Updated ')+ago(gamesMeta.asOf);if(a)a.classList.toggle('is-stale',gamesMeta.stale||(gamesMeta.asOf&&Date.now()-gamesMeta.asOf>10*60000));if(b&&activeTable&&activeTable.asOf)b.textContent=(activeTable.stale?'Source unavailable · from ':'Updated ')+ago(activeTable.asOf)}
  setInterval(function(){if(matches.isConnected)paintFresh()},30000);
  function refresh(){if(!matches.isConnected)return;api("/api/centre?section=matches").then(function(d){if(matches.isConnected){games=d.games;gamesMeta={asOf:d.asOf||Date.now(),stale:!!d.stale};ready=true;paintFresh();render();renderStandings();refreshStandings()}}).catch(function(){if(day>=0&&!ready)matches.innerHTML=empty("Matches unavailable.")}).finally(function(){if(matches.isConnected)setTimeout(refresh,60000)});}
  function loadPreviousMatches(){
    if(previousGames&&Date.now()<previousExpiry){render();return}
    matches.innerHTML=loader("Loading previous matches");
    if(previousRequest)return;
    previousRequest=api("/api/centre?section=matches&period=past").then(function(data){
      if(!matches.isConnected)return;
      previousGames=data.games;previousExpiry=Date.now()+600000;
      if(day<0)render();
    }).catch(function(){
      if(matches.isConnected&&day<0)matches.innerHTML=empty("Previous matches unavailable.");
    }).finally(function(){previousRequest=null});
  }
  var fullToggle=$(".full-table-toggle");fullToggle.onclick=function(){var on=table.classList.toggle("is-full");this.setAttribute("aria-expanded",String(on));this.textContent=on?"Short table":"Full table"};
  table.addEventListener("click",function(e){var m=e.target.closest(".standing-move");var tip=$("#moveTip");if(!m){if(tip)tip.hidden=true;return}
    if(!tip){tip=document.createElement("div");tip.id="moveTip";tip.className="move-tip";tip.setAttribute("role","status");document.body.appendChild(tip)}
    var r=m.getBoundingClientRect();tip.textContent=m.title||"";tip.hidden=false;tip.style.left=Math.min(innerWidth-236,Math.max(8,r.left-8))+"px";tip.style.top=(r.bottom+window.scrollY+6)+"px"});
  var scope="all";try{scope=localStorage.getItem("si-centre-scope")==="following"?"following":"all"}catch(e){}
  document.querySelectorAll(".centre-scope [data-scope]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.scope===scope))});
  $(".centre-scope").onclick=function(e){var b=e.target.closest("[data-scope]");if(!b)return;scope=b.dataset.scope;try{localStorage.setItem("si-centre-scope",scope)}catch(x){}this.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b))});matches.scrollTop=0;render()};
  matches.addEventListener("click",function(e){if(!e.target.closest("[data-open-leagues]"))return;var menu=$("#leagueMenu");if(menu&&!menu.hidden){setTimeout(function(){menu.open=true;menu.scrollIntoView({block:"nearest"});$("#leagueSearch")?.focus()},0)}else league.focus()});
  $(".centre-tabs").onclick=function(e){var b=e.target.closest("[data-day]");if(!b)return;day=Number(b.dataset.day);this.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b)});matches.scrollTop=0;if(day<0)loadPreviousMatches();else if(ready)render();else matches.innerHTML=loader("Loading matches")};
  var nationsByName;
  function flagName(name){return searchFold(name).replace(/[-’']/g," ").replace(/\s+/g," ").trim()}
  function nationalFlag(team){
    if(league.selectedOptions[0]?.dataset.group!=="National teams")return "";
    if(!nationsByName){
      var regions=new Intl.DisplayNames(["en"],{type:"region",fallback:"none"});
      nationsByName=new Map();
      for(var a=65;a<=90;a++)for(var b=65;b<=90;b++){
        var code=String.fromCharCode(a,b),name=regions.of(code);
        if(name&&new Intl.Locale("und-"+code).region===code)nationsByName.set(flagName(name),code.toLowerCase());
      }
      Object.entries({
        england:"gb-eng",scotland:"gb-sct",wales:"gb-wls","northern ireland":"gb-nir",
        bosnia:"ba","bosnia herzegovina":"ba","bosnia & herzegovina":"ba","bosnia and herzegovina":"ba","bosnia and herz":"ba",turkey:"tr",kosovo:"xk",taiwan:"tw","macedonia":"mk","fyrom":"mk","faroe islands":"fo",
        "korea republic":"kr","republic of korea":"kr","korea dpr":"kp","dpr korea":"kp",
        "ir iran":"ir","iran ir":"ir","czech republic":"cz","usa":"us","united states of america":"us",
        "china pr":"cn","chinese taipei":"tw","hong kong china":"hk","republic of ireland":"ie",
        "ivory coast":"ci","cote d ivoire":"ci","cape verde islands":"cv",
        "dr congo":"cd","congo dr":"cd","congo republic":"cg","the gambia":"gm"
      }).forEach(function(entry){nationsByName.set(entry[0],entry[1])});
    }
    var code=[team.name,team.shortName,team.slug].map(function(name){
      return nationsByName.get(flagName(name));
    }).find(Boolean);
    return code?"https://flagcdn.com/w40/"+code+".png":"";
  }
  function standingCrest(t){
    var fallback=t.sportLogoId?"/api/standing-crest?id="+encodeURIComponent(t.sportLogoId):"";
    return crestImg([nationalFlag(t),t.crest,fallback],t.name,"");
  }
  function standingTeam(t){var name=t.shortName||t.name,initials=esc(name.split(/\s+/).slice(0,2).map(function(x){return x[0]}).join("").toUpperCase());var label='<span class="standing-crest">'+standingCrest(t)+'</span>'+esc(name);var path=t.slug?"/teams/"+encodeURIComponent(t.slug):"/teams/standings?league="+encodeURIComponent(league.value)+"&amp;team="+encodeURIComponent(t.id??t.name);return '<a class="standing-team" href="'+path+'" data-go="'+path+'">'+label+"</a>"}
  function standingMovement(n,source){return n?' <span class="standing-move '+(n>0?"up":"down")+'" title="'+(n>0?"Up ":"Down ")+Math.abs(n)+' places'+(source==="latestUpdate"?" since the previous standings update":source==="estimatedLastMatch"?" (estimated after the last match)":source==="lastRoundPoints"?" or more since the last round (based on points)":source==="unevenRoundPoints"?" or more (estimated from the latest results of teams with the most games played)":source==="live"?" on the live table":"")+'">'+(n>0?"▲":"▼")+'</span>':""}
  function standingStats(row){return ["playedGames","won","draw","lost","goalsFor","goalsAgainst","goalDifference","points"].map(function(key){return esc(row[key]??"—")}).join("</td><td>")+"</td><td>"+standingForm(row.form)}
  var savedLeague="";try{savedLeague=new URLSearchParams(location.search).get("league")||localStorage.getItem("si-selected-league")||""}catch(e){}
  var tableCache=new Map(),menu=$("#leagueMenu"),label=$("#leagueLabel"),options=$("#leagueOptions"),leagueSearch=$("#leagueSearch");
  leagueSearch.oninput=function(){var term=searchFold(this.value.trim());options.querySelectorAll(".league-group").forEach(function(group){var country=searchFold(group.dataset.group);group.querySelectorAll("[data-league]").forEach(function(b){b.hidden=!country.includes(term)&&!searchFold(b.dataset.country).includes(term)&&!searchFold(b.textContent).includes(term)});group.hidden=!group.querySelector("[data-league]:not([hidden])")});var emptyState=options.querySelector(".league-no-results");if(!emptyState){emptyState=document.createElement("p");emptyState.className="league-no-results";emptyState.textContent="No competitions found";emptyState.setAttribute("role","status");options.appendChild(emptyState)}emptyState.hidden=!!options.querySelector("[data-league]:not([hidden])")};
    menu.ontoggle=function(){if(menu.open){options.scrollTop=0;leagueSearch.focus()}else if(leagueSearch.value){leagueSearch.value="";leagueSearch.oninput()}};
  function leagueLabel(option){var geo=option.dataset.geo;return '<span>'+esc(option.text)+'</span>'+(/^[a-z]{2}(?:-(eng|sct|wls|nir))?$/.test(geo)?'<img alt="" src="https://flagcdn.com/w40/'+geo+'.png" onerror="this.remove()">':option.dataset.group==="National teams"?'<svg class="league-world" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 21V3m0 1c5-4 9 4 14 0v10c-5 4-9-4-14 0"/></svg>':"")}
  options.onclick=function(e){var b=e.target.closest("[data-league]");if(!b)return;var code=b.dataset.league;if(!Array.from(league.options).some(function(x){return x.value===code}))return;league.value=code;savedLeague=code;try{localStorage.setItem("si-selected-league",code)}catch(e){}menu.open=false;label.focus();standings()};
  menu.onkeydown=function(e){if(e.key==="Escape"&&menu.open){menu.open=false;label.focus()}};
  function tableData(code){
    var key="si-standings-v24-"+code, item=tableCache.get(code);
    if(!item){try{item=JSON.parse(localStorage.getItem(key)||"null")}catch(e){}}
    if(item&&item.expires>Date.now()){
      tableCache.set(code,item);
      return Promise.resolve(item.data);
    }
    return api("/api/centre?section=table&league="+encodeURIComponent(code)).then(function(data){
      var cached={data:data,expires:Date.now()+14400000};tableCache.set(code,cached);
      try{localStorage.setItem(key,JSON.stringify(cached))}catch(e){}return data;
    });
  }
  function standings(){var code=league.value;if(!code)return;activeTable=null;render();renderFeature();var seq=++tableRequest;label.innerHTML=leagueLabel(league.selectedOptions[0]);
    Array.from(options.querySelectorAll("[data-league]")).forEach(function(b){b.setAttribute("aria-current",b.dataset.league===code?"true":"false")});
    lastTableMarkup="";table.scrollTop=0;table.innerHTML=loader("Loading standings");form.innerHTML=loader("Loading player form");$("#centreNews").innerHTML=loader("Loading availability");tableData(code).then(function(d){if(!table.isConnected||seq!==tableRequest)return;activeTable=d;render();renderFeature();renderStandings()}).catch(function(){if(seq===tableRequest)table.innerHTML=empty("No data")}).finally(function(){if(table.isConnected&&seq===tableRequest)loadLeaguePlayers(code,seq)});}
  function refreshStandings(){
    var code=league.value,item=tableCache.get(code),seq=tableRequest;
    if(!activeTable||!item||item.expires>Date.now())return;
    tableData(code).then(function(data){
      if(table.isConnected&&seq===tableRequest){activeTable=data;render();renderFeature();renderStandings()}
    }).catch(function(){});
  }
  function renderStandings(){
    if(!activeTable)return;
    var keyForCompetition=function(value){var norm=searchFold;return (${competitionKey.toString()})(value)};
    var competition=keyForCompetition(league.selectedOptions[0].text);
    var groups=estimateLastMatchMovement(activeTable.groups,games,competition,keyForCompetition,activeTable.asOf);
    var liveOk=gamesMeta.asOf&&!gamesMeta.stale&&Date.now()-gamesMeta.asOf<10*60000,d=projectStandings(groups,liveOk?games:[],competition,keyForCompetition);paintFresh();
    var markup=(d.live?'<div class="standing-live"><span class="match-live-dot" aria-hidden="true"></span> Live standings <small>As it stands</small></div>':"")+d.groups.map(function(g){return (g.group?"<h3>"+esc(g.group)+"</h3>":"")+'<table><thead><tr><th>#</th><th>Team</th><th title="Played">P</th><th title="Won">W</th><th title="Drawn">D</th><th title="Lost">L</th><th title="Goals for">GF</th><th title="Goals against">GA</th><th title="Goal difference">GD</th><th title="Points">PTS</th><th>Last 5</th></tr></thead><tbody>'+g.table.map(function(row){return "<tr data-team=\""+esc(row.team?.name||row.team?.shortName||"")+"\""+(row.liveMatch?' class="standing-live-row"':"")+"><td>"+esc(row.position)+standingMovement(row.movement,row.movementSource)+"</td><td>"+standingTeam(row.team)+"</td><td>"+standingStats(row)+"</td></tr>"}).join("")+"</tbody></table>"}).join("")||empty("No data");
    if(markup===lastTableMarkup)return;
    var scroll=table.scrollTop,before=new Map();
    if(lastTableMarkup&&!reducedMotion())table.querySelectorAll("tr[data-team]").forEach(function(tr){if(tr.dataset.team)before.set(tr.dataset.team,tr.getBoundingClientRect().top)});
    table.innerHTML=markup;table.scrollTop=scroll;lastTableMarkup=markup;
    if(before.size){var moved=[];table.querySelectorAll("tr[data-team]").forEach(function(tr){var top=before.get(tr.dataset.team);if(top==null)return;var dy=top-tr.getBoundingClientRect().top;if(Math.abs(dy)>1){tr.style.transform="translateY("+dy+"px)";moved.push(tr)}});
      if(moved.length){table.offsetHeight;moved.forEach(function(tr){tr.classList.add("is-moving");tr.style.transform=""});setTimeout(function(){moved.forEach(function(tr){tr.classList.remove("is-moving")})},900)}}
  }
  league.onchange=standings;matches.innerHTML=loader("Loading matches");form.innerHTML=loader("Loading form");refresh();
  function renderLeagueMenu(){
    var stars=favorites(),groups=new Map(),focused=document.activeElement?.dataset.fav;
    Array.from(league.options).forEach(function(o){var group=stars['league:'+o.value]?'Favourites':o.dataset.group;if(!groups.has(group))groups.set(group,[]);groups.get(group).push(o)});
    var groupRank=function(g){return g==='Favourites'?0:g==='European club competitions'?1:g==='National teams'?2:3};
    var names=Array.from(groups.keys()).sort((a,b)=>groupRank(a)-groupRank(b)||a.localeCompare(b,'en'));
    var order=new Map(Array.from(league.options).map(function(o,i){return [o,i]}));
    var compRank=function(o){var t=o.text,f=searchFold(t);
      var euro=['champions league','europa league','conference league'].findIndex(function(k){return f.includes(k)});if(o.dataset.group==='European club competitions'&&euro>=0)return euro;
      var nat=['world cup','euro','nations league','copa america'].findIndex(function(k){return f.includes(k)});if(o.dataset.group==='National teams'&&nat>=0)return nat;
      return /(^|\s)(2|ii|b)(\s|$)|2\.|second|segunda|championship|hypermotion|ligue 2|serie b|league one|league two|eerste|liga 2|national league|j2|k league 2/.test(f)?20:/(^|\s)3|third|tercera|serie c|league two|3\./.test(f)?30:10};
    options.innerHTML=names.map(function(group){
      var rows=groups.get(group).sort((a,b)=>compRank(a)-compRank(b)||order.get(a)-order.get(b)).map(function(o){
        return '<div class="league-option-row"><button type="button" data-league="'+esc(o.value)+'" data-country="'+esc(o.dataset.group)+'" aria-current="'+(o.value===league.value)+'">'+leagueLabel(o)+'</button>'+favoriteButton('league',o.value,o.text)+'</div>'
      });return '<div class="league-group" data-group="'+esc(group)+'"><div class="league-group-title">'+esc(group)+'</div>'+rows.join('')+'</div>'
    }).join('');leagueSearch.oninput();
    if(focused)Array.from(options.querySelectorAll('[data-fav]')).find(b=>b.dataset.fav===focused)?.focus({preventScroll:true})
  }
  options.addEventListener('favoriteschanged',renderLeagueMenu);
  function setLeagues(items,load){
    if(!league.isConnected)return;
    var current=league.value,merged=new Map(Array.from(league.options).filter(function(x){return x.value&&x.dataset.geo!==undefined}).map(function(x){return [x.value,{code:x.value,name:x.text,geo:x.dataset.geo,group:x.dataset.group}]}));
    items.forEach(function(x){if(x&&x.code&&x.name)merged.set(x.code,x)});items=Array.from(merged.values());
    league.replaceChildren();
    items.filter(function(x){return x&&x.code&&x.name}).forEach(function(x){var option=new Option(x.name,x.code);option.dataset.geo=x.geo||"";option.dataset.group=x.group||"";league.add(option)});
    if(!league.options.length)return;
    var preferred=savedLeague||current;if(Array.from(league.options).some(function(x){return x.value===preferred}))league.value=preferred;
    league.disabled=false;league.hidden=true;menu.hidden=false;
    renderLeagueMenu();
    if((load||league.value!==current)&&(!savedLeague||league.value===savedLeague||!load))standings();else{label.innerHTML=leagueLabel(league.selectedOptions[0]);Array.from(options.querySelectorAll("[data-league]")).forEach(function(b){b.setAttribute("aria-current",b.dataset.league===current?"true":"false")})}
  }
  setLeagues(${JSON.stringify(SORARE_COMPETITIONS)},true);
  api("/api/centre?section=leagues").then(function(d){
    if(Array.isArray(d.leagues)&&d.leagues.length)setLeagues(d.leagues,false);if(!tableRequest)standings();
  }).catch(function(){if(!tableRequest&&league.isConnected)standings()});
  function loadLeaguePlayers(code,seq){
    var news=$("#centreNews"),name=league.selectedOptions[0].text;
    form.previousElementSibling.querySelector("small").textContent=name+" · Sorare scores";
    news.previousElementSibling.querySelector("small").textContent=name+" · Injuries and suspensions";
    form.innerHTML=loader("Loading player form");news.innerHTML=loader("Loading availability");
    api("/api/centre?section=form&view=standings&league="+encodeURIComponent(code)).then(function(d){
      if(!form.isConnected||seq!==tableRequest)return;
      var rows=activeTable?.groups.flatMap(function(group){return group.table})||[];
      var players=d.players.filter(function(player){
        return (!rows.length&&code!=="PL")||Boolean(findStandingTeam(rows,{slug:player.teamSlug,name:player.team}));
      });
      if(players.length){
        var hasPos=players.some(function(p){return p.position});
        form.innerHTML='<div class="centre-form-filter">'+(hasPos?'<label>Position <select data-pos aria-label="Filter by position"><option value="">All</option><option>Goalkeeper</option><option>Defender</option><option>Midfielder</option><option>Forward</option></select></label>':'')+'<label>Sort by <select data-sort aria-label="Sort player form"><option value="l5">L5</option><option value="l15">L15</option></select></label></div><div class="centre-players"></div>';
        var sort=form.querySelector("[data-sort]"),posSel=form.querySelector("[data-pos]"),list=form.querySelector(".centre-players");
        function drawRanking(){
          var key=sort.value,other=key==="l5"?"l15":"l5";
          var ranked=players.filter(function(p){return eligiblePlayerForm(p,key)&&(!posSel||!posSel.value||p.position===posSel.value)}).sort(function(a,b){return b[key]-a[key]||(b[other]??-1)-(a[other]??-1)||a.displayName.localeCompare(b.displayName)}).slice(0,12);
          list.innerHTML=ranked.map(function(p){
            var path="/players/"+encodeURIComponent(p.slug);
            function score(value,count,span){
              return '<span class="centre-form-score '+sc(value)+'"><small>L'+span+'</small><b>'+(value==null?'—':f(value))+'</b><small title="Appearances in the last '+span+' games">'+(count==null?'—':esc(count)+'/'+span)+'</small></span>';
            }
            return '<a href="'+path+'" data-go="'+path+'"><span class="centre-form-player">'+img(p.squaredPictureUrl,"")+'<span><strong>'+esc(p.displayName)+'</strong>'+(p.team?'<small>'+crestImg(p.crest,p.team,'mini-crest')+esc(p.team)+'</small>':'')+'</span></span><span class="centre-form-scores">'+score(p.l5,p.games5,5)+score(p.l15,p.games15,15)+'</span></a>';
          }).join("")||empty(key==="l5"?"No players with at least 4 appearances in the last 5 games.":"No players with at least 11 appearances in the last 15 games.");
        }
        sort.value=players.some(function(p){return eligiblePlayerForm(p,"l5")})?"l5":"l15";
        sort.onchange=drawRanking;if(posSel)posSel.onchange=drawRanking;drawRanking();
      }else form.innerHTML=empty(d.formAvailable?"No players meet the minimum for this competition.":"Player form unavailable for this competition.");
    }).catch(function(error){if(form.isConnected&&seq===tableRequest)form.innerHTML=empty(error.message);});
    var leaders=$("#centreLeaders");leaders.innerHTML=loader("Loading league leaders");
    api("/api/centre?section=leaders&league="+encodeURIComponent(code)).then(function(d){
      if(!leaders.isConnected||seq!==tableRequest)return;
      $("#leadersMeta").textContent=name+(d.season?" · season from "+new Date(d.season).toLocaleDateString("en-GB",{month:"short",year:"numeric"}):"")+" · updated "+new Date(d.asOf).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
      function col(title,unit,rows){if(!rows)return '<div class="leader-col"><h3>'+title+'</h3>'+empty(title+" unavailable.")+'</div>';
        var top=rows.slice(0,5),max=Math.max(1,...top.map(function(r){return r.value}));
        return '<div class="leader-col"><h3>'+title+'</h3><ol>'+top.map(function(r,i){var prev=top[i-1],rank=prev&&prev.value===r.value?'':(r.rank||i+1);
          return '<li><span class="leader-rank">'+rank+'</span><span class="leader-name"><strong>'+esc(r.name)+'</strong><small>'+esc(r.team)+'</small></span><b class="leader-value" title="'+esc(r.value+" "+unit)+(r.penalties?" ("+r.penalties+" from penalties)":"")+'">'+esc(r.value)+'</b><i class="leader-bar" style="--w:'+(r.value/max*100).toFixed(0)+'%"></i></li>'}).join("")+'</ol></div>'}
      leaders.innerHTML='<div class="leader-cols">'+col("Goals","goals",d.goals)+col("Assists","assists",d.assists)+'</div><p class="leader-note">Clean sheets are not available from our data source yet.</p>';
    }).catch(function(error){if(leaders.isConnected&&seq===tableRequest){$("#leadersMeta").textContent=name;leaders.innerHTML=empty(error.message)}});
    api("/api/centre?section=availability&league="+encodeURIComponent(code)).then(function(d){
      if(!news.isConnected||seq!==tableRequest)return;
      news.previousElementSibling.querySelector("small").textContent=name+" · Injuries and suspensions · updated "+new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"});
      news.innerHTML=d.news.length?'<div class="centre-news">'+d.news.map(function(n){
        var path="/players/"+encodeURIComponent(n.slug),inj=n.kind==='Injury';
        var icon=inj?'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z"/>':'<rect x="5" y="2" width="14" height="20" rx="2"/>';
        return '<a class="report-row" href="'+path+'" data-go="'+path+'">'+img(n.photo,'report-photo')+'<strong>'+esc(n.name)+'</strong><span title="'+esc(n.kind)+'"><svg viewBox="0 0 24 24" role="img" aria-label="'+esc(n.kind)+'">'+icon+'</svg></span><small>'+crestImg(n.crest,n.team,'mini-crest')+esc(n.detail||n.team)+'</small><small>'+(n.until?'Until '+esc(new Date(n.until).toLocaleDateString('en-GB')):'Return date unknown')+'</small></a>';
      }).join("")+"</div>":empty(!d.newsAvailable?"Availability unavailable for this competition.":d.partial?"No active reports in the squads available.":"No active injuries or suspensions reported.");
    }).catch(function(error){if(news.isConnected&&seq===tableRequest)news.innerHTML=empty(error.message);});
  }
}

function lineupWeeks(fixtures,players){
  return fixtures.filter(function(w){return w.endDate&&Date.parse(w.endDate)<=Date.now()}).map(function(w){
    var start=Date.parse(w.startDate),end=Date.parse(w.endDate);
    var scores=players.map(function(p){
      var matches=(p.games||[]).filter(function(g){var date=Date.parse(g.date);return date>=start&&date<end}).sort(function(a,b){return Date.parse(a.date)-Date.parse(b.date)});
      var scored=matches.find(function(g){return Number.isFinite(g.score)});
      return scored?scored.score:matches.some(function(g){return g.dnp})?0:null;
    });
    var noGame=players.map(function(p,i){return scores[i]==null&&!(p.games||[]).some(function(g){var d=Date.parse(g.date);return d>=start&&d<end})});
    var scored=scores.filter(Number.isFinite);
    return {week:w,scores:scores,noGame:noGame,total:scored.length?scored.reduce(function(a,b){return a+b},0):null,complete:scored.length===players.length};
  }).sort(function(a,b){return Date.parse(a.week.startDate)-Date.parse(b.week.startDate)});
}
function builder(){
  var A=$('#app'),drafts=[],selected=[],results=[],mode='classic',rarity='limited',change=0,metricsRun=0,timer,weeksRequest,histories=new Map();
  try{var data=JSON.parse(localStorage.getItem('si-lineup-drafts-v1')||'[]');if(Array.isArray(data))drafts=data.filter(function(x){return x&&Array.isArray(x.players)&&typeof x.name==='string'})}catch(e){}
  A.onclick=null;
  A.innerHTML='<div class="workspace-page builder-workspace"><h1>Lineup builder</h1><div class="builder-layout"><div class="builder-main"><section class="panel workspace-block"><div class="workspace-filters"><label>Game mode<select id="builderMode"><option value="classic">Classic</option><option value="in">In-season</option><option value="rooms">Rooms</option></select></label><label>Rarity<select id="builderRarity">'+[['limited','Limited'],['rare','Rare'],['super_rare','Super Rare'],['unique','Unique']].map(function(r){return '<option value="'+r[0]+'">'+r[1]+'</option>'}).join('')+'</select></label><label>Target Gameweek date<input id="builderDate" type="date"></label><label>Budget (€)<input id="builderBudget" type="number" min="0" step="1" value="100"></label></div><h2>Your lineup <small id="draftSize"></small></h2><div id="draftPlayers" class="builder-slots"></div><div class="workspace-actions builder-save"><label>Draft name<input id="builderName" maxlength="70" placeholder="My lineup"></label><button class="pill" type="button" id="builderSave">Save draft</button></div><p class="hint" id="draftStatus" role="status"></p></section><section class="panel workspace-block"><h2>Gameweek history</h2><div id="lineupHistory" aria-live="polite"></div></section></div><aside class="builder-side"><section class="panel workspace-block"><h2>Find players</h2><div class="workspace-filters"><label>Player or club<input id="builderQuery" type="search" placeholder="Search player or club"></label><label>Search by<select id="builderSearchBy"><option value="player">Player</option><option value="club">Club</option><option value="gallery">My gallery</option></select></label><label>Position<select id="builderPosition">'+positionOptions()+'</select></label><label class="builder-fits"><input type="checkbox" id="builderFits"> Fits remaining budget</label></div><div id="builderResults" aria-live="polite"></div></section><section class="panel workspace-block"><h2>Saved drafts</h2><div id="builderDrafts"></div></section></aside></div></div>';
  var box=A.querySelector('.builder-workspace'), slots=$('#draftPlayers'), output=$('#lineupHistory'), search=$('#builderQuery'), by=$('#builderSearchBy'), position=$('#builderPosition'), matches=$('#builderResults'), saved=$('#builderDrafts'), date=$('#builderDate'), name=$('#builderName'), note=$('#draftStatus'), save=$('#builderSave');
  function roles(){return mode==='classic'?['Goalkeeper','Defender','Defender','Midfielder','Midfielder','Forward','Extra']:['Goalkeeper','Defender','Midfielder','Forward','Extra']}
  function places(list){
    var formation=roles(),assigned=formation.map(()=>-1);
    function place(player,visited){for(var slot=0;slot<formation.length;slot++){var role=formation[slot];if(visited.has(slot)||(role!=='Extra'&&!list[player].cardPositions?.includes(role)))continue;visited.add(slot);if(assigned[slot]===-1||place(assigned[slot],visited)){assigned[slot]=player;return true}}return false}
    for(var player=list.length-1;player>=0;player--)place(player,new Set());return assigned;
  }
  function fits(p){return places(selected.concat(p)).filter(i=>i>=0).length===selected.length+1}
  var priceCache={};
  function updateSearch(){
    var filtered=results.filter(function(p){return by.value==='club'||!position.value||p.cardPositions?.includes(position.value)});
    var isClub=by.value==='club';filtered.sort((a,b)=>Number(searchFold(b.displayName)===searchFold(search.value))-Number(searchFold(a.displayName)===searchFold(search.value)));
    var fitsOn=$('#builderFits').checked&&!isClub,seqFits=(updateSearch.seq=(updateSearch.seq||0)+1);
    if(fitsOn){var pending=filtered.slice(0,20).filter(function(p){return !(p.slug+'|'+rarity in priceCache)});if(pending.length){matches.innerHTML=loader('Checking prices');Promise.all(pending.map(function(p){return fetchFloor(p.slug,rarity,p.ownedSeason!=null?p.ownedSeason:(mode==='in'?'in':mode==='classic'?'classic':'')).then(function(v){priceCache[p.slug+'|'+rarity]=v})})).then(function(){if(updateSearch.seq===seqFits)updateSearch()});return}
      var over=filtered.slice(0,20).filter(function(p){var v=priceCache[p.slug+'|'+rarity];return p.ownedSeason==null&&Number.isFinite(v)&&v>remaining});
      filtered=filtered.slice(0,20).filter(function(p){var v=priceCache[p.slug+'|'+rarity];return p.ownedSeason!=null||(Number.isFinite(v)&&v<=remaining)})}
    matches.innerHTML=filtered.length?'<ul class="builder-results-list">'+filtered.map(function(p){var chosen=selected.some(function(x){return x.slug===p.slug}),pv=priceCache[p.slug+'|'+rarity];return '<li><button type="button" data-'+(isClub?'club':'pick')+'="'+esc(p.slug)+'" '+(!isClub&&(chosen||!fits(p))?'disabled':'')+'>'+img(p.squaredPictureUrl||p.pictureUrl,'')+'<span><strong>'+esc(p.displayName||p.name)+'</strong><small>'+esc(p.activeClub?.name||p.cardPositions?.join(' · ')||'')+(p.ownedSeason!=null?' · owned':pv!==undefined?' · '+(Number.isFinite(pv)?euro(pv):'no price'):'')+'</small></span><span>'+(isClub?'View':chosen?'Added':'Add')+'</span></button></li>'}).join('')+'</ul>':'<p class="hint">'+(search.value.trim().length<2?'Enter at least two characters.':fitsOn?'No players fit the remaining '+euro(remaining)+'.':'No matches for these filters.')+'</p>';
    if(fitsOn&&over&&over.length&&remaining>0){var season0=mode==='in'?'in':mode==='classic'?'classic':'';matches.insertAdjacentHTML('beforeend','<div class="over-budget"><h3>Over the remaining '+euro(remaining)+'</h3><ul>'+over.map(function(p){var v=priceCache[p.slug+'|'+rarity];return '<li><span><strong>'+esc(p.displayName)+'</strong><small>Floor '+euro(v)+' · '+euro(v-remaining)+' over</small></span><button type="button" class="pill" data-alert-at="'+esc(p.slug)+'" data-alert-name="'+esc(p.displayName)+'" data-alert-season="'+season0+'">Alert at '+euro(remaining)+'</button></li>'}).join('')+'</ul><p class="hint">Sets a price alert at what is left in your budget, same rarity and season. It appears in the bell when a listing drops to it.</p></div>')}
  }
  var budget=100,remaining=10000,lastFloors=[];
  function normalizePlayer(p){return {slug:p.slug,displayName:p.displayName,squaredPictureUrl:p.squaredPictureUrl,cardPositions:p.cardPositions,activeClub:p.activeClub,owned:p.ownedSeason!=null,season:p.ownedSeason??(mode==='in'?'in':mode==='classic'?'classic':'')}}
  function render(){
    $('#draftSize').textContent=selected.length+'/'+roles().length;save.disabled=!selected.length;
    slots.innerHTML=places(selected).map(function(i,j){var p=selected[i];return p?'<div class="builder-draft-player">'+img(p.squaredPictureUrl,'')+'<strong>'+esc(p.displayName)+'</strong><label class="builder-season"><span class="visually-hidden">Season for '+esc(p.displayName)+'</span><select data-season="'+i+'"><option value="" '+(!p.season?'selected':'')+'>Any season</option><option value="classic" '+(p.season==='classic'?'selected':'')+'>Classic</option><option value="in" '+(p.season==='in'?'selected':'')+'>In-season</option></select></label><small data-floor="'+i+'">…</small><button class="pill builder-remove" type="button" data-remove="'+i+'" aria-label="Remove '+esc(p.displayName)+'">Remove</button></div>':'<div class="builder-slot builder-empty-slot">'+roles()[j]+'</div>'}).join('');
    updateSearch();renderMetrics();
  }
  function getHistory(p){
    if(!histories.has(p.slug)){
      histories.set(p.slug,api('/api/builder-history?slug='+encodeURIComponent(p.slug)).then(function(d){return {...p,games:d.games}}).catch(function(){histories.delete(p.slug);return {...p,games:[]}}));
    }
    return histories.get(p.slug);
  }
  var captainIdx=-1,bonusPct=0,planA=null,lastSpend=null,lastPlan=null;
  function median(v){v=v.slice().sort(function(a,b){return a-b});var m=Math.floor(v.length/2);return v.length?(v.length%2?v[m]:(v[m-1]+v[m])/2):null}
  function simulate(rows){return rows.map(function(r){var t=0,any=false;r.scores.forEach(function(sc,i){if(!Number.isFinite(sc))return;any=true;var v=sc*(1+bonusPct/100);if(i===captainIdx)v*=1.5;t+=v});return {gw:r.week.gameWeek,label:r.week.displayName||'GW '+r.week.gameWeek,total:any?t:null,complete:r.complete,noGame:r.noGame,unknown:r.scores.map(function(sc,i){return sc==null&&!r.noGame[i]})}})}
  function planStats(sim,full){var done=sim.filter(function(r){return r.complete&&full}),vals=done.map(function(r){return r.total});return {avg:vals.length?vals.reduce(function(a,b){return a+b},0)/vals.length:null,median:median(vals),complete:done.length,weeks:sim.length,byWeek:Object.fromEntries(sim.map(function(r){return [r.gw,r]}))}}
  function compareMarkup(cur){if(!planA)return '';var common=Object.keys(planA.stats.byWeek).filter(function(gw){var a=planA.stats.byWeek[gw],b=cur.stats.byWeek[gw];return a&&b&&a.complete&&b.complete}),avg=function(st){var v=common.map(function(gw){return st.byWeek[gw].total});return v.length?v.reduce(function(x,y){return x+y},0)/v.length:null},med=function(st){return median(common.map(function(gw){return st.byWeek[gw].total}))};
    var rows=[['Players',planA.names.join(', '),cur.names.join(', ')],['Cost to buy',planA.spend==null?'—':euro(planA.spend),cur.spend==null?'—':euro(cur.spend)],['Average',avg(planA.stats)==null?'—':f(avg(planA.stats)),avg(cur.stats)==null?'—':f(avg(cur.stats))],['Median',med(planA.stats)==null?'—':f(med(planA.stats)),med(cur.stats)==null?'—':f(med(cur.stats))]];
    return '<section class="plan-compare"><h3>Plan A vs current plan <small>'+common.length+' Gameweeks complete in both</small></h3><table><thead><tr><th></th><th>Plan A</th><th>Current</th></tr></thead><tbody>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+esc(r[1])+'</td><td'+(r[0]==='Cost to buy'?' data-cur-cost':'')+'>'+esc(r[2])+'</td></tr>'}).join('')+'</tbody></table>'+(common.length<4?'<p class="hint">Fewer than 4 shared Gameweeks, so this comparison is a small sample.</p>':'')+'<button type="button" class="pill" data-clear-plan>Clear plan A</button></section>'}
  function paintWeeks(fixtures,players,partial){
    var raw=lineupWeeks(fixtures,players),sim=simulate(raw),full=players.length===roles().length,stats=planStats(sim,full),rows=raw;
    var sample=full?sim.filter(function(r){return r.complete}):[];
    var average=stats.avg!=null?f(stats.avg)+' pts':'—';
    lastPlan={names:selected.map(function(p){return p.displayName}),spend:lastSpend,stats:stats};
    var controls='<div class="sim-controls"><label>Captain<select data-captain><option value="-1">None</option>'+selected.map(function(p,i){return '<option value="'+i+'"'+(i===captainIdx?' selected':'')+'>'+esc(p.displayName)+'</option>'}).join('')+'</select></label><label>Card bonus %<input data-bonus type="number" min="0" max="100" step="1" value="'+bonusPct+'"></label><button type="button" class="pill" data-save-plan>'+(planA?'Replace plan A':'Keep as plan A')+'</button></div><p class="hint">Captain assumed at +50% and the same bonus for every card. Check the rules of the competition you are simulating.</p>';
    var chart=sim.map(function(r,ri){var details=raw[ri].scores.map(function(sc,i){return players[i].displayName+' '+(sc!=null?f(sc):r.noGame[i]?'no game':'score unknown')}).join(' · '),gaps=r.noGame.filter(Boolean).length,unk=r.unknown.filter(Boolean).length;return '<div class="lineup-week'+(r.complete?'':' partial')+'" tabindex="0" title="'+esc(r.label+' · '+details)+'"><span class="lineup-week-value">'+(r.total==null?'—':f(r.total))+'</span><span class="lineup-week-bar" style="--total:'+Math.max(0,Math.min(100,(r.total||0)/roles().length))+'%"></span><span>GW '+esc(r.gw)+'</span>'+(gaps?'<small class="week-gap">'+gaps+' no game</small>':unk?'<small class="week-gap">'+unk+' unknown</small>':'')+'</div>'}).join('');
    return controls+'<div class="builder-average"><strong>'+average+'</strong><span>Average · median '+(stats.median==null?'—':f(stats.median))+' · '+stats.complete+' of '+sim.length+' Gameweeks complete</span></div><p class="hint">Weeks where a card had no game keep the other scores and are marked; weeks with an unknown score are partial. Only complete weeks count in the average. No reward cutoffs are checked.</p>'+(partial?'<p class="hint">Some player histories are unavailable.</p>':'')+(rows.length?'<div class="lineup-history-chart" tabindex="0" aria-label="Past Gameweek scores">'+chart+'</div>':'<p class="empty">No completed Gameweeks available.</p>')+compareMarkup(lastPlan);
  }
  async function renderMetrics(){
    var run=++metricsRun,list=selected.slice(),currentRarity=rarity;
    if(!list.length){remaining=budget*100;output.innerHTML='<p class="empty">Add players to compare past Gameweeks.</p>';if($('#builderFits')&&$('#builderFits').checked)updateSearch();return}
    output.innerHTML='<div class="builder-summary builder-budget"><div><span>Budget</span><strong>'+euro(budget*100)+'</strong></div><div><span>To spend</span><strong id="builderSpend">…</strong></div><div><span>Remaining</span><strong id="builderLeft">…</strong></div><div><span>Lineup value</span><strong id="builderTotal">…</strong></div><p id="builderBudgetNote" class="hint"></p></div><div id="builderWeeks">'+loader('Loading Gameweek scores')+'</div>';
    var total=$('#builderTotal'),graph=$('#builderWeeks');
    var prices=list.map(async function(p,i){var v=await fetchFloor(p.slug,currentRarity,p.season);if(run===metricsRun&&box.isConnected){var el=slots.querySelector('[data-floor="'+i+'"]');if(el)el.textContent=euro(v)}return v});
    Promise.all(prices).then(function(values){if(run!==metricsRun||!total.isConnected)return;lastFloors=values;var known=values.filter(Number.isFinite),value=known.reduce(function(a,b){return a+b},0),spend=0,owned=0,missing=[];
      list.forEach(function(p,i){var v=values[i];if(!Number.isFinite(v)){missing.push(p.displayName);return}if(p.owned)owned++;else spend+=v});
      remaining=budget*100-spend;lastSpend=missing.length?null:spend;if(lastPlan)lastPlan.spend=lastSpend;var cc=output.querySelector('[data-cur-cost]');if(cc)cc.textContent=lastSpend==null?'— ('+missing.length+' without price)':euro(lastSpend);total.textContent=euro(value);$('#builderSpend').textContent=euro(spend);var left=$('#builderLeft');left.textContent=euro(remaining);left.classList.toggle('is-over',remaining<0);
      $('#builderBudgetNote').textContent=(owned?owned+' owned '+(owned===1?'card adds':'cards add')+' value without spending budget. ':'')+(missing.length?missing.length+' without a price, not counted as €0: '+missing.join(', ')+'. ':'')+'Prices checked '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})+', purchases are hypothetical.';
      if($('#builderFits').checked)updateSearch()});
    if(!weeksRequest)weeksRequest=api('/api/public-gameweeks').catch(function(e){weeksRequest=null;throw e});
    try{
      var [d,players]=await Promise.all([weeksRequest,Promise.all(list.map(getHistory))]);
      if(run!==metricsRun||!graph.isConnected)return;
      graph.innerHTML=paintWeeks(d.fixtures||[],players,players.some(function(p){return !p.games.length}));
      var chart=graph.querySelector('.lineup-history-chart');if(chart){chart.scrollLeft=chart.scrollWidth;chart.insertAdjacentHTML('afterend','<p class="hint" data-week-details aria-live="polite">Select a Gameweek to see each score.</p>');function detail(e){var item=e.target.closest('.lineup-week');if(item)graph.querySelector('[data-week-details]').textContent=item.title}chart.addEventListener('click',detail);chart.addEventListener('focusin',detail);}
    }catch(e){if(run===metricsRun&&graph.isConnected)graph.innerHTML='<p class="err">'+esc(e.message)+'</p>'}
  }
  function showDrafts(){saved.innerHTML=drafts.length?'<ul class="builder-results-list">'+drafts.map(function(d,i){return '<li><button type="button" data-draft="'+i+'"><span><strong>'+esc(d.name)+'</strong><small>'+esc([d.mode==='in'?'In-season':d.mode==='rooms'?'Rooms':'Classic',d.rarity?.replaceAll('_',' '),d.date].filter(Boolean).join(' · '))+'</small></span><span>Open</span></button><button type="button" data-delete="'+i+'" aria-label="Delete '+esc(d.name)+'">Delete</button></li>'}).join('')+'</ul>':'<p class="hint">Save a lineup to reopen it on this device.</p>'}
  function storeDrafts(next,message){try{localStorage.setItem('si-lineup-drafts-v1',JSON.stringify(next));drafts=next;showDrafts();note.textContent=message}catch(e){note.textContent='Could not save on this device.'}}
  function searchPlayers(){
    var q=search.value.trim(),type=by.value,seq=++change;clearTimeout(timer);
    if(q.length<2&&type!=='gallery'){results=[];updateSearch();return}
    timer=setTimeout(async function(){
      matches.innerHTML=loader('Searching');
      try{
        if(type==='gallery'){
          var cards=await readGallery(rarity,'',function(){return seq===change&&box.isConnected}),own=new Map();
          for(var card of cards){var p=card.anyPlayer;if(p?.slug&&searchFold(p.displayName).includes(searchFold(q))&&!own.has(p.slug))own.set(p.slug,{...p,squaredPictureUrl:card.pictureUrl,ownedSeason:card.inSeasonEligible==null?'':card.inSeasonEligible?'in':'classic'});}
          if(seq===change&&box.isConnected){results=[...own.values()];updateSearch()}
          return;
        }
        var d=await api((type==='club'?'/api/clubs?q=':'/api/search?q=')+encodeURIComponent(q));
        if(seq!==change||!box.isConnected)return;
        results=type==='club'?d.clubs||[]:(d.searchPlayers?.hits||[]).map(function(h){return h.anyPlayer}).filter(Boolean);updateSearch();
      }catch(e){if(seq===change&&box.isConnected)matches.innerHTML=e.message==='Not connected'&&type==='gallery'?'<p class="hint"><a href="/auth/login">Connect with Sorare</a> to browse your cards.</p>':'<p class="err">'+esc(e.message)+'</p>'}
    },250);
  }
  search.oninput=by.onchange=searchPlayers;position.onchange=updateSearch;
  matches.onclick=async function(e){
    var club=e.target.closest('[data-club]'),pick=e.target.closest('[data-pick]');
    if(pick&&selected.length<roles().length){var p=results.find(function(p){return p.slug===pick.dataset.pick});if(p&&fits(p)&&!selected.some(function(x){return x.slug===p.slug})){selected.push(normalizePlayer(p));render()}return}
    if(!club)return;
    var seq=++change,slug=club.dataset.club,clubName=results.find(function(t){return t.slug===slug})?.name||'Club';
    matches.innerHTML=loader('Loading squad');
    try{var d=await api('/api/club?slug='+encodeURIComponent(slug));if(seq!==change||!box.isConnected)return;var squad=d.team?.activePlayers?.nodes||[];
      results=squad.map(function(p){return {...p,activeClub:p.activeClub||{name:clubName}}});by.value='player';search.value=clubName;updateSearch()
    }catch(e){if(seq===change&&box.isConnected)matches.innerHTML='<p class="err">'+esc(e.message)+'</p>'}
  };
  slots.onclick=function(e){var b=e.target.closest('[data-remove]');if(b){selected.splice(Number(b.dataset.remove),1);render()}};
  slots.onchange=function(e){var el=e.target.closest('[data-season]');if(el&&selected[Number(el.dataset.season)]){selected[Number(el.dataset.season)].season=el.value;renderMetrics()}};
  $('#builderMode').onchange=function(){var old=mode;mode=this.value;if(places(selected).filter(i=>i>=0).length<selected.length){mode=old;this.value=old;note.textContent='Remove players to fit this formation.';return}selected.forEach(function(p){p.season=mode==='in'?'in':mode==='classic'?'classic':''});render()};
  output.addEventListener('change',function(e){if(e.target.matches('[data-captain]')){captainIdx=Number(e.target.value);renderMetrics()}else if(e.target.matches('[data-bonus]')){bonusPct=Math.max(0,Math.min(100,Number(e.target.value)||0));renderMetrics()}});
  output.addEventListener('click',function(e){if(e.target.closest('[data-save-plan]')&&lastPlan){planA=JSON.parse(JSON.stringify(lastPlan));note.textContent='Plan A kept. Change players to compare.';renderMetrics()}else if(e.target.closest('[data-clear-plan]')){planA=null;renderMetrics()}});
  $('#builderBudget').oninput=function(){budget=Math.max(0,Number(this.value)||0);renderMetrics()};
  $('#builderFits').onchange=function(){updateSearch()};
  matches.addEventListener('click',function(e){var b=e.target.closest('[data-alert-at]');if(!b)return;addToWatchlist({slug:b.dataset.alertAt,name:b.dataset.alertName,rarity:rarity,season:b.dataset.alertSeason,max:Math.max(1,Math.floor(remaining))},'Builder · '+(name.value.trim()||'My lineup'));b.textContent='Alert set';b.disabled=true});
  $('#builderRarity').onchange=function(){rarity=this.value;renderMetrics();if(by.value==='gallery')searchPlayers()};
  save.onclick=function(){var label=name.value.trim()||'My lineup',entry={name:label,date:date.value,budget:budget,mode:mode,rarity:rarity,players:selected.map(function(p){return {...p}})};storeDrafts([entry,...drafts.filter(function(d){return d.name!==label})],'Draft saved on this device.')};
  saved.onclick=function(e){var load=e.target.closest('[data-draft]'),remove=e.target.closest('[data-delete]');if(remove){storeDrafts(drafts.filter(function(_,i){return i!==Number(remove.dataset.delete)}),'Draft deleted.');return}if(!load)return;var draft=drafts[Number(load.dataset.draft)];if(!draft)return;selected=draft.players.slice(0,draft.mode==='classic'?7:5).map(function(p){return {...p}});mode=draft.mode||'classic';rarity=draft.rarity||'limited';date.value=draft.date||'';budget=Number.isFinite(draft.budget)?draft.budget:100;$('#builderBudget').value=budget;name.value=draft.name;$('#builderMode').value=mode;$('#builderRarity').value=rarity;note.textContent='Draft opened.';render()};
  showDrafts();render();
}
function teamGameRow(team,g,played){
  var h=g.homeTeam||{},a=g.awayTeam||{},home=h.slug===team.slug,opp=home?a:h,path=matchPath(g),comp=(g.competition||{}).displayName||'';comp=({'English League Players':'Premier League'})[comp]||comp;
  var when=played?new Date(g.date).toLocaleDateString("en-GB",{day:"numeric",month:"short"}):new Date(g.date).toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
  var right='';if(played){var mine=home?g.homeScore:g.awayScore,theirs=home?g.awayScore:g.homeScore,out=mine>theirs?'W':mine<theirs?'L':'D';right='<b class="tg-score">'+esc(mine)+'–'+esc(theirs)+'</b><span class="standing-form '+out+'" title="'+({W:'Win',D:'Draw',L:'Loss'})[out]+'">'+out+'</span>'}
  return '<a class="team-game" href="'+path+'" data-go="'+path+'"><time datetime="'+esc(g.date)+'">'+esc(when)+'</time><span class="tg-venue" title="'+(home?'Home':'Away')+'">'+(home?'H':'A')+'</span><span class="tg-opp">'+badge(opp)+'<span><strong>'+esc(opp.name||'Opponent')+'</strong>'+(comp?'<small>'+esc(comp)+'</small>':'')+'</span></span>'+right+'</a>';
}
function teamRecent(team,games){
  var rows=(games||[]).filter(function(g){return g&&g.id&&g.statusTyped==="played"&&g.homeScore!=null&&g.awayScore!=null}).sort(function(a,b){return Date.parse(b.date)-Date.parse(a.date)}).slice(0,8);
  return '<section class="panel upcoming-panel team-games"><div class="ph"><b>Recent results</b></div>'+(rows.length?'<div class="team-game-list">'+rows.map(function(g){return teamGameRow(team,g,true)}).join("")+"</div>":'<p class="empty">No recent results available.</p>')+"</section>";
}
function teamUpcoming(games,team){
  var list=(games||[]).filter(function(g){return g&&g.id&&Date.parse(g.date)>=Date.now()}).sort(function(a,b){return Date.parse(a.date)-Date.parse(b.date)});
  return '<section class="panel upcoming-panel team-games"><div class="ph"><b>Upcoming games</b></div>'+(list.length?'<div class="team-game-list">'+list.map(function(g){return teamGameRow(team||{},g,false)}).join("")+"</div>":'<p class="empty">No upcoming games available.</p>')+"</section>";
}
function standingForm(value){return String(value||"").match(/[WDL]/g)?.slice(-5).map(function(x){return '<span class="standing-form '+x+'" title="'+({W:"Win",D:"Draw",L:"Loss"})[x]+'">'+x+'</span>'}).join("")||"—"}
function standingsTeamPage(){var A=$("#app"),url=new URL(location.href),league=url.searchParams.get("league")||"",id=url.searchParams.get("team");A.onclick=null;A.innerHTML=loader("Loading team");api("/api/centre?section=table&league="+encodeURIComponent(league)).then(function(d){if(location.href!==url.href)return;var row=d.groups.flatMap(g=>g.table).find(r=>String(r.team.id??r.team.name)===id);if(!row){A.innerHTML='<p class="empty">Team unavailable.</p>';return}A.innerHTML='<div class="team-page"><div class="team-hero">'+crestImg(row.team.crest,row.team.name,"bd")+'<h1>'+esc(row.team.name)+'</h1></div><section class="panel standings-team-page"><div class="ph"><b>Season record</b></div><dl>'+[["Position","position"],["Played","playedGames"],["Won","won"],["Drawn","draw"],["Lost","lost"],["Goals for","goalsFor"],["Goals against","goalsAgainst"],["Points","points"]].map(function(field){return "<div><dt>"+field[0]+"</dt><dd>"+esc(row[field[1]]??"—")+"</dd></div>"}).join("")+"<div><dt>Last 5</dt><dd>"+standingForm(row.form)+"</dd></div></dl></section></div>"}).catch(function(){if(location.href===url.href)A.innerHTML='<p class="empty">Team unavailable.</p>'})}
var clubMarket='limitedIn';try{clubMarket=localStorage.getItem('si-club-market')||'limitedIn'}catch(e){}
function clubMarketLabel(m){return ({limitedIn:'Limited In-season',limitedClassic:'Limited Classic',rareIn:'Rare In-season',rareClassic:'Rare Classic'})[m]||'Limited In-season'}
function clubRosterRows(members,national){
  var groups=['Goalkeeper','Defender','Midfielder','Forward','Other'],labels=['Goalkeepers','Defenders','Midfielders','Forwards','Other players'];
  function score(p,n){
    var value=p['l'+n],played=p['games'+n];
    return '<span class="club-form"><b>'+esc(Number.isFinite(value)?Math.round(value):'—')+'</b><small>'+esc(Number.isFinite(played)?played+'/'+n:'—')+'</small></span>';
  }
  if(!members.length)return '<p class="empty">No active players available.</p>';
  var market=clubMarket;
  return '<div class="club-roster-labels"><span>Player</span><span>L5</span><span>L15</span><span>'+esc(clubMarketLabel(market))+' floor</span></div>'+groups.map(function(position,i){
    var rows=members.filter(function(p){return (groups.find(function(pos){return (p.cardPositions||[]).includes(pos)})||'Other')===position}).sort(function(a,b){return a.displayName.localeCompare(b.displayName)});
    if(!rows.length)return '';
    return '<div class="club-position">'+labels[i]+'</div>'+rows.map(function(p){
      var c=p.activeClub||{},path='/players/'+encodeURIComponent(p.slug)+'?rarity='+(clubMarket.startsWith('rare')?'rare':'limited')+'&season='+(clubMarket.endsWith('In')?'in':'classic');
      var q=p[market],floor=q&&q.inSeasonEligible===(market.endsWith('In'))?marketCents(q.liveSingleSaleOffer?.receiverSide?.amounts?.eurCents):null;
      return '<a class="club-player-row" href="'+path+'" data-go="'+path+'"><span class="club-player">'+img(p.squaredPictureUrl,'')+'<span><strong>'+esc(p.displayName)+'</strong>'+(national&&c.name?'<small>'+esc(c.name)+'</small>':'')+'</span></span>'+score(p,5)+score(p,15)+'<span class="club-floor">'+euro(floor)+'</span></a>';
    }).join('');
  }).join('');
}
function club(slug){if(slug==="standings"&&new URLSearchParams(location.search).has("team"))return standingsTeamPage();var A=$('#app'),members=[],cursor=null,busy=false,team=null;A.innerHTML=loader('Loading team');function open(after){if(busy)return;busy=true;if(after){var button=$('#teamMore');if(button){button.disabled=true;button.textContent='Loading…'}}api('/api/club?slug='+encodeURIComponent(slug)+(after?'&after='+encodeURIComponent(after):'')).then(function(d){if(!A.isConnected||(location.pathname!=='/teams/'+slug&&location.pathname!=='/clubs/'+slug))return;team=d.team;var page=team.activePlayers||{},seen={};members.forEach(function(p){seen[p.slug]=true});(page.nodes||[]).forEach(function(p){if(p&&!seen[p.slug]){seen[p.slug]=true;members.push(p)}});cursor=page.pageInfo&&page.pageInfo.hasNextPage?page.pageInfo.endCursor:null;render()}).catch(function(e){if(!A.isConnected||(location.pathname!=='/teams/'+slug&&location.pathname!=='/clubs/'+slug))return;if(!team)A.innerHTML='<div class="err">Could not load team: '+esc(e.message)+'</div>';else{var n=$('#teamError');if(n)n.textContent='Could not load more players. Try again.';var button=$('#teamMore');if(button){button.disabled=false;button.textContent='Load more'}}}).finally(function(){busy=false})}function render(){var national=team.__typename==='NationalTeam';A.innerHTML='<div class="team-page"><div class="team-hero"><div class="team-crest">'+crestImg(team.pictureUrl,team.name)+'</div><div><span class="team-kind">'+(national?'NATIONAL TEAM':'CLUB')+'</span><h1>'+esc(team.name)+' '+favoriteButton('club',slug,team.name)+'</h1><p>Active players · Sorare</p></div><strong class="team-count">'+members.length+'<small> PLAYERS'+(cursor?'+':'')+'</small></strong></div>'+teamUpcoming(team.upcomingAnyGames,team)+teamRecent(team,team.recentGames)+'<section class="panel team-roster"><div class="ph"><b>Squad</b><label class="club-market">Floor <select id="clubMarket" aria-label="Floor price market">'+['limitedIn','limitedClassic','rareIn','rareClassic'].map(function(m){return '<option value="'+m+'"'+(m===clubMarket?' selected':'')+'>'+clubMarketLabel(m)+'</option>'}).join('')+'</select></label></div><div class="team-rows">'+clubRosterRows(members,national)+'</div><div class="team-more">'+(cursor?'<button class="pill" id="teamMore">Load more</button>':'')+'<span id="teamError" class="hint"></span></div></section></div>';var mk=$('#clubMarket');if(mk)mk.onchange=function(){clubMarket=this.value;try{localStorage.setItem('si-club-market',clubMarket)}catch(e){}var rows=A.querySelector('.team-rows');if(rows)rows.innerHTML=clubRosterRows(members,national)};var more=$('#teamMore');if(more)more.onclick=function(){open(cursor)}}open(null)}
function matchPanel(player,gm,score){var slug=player.slug||'',path='/players/'+encodeURIComponent(slug),home=gm.homeTeam||{},away=gm.awayTeam||{},result=(gm.homeScore==null?'–':gm.homeScore)+' – '+(gm.awayScore==null?'–':gm.awayScore),match='<span class="score-matchup">'+badge(home)+'<span>'+esc(home.name||'Home')+'</span><b>'+esc(result)+'</b><span>'+esc(away.name||'Away')+'</span>'+badge(away)+'</span>',heading=scoreMarkup({name:player.displayName,sub:'',score:score.score,status:score.scoreStatus,detailed:score.detailedScore}).replace('<button onclick="dlg.close()" class="x">✕</button>','').replace('<b>'+esc(player.displayName)+'</b>','<a class="match-profile-name" href="'+esc(path)+'" data-player-profile="'+esc(path)+'">'+esc(player.displayName)+'</a>').replace('<small></small>',match);return '<a class="match-player-photo" href="'+esc(path)+'" data-player-profile="'+esc(path)+'" aria-label="View '+esc(player.displayName)+' profile">'+img(player.squaredPictureUrl,'')+'</a>'+heading}
dlg.addEventListener('click',function(e){var link=e.target.closest('[data-player-profile]');if(!link)return;e.preventDefault();dlg.close();go(link.dataset.playerProfile)});
function matchDialog(g,p){hideChartTip();var gm=g.anyGame||{},id=String(gm.id||'').replace(/^Game:/,''),score=g.playerGameScore||{};dlg.classList.add('match-dialog');dlg.innerHTML='<div class="match-dialog-head"><b>Match details</b><button type="button" class="x" aria-label="Close" onclick="dlg.close()">✕</button></div><div class="match-dialog-grid"><div class="match-dialog-field"></div><aside class="match-dialog-score">'+matchPanel(p,gm,score)+'</aside></div>';dlg.showModal();var target=dlg.querySelector('.match-dialog-field');if(id)game(id,target);else target.innerHTML='<p class="empty">Match details unavailable.</p>'}
function isMatchLive(g){return g.statusTyped==="playing"}
function matchPath(g){return "/games/"+encodeURIComponent(String(g.id||"").replace(/^Game:/,""))}
function matchScorers(scores,team,stats){var events=((stats||{}).decisiveEvents||[]).filter(function(e){return e.player});if(events.length)return events.slice().sort(function(a,b){return a.minute-b.minute||(a.addedTime||0)-(b.addedTime||0)}).map(function(e){return esc(e.player.displayName)+(e.goalType==="OWN_GOAL"?" (OG)":"")+" "+esc(e.minute)+(e.addedTime>0?"+"+esc(e.addedTime):"")+"′"}).join("<br>");return scores.filter(function(x){return ((x.anyPlayerGameStats||{}).anyTeam||{}).slug===team.slug}).map(function(x){var goal=(x.detailedScore||[]).find(function(a){return a.stat==="goals"&&a.statValue>0});return goal?esc(x.anyPlayer.displayName)+(goal.statValue>1?" ×"+esc(goal.statValue):""):""}).filter(Boolean).join("<br>")}
function matchHeader(g,scores,home,away){
  var live=isMatchLive(g),time=live?'<span class="gw-live">Live'+(g.minute>0?" · "+esc(g.minute)+"′":"")+'</span>':g.statusTyped==="scheduled"?esc(new Date(g.date).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})):"";
  var h=matchScorers(scores,home,g.homeStats),a=matchScorers(scores,away,g.awayStats);
  return time||h||a?'<div class="match-status"><span>'+h+'</span><span>'+time+'</span><span>'+a+'</span></div>':"";
}
function headToHeadMarkup(matches){
  return matches.length?matches.map(function(match){
    var h=match.homeTeam,a=match.awayTeam,date=new Date(match.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
    var winner=match.homeScore===match.awayScore?null:match.homeScore>match.awayScore?h:a;
    var outcome=winner?'<small class="h2h-outcome W" title="'+esc(winner.name+" won")+'" aria-label="'+esc(winner.name+" won")+'">'+badge(winner)+'<b aria-hidden="true">W</b></small>':'<small class="h2h-outcome D" title="Draw" aria-label="Draw"><b aria-hidden="true">D</b></small>';
    var comp=(match.competition||{}).displayName||'';comp=({'English League Players':'Premier League'})[comp]||comp;
    var contents='<time datetime="'+esc(match.date)+'">'+esc(date)+(comp?'<small class="h2h-comp">'+esc(comp)+'</small>':'')+'</time><span class="h2h-home">'+badge(h)+esc(h.name)+'</span><b>'+esc(match.homeScore)+' – '+esc(match.awayScore)+'</b><span class="h2h-away">'+esc(a.name)+badge(a)+'</span>'+outcome;
    return match.hasPitch?'<a class="h2h-row" href="'+matchPath(match)+'" data-go="'+matchPath(match)+'">'+contents+'</a>':'<div class="h2h-row">'+contents+'</div>';
  }).join("")+(matches.length>5?'<button type="button" class="h2h-more" onclick="this.parentNode.classList.add(\'is-all\');this.remove()">Show all '+matches.length+' meetings</button>':''):'<p class="empty">No previous meetings available.</p>';
}
function game(id,target){var A=target||$("#app"),page=location.href;
var active=function(){return location.href===page&&A.isConnected&&(!target||dlg.open)},historyRequest;
A.innerHTML=loader("Loading match");
function refresh(initial){if(!initial&&!active())return;api('/api/game?id='+encodeURIComponent('Game:'+id)).then(function(d){if(!active())return;var g=d.game,H=g.homeTeam||{},W=g.awayTeam||{},S=(g.playerGameScores||[]).filter(function(x){return x.anyPlayer}),SL=d.starters,ord=['Goalkeeper','Defender','Midfielder','Forward'];
var changes=new Map(),benches=d.benches||{};
function split(team,bench,stats){
  var scores=S.filter(function(x){return x.anyPlayerGameStats?.anyTeam?.slug===team.slug}),bySlug=new Map(scores.map(function(x){return [x.anyPlayer.slug,x]}));
  var substitutes=new Map((bench||[]).map(function(p){return [p.slug,p]}));
  function mark(player,kind,minute){if(!player?.slug)return;var list=changes.get(player.slug)||[];list.push({kind:kind,minute:minute});changes.set(player.slug,list)}
  (stats?.decisiveEvents||[]).filter(function(e){return e.entered&&e.exited}).forEach(function(e){var minute=e.minute+(e.addedTime>0?"+"+e.addedTime:"")+"′";mark(e.entered,"in",minute);mark(e.exited,"out",minute);substitutes.set(e.entered.slug,e.entered)});
  if(SL) scores.forEach(function(x){if(!SL.includes(x.anyPlayer.slug)&&x.scoreStatus!=="DID_NOT_PLAY"&&x.score!=null)substitutes.set(x.anyPlayer.slug,x.anyPlayer)});
  return {sl:scores.filter(function(x){return SL?.includes(x.anyPlayer.slug)}),bn:[...substitutes.values()].filter(function(p){return !SL?.includes(p.slug)}).map(function(p){return {...bySlug.get(p.slug),anyPlayer:p}})};
}
var h=split(H,benches.home,g.homeStats),w=split(W,benches.away,g.awayStats),formation=d.formations||{};
function tok(x,bench){
  var a=x.anyPlayer,events=changes.get(a.slug)||[],entered=events.some(function(e){return e.kind==="in"}),dnp=x.scoreStatus==="DID_NOT_PLAY"||(bench&&g.statusTyped==="played"&&!entered&&x.score==null);
  var marks=events.map(function(e){return '<span class="match-sub-mark '+e.kind+'" title="'+(e.kind==="in"?"Subbed in":"Subbed out")+'">'+(e.kind==="in"?"↑":"↓")+' '+esc(e.minute)+'</span>'}).join("");
  var score=dnp?'<span class="sp sx">DNP</span>':x.score==null?"":'<span class="sp '+sc(x.score)+'">'+f(x.score)+'</span>';
  return '<div class="pl" '+(target?'data-match-player="'+esc(a.slug)+'" role="button" tabindex="0"':'data-go="/players/'+esc(a.slug)+'"')+'><div class="match-player-face">'+(img(a.squaredPictureUrl,"")||'<span class="match-player-placeholder" aria-hidden="true"></span>')+(marks?'<div class="match-sub-marks">'+marks+'</div>':"")+'</div><small>'+(d.shirtNumbers?.[a.slug]?'<span class="match-shirt-number" aria-label="Shirt number '+esc(d.shirtNumbers[a.slug])+'">'+esc(d.shirtNumbers[a.slug])+'</span> ':'')+esc(a.displayName)+'</small>'+(actionIcons(x.detailedScore,x.position)?'<div class="pitch-events">'+actionIcons(x.detailedScore,x.position)+'</div>':"")+score+'</div>';
}
function cols(s,rev){return (rev?ord.slice().reverse():ord).map(function(po){return '<div class="pc">'+s.sl.filter(function(x){return x.position===po}).map(function(x){return tok(x,false)}).join("")+'</div>'}).join("")}
function benchPanel(team,side){return '<section class="match-bench-team"><h3>'+badge(team)+esc(team.name||"Team")+'</h3>'+(side.bn.length?'<div class="match-bench-grid">'+side.bn.map(function(x){return tok(x,true)}).join("")+'</div>':'<p>Bench unavailable.</p>')+'</section>'}
function formationCols(rows,team,reverse){if(!Array.isArray(rows)||!rows.length)return cols(team,reverse);var index={};team.sl.forEach(function(x){index[x.anyPlayer.slug]=x});var all=rows.map(function(row){return (reverse?row:row.slice().reverse()).map(function(z){return index[z.slug]||{anyPlayer:z}}).filter(Boolean)}).filter(function(row){return row.length});if(reverse)all.reverse();return all.map(function(row){return '<div class="pc">'+row.map(function(x){return tok(x,false)}).join('')+'</div>'}).join('')}
A.innerHTML=(target?'':'<button type="button" class="match-back" onclick="history.back()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6-6 6 6 6M4 12h16"/></svg>Back</button>')+'<div class="gh"><span class="gt" data-go="/clubs/'+esc(H.slug)+'" style="cursor:pointer">'+badge(H)+esc(H.name)+'</span>'+(g.statusTyped==="scheduled"?'<b class="gh-kickoff"><small>'+esc(new Date(g.date).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"}))+'</small>'+esc(new Date(g.date).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}))+'</b>':'<b>'+(g.homeScore==null?'–':g.homeScore)+' – '+(g.awayScore==null?'–':g.awayScore)+'</b>')+'<span class="gt" data-go="/clubs/'+esc(W.slug)+'" style="cursor:pointer">'+esc(W.name)+badge(W)+'</span></div>'+matchHeader(g,S,H,W)+'<div class="match-pitch-wrap"><div class="pitch pitch-form"><svg class="pitch-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true"><rect x="4" y="4" width="992" height="552"/><path d="M500 4v552M4 145h150v270H4M996 145H846v270h150M4 215h55v130H4M996 215h-55v130h55"/><ellipse cx="500" cy="280" rx="76" ry="87"/><circle cx="500" cy="280" r="3" fill="currentColor"/><circle cx="110" cy="280" r="3" fill="currentColor"/><circle cx="890" cy="280" r="3" fill="currentColor"/></svg><div class="pitch-half">'+formationCols(formation.home,h,false)+'</div><div class="pitch-half">'+formationCols(formation.away,w,true)+'</div></div></div><section class="panel match-benches"><h2>Substitutes</h2><div class="match-bench-sides">'+benchPanel(H,h)+benchPanel(W,w)+'</div></section><section class="panel match-h2h"><h2>Head to head</h2><div aria-live="polite">Loading previous meetings…</div></section>'+(SL?'':'<p style="color:var(--mute)">Starting formations unavailable from Sorare.</p>');
var meetings=A.querySelector(".match-h2h > div");
if(!SL&&g.statusTyped==="scheduled"){var wrap=A.querySelector(".match-pitch-wrap");A.querySelector(".match-benches")?.remove();A.querySelector(".match-status")?.remove();Array.from(A.children).filter(function(n){return n.tagName==="P"&&/Starting formations unavailable/.test(n.textContent)}).forEach(function(n){n.remove()});if(wrap){wrap.outerHTML='<section class="panel match-usage"><div class="ph"><h2>Recent starts</h2><small>Before the line-ups are confirmed · starts in the last 10 observed games</small></div><div class="usage-sides"><div data-usage="home">'+loader("Loading recent starts")+'</div><div data-usage="away">'+loader("Loading recent starts")+'</div></div></section>';
  [["home",H],["away",W]].forEach(function(pair){var box=A.querySelector('[data-usage="'+pair[0]+'"]');api("/api/team-usage?slug="+encodeURIComponent(pair[1].slug)+"&before="+encodeURIComponent(g.date)).then(function(u){if(!box.isConnected)return;
    if(!u.observed){box.innerHTML='<h3>'+badge(pair[1])+esc(pair[1].name)+'</h3><p class="empty">No recent line-ups available.</p>';return}
    var groups=['Goalkeeper','Defender','Midfielder','Forward'];
    box.innerHTML='<h3>'+badge(pair[1])+esc(pair[1].name)+'<small>'+u.observed+' games</small></h3>'+groups.map(function(pos){var list=u.players.filter(function(x){return x.position===pos}).slice(0,pos==='Goalkeeper'?2:5);if(!list.length)return '';
      return '<div class="usage-pos">'+pos+'s</div>'+list.map(function(x){var path='/players/'+encodeURIComponent(x.slug);return '<a class="usage-row" href="'+path+'" data-go="'+path+'">'+img(x.photo,'')+'<span>'+esc(x.name)+'</span><b>'+x.starts+'/'+u.observed+'</b><i style="--w:'+(x.starts/u.observed*100).toFixed(0)+'%"></i></a>'}).join('')}).join('')}).catch(function(){if(box.isConnected)box.innerHTML='<p class="empty">Recent starts unavailable.</p>'})})}}
if(!historyRequest)historyRequest=H.slug&&W.slug&&g.id&&g.date?api("/api/head-to-head?home="+encodeURIComponent(H.slug)+"&away="+encodeURIComponent(W.slug)+"&before="+encodeURIComponent(g.date)):Promise.resolve({matches:[]});
historyRequest.then(function(data){if(active()&&meetings.isConnected)meetings.innerHTML=headToHeadMarkup(data.matches)}).catch(function(){if(active()&&meetings.isConnected)meetings.textContent="Previous meetings unavailable."});
if(target){function selectMatchPlayer(el){var x=S.concat(h.bn,w.bn).find(function(z){return z.anyPlayer.slug===el.dataset.matchPlayer});if(!x)return;var panel=dlg.querySelector('.match-dialog-score'),a=x.anyPlayer;panel.innerHTML=matchPanel(a,g,x);panel.scrollTop=0}target.onclick=function(e){if(e.target.closest('.match-h2h a'))dlg.close();var el=e.target.closest('[data-match-player]');if(el){e.preventDefault();e.stopPropagation();selectMatchPlayer(el)}};target.onkeydown=function(e){var el=e.target.closest('[data-match-player]');if(el&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectMatchPlayer(el)}}}if(isMatchLive(g)||g.statusTyped==='scheduled')setTimeout(function(){refresh(false)},60000)}).catch(function(e){if(!active())return;if(initial)A.innerHTML='<div class="err">Could not load match: '+esc(e.message)+'</div>';else setTimeout(function(){refresh(false)},60000)})}refresh(true)}
route();
dlg.addEventListener('close',hideChartTip);
</script></body></html>`;

const API = 'https://api.sorare.com/graphql';
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
const gqlInflight = new Map();
let gqlPausedUntil = 0;
const gql = async (env, query, variables, access) => {
  if (Date.now() < gqlPausedUntil) { const message = 'Sorare asked us to slow down; retrying shortly'; return { ok: false, d: { errors: [{ message }] }, err: message, paused: true }; }
  const key = access ? null : query + '|' + JSON.stringify(variables || {});
  if (key && gqlInflight.has(key)) return gqlInflight.get(key);
  const run = (async () => {
    const headers = { 'content-type': 'application/json', APIKEY: env.SORARE_API_KEY };
    if (access) headers.authorization = 'Bearer ' + access;
    const r = await fetch(API, { method: 'POST', headers, body: JSON.stringify({ query, variables }) });
    if (r.status === 429) { const wait = Number(r.headers.get('retry-after')); gqlPausedUntil = Date.now() + Math.min(300, Number.isFinite(wait) && wait > 0 ? wait : 30) * 1000; }
    const d = await r.json().catch(() => ({ errors: [{ message: 'Unexpected response from Sorare' }] }));
    return { ok: r.ok && !d.errors, d, err: (d.errors || []).map((e) => e.message).join('; ') };
  })();
  if (key) { gqlInflight.set(key, run); run.finally(() => gqlInflight.delete(key)); }
  return run;
};
const queries = {
  search: `query($q:String!){searchPlayers(query:$q,pageSize:40){hits{anyPlayer{slug displayName squaredPictureUrl cardPositions ... on Player{activeClub{name slug}}}}}}`,
  managers: `query($q:String!){usersPaginated(query:$q,first:12){nodes{slug nickname profile{pictureUrl}}}}`,
  recentTeamGames: "query($slug:String!,$start:ISO8601DateTime!,$end:ISO8601DateTime!){team(slug:$slug){anyGames(last:20,startDate:$start,endDate:$end){nodes{id date statusTyped homeScore awayScore competition{displayName} homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}}}}}",
  clubs: `query{football{clubsReady{name slug pictureUrl}}}`,
  club: `query($slug:String!,$after:String){team(slug:$slug){__typename name slug pictureUrl upcomingAnyGames(first:6){id date competition{displayName} homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}} activePlayers(first:30,after:$after){nodes{slug displayName squaredPictureUrl cardPositions ${playerAverageFields([[5,"FIVE"],[15,"FIFTEEN"]])} limitedFloor:lowestPriceAnyCard(rarity:limited){liveSingleSaleOffer{receiverSide{amounts{eurCents}}}} limitedIn:lowestPriceAnyCard(rarity:limited,inSeason:true){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents}}}} limitedClassic:lowestPriceAnyCard(rarity:limited,inSeason:false){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents}}}} rareIn:lowestPriceAnyCard(rarity:rare,inSeason:true){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents}}}} rareClassic:lowestPriceAnyCard(rarity:rare,inSeason:false){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents}}}} activeClub{slug name pictureUrl}} pageInfo{hasNextPage endCursor}}}}`,
};
const playerQ = (n, pic) => `query($slug:String!){anyPlayer(slug:$slug){slug displayName squaredPictureUrl age activeClub{slug name pictureUrl} anyGameStats(last:${n}){playedInGame ... on PlayerGameStats{gameStarted minsPlayed} anyTeam{slug name} anyGame{id date homeTeam{name slug${pic}} awayTeam{name slug${pic}} homeScore awayScore ... on Game{homeStats{decisiveEvents{... on SubstitutionEvent{entered:player{slug} exited:offPlayer{slug}}}} awayStats{decisiveEvents{... on SubstitutionEvent{entered:player{slug} exited:offPlayer{slug}}}}}} playerGameScore{score scoreStatus detailedScore{stat statValue totalScore}}}}}`;

// Each optional field group is tried on its own (plain, then inside "... on Player"), so a wrong name never breaks the page.
async function playerExtra(env, vars) {
  const out = {};
  const groups = [['gameplayTier(gameMode:PRO) gameplayTierStars(gameMode:PRO)'], ['birthDate'], ['country{name code flagUrl}', 'country{name code}'], ['activeNationalTeam{slug name pictureUrl upcomingAnyGames(first:3){id date homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}}}','activeNationalTeam{slug name pictureUrl}'], ['activeClub{slug name pictureUrl activeCompetitions{name slug} upcomingAnyGames(first:4){id date homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}}}'], ['nextGame{id date homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}}'], ['position'], ['positions']];
  await Promise.all(groups.map(async (cands) => {
    for (const f of cands) for (const w of [f, '... on Player{' + f + '}']) {
      const r = await gql(env, 'query($slug:String!){anyPlayer(slug:$slug){' + w + '}}', vars).catch(() => null);
      if (r && r.ok && r.d.data.anyPlayer) { Object.assign(out, r.d.data.anyPlayer); return; }
    }
  }));
  return out;
}
function profilePosition(player){return [player.position,...(player.positions||[])].find(p=>["Goalkeeper","Defender","Midfielder","Forward"].includes(p));}
function playerAverageFields(ranges){
  return ranges.map(([n,span])=>"l"+n+":averageScore(type:LAST_"+span+"_SO5_AVERAGE_SCORE) games"+n+":last"+span[0]+span.slice(1).toLowerCase()+"So5Appearances").join(" ");
}
async function playerPerformance(env,player){
  if(!player.slug)return null;
  const ranges=[[5,"FIVE"],[15,"FIFTEEN"],[40,"FORTY"]];
  const query="query($slug:String!){anyPlayer(slug:$slug){"+playerAverageFields(ranges)+"}}";
  const result=await gql(env,query,{slug:player.slug}).catch(()=>null);
  const values=result?.d?.data?.anyPlayer;
  if(!values)return null;
  return Object.fromEntries(ranges.map(([n])=>{
    const score=values["l"+n],games=values["games"+n];
    return ["l"+n,{averageValueTotal:Number.isFinite(score)?score:null,
      percentageOfGamesPlayed:Number.isInteger(games)&&games>=0&&games<=n?games/n:null,games:Number.isInteger(games)?games:null}];
  }));
}
async function nextMatchGrade(env,player){
  const now=Date.now();
  const game=[player.nextGame,...(player.activeNationalTeam?.upcomingAnyGames||[]),...(player.activeClub?.upcomingAnyGames||[])].filter(g=>g?.id&&Date.parse(g.date)>=now).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date))[0];
  if(!game||!player.slug)return null;
  const id=String(game.id).replace(/^Game:/,"");
  const result=await gql(env,"query($id:ID!,$slug:String!,$position:Position){football{game(id:$id){playerGameScore(playerSlug:$slug,position:$position){projection{grade}}}}}",{id,slug:player.slug,position:profilePosition(player)}).catch(()=>null);
  const grade=result?.d?.data?.football?.game?.playerGameScore?.projection?.grade;
  return /^[A-F]$/.test(grade||"")?{game,grade}:null;
}
async function playerHistory(request,env,ctx){
  const url=new URL(request.url),slug=url.searchParams.get("slug")||"",after=url.searchParams.get("after");
  if(!/^[\w-]{2,100}$/.test(slug)||after&&after.length>512)return json({error:"Invalid selection"},400);
  if(!env.SORARE_API_KEY)return json({error:"History unavailable"},503);
  const key=new Request(url.origin+"/cache/player-history-v2?slug="+encodeURIComponent(slug)+"&after="+encodeURIComponent(after||""));
  const cached=await caches.default.match(key);if(cached)return cached;
  const q="query($slug:String!,$after:String){anyPlayer(slug:$slug){... on Player{pastGames(first:25,after:$after){pageInfo{hasNextPage endCursor} nodes{id date homeScore awayScore homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl} homeStats{decisiveEvents{... on SubstitutionEvent{entered:player{slug} exited:offPlayer{slug}}}} awayStats{decisiveEvents{... on SubstitutionEvent{entered:player{slug} exited:offPlayer{slug}}}} playerGameScore(playerSlug:$slug){score scoreStatus detailedScore{stat statValue totalScore} anyPlayerGameStats{playedInGame ... on PlayerGameStats{gameStarted minsPlayed} anyTeam{slug name}}}}}}}}";
  const r=await gql(env,q,{slug,after});if(!r.ok)throw Error(r.err);
  const page=r.d.data?.anyPlayer?.pastGames;
  const games=(page?.nodes||[]).filter(g=>g?.id&&g.date).map(g=>{const {playerGameScore,...anyGame}=g,stats=playerGameScore?.anyPlayerGameStats;return {anyGame,playerGameScore,playedInGame:stats?.playedInGame,gameStarted:stats?.gameStarted,minsPlayed:stats?.minsPlayed,anyTeam:stats?.anyTeam}});
  const next=page?.pageInfo?.hasNextPage?page.pageInfo.endCursor:null;
  const response=Response.json({games,next},{headers:{"cache-control":"public, max-age=1800"}});ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
async function currentSeasonStats(env,player){
  if(!player.activeClub?.slug)return null;
  const query="query($slug:String!){anyPlayer(slug:$slug){anyGameStats(last:100){playedInGame anyTeam{slug} anyGame{date} ... on PlayerGameStats{totalScoringAtt totalTackle} playerGameScore{score scoreStatus detailedScore{stat statValue}}}}}";
  const result=await gql(env,query,{slug:player.slug}).catch(()=>null);
  const info=result?.d?.data?.anyPlayer;if(!info)return null;
  const now=new Date(),year=now.getUTCFullYear();
  const calendarYear=/major league soccer|mlspa|j1 league|k league|eliteserien|brasileir|superliga argentina/i.test((player.activeClub.activeCompetitions||[]).map(x=>x.name+" "+x.slug).join(" "));
  const expected=calendarYear?year:year-(now.getUTCMonth()<6?1:0);
  const startYear=expected;
  const start=Date.UTC(startYear,calendarYear?0:6,1);
  const games=(info.anyGameStats||[]).filter(g=>g?.anyTeam?.slug===player.activeClub.slug&&Date.parse(g.anyGame?.date)>=start&&Date.parse(g.anyGame?.date)<=+now);
  return {label:calendarYear?String(startYear):startYear+"/"+String(startYear+1).slice(-2),games};
}
async function playerData(env, vars) {
  const errs = [];
  for (const [n, pic] of [[150, ' pictureUrl'], [120, ' pictureUrl'], [100, ' pictureUrl'], [60, ' pictureUrl'], [40, ' pictureUrl'], [40, '']]) {
    const r = await gql(env, playerQ(n, pic), vars);
    if (r.ok) { Object.assign(r.d.data.anyPlayer, await playerExtra(env, vars));const grade=nextMatchGrade(env,r.d.data.anyPlayer),performance=playerPerformance(env,r.d.data.anyPlayer);r.d.data.anyPlayer.seasonStats=await currentSeasonStats(env,r.d.data.anyPlayer);r.d.data.anyPlayer.nextMatchGrade=await grade;r.d.data.anyPlayer.performance=await performance;return r.d.data; }
    errs.push(r.err);
  }
  throw new Error(errs.pop());
}
// The public Sorare schema endpoint is used for documentation; GraphQL introspection is disabled.
// Keep these explicit queries small and paginate manager lineups.
async function searchManagers(env, query) {
  const term = query.replace(/^@/, '').trim();
  if (!term) return { usersPaginated: { nodes: [] } };
  const result = await gql(env, queries.managers, { q: term });
  const users = new Map((result.d.data?.usersPaginated?.nodes || [])
    .filter(user => user?.slug).map(user => [user.slug, user]));
  const slug = term.toLowerCase();
  if (/^[a-z0-9_-]+$/.test(slug) && !users.has(slug)) {
    const exact = await gql(env, `query($slugs:[String!]!){users(slugs:$slugs){slug nickname profile{pictureUrl}}}`, { slugs: [slug] });
    if (exact.ok) {
      for (const user of exact.d.data?.users || []) users.set(user.slug, user);
    }
  }
  if (!result.ok && !users.size) throw new Error(result.err || 'Manager search unavailable');
  const rank = (user) => {
    if (user.slug === slug) return 0;
    if (norm(user.nickname || '') === norm(term)) return 1;
    return 2;
  };
  return { usersPaginated: { nodes: [...users.values()].sort((a, b) => rank(a) - rank(b)) } };
}

function normalizePublicBoard(board){
  const words=value=>String(value||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const name=words(board.displayName),slug=words(board.slug),type=words(board.so5LeaderboardType),meta=[name,slug,type].join(" ");
  const declared=words(board.mainRarityType).replace(/ /g,"_");
  const rarity=({"ultra_rare":"super_rare",superrare:"super_rare"})[declared]||declared;
  const inferred=meta.match(/\b(super rare|ultra rare|limited|rare|unique)\b/)?.[1]?.replace(/ /g,"_");
  const mainRarityType=["limited","rare","super_rare","unique"].includes(rarity)?rarity:inferred==="ultra_rare"?"super_rare":inferred||rarity;
  const mode=/\brooms?\b/.test(meta)?"rooms":/\bclassic\b/.test(meta)?"classic":board.seasonality==="IN_SEASON"||/\bin season\b/.test(meta)?"in":board.isArena?"rooms":"classic";
  return {...board,mainRarityType,mode};
}
async function rewardPoolData(request,env,ctx){
  if(!env.SORARE_API_KEY)return json({error:"Reward pools unavailable"},503);
  const url=new URL(request.url),tier=url.searchParams.get("tier"),rarity=url.searchParams.get("rarity"),league=url.searchParams.get("league")||"";
  if(league&&!/^[\w-]{1,180}$/.test(league)||tier&&(!/^[A-Z_]{1,24}$/.test(tier)||!["limited","rare","super_rare","unique"].includes(rarity)))return json({error:"Invalid selection"},400);
  async function cached(path,ttl,load){
    const key=new Request(url.origin+"/cache/reward-pools-v2/"+path),hit=await caches.default.match(key);if(hit)return hit.json();
    const data=await load();if(!data.partial)ctx.waitUntil(caches.default.put(key,Response.json(data,{headers:{"cache-control":"public, max-age="+ttl}})));return data;
  }
  const catalog=await cached("catalog-v4",3600,async()=>{
    const r=await gql(env,"query{config{gameplayTierRatings(sport:FOOTBALL){gameplayTier stars}} so5{so5Fixtures(first:30,sport:FOOTBALL,eventType:CLASSIC){nodes{slug gameWeek startDate}}}}",{});
    if(!r.ok)throw Error(r.err);
    const fixtures=(r.d.data.so5?.so5Fixtures?.nodes||[]).filter(f=>f.slug&&Number.isFinite(Date.parse(f.startDate)));
    const now=Date.now();
    const recent=fixtures.filter(f=>Date.parse(f.startDate)<=now).sort((a,b)=>b.gameWeek-a.gameWeek).slice(0,12);
    const upcoming=fixtures.filter(f=>Date.parse(f.startDate)>now).sort((a,b)=>a.gameWeek-b.gameWeek).slice(0,3);
    const selected=[...recent.slice(0,1),...upcoming,...recent.slice(1)];
    const tiers=(r.d.data.config?.gameplayTierRatings||[]).filter(t=>Number.isInteger(t.stars)&&t.stars>=1&&t.stars<=5).sort((a,b)=>b.stars-a.stars);
    if(!selected.length)return {tiers,leagues:[]};
    const leagues=new Map();
    const batches=[];
    for(let i=0;i<selected.length;i+=5)batches.push(selected.slice(i,i+5));
    const results=await Promise.allSettled(batches.map(async batch=>{
      const variables=Object.fromEntries(batch.map((fixture,i)=>["slug"+i,fixture.slug]));
      const args=batch.map((_,i)=>"$slug"+i+":String!").join(",");
      const fields=batch.map((_,i)=>"f"+i+":so5Fixture(slug:$slug"+i+"){so5Leagues{slug displayName iconUrl}}").join(" ");
      const result=await gql(env,"query("+args+"){so5{"+fields+"}}",variables);
      if(!result.ok)throw Error(result.err);
      return Object.values(result.d.data.so5||{}).flatMap(fixture=>fixture?.so5Leagues||[]);
    }));
    for(const result of results){
      if(result.status!=="fulfilled")continue;
      for(const league of result.value){
        const name=league?.displayName?.trim().toLowerCase();
        if(name&&league.slug&&!leagues.has(name))leagues.set(name,league);
      }
    }
    const partial=results.some(result=>result.status==="rejected");
    if(partial&&!leagues.size)throw Error("Reward competitions unavailable");
    return {tiers,leagues:[...leagues.values()].sort((a,b)=>a.displayName.localeCompare(b.displayName)),partial};

  });
  if(!tier)return json(catalog);
  if(!catalog.tiers.some(t=>t.gameplayTier===tier)||league&&!catalog.leagues.some(l=>l.slug===league))return json({error:"Invalid selection"},400);
  const players=new Map();let failed=0;const leagues=league?[league]:catalog.leagues.map(l=>l.slug);
  for(let i=0;i<leagues.length;i+=5){
    await Promise.all(leagues.slice(i,i+5).map(async slug=>{try{
      const pool=await cached(slug+"/"+tier+"/"+rarity,3600,async()=>{
        const r=await gql(env,"query($slug:String!,$tier:GameplayTier!,$rarity:String!){so5{so5League(slug:$slug){rewardPool(gameplayTier:$tier,rarity:$rarity){availableSupply anyPlayer{slug displayName squaredPictureUrl cardPositions ... on Player{activeClub{name}}}}}}}",{slug,tier,rarity});
        if(!r.ok)throw Error(r.err);return {players:r.d.data.so5?.so5League?.rewardPool||[]};
      });
      for(const row of pool.players){const id=row.anyPlayer?.slug;if(id&&(!players.has(id)||(row.availableSupply??-1)>(players.get(id).availableSupply??-1)))players.set(id,row);}
    }catch{failed++}}));
  }
  if(failed&&failed===leagues.length)return json({error:"Reward pool unavailable"},502);
  return json({players:[...players.values()].sort((a,b)=>a.anyPlayer.displayName.localeCompare(b.anyPlayer.displayName)),partial:failed>0||catalog.partial===true});
}
async function publicGameweekData(request,env,ctx){
  if(!env.SORARE_API_KEY)return json({error:"Gameweeks unavailable"},503);
  const url=new URL(request.url),fixture=url.searchParams.get("fixture"),board=url.searchParams.get("board");
  if((fixture&&!/^[\w-]{1,160}$/.test(fixture))||(board&&(!fixture||!/^[\w-]{1,200}$/.test(board))))return json({error:"Invalid selection"},400);
  const key=new Request(url.origin+"/cache/public-gameweeks-v5/"+(fixture||"latest")+"/"+(board||""));
  const cached=await caches.default.match(key);if(cached)return cached;
  let data;
  if(!fixture){
    const r=await gql(env,"query{so5{so5Fixtures(first:40,sport:FOOTBALL,eventType:CLASSIC){nodes{slug displayName gameWeek startDate endDate}}}}",{});
    if(!r.ok)throw Error(r.err);
    data={fixtures:(r.d.data?.so5?.so5Fixtures?.nodes||[]).filter(f=>Date.parse(f.startDate)<=Date.now()).sort((a,b)=>b.gameWeek-a.gameWeek)};
  }else if(!board){
    const r=await gql(env,"query($slug:String!){so5{so5Fixture(slug:$slug){so5Leaderboards{slug displayName(withSeasonality:true) mainRarityType seasonality isArena so5LeaderboardType}}}}",{slug:fixture});
    if(!r.ok)throw Error(r.err);
    data={boards:(r.d.data?.so5?.so5Fixture?.so5Leaderboards||[]).map(normalizePublicBoard)};
  }else{
    const r=await gql(env,"query($slug:String!){so5{so5Leaderboard(slug:$slug){so5RankingsPaginated(page:0,pageSize:25){nodes{ranking score user{slug nickname} so5Lineup{name}}}}}}",{slug:board});
    if(!r.ok)throw Error(r.err);
    data={rows:r.d.data?.so5?.so5Leaderboard?.so5RankingsPaginated?.nodes||[]};
  }
  const response=Response.json(data,{headers:{"cache-control":"public, max-age="+(board?60:300)}});ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
// With the owner's session, Sorare also returns lineups that are still hidden from the
// public API (In-season competitions that lock later in the Gameweek).
async function managerData(env, slug, fx, access) {
  const listQ = `query { so5 { so5Fixtures(first:40, sport:FOOTBALL, eventType:CLASSIC) { nodes { slug gameWeek displayName startDate endDate live } } } }`;
  const listed = await gql(env, listQ, {});
  if (!listed.ok) throw new Error(listed.err || 'Could not load gameweeks');
  const now = Date.now();
  const state = f => Date.parse(f.startDate)>now ? 'upcoming' : (f.live === true || Date.parse(f.endDate)>now) ? 'live' : 'past';
  const allFixtures = (listed.d.data?.so5?.so5Fixtures?.nodes || []).map(f=>({...f,state:state(f)}));
  const upcoming = allFixtures.filter(f=>f.state==='upcoming').sort((a,b)=>Date.parse(a.startDate)-Date.parse(b.startDate)).slice(0,2);
  const started = allFixtures.filter(f=>f.state!=='upcoming').sort((a,b)=>b.gameWeek-a.gameWeek);
  const fixtures = [...upcoming.reverse(),...started];
  // Upcoming lineups are private, so only the owner (with a session) may open them.
  const current = !access && allFixtures.some(f=>f.slug===fx&&f.state==='upcoming') ? started[0]?.slug : fx || started.find(f=>f.state==='live')?.slug || started[0]?.slug;
  if (!current) throw new Error('No gameweeks found');
  const rewardConfig = "usdAmount ethAmount coinAmount conversionCredit { maxDiscount { eurCents usdCents } } deliverableItems { quantity } cards { quantity title rarity gameplayTier } cardShardRewardConfigs { quantity flavour { iconUrl } } experiences { title }";
  const query = `query($f:String!,$u:String!,$after:String){ so5 { so5Fixture(slug:$f) { slug displayName gameWeek startDate endDate live so5LineupsPaginated(first:5,after:$after,userSlug:$u) { nodes { name so5Leaderboard { displayName divisionIconUrl mainRarityType seasonality seasonalityName isArena so5LineupsCount so5League { displayName } so5LeaderboardGroup { iconUrl } } so5Rankings { score ranking liveProjectedRanking liveBestRanking liveWorstRanking nextEligibleRewards { score eligibleRewards { ${rewardConfig} } } eligibleOrSo5Rewards { ... on So5RewardConfig { ${rewardConfig} } ... on So5Reward { amount { eurCents usdCents } coinAmount conversionCredit { maxDiscount { eurCents usdCents } } deliverableItems { quantity } rewardCards { anyCard { rarity:rarityTyped anyPlayer { displayName gameplayTier(gameMode:PRO) gameplayTierStars(gameMode:PRO) } } } rewards { ... on CardShardsReward { quantity config { flavour { iconUrl } } } } } } } so5Appearances(includeSubs:true) { position captain substitutionState rarity pictureUrl scoreStatus scoreSemBonus:score(withBonus:false) scoreComBonus:score(withBonus:true) anyPlayer { displayName slug } firstGame { id date homeScore awayScore statusTyped homeTeam { name slug pictureUrl } awayTeam { name slug pictureUrl } ... on Game { homeFormation { bench { slug } } awayFormation { bench { slug } } } } playerGameScore { detailedScore { stat statValue totalScore } } } } pageInfo { hasNextPage endCursor } } } } }`;
  // The owner reads their own list (mySo5LineupsPaginated), which also holds lineups the
  // public userSlug list leaves out, such as PRO In-season streak teams.
  const ownQuery = query.replace('$u:String!,','').replace('so5LineupsPaginated(first:5,after:$after,userSlug:$u)','mySo5LineupsPaginated(first:5,after:$after)');
    async function readLineups(fixtureSlug){
    const nodes=[];let after=null,info=null;
    for(let page=0;page<40;page++){
      const r=access?await gql(env,ownQuery,{f:fixtureSlug,after},access):await gql(env,query,{f:fixtureSlug,u:slug,after});
      if(!r.ok)throw new Error(r.err||'Could not load lineups');
      info=r.d.data?.so5?.so5Fixture;if(!info)throw new Error('Gameweek not found');
      const part=access?info.mySo5LineupsPaginated:info.so5LineupsPaginated;nodes.push(...(part?.nodes||[]));
      if(!part?.pageInfo?.hasNextPage||!part.pageInfo.endCursor)break;
      after=part.pageInfo.endCursor;
    }
    return {info,nodes};
  }
  const main=await readLineups(current);
  const fixture=main.info,lineups=main.nodes.slice();
  // PRO In-season teams (e.g. "Portuguese League", "J1 League") are not So5 lineups: they are
  // task lineups inside the owner's career boards, and Sorare only returns them with a session.
  // Each lineup is matched to this Gameweek by the dates of its players' games.
  if(access){
    try{
      const game="id date homeScore awayScore statusTyped homeTeam { name slug pictureUrl } awayTeam { name slug pictureUrl }";
      const bq=`query{ currentUser { boards(mode:CAREER, sport:FOOTBALL, engaged:true) { id title iconUrl steps { level target myLineups { ... on TaskLineupInterface { id score aasmState taskAppearances { captain position rarity pictureUrl scoreStatus scoreSemBonus:score(withBonus:false) scoreComBonus:score(withBonus:true) anyPlayer { displayName slug } game { ${game} } playerGameScore { detailedScore { stat statValue totalScore } } } } } } } } }`;
      const r=await gql(env,bq,{},access);
      if(!r.ok)console.log('boards-error',r.err.slice(0,500));
      // Step rewards are read apart so a reward schema change never hides the lineups.
      const rewardsByStep=new Map();
      try{
        const rq=`query{ currentUser { boards(mode:CAREER, sport:FOOTBALL, engaged:true) { id steps { level state rewardConfigs { __typename ... on CardShardRewardConfig { quantity rarity } ... on CoinRewardConfig { amount } ... on MonetaryRewardConfig { amount { eurCents usdCents } } ... on CardRewardConfig { rarity gameplayTier } } } } } }`;
        const rr=await gql(env,rq,{},access);
        if(!rr.ok)console.log('board-rewards-error',rr.err.slice(0,300));
        for(const b of (rr.ok?rr.d.data?.currentUser?.boards||[]:[]))for(const s of b.steps||[]){
          const cfg={cardShardRewardConfigs:[],cards:[]};
          for(const c of s.rewardConfigs||[]){
            if(c.__typename==='CardShardRewardConfig')cfg.cardShardRewardConfigs.push({quantity:c.quantity});
            else if(c.__typename==='CoinRewardConfig')cfg.coinAmount=c.amount;
            else if(c.__typename==='MonetaryRewardConfig')cfg.amount=c.amount;
            else if(c.__typename==='CardRewardConfig')cfg.cards.push({quantity:1,rarity:c.rarity,gameplayTier:c.gameplayTier});
          }
          rewardsByStep.set(b.id+':'+s.level,{cfg,state:s.state});
        }
      }catch(e){console.log('board-rewards-error',String(e&&e.message||e).slice(0,300))}
      const start=Date.parse(fixture.startDate),end=Date.parse(fixture.endDate);
      for(const board of (r.ok?r.d.data?.currentUser?.boards||[]:[])){
        let n=0;
        for(const step of board.steps||[]){
          for(const tl of step.myLineups||[]){
            if(!tl?.taskAppearances?.length)continue;
            const inWeek=tl.taskAppearances.some(a=>{const t=Date.parse(a.game?.date);return t>=start&&t<end});
            if(!inWeek)continue;
            n++;
            lineups.push({
              name:(board.title||'PRO')+' · Team '+n,
              board:true,
              so5Leaderboard:{displayName:board.title,seasonality:'IN_SEASON',mainRarityType:tl.taskAppearances[0]?.rarity,so5LeaderboardGroup:{iconUrl:board.iconUrl}},
              so5Rankings:(()=>{
                const rw=rewardsByStep.get(board.id+':'+step.level),cfgs=rw?[rw.cfg]:[];
                const reached=step.target&&tl.score>=step.target;
                return [{score:tl.score,
                  eligibleOrSo5Rewards:reached?cfgs:[],
                  nextEligibleRewards:!reached&&step.target?{score:step.target,eligibleRewards:cfgs}:null}];
              })(),
              so5Appearances:tl.taskAppearances.map(a=>({...a,substitutionState:null,firstGame:a.game}))
            });
          }
        }
      }
    }catch(e){console.log('boards-error',String(e&&e.message||e).slice(0,300))}
  }
  // In-season leaderboards share the Classic fixture, but a few special events run on
  // their own fixture with an overlapping start. ("IN_SEASON" is not a valid eventType.)
  const siblings=[];
  try{
    const list=await gql(env,`query{so5{so5Fixtures(first:40,sport:FOOTBALL){nodes{slug gameWeek startDate endDate}}}}`,{});
    const hour=3600000,start=Date.parse(fixture.startDate),seen=new Set([current]);
    for(const f of (list?.ok?list.d.data?.so5?.so5Fixtures?.nodes||[]:[])){
      if(!f?.slug||seen.has(f.slug))continue;
      const diff=Math.abs(Date.parse(f.startDate)-start);
      if(diff<=12*hour||(f.gameWeek===fixture.gameWeek&&diff<=72*hour)){seen.add(f.slug);siblings.push(f.slug)}
    }
  }catch{}
  const merged=[];
  for(const sibling of siblings.slice(0,3)){
    try{const extra=await readLineups(sibling);lineups.push(...extra.nodes);merged.push(sibling)}catch{}
  }
  if(!fixtures.some(f=>f.slug===current))fixtures.unshift({slug:current,displayName:fixture.displayName,gameWeek:fixture.gameWeek,startDate:fixture.startDate,endDate:fixture.endDate,state:state(fixture)});
  const ratings=await gql(env,"query{config{gameplayTierRatings(sport:FOOTBALL){gameplayTier stars}}}",{}).catch(()=>null);
  const tierRatings=Object.fromEntries((ratings?.d?.data?.config?.gameplayTierRatings||[]).map(item=>[item.gameplayTier,item.stars]));
  return {fixture:{displayName:fixture.displayName,gameWeek:fixture.gameWeek,state:state(fixture),lineups},fixtures,current,tierRatings,siblings:merged,owner:!!access};
}
async function sportHeadToHead(origin,env,ctx,first,second,before){
  if(!env.SPORTAPI_API_KEY)return [];
  const headers={"X-Api-Key":env.SPORTAPI_API_KEY};
  async function resolve(slug){
    const key=new Request(origin+"/cache/h2h-team-v1/"+slug),cached=await caches.default.match(key);
    if(cached)return cached.json();
    const short=slug.replace(/^(?:sl|fc|afc|sc|cf|ac)-/,"").replace(/-(?:fc|afc|sc|cf|ac)$/,"");
    for(const candidate of new Set([short,slug])){
      const response=await fetch("https://sportapi.ai/api/teams/slug/"+candidate,{headers});
      if(!response.ok)continue;
      const body=await response.json(),team=body.team;
      if(body.success===false||!Number.isSafeInteger(Number(team?.id))||Number(team.id)<=0||!team.name)continue;
      const entry={id:Number(team.id),slug,name:team.name,pictureUrl:origin+"/api/standing-crest?id="+Number(team.id)};
      ctx.waitUntil(caches.default.put(key,Response.json(entry,{headers:{"cache-control":"public, max-age=604800"}})));
      return entry;
    }
    return null;
  }
  const [a,b]=await Promise.all([resolve(first),resolve(second)]);
  if(!a||!b||a.id===b.id)return [];
  const response=await fetch("https://sportapi.ai/api/fixtures/h2h/"+a.id+"/"+b.id,{headers});
  if(!response.ok)return [];
  const body=await response.json(),teams=new Map([[a.id,a],[b.id,b]]);
  return (Array.isArray(body.data)?body.data:[]).flatMap(match=>{
    const date=Date.parse(match.date),h=teams.get(Number(match.home_id)),w=teams.get(Number(match.away_id));
    if(!h||!w||h===w||!Number.isFinite(date)||new Date(date).toISOString().slice(0,10)>=new Date(before).toISOString().slice(0,10)||!["FT","AET","PEN","Finished"].includes(match.status)||
      !Number.isInteger(match.home_score)||!Number.isInteger(match.away_score))return [];
    return [{id:"SportAPI:"+match.id,date:new Date(date).toISOString(),homeTeam:h,awayTeam:w,homeScore:match.home_score,awayScore:match.away_score,hasPitch:false}];
  });
}
async function teamUsageData(request,env,ctx){
  const url=new URL(request.url),slug=url.searchParams.get("slug")||"",before=Date.parse(url.searchParams.get("before")||"")||Date.now();
  if(!/^[\w-]{1,100}$/.test(slug))return json({error:"Invalid team"},400);
  if(!env.SORARE_API_KEY)return json({error:"Recent starts unavailable"},503);
  const day=new Date(before).toISOString().slice(0,10);
  const key=new Request(url.origin+"/cache/team-usage-v1/"+slug+"/"+day);const cached=await caches.default.match(key);if(cached)return cached;
  const player="slug displayName squaredPictureUrl cardPositions";
  const q="query($slug:String!,$start:ISO8601DateTime!,$end:ISO8601DateTime!){team(slug:$slug){anyGames(last:14,startDate:$start,endDate:$end){nodes{id date statusTyped homeTeam{slug} awayTeam{slug} ... on Game{homeFormation{startingLineup{"+player+"}} awayFormation{startingLineup{"+player+"}}}}}}}";
  const r=await gql(env,q,{slug,start:new Date(before-200*86400000).toISOString(),end:new Date(before-60000).toISOString()});
  if(!r.ok)return json({error:"Recent starts unavailable"},502);
  const games=(r.d.data?.team?.anyGames?.nodes||[]).filter(g=>g?.statusTyped==="played").sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const counts=new Map();let observed=0;
  for(const g of games){if(observed>=10)break;const home=g.homeTeam?.slug===slug,f=home?g.homeFormation:g.awayFormation;const starters=(f?.startingLineup||[]).flat().filter(x=>x?.slug);if(starters.length<9)continue;observed++;
    for(const x of starters){const c=counts.get(x.slug)||{slug:x.slug,name:x.displayName,photo:x.squaredPictureUrl,position:(x.cardPositions||[])[0]||"Other",starts:0};c.starts++;counts.set(x.slug,c)}}
  const response=Response.json({observed,players:[...counts.values()].sort((a,b)=>b.starts-a.starts||a.name.localeCompare(b.name))},{headers:{"cache-control":"public, max-age=21600"}});
  ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
async function headToHeadData(request,env,ctx){
  const url=new URL(request.url),home=url.searchParams.get("home")||"",away=url.searchParams.get("away")||"";
  const before=Date.parse(url.searchParams.get("before")||"");
  if(![home,away].every(slug=>/^[\w-]{1,100}$/.test(slug))||home===away||!Number.isFinite(before))return json({error:"Invalid match"},400);
  if(!env.SORARE_API_KEY&&!env.SPORTAPI_API_KEY)return json({error:"Previous meetings unavailable"},503);
  const [first,second]=[home,away].sort();
  const key=new Request(url.origin+"/cache/head-to-head-v4/"+first+"/"+second+"/"+encodeURIComponent(new Date(before).toISOString()));
  const cached=await caches.default.match(key);if(cached)return cached;
  const fields="id date statusTyped homeScore awayScore competition{displayName} homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}";
  const formations=" ... on Game{homeFormation{startingLineup{slug}} awayFormation{startingLineup{slug}}}";
  const query=extra=>"query($slug:String!,$start:ISO8601DateTime!,$end:ISO8601DateTime!){team(slug:$slug){anyGames(last:100,startDate:$start,endDate:$end){nodes{"+fields+extra+"}}}}";
  const lineup=team=>(team?.startingLineup||[]).flat().some(player=>player?.slug);
  const supplemental=sportHeadToHead(url.origin,env,ctx,first,second,before).catch(()=>[]);
  const matchesById=new Map();
  const limit=8;
  let windowEnd=Math.min(before,Date.now()),withFormations=true,partial=false;
  // A single game-list limit applies before filtering by opponent.
  for(let year=0;env.SORARE_API_KEY&&year<6&&matchesById.size<limit;year++){
    const windowStart=new Date(windowEnd);
    windowStart.setUTCFullYear(windowStart.getUTCFullYear()-1);
    const variables={slug:first,start:windowStart.toISOString(),end:new Date(windowEnd).toISOString()};
    let result=await gql(env,query(withFormations?formations:""),variables).catch(()=>null);
    if(result&&!result.ok&&withFormations){
      result=await gql(env,query(""),variables).catch(()=>null);
      if(result?.ok)withFormations=false;
    }
    const team=result?.d?.data?.team;
    if(!result?.ok){
      partial=true;break;
    }
    if(!team)break;
    for(const match of team.anyGames?.nodes||[]){
      const date=Date.parse(match.date);
      if(!match.id||match.statusTyped!=="played"||!Number.isFinite(date)||date>=before||
        !Number.isInteger(match.homeScore)||!Number.isInteger(match.awayScore))continue;
      const h=match.homeTeam?.slug,a=match.awayTeam?.slug;
      if(!((h===home&&a===away)||(h===away&&a===home)))continue;
      const {homeFormation,awayFormation,...entry}=match;
      matchesById.set(match.id,{...entry,hasPitch:/^Game:[\w-]+$/.test(match.id)&&lineup(homeFormation)&&lineup(awayFormation)});
    }
    windowEnd=windowStart.getTime();
  }
  const extra=await supplemental;
  const matches=[...matchesById.values()];
  if(partial&&!matches.length&&!extra.length)throw Error("Previous meetings unavailable");
  for(const entry of extra){
    if(matches.some(match=>match.id===entry.id||(match.homeTeam.slug===entry.homeTeam.slug&&
      match.awayTeam.slug===entry.awayTeam.slug&&match.homeScore===entry.homeScore&&match.awayScore===entry.awayScore&&
      Math.abs(Date.parse(match.date)-Date.parse(entry.date))<86400000)))continue;
    matches.push(entry);
  }
  matches.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  const response=Response.json({matches},{headers:{"cache-control":"public, max-age="+(partial?300:21600)}});
  ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
async function gameData(env, id) {
  const cleanId=id.replace(/^Game:/,'');
  const goalEvents="decisiveEvents { ... on FootballGoalEvent { minute addedTime goalType player { displayName } } ... on SubstitutionEvent { minute addedTime entered:player { slug displayName squaredPictureUrl } exited:offPlayer { slug } } }";
  const query=`query($id:ID!){football{game(id:$id){id date statusTyped minute homeScore awayScore homeStats { ${goalEvents} } awayStats { ${goalEvents} } homeTeam{name slug pictureUrl} awayTeam{name slug pictureUrl} playerGameScores{score scoreStatus position anyPlayer{displayName slug squaredPictureUrl} anyPlayerGameStats{anyTeam{slug}} detailedScore{stat statValue totalScore}}}}}`;
  const r=await gql(env,query,{id:cleanId});
  if(!r.ok)throw new Error(r.err||'Match not found');
  const g=r.d.data?.football?.game;if(!g)throw new Error('Match not found');
  const fr=await gql(env,`query($id:ID!){football{game(id:$id){homeFormation{startingLineup{slug displayName squaredPictureUrl shirtNumber} bench{slug displayName squaredPictureUrl shirtNumber}} awayFormation{startingLineup{slug displayName squaredPictureUrl shirtNumber} bench{slug displayName squaredPictureUrl shirtNumber}}}}}`,{id:cleanId}).catch(()=>null);
  const flatten=x=>Array.isArray(x)?x.flatMap(flatten):x?.slug?[x.slug]:[];
  const fm=fr?.ok?fr.d.data?.football?.game:null;
  const starters=fm?[...flatten(fm.homeFormation?.startingLineup),...flatten(fm.awayFormation?.startingLineup)]:[];
  const roster=[fm?.homeFormation,fm?.awayFormation].flatMap(team=>[
    ...(team?.startingLineup||[]).flat(),...(team?.bench||[])
  ]);
  const shirtNumbers=Object.fromEntries(roster.filter(p=>p?.slug&&Number.isInteger(p.shirtNumber)&&p.shirtNumber>0)
    .map(p=>[p.slug,p.shirtNumber]));
  return {game:g,shirtNumbers,starters:starters.length?starters:null,benches:fm?{home:fm.homeFormation?.bench||[],away:fm.awayFormation?.bench||[]}:null,formations:fm?{home:fm.homeFormation?.startingLineup||[],away:fm.awayFormation?.startingLineup||[]}:null};
}

// OAuth secrets are configured only in Cloudflare, never embedded in the client.
const enc=new TextEncoder(), dec=new TextDecoder();
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
const cookie=(name,value,max)=>name+'='+value+'; Path=/; Max-Age='+max+'; Secure; HttpOnly; SameSite=Lax';
const readCookie=(r,name)=>(r.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||'';
async function keyFor(env){if(!env.SESSION_SECRET||env.SESSION_SECRET.length<32)throw Error('SESSION_SECRET must have at least 32 characters');return crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',enc.encode(env.SESSION_SECRET)),{name:'AES-GCM'},false,['encrypt','decrypt'])}
async function seal(env,obj){let iv=crypto.getRandomValues(new Uint8Array(12)),cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(env),enc.encode(JSON.stringify(obj)));return b64u(iv)+'.'+b64u(cipher)}
async function unseal(env,value){try{let [a,b]=value.split('.');return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64u(a)},await keyFor(env),unb64u(b))))}catch{return null}}
function appOrigin(env,request){let url=new URL(request.url),configured=env.APP_ORIGIN;if(!configured||url.origin!==configured||!configured.startsWith('https://'))throw Error('APP_ORIGIN must be configured as this exact HTTPS origin');return configured}
function privateJson(body,status=200,headers={}){return new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'private, no-store','x-content-type-options':'nosniff',...headers}})}
function redirect(location,headers={}){return new Response(null,{status:302,headers:{location,'cache-control':'no-store','referrer-policy':'no-referrer',...headers}})}
async function session(request,env){let v=await unseal(env,readCookie(request,'__Host-si_session'));return v&&v.expires>Date.now()&&(!v.until||v.until>Date.now())&&v.access?v:null}
const refreshInflight=new Map();
async function renewSession(request,env){if(request.method!=='GET'||request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin))return null;let old=readCookie(request,'__Host-si_session');if(!old)return null;let v=await unseal(env,old);if(!v||!v.refresh||!v.until||v.until<=Date.now()||v.expires>Date.now()+60000)return null;let key=old,job=refreshInflight.get(key);if(!job){job=(async()=>{try{let r=await fetch('https://api.sorare.com/oauth/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',client_id:env.SORARE_OAUTH_CLIENT_ID,client_secret:env.SORARE_OAUTH_CLIENT_SECRET,refresh_token:v.refresh})});let d=await r.json();if(!r.ok||!d.access_token||!d.refresh_token)return null;let life=Math.max(1,Math.min(Number(d.expires_in)||7200,7200)),next={access:d.access_token,refresh:d.refresh_token,expires:Date.now()+life*1000,until:v.until};return await seal(env,next)}catch(e){return null}})();refreshInflight.set(key,job);setTimeout(()=>refreshInflight.delete(key),15000)}let value=await job;if(!value)return null;let headers=new Headers(request.headers),cookies=(headers.get('cookie')||'').split(';').map(x=>x.trim()).filter(x=>x&&!x.startsWith('__Host-si_session='));cookies.push('__Host-si_session='+value);headers.set('cookie',cookies.join('; '));return {request:new Request(request,{headers}),cookie:cookie('__Host-si_session',value,Math.max(1,Math.floor((v.until-Date.now())/1000)))} }
async function authGql(env,access,query,variables={}){const r=await fetch(API,{method:'POST',headers:{'content-type':'application/json','APIKEY':env.SORARE_API_KEY,authorization:'Bearer '+access},body:JSON.stringify({query,variables})});const d=await r.json();if(!r.ok||d.errors)throw Error((d.errors||[]).map(x=>x.message).join('; ')||'Sorare request failed');return d.data}
const GALLERY_QUERY=`query($slug:String!,$after:String,$rarities:[Rarity!],$inSeason:Boolean,$classic:Boolean,$first:Int){user(slug:$slug){nickname profile{pictureUrl} cards(first:$first,after:$after,sport:FOOTBALL,rarities:$rarities,inSeasonEligible:$inSeason,classicOnly:$classic){nodes{slug pictureUrl rarityTyped inSeasonEligible l5:averageScore(type:LAST_FIVE_SO5_AVERAGE_SCORE) anyPlayer{slug displayName cardPositions ... on Player{squaredPictureUrl activeClub{name slug}}}} pageInfo{hasNextPage endCursor}}}}`;

const GALLERY_DETAILS_QUERY=GALLERY_QUERY.replace('anyPlayer{slug displayName'," ... on Card{xp xpNeededForNextGrade sealedFor sealableFor powerBreakdown{xpBasisPoints seasonBasisPoints} liveSingleSaleOffer{receiverSide{amounts{eurCents usdCents gbpCents wei}}} rawSo5Scores(last:10)} l15:averageScore(type:LAST_FIFTEEN_SO5_AVERAGE_SCORE) l40:averageScore(type:LAST_FORTY_SO5_AVERAGE_SCORE) anyPlayer{slug displayName").replace('squaredPictureUrl activeClub','squaredPictureUrl games5:lastFiveSo5Appearances games15:lastFifteenSo5Appearances games40:lastFortySo5Appearances activeClub');
async function publicGallery(request,env){
  const u=new URL(request.url),slug=u.searchParams.get('slug')||'',after=u.searchParams.get('after')||null;
  if(!/^[\w-]{1,100}$/.test(slug)||after?.length>1000)return json({error:'Invalid gallery query'},400);
  const details=u.searchParams.get('details')==='1',vars={slug,after,rarities:null,inSeason:null,classic:null,first:50};let result=await gql(env,details?GALLERY_DETAILS_QUERY:GALLERY_QUERY,vars);if(!result.ok){vars.first=24;result=await gql(env,details?GALLERY_DETAILS_QUERY:GALLERY_QUERY,vars)}if(details&&!result.ok)result=await gql(env,GALLERY_QUERY,vars);
  const user=result.d.data?.user;
  if(!result.ok||!user?.cards)return json({error:'This gallery is unavailable'},result.ok?404:502);
  return json({cards:user.cards,owner:user.nickname||slug,pictureUrl:user.profile?.pictureUrl||null});
}

function cleanWatchlists(input){
  const rarities=['limited','rare','super_rare','unique'],out=[];let count=0;
  for(const l of Array.isArray(input)?input.slice(0,10):[]){
    const name=String(l?.name||'My watchlist').replace(/[\u0000-\u001f]/g,'').trim().slice(0,60)||'My watchlist',items=[];
    for(const it of Array.isArray(l?.items)?l.items:[]){
      if(count>=40)break;const max=Math.round(Number(it?.max));
      if(!/^[\w-]{2,100}$/.test(String(it?.slug||''))||!rarities.includes(it?.rarity)||!['','in','classic'].includes(it?.season||'')||!(max>0&&max<1e9))continue;
      items.push({slug:it.slug,name:String(it.name||it.slug).slice(0,80),rarity:it.rarity,season:it.season||'',max});count++;
    }
    out.push({name,items});
  }
  return out;
}
const watchCombo=it=>it.slug+'|'+it.rarity+'|'+(it.season||'');
async function watchIndex(env,slug,present){
  const index=(await env.WATCH.get('w:index','json'))||[];const has=index.includes(slug);
  if(present&&!has){index.push(slug);await env.WATCH.put('w:index',JSON.stringify(index))}
  if(!present&&has){await env.WATCH.put('w:index',JSON.stringify(index.filter(x=>x!==slug)))}
}
async function runServerAlerts(env){
  if(!env.WATCH||!env.SORARE_API_KEY)return;
  const index=(await env.WATCH.get('w:index','json'))||[];if(!index.length)return;
  const docs=new Map(),combos=new Map();
  for(const user of index.slice(0,200)){const doc=await env.WATCH.get('w:'+user,'json');if(!doc)continue;docs.set(user,doc);for(const l of doc.lists||[])for(const it of l.items||[]){const k=watchCombo(it);if(!combos.has(k))combos.set(k,[]);combos.get(k).push({user,it})}}
  const keys=[...combos.keys()].sort();if(!keys.length)return;
  const start=(Number(await env.WATCH.get('w:cursor'))||0)%keys.length,batch=[];for(let i=0;i<Math.min(40,keys.length);i++)batch.push(keys[(start+i)%keys.length]);
  await env.WATCH.put('w:cursor',String((start+batch.length)%keys.length));
  const rates=await fxRates(env),changed=new Set(),now=Date.now();
  const q="query($slug:String!,$rarity:Rarity!,$inSeason:Boolean){anyPlayer(slug:$slug){lowestPriceAnyCard(rarity:$rarity,inSeason:$inSeason){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents usdCents gbpCents wei}}}}}}";
  for(const k of batch){
    const [slug,rarity,season]=k.split('|');
    const r=await gql(env,q,{slug,rarity,inSeason:season?season==='in':null}).catch(()=>null);if(!r||!r.ok){if(r?.paused)break;continue}
    const card=r.d.data?.anyPlayer?.lowestPriceAnyCard,okSeason=!season||card?.inSeasonEligible===(season==='in');
    const value=okSeason?amountEurCents(card?.liveSingleSaleOffer?.receiverSide?.amounts,rates):null;
    for(const {user,it} of combos.get(k)){
      const doc=docs.get(user);
      if(value!=null&&value<=it.max){if(!it.below){it.below=true;doc.alerts=[{slug:it.slug,name:it.name,rarity:it.rarity,season:it.season||'',price:value,max:it.max,at:now,read:false,server:true},...(doc.alerts||[])].slice(0,30);changed.add(user)}}
      else if(it.below){it.below=false;changed.add(user)}
    }
  }
  for(const user of changed)await env.WATCH.put('w:'+user,JSON.stringify(docs.get(user)));
}
async function accountRoute(request,env){const u=new URL(request.url),p=u.pathname,origin=appOrigin(env,request),callback=origin+'/auth/callback';if(!env.SORARE_OAUTH_CLIENT_ID||!env.SORARE_OAUTH_CLIENT_SECRET)throw Error('OAuth is not configured');
 if(p==='/auth/login'){if(request.method!=='GET')return privateJson({error:'Method not allowed'},405);let state=b64u(crypto.getRandomValues(new Uint8Array(32)));let a=new URL('https://sorare.com/oauth/authorize');a.search=new URLSearchParams({client_id:env.SORARE_OAUTH_CLIENT_ID,redirect_uri:callback,response_type:'code',scope:'',state}).toString();return redirect(a.toString(),{'set-cookie':cookie('__Host-si_state',state,600)})}
 if(p==='/auth/callback'){if(request.method!=='GET')return privateJson({error:'Method not allowed'},405);let state=u.searchParams.get('state'),stored=readCookie(request,'__Host-si_state'),code=u.searchParams.get('code');if(!state||!stored||state!==stored||!code)return privateJson({error:'Invalid login state; please start again'},400);const r=await fetch('https://api.sorare.com/oauth/token',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'authorization_code',client_id:env.SORARE_OAUTH_CLIENT_ID,client_secret:env.SORARE_OAUTH_CLIENT_SECRET,redirect_uri:callback,code})});const d=await r.json().catch(()=>({}));if(r.status===429){const v=r.headers.get('retry-after'),seconds=v&&/^\d+$/.test(v)?Math.min(86400,Number(v)):null;return privateJson({error:'Sorare login rate limit reached. Wait before starting login again.',reason:'rate_limited',status:429,...(seconds!=null?{retryAfterSeconds:seconds}:{})},429,seconds!=null?{'retry-after':String(seconds)}:{})}if(!r.ok||!d.access_token){const allowed=['invalid_client','invalid_grant','invalid_request','unauthorized_client','unsupported_grant_type','invalid_scope','access_denied'];const code=allowed.includes(d.error)?d.error:'unknown';return privateJson({error:'Sorare login failed',reason:code,status:r.status},502);}let max=Math.max(1,Math.min(Number(d.expires_in)||7200,7200)),keep=d.refresh_token?2592000:max;let sealed=await seal(env,{access:d.access_token,refresh:d.refresh_token||null,expires:Date.now()+max*1000,until:Date.now()+keep*1000});const h=new Headers({location:'/profile','cache-control':'no-store','referrer-policy':'no-referrer'});h.append('set-cookie',cookie('__Host-si_state','',0));h.append('set-cookie',cookie('__Host-si_session',sealed,keep));return new Response(null,{status:302,headers:h})}
 if(p==='/auth/logout'){if(request.method!=='POST'||request.headers.get('origin')!==origin)return privateJson({error:'Not allowed'},403);let sess=await session(request,env);if(sess){try{await fetch('https://api.sorare.com/oauth/revoke',{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:env.SORARE_OAUTH_CLIENT_ID,client_secret:env.SORARE_OAUTH_CLIENT_SECRET,token:sess.access}),signal:AbortSignal.timeout(5000)})}catch{}}return privateJson({ok:true},200,{'set-cookie':cookie('__Host-si_session','',0)})}
 if(p==='/api/watchlists'||p==='/api/alerts'){
  if(!env.WATCH)return privateJson({error:'Alert storage is not configured'},503);
  if(request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==origin))return privateJson({error:'Not allowed'},403);
  const ws=await session(request,env);if(!ws)return privateJson({error:'Not connected'},401);
  const who=await authGql(env,ws.access,'query { currentUser { slug } }');const slug=who.currentUser?.slug;if(!slug)return privateJson({error:'Not connected'},401);
  const key='w:'+slug,doc=(await env.WATCH.get(key,'json'))||{lists:[],alerts:[]};
  if(request.method==='GET')return privateJson({lists:doc.lists||[],alerts:doc.alerts||[]});
  if(request.method==='PUT'&&p==='/api/watchlists'){
    const body=await request.json().catch(()=>null);if(!body)return privateJson({error:'Invalid lists'},400);
    const previous=new Map();for(const l of doc.lists||[])for(const it of l.items||[])previous.set(watchCombo(it)+'|'+it.max,it.below||false);
    doc.lists=cleanWatchlists(body.lists).map(l=>({...l,items:l.items.map(it=>({...it,below:previous.get(watchCombo(it)+'|'+it.max)||false}))}));
    const any=doc.lists.some(l=>l.items.length);
    if(any||doc.alerts?.length)await env.WATCH.put(key,JSON.stringify(doc));else await env.WATCH.delete(key);
    await watchIndex(env,slug,any);return privateJson({ok:true,lists:doc.lists});
  }
  if(request.method==='POST'&&p==='/api/alerts'){if((doc.alerts||[]).some(a=>!a.read)){doc.alerts=doc.alerts.map(a=>({...a,read:true}));await env.WATCH.put(key,JSON.stringify(doc))}return privateJson({ok:true})}
  return privateJson({error:'Method not allowed'},405);
 }
 if(request.method!=='GET')return privateJson({error:'Method not allowed'},405);if(request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==origin))return privateJson({error:'Not allowed'},403);const sess=await session(request,env);if(!sess)return privateJson({error:'Not connected'},401);
 const me=await authGql(env,sess.access,`query { currentUser { slug nickname pictureUrl } }`);if(!me.currentUser)return privateJson({error:'Not connected'},401);
 if(p==='/api/account')return privateJson({user:me.currentUser});
 if(p==='/api/gallery'){let rarity=u.searchParams.get('rarity')||'',season=u.searchParams.get('season')||'',after=u.searchParams.get('after')||null;if(rarity&&!['all','limited','rare','super_rare','unique','common','custom_series'].includes(rarity))return privateJson({error:'Invalid filter'},400);if(season&&!['in','classic'].includes(season))return privateJson({error:'Invalid filter'},400);if(after&&after.length>1000)return privateJson({error:'Invalid cursor'},400);let vars={slug:me.currentUser.slug,after,rarities:rarity==='all'?null:rarity?[rarity]:['limited','rare','super_rare','unique','custom_series'],inSeason:season==='in'?true:null,classic:season==='classic'?true:null,first:50};const details=u.searchParams.get('details')==='1';let d;try{d=await authGql(env,sess.access,details?GALLERY_DETAILS_QUERY:GALLERY_QUERY,vars)}catch(e){if(!details)throw e;d=await authGql(env,sess.access,GALLERY_QUERY,vars)}return privateJson({cards:d.user.cards})}
 if(p==='/api/offers'){let ra=u.searchParams.get('receivedAfter')||null,sa=u.searchParams.get('sentAfter')||null;if((ra&&ra.length>1000)||(sa&&sa.length>1000))return privateJson({error:'Invalid cursor'},400);const q=`query($ra:String,$sa:String) {currentUser {pendingTokenOffersReceived(first:20,after:$ra,sport:[FOOTBALL]){nodes{id status senderSide{amounts{eurCents} anyCards{slug pictureUrl rarityTyped inSeasonEligible anyPlayer{slug displayName}}} receiverSide{amounts{eurCents} anyCards{slug pictureUrl rarityTyped inSeasonEligible anyPlayer{slug displayName}}}} pageInfo{hasNextPage endCursor}} pendingTokenOffersSent(first:20,after:$sa,sport:[FOOTBALL]){nodes{id status senderSide{amounts{eurCents} anyCards{slug pictureUrl rarityTyped inSeasonEligible anyPlayer{slug displayName}}} receiverSide{amounts{eurCents} anyCards{slug pictureUrl rarityTyped inSeasonEligible anyPlayer{slug displayName}}}} pageInfo{hasNextPage endCursor}}}}`;let d=await authGql(env,sess.access,q,{ra,sa});return privateJson({received:d.currentUser.pendingTokenOffersReceived.nodes,sent:d.currentUser.pendingTokenOffersSent.nodes,receivedPage:d.currentUser.pendingTokenOffersReceived.pageInfo,sentPage:d.currentUser.pendingTokenOffersSent.pageInfo})}
 return privateJson({error:'Not found'},404);
}
async function seasonCapabilities(env){const selection='name args{name type{kind name ofType{kind name ofType{kind name}}}} type{kind name ofType{kind name ofType{kind name}}}';const q=`query { root:__type(name:"TokenRoot"){fields{${selection}}} player:__type(name:"AnyPlayerInterface"){fields{${selection}}} }`;const r=await gql(env,q,{});if(!r.ok)return json({error:r.err||'Schema introspection unavailable'},502);const pick=(t,names)=>(t?.fields||[]).filter(f=>names.includes(f.name));const root=pick(r.d.data.root,['tokenPrices','liveSingleSaleOffers']),player=pick(r.d.data.player,['lowestPriceAnyCard']);const unwrap=t=>{while(t&&!t.name)t=t.ofType;return t?.name};const names=[...new Set(root.map(f=>unwrap(f.type)).filter(Boolean))];const details=[];for(const name of names){const d=await gql(env,`query($name:String!){__type(name:$name){name fields{${selection}}}}`,{name});if(d.ok&&d.d.data.__type)details.push(d.d.data.__type)}return json({root,player,returnTypes:details});}
let fxCache=null;
async function fxRates(env){if(fxCache&&fxCache.until>Date.now())return fxCache.rates;try{const r=await gql(env,'query{config{exchangeRate{rates}}}',{});const rates=r.ok?r.d.data?.config?.exchangeRate?.rates:null;if(rates?.wei?.eur&&rates?.eth?.usd&&rates?.eth?.gbp)fxCache={until:Date.now()+600000,rates}}catch{}return fxCache?.rates||null}
function amountEurCents(a,rates){const e=marketCents(a?.eurCents);if(e!==null)return e;if(!a||!rates)return null;const wei=a.wei!=null?Number(a.wei):NaN;if(Number.isFinite(wei)&&wei>0)return Math.round(wei*rates.wei.eur*100);const usd=marketCents(a.usdCents);if(usd!==null)return Math.round(usd*rates.eth.eur/rates.eth.usd);const gbp=marketCents(a.gbpCents);if(gbp!==null)return Math.round(gbp*rates.eth.eur/rates.eth.gbp);return null}
function marketCents(value){
  if(typeof value!=='number'&&!(typeof value==='string'&&/^\d+$/.test(value)))return null;
  const amount=Number(value);
  return Number.isSafeInteger(amount)&&amount>=0?amount:null;
}
async function priceRoute(request,env){
  const u=new URL(request.url),slug=u.searchParams.get('slug')||'',rarity=u.searchParams.get('rarity')||'limited',season=u.searchParams.get('season')||'all';
  if(!/^[\w-]{2,100}$/.test(slug)||!['limited','rare','super_rare','unique'].includes(rarity)||!['all','in','classic'].includes(season))return json({error:'Invalid price query'},400);
  const eligibility=season==='in'?'IN_SEASON':season==='classic'?'CLASSIC':null;


  const detailed=u.searchParams.get('types')==='1',months=u.searchParams.get('months');
  if(months&&!['1','3','6','12'].includes(months))return json({error:'Invalid price period'},400);
  const today=new Date();
  const start=new Date(Date.UTC(today.getUTCFullYear(),today.getUTCMonth()-Number(months),1));
  const daysInMonth=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+1,0)).getUTCDate();
  start.setUTCDate(Math.min(today.getUTCDate(),daysInMonth));
  const from=months?start.toISOString():null;
  const fields='date amounts{eurCents usdCents gbpCents wei}',rates=await fxRates(env);
  const deal=' deal{__typename ... on TokenOffer{type senderSide{anyCards{slug}} receiverSide{anyCards{slug}}}}';
  let rows=[],limited=false;
  if(months){
    const variables={slug,rarity,eligibility,from};
    const paginated=fields=>"query($slug:String!,$rarity:Rarity!,$eligibility:SeasonEligibility,$from:ISO8601DateTime,$after:String){anyPlayer(slug:$slug){tokenPrices(last:50,before:$after,since:$from,rarity:$rarity,seasonEligibility:$eligibility,includePrivateSales:"+detailed+"){nodes{"+fields+"} pageInfo{hasPreviousPage startCursor}}}}";
    let after=null,query=paginated(fields+(detailed?deal:''));
    for(let page=0;page<10;page++){
      let result=await gql(env,query,{...variables,after});
      if(page===0&&!result.ok&&detailed){
        query=paginated(fields);
        result=await gql(env,query,{...variables,after});
      }
      const connection=result.d.data?.anyPlayer?.tokenPrices;
      if(!result.ok||!Array.isArray(connection?.nodes)||!connection.pageInfo){
        if(!rows.length)return json({error:'Could not load price history'},502);
        limited=true;
        break;
      }
      rows.push(...connection.nodes);
      const {hasPreviousPage:hasNextPage,startCursor:endCursor}=connection.pageInfo;
      if(!hasNextPage)break;
      limited=true;
      if(!endCursor||after===endCursor||page===9)break;
      limited=false;
      after=endCursor;
    }
  }else{
    const query="query($slug:String!,$rarity:Rarity!,$eligibility:SeasonEligibility){tokens{tokenPrices(first:20,playerSlug:$slug,rarity:$rarity,seasonEligibility:$eligibility,includePrivateSales:"+detailed+"){"+fields+(detailed?deal:'')+"}}}";
    let result=await gql(env,query,{slug,rarity,eligibility});
    if(!result.ok&&detailed)result=await gql(env,query.replace(deal,''),{slug,rarity,eligibility});
    if(!result.ok)return json({error:'Could not load price history'},502);
    rows=result.d.data?.tokens?.tokenPrices||[];
  }
  const prices=rows.flatMap(price=>{
    const eurCents=amountEurCents(price.amounts,rates);
    const time=Date.parse(price.date);
    if(eurCents===null||!Number.isFinite(time)||(from&&(time<Date.parse(from)||time>today.getTime())))return [];
    const sale={date:price.date,amounts:{eurCents}};
    if(!detailed)return [sale];
    const deal=price.deal;
    if(deal?.__typename==='TokenAuction')sale.type='auction';
    else if(deal?.__typename==='TokenPrimaryOffer')sale.type='instant_buy';
    else if(deal?.type==='SINGLE_SALE_OFFER'||deal?.type==='SINGLE_BUY_OFFER')sale.type='public_offer';
    else if(deal?.type==='DIRECT_OFFER')sale.type=deal.receiverSide?.anyCards?.length&&deal.senderSide?.anyCards?.length?'trade':'direct_offer';
    else sale.type='unknown';
    if((deal?.senderSide?.anyCards?.length||0)>1||((deal?.senderSide?.anyCards?.length||0)>0&&(deal?.receiverSide?.anyCards?.length||0)>0))sale.bundle=true;
    return [sale];
  });
  return json({prices,from,to:months?today.toISOString():null,limited});
}

async function builderHistory(request,env,ctx){
  const url=new URL(request.url),slug=url.searchParams.get('slug')||'';
  if(!/^[\w-]{2,100}$/.test(slug))return json({error:'Invalid player'},400);
  if(!env.SORARE_API_KEY)return json({error:'API key not configured'},503);
  const key=new Request(url.origin+'/cache/builder-history-v1/'+slug),hit=await caches.default.match(key);
  if(hit)return hit;
  const query='query($slug:String!){anyPlayer(slug:$slug){anyGameStats(last:100){playedInGame anyGame{date} playerGameScore{score scoreStatus}}}}';
  const r=await gql(env,query,{slug});
  if(!r.ok)return json({error:'Player Gameweek history unavailable'},502);
  const games=(r.d.data?.anyPlayer?.anyGameStats||[]).flatMap(g=>{
    const date=g.anyGame?.date,s=g.playerGameScore,dnp=s?.scoreStatus==='DID_NOT_PLAY';
    if(!date||!dnp&&(!g.playedInGame||!Number.isFinite(s?.score)))return [];
    return [{date,score:dnp?null:s.score,dnp}];
  });
  const response=Response.json({games},{headers:{'cache-control':'public, max-age=900'}});
  ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}

async function floorFromLiveOffers(env,slug,rarity,season){
  const query="query($slug:String!,$after:String){tokens{liveSingleSaleOffers(first:100,after:$after,playerSlug:$slug,sport:FOOTBALL){pageInfo{hasNextPage endCursor} nodes{endDate senderSide{anyCards{rarityTyped inSeasonEligible anyPlayer{slug}}} receiverSide{anyCards{slug} amounts{eurCents usdCents gbpCents wei}}}}}}";
  let after=null,minimum=Infinity,missingAmount=false;const rates=await fxRates(env);
  for(let page=0;page<8;page++){
    const result=await gql(env,query,{slug,after});
    const connection=result.d?.data?.tokens?.liveSingleSaleOffers;
    if(!result.ok||!Array.isArray(connection?.nodes)||!connection.pageInfo)return {status:'incomplete'};
    for(const offer of connection.nodes){
      const cards=offer.senderSide?.anyCards||[],card=cards[0];
      if(cards.length!==1||card.anyPlayer?.slug!==slug||card.rarityTyped!==rarity||(season&&card.inSeasonEligible!==(season==='in')))continue;
      if((offer.receiverSide?.anyCards||[]).length||Date.parse(offer.endDate)<=Date.now())continue;
      const value=amountEurCents(offer.receiverSide?.amounts,rates);
      if(value===null)missingAmount=true;
      else minimum=Math.min(minimum,value);
    }
    const {hasNextPage,endCursor}=connection.pageInfo;
    if(!hasNextPage)return Number.isFinite(minimum)?{status:'priced',eurCents:minimum}:missingAmount?{status:'missing_amount'}:{status:'no_listing'};
    if(!endCursor||endCursor===after)return {status:'incomplete'};
    after=endCursor;
  }
  return {status:'incomplete'};
}

async function floorRoute(request,env){
  const u=new URL(request.url),slug=u.searchParams.get('slug')||'',rarity=u.searchParams.get('rarity')||'',season=u.searchParams.get('season')||'',cardSlug=u.searchParams.get('card')||'';
  if(!/^[\w-]{2,100}$/.test(slug)||!['limited','rare','super_rare','unique'].includes(rarity)||!['','classic','in'].includes(season))return json({error:'Invalid floor query'},400);
  if(cardSlug){
    if(!/^[\w-]{1,220}$/.test(cardSlug))return json({error:'Invalid card'},400);
    const query="query($slug:String!){anyCard(slug:$slug){rarityTyped inSeasonEligible anyPlayer{slug} lowestPriceCard{rarityTyped inSeasonEligible anyPlayer{slug} liveSingleSaleOffer{receiverSide{amounts{eurCents usdCents gbpCents wei}}}}}}";
    const result=await gql(env,query,{slug:cardSlug});
    if(!result.ok)return json({error:'Card floor unavailable'},502);
    const original=result.d.data?.anyCard,lowest=original?.lowestPriceCard;
    const matches=c=>c?.anyPlayer?.slug===slug&&c.rarityTyped===rarity&&(!season||c.inSeasonEligible===(season==='in'));
    const price=amountEurCents(lowest?.liveSingleSaleOffer?.receiverSide?.amounts,await fxRates(env));
    if(matches(original)&&matches(lowest)&&price!==null)return json({eurCents:price,source:'card_floor'});
    return json({eurCents:null,source:null});
  }
  const q="query($slug:String!,$rarity:Rarity!,$inSeason:Boolean){anyPlayer(slug:$slug){lowestPriceAnyCard(rarity:$rarity,inSeason:$inSeason){inSeasonEligible liveSingleSaleOffer{receiverSide{amounts{eurCents usdCents gbpCents wei}}}}}}";
  const r=await gql(env,q,{slug,rarity,inSeason:season?season==='in':null});
  const card=r.d.data?.anyPlayer?.lowestPriceAnyCard;
  const matchesSeason=c=>!season||c?.inSeasonEligible===(season==='in');
  const amount=amountEurCents(card?.liveSingleSaleOffer?.receiverSide?.amounts,await fxRates(env));
  if(amount!==null&&matchesSeason(card))return json({eurCents:amount,source:'floor',converted:marketCents(card?.liveSingleSaleOffer?.receiverSide?.amounts?.eurCents)===null,checkedAt:new Date().toISOString()});
  const live=await floorFromLiveOffers(env,slug,rarity,season);
  if(live.status==='incomplete')return json({error:'Market scan incomplete'},503);
  return json({checkedAt:new Date().toISOString(),eurCents:live.eurCents??null,source:live.status==='priced'?'floor':null,status:live.status});
}

async function cachedMarket(request,env,ctx,fn){const u=new URL(request.url),origin=request.headers.get('origin');if((origin&&origin!==u.origin)||request.headers.get('sec-fetch-site')==='cross-site')return json({error:'Origin not allowed'},403);u.searchParams.set('_market','5');const key=new Request(u.toString(),{method:'GET'}),hit=await caches.default.match(key);if(hit)return hit;const r=await fn(request,env);if(!r.ok)return r;const result=new Response(r.body,{status:r.status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'public, max-age=600','x-content-type-options':'nosniff'}});ctx.waitUntil(caches.default.put(key,result.clone()));return result;}

function sportApiLeagueId(value){const id=Number(value);return /^\d+$/.test(String(value))&&Number.isSafeInteger(id)&&id>0?id:null;}
async function sportApiLeagues(env,ctx,origin){
  const headers={"X-Api-Key":env.SPORTAPI_API_KEY};
  const key=new Request(origin+"/cache/sportapi/standings-leagues");
  const cached=await caches.default.match(key);
  let leagues;
  if(cached)leagues=await cached.json();
  else{
    const response=await fetch("https://sportapi.ai/api/standings/leagues",{headers});
    if(!response.ok)return json({error:"SportAPI league list unavailable."},502);
    const body=await response.json();
    if(!Array.isArray(body.data))return json({error:"SportAPI league list unavailable."},502);
    leagues=body.data;
    ctx.waitUntil(caches.default.put(key,Response.json(leagues,{headers:{"cache-control":"public, max-age=86400"}})));
  }
  return leagues;
}
async function sportApiLeagueFor(env,ctx,origin,league){
  const leagues=await sportApiLeagues(env,ctx,origin);
  if(leagues instanceof Response)return {error:leagues};
  const europeanKey=({EL:"europaleague",UCL:"conferenceleague",WC:"worldcup",EC:"europeanchampionship"})[league];
  const keys={PL:"premierleague",PPL:"ligaportugal",PD:"laliga",CL:"championsleague",BL1:"bundesliga",DED:"eredivisie",BSA:"brasileiraoseriea",FL1:"ligue1",ELC:"championship",SA:"seriea"};
  const match=leagues.find(entry=>league.startsWith("sp-")?sportApiLeagueId(entry.id)===sportApiLeagueId(league.slice(3)):(keys[league]||league.startsWith("sr-"))?[entry.name,entry.slug].some(name=>competitionKey(name)===(keys[league]||league.slice(3))):Boolean(europeanKey)&&[entry.name,entry.slug].some(name=>competitionKey(name)===europeanKey));
  const identifier=sportApiLeagueId(match?.id)||(league==="UCL"?"uefa-conference-league":league==="sr-superligaargentinadefutbol"?"argentine-liga-profesional":null);
  return {identifier,match};
}
async function sportApiLeaders(env,ctx,origin,league){
  const found=await sportApiLeagueFor(env,ctx,origin,league);if(found.error)return null;
  const id=sportApiLeagueId(found.match?.id);if(!id)return null;
  const headers={"X-Api-Key":env.SPORTAPI_API_KEY};
  const get=async kind=>{const r=await fetch("https://sportapi.ai/api/leagues/"+id+"/"+kind+"?limit=10",{headers});if(!r.ok)return null;const b=await r.json().catch(()=>null);return b&&b.success!==false&&Array.isArray(b.data)?b:null};
  const [goals,assists]=await Promise.all([get("topscorers"),get("topassists")]);
  if(!goals&&!assists)return null;
  const rows=(b,field)=>(b?.data||[]).filter(r=>r.player_name&&Number.isFinite(Number(r[field]))).map(r=>({rank:Number(r.rank)||null,name:String(r.player_name),team:String(r.team_name||""),value:Number(r[field]),penalties:r.penalties!=null?Number(r.penalties):null}));
  return {goals:goals?rows(goals,"goals"):null,assists:assists?rows(assists,"assists"):null,season:goals?.season_from||assists?.season_from||null,competition:found.match?.name||null,asOf:Date.now()};
}
async function sportApiStandings(env,ctx,origin,league){
  const found=await sportApiLeagueFor(env,ctx,origin,league);
  if(found.error)return found.error;
  const {identifier,match}=found;
  const headers={"X-Api-Key":env.SPORTAPI_API_KEY};
  if(!identifier)return json({error:"No data"},404);
  const response=await fetch("https://sportapi.ai/api/standings/"+identifier,{headers});
  if(!response.ok)return json({error:"SportAPI standings unavailable."},502);
  const body=await response.json();
  if(body.success===false||(!Array.isArray(body.data)&&!Array.isArray(body.groups)))return json({error:"SportAPI standings unavailable."},502);
  const tables=new Map();
  const grouped=Array.isArray(body.groups)?body.groups.flatMap(g=>(Array.isArray(g.table)?g.table:Array.isArray(g.data)?g.data:Array.isArray(g.standings)?g.standings:Array.isArray(g.rows)?g.rows:[]).map(row=>({...row,group:row.group||g.name||g.group||g.label}))):[];
  const flat=Array.isArray(body.data)?body.data:[];
  const rows=(grouped.length>=flat.length&&grouped.length?grouped:flat).filter(row=>row.team?.name&&row.position!=null&&Number.isInteger(Number(row.position))&&Number(row.position)>0).map(row=>({
    position:Number(row.position),playedGames:row.played,goalDifference:row.goal_difference,points:row.points,competitionName:body.league?.name||match?.name||"Conference League",
    won:row.won,draw:row.draw,lost:row.lost,goalsFor:row.goals_for,goalsAgainst:row.goals_against,group:row.group,
    form:(Array.isArray(row.form)?row.form.map(x=>typeof x==="string"?x:x?.result).join(""):String(row.form||"")).toUpperCase().replace(/[^WDL]/g,"").slice(-5),
    team:{id:row.team.id,sportLogoId:sportApiLeagueId(row.team.id),name:row.team.name,shortName:row.team.short_name,providerSlug:row.team.slug,crest:/^espn-\d+\.png$/.test(row.team.logo||"")?"https://a.espncdn.com/i/teamlogos/soccer/500/"+row.team.logo.slice(5):undefined}
  }));
  for(const row of rows){const label=row.group||[body.season,body.stage].filter(x=>typeof x==="string"&&x).join(" · ");if(!tables.has(label))tables.set(label,[]);tables.get(label).push(row);}
  return [...tables].map(([group,table])=>({group,table}));
}
async function completeFootballDataForm(env,groups,league){
  const rows=groups.flatMap(g=>g.table).filter(row=>(String(row.form||"").match(/[WDL]/g)||[]).length<5);
  if(!env.FOOTBALL_DATA_API_KEY||league.startsWith("sp-")||!rows.length)return;
  const from=new Date(Date.now()-90*86400000).toISOString().slice(0,10),to=new Date().toISOString().slice(0,10);
  const res=await fetch("https://api.football-data.org/v4/competitions/"+league+"/matches?status=FINISHED&dateFrom="+from+"&dateTo="+to,{headers:{"X-Auth-Token":env.FOOTBALL_DATA_API_KEY}}).catch(()=>null);
  if(!res?.ok)return;
  const payload=await res.json().catch(()=>null),history=new Map();
  for(const g of (payload?.matches||[]).sort((a,b)=>a.utcDate.localeCompare(b.utcDate))){
    const h=g.score?.fullTime?.home,a=g.score?.fullTime?.away;if(!Number.isFinite(h)||!Number.isFinite(a))continue;
    for(const [id,diff] of [[g.homeTeam?.id,h-a],[g.awayTeam?.id,a-h]]){if(!id)continue;if(!history.has(id))history.set(id,[]);history.get(id).push(diff>0?"W":diff<0?"L":"D");}
  }
  for(const row of rows){const form=history.get(row.team.id)?.slice(-5).join("");if(form&&form.length>(String(row.form||"").match(/[WDL]/g)||[]).length)row.form=form;}
}
async function completeStandingForm(env,groups,league){
  await completeFootballDataForm(env,groups,league);
  if(!env.SORARE_API_KEY)return;
  const rows=groups.flatMap(g=>g.table).filter(row=>row.team.slug&&row.competitionName&&(row.form||"").length<5);
  const from=new Date(Date.now()-120*86400000).toISOString(),to=new Date().toISOString();
  const fields="anyGames(last:24,startDate:$from,endDate:$to){nodes{date statusTyped homeScore awayScore homeTeam{slug} ... on Game{competition{name displayName slug}}}}";
  for(let offset=0;offset<rows.length;offset+=6){
    const batch=rows.slice(offset,offset+6);
    const vars={from,to,...Object.fromEntries(batch.map((row,i)=>["club"+i,row.team.slug]))};
    const args=batch.map((_,i)=>"$club"+i+":String!").join(",");
    const aliases=batch.map((_,i)=>"club"+i+":team(slug:$club"+i+"){"+fields+"}").join(" ");
    const result=await gql(env,"query($from:ISO8601DateTime!,$to:ISO8601DateTime!,"+args+"){"+aliases+"}",vars).catch(()=>null);
    batch.forEach((row,i)=>{
      const games=result?.d.data?.["club"+i]?.anyGames?.nodes||[], key=competitionKey(row.competitionName);
      const form=games.filter(g=>g?.statusTyped==="played"&&g.homeTeam?.slug&&Number.isFinite(g.homeScore)&&Number.isFinite(g.awayScore)&&[g.competition?.name,g.competition?.displayName,g.competition?.slug].some(n=>competitionKey(n)===key)).sort((a,b)=>a.date.localeCompare(b.date)).slice(-5).map(g=>{const diff=(g.homeScore-g.awayScore)*(g.homeTeam.slug===row.team.slug?1:-1);return diff>0?"W":diff<0?"L":"D";}).join("");
      if(form.length>(row.form||"").length)row.form=form;
    });
  }
}
function competitionKey(value){
  const key=norm(value||"").replace(/[-_]/g," ").replace(/\b(uefa|fifa|english|spanish|portuguese|german|french|italian|dutch)\b/g,"").replace(/[^a-z0-9]/g,"");
  return ({leagueplayers:"premierleague",seconddivisionplayers:"championship",primeiraliga:"ligaportugal",ligaportugalbetclic:"ligaportugal",primeradivision:"laliga",laligaeasports:"laliga",europaconferenceleague:"conferenceleague",uecl:"conferenceleague",uefaconferenceleague:"conferenceleague",j1:"j1league",kleague:"kleague1",brasileiraoa:"brasileiraoseriea",belgianfirstdivisiona:"belgianproleague",austrianfootballbundesliga:"austrianbundesliga",segundadivision:"laligahypermotion",spanishsegundadivision:"laligahypermotion",laliga2:"laligahypermotion",swisssuperleague:"superleague",switzerlandsuperleague:"superleague",turkishsuperlig:"superlig",sportotosuperlig:"superlig",norwegianeliteserien:"eliteserien",colombianprimeraa:"primeraa",colombianprimeradivision:"primeraa",chileanprimeradivision:"primeradivisiondechile",peruvianprimeradivision:"primeradivisiondelperu",peruvianliga1:"primeradivisiondelperu",croatianhnl:"supersporthnl",croatianfirstleague:"supersporthnl",croatianfootballleague:"supersporthnl",croatiahnl:"supersporthnl",hnl:"supersporthnl",ligaprobetcris:"ligapro",ligaproecuador:"ligapro",ecuadorianligapro:"ligapro",ecuadorianseriea:"ligapro",ecuadorianprimeracategoria:"ligapro",ecuatorianseriea:"ligapro",ecuadorseriea:"ligapro",southkoreankleague:"kleague1",koreankleague1:"kleague1",korearepublickleague1:"kleague1",fifaworldcup:"worldcup",uefaeuro:"europeanchampionship",euro:"europeanchampionship",croatianfirstfootballleague:"supersporthnl","1hnl":"supersporthnl",majorleaguesoccer:"mls",ligaprofesional:"superligaargentinadefutbol",argentineligaprofesional:"superligaargentinadefutbol",argentineligaprofesionaldefutbol:"superligaargentinadefutbol",argentinaprimeradivision:"superligaargentinadefutbol",argentinaprimeradivisionargentina:"superligaargentinadefutbol",argentinaprimera:"superligaargentinadefutbol",argentinianprimera:"superligaargentinadefutbol",ligaprofesionaldefutbol:"superligaargentinadefutbol",argentineprimeradivision:"superligaargentinadefutbol",usmajorleaguesoccer:"mls",japanesejleague:"j1league",japanesej1league:"j1league",jleague:"j1league",japanj1league:"j1league",southkoreankleague1:"kleague1",koreanleague:"kleague1",southkoreakleague1:"kleague1",jupilerproleague:"belgianproleague",proleague:"belgianproleague",eflchampionship:"championship",campeonatobrasileiroseriea:"brasileiraoseriea"})[key]||key;
}
function standingMovementSnapshot(groups, prior) {
  const next = Object.create(null);
  for (const group of groups) {
    const label = group.group || "";
    const teams = Object.fromEntries(group.table.map(row => [
      String(row.team.id ?? row.team.slug ?? row.team.name),
      { rank: Number(row.position), played: row.playedGames == null || row.playedGames === "" ? NaN : Number(row.playedGames) }
    ]));
    const ids = Object.keys(teams);
    if (ids.length !== group.table.length || ids.some(id =>
      !Number.isInteger(teams[id].rank) || !Number.isInteger(teams[id].played))) continue;

    const old = Object.hasOwn(prior, label) ? prior[label] : null;
    const sameTeams = old && ids.length === Object.keys(old.teams).length &&
      ids.every(id => Object.hasOwn(old.teams, id));
    let baseline = null;
    if (sameTeams) {
      const newSeason = ids.every(id => teams[id].played <= old.teams[id].played) &&
        ids.some(id => teams[id].played < old.teams[id].played);
      const changedRanks = ids.some(id => teams[id].rank !== old.teams[id].rank);
      if (!newSeason) {
        baseline = changedRanks
          ? Object.fromEntries(ids.map(id => [id, old.teams[id].rank]))
          : old.baseline;
      }
    }
    if (baseline) {
      for (const row of group.table) {
        const id = String(row.team.id ?? row.team.slug ?? row.team.name);
        row.movement = baseline[id] - Number(row.position);
        row.movementSource = "latestUpdate";
      }
    }
    next[label] = {teams, baseline};
  }
  return next;
}
async function addStandingMovement(origin,league,groups){
  const key=new Request(origin+"/cache/standing-match-v2/"+league);
  const cached=await caches.default.match(key),prior=cached?await cached.json():{};
  const next=standingMovementSnapshot(groups,prior);
  if(Object.keys(next).length)await caches.default.put(key,Response.json(next,{headers:{"cache-control":"public, max-age=2592000"}}));
}
function sorareLeaguePath(league){
  const slugs={PL:"premier-league-gb-eng",PPL:"primeira-liga",EL:"uefa-europa-league",UCL:"uefa-europa-conference-league",CL:"uefa-champions-league",ELC:"championship",FL1:"ligue-1",SA:"serie-a",PD:"laliga",BL1:"bundesliga"};
  const name=SORARE_COMPETITIONS.find(c=>c.code===league)?.name;
  const special={ligapro:"liga-pro",kleague1:"k-league-1",mls:"mlspa",laligahypermotion:"segunda-division-es",superlig:"spor-toto-super-lig",superleague:"super-league-ch",primeradivisiondelperu:"primera-division-pe",primeradivisiondechile:"primera-division-cl",supersporthnl:"1-hnl",brasileiraoseriea:"campeonato-brasileiro-serie-a"};
  return slugs[league]||(name&&(special[competitionKey(name)]||norm(name).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")));
}
async function sorarePublicStandings(league){
  const slug=sorareLeaguePath(league);if(!slug||typeof HTMLRewriter!=="function")return [];
  const response=await fetch("https://sorare.com/football/leagues/"+slug,{headers:{accept:"text/html","accept-language":"en"}});
  if(!response.ok)return [];
  const groups=[];let table,row,cell,heading=null;
  function numbers(values){return values.map(x=>/^[-−]?\d+$/.test(x.trim())?Number(x.trim().replace("−","-")):NaN)}
  const parser=new HTMLRewriter()
    .on("h4,h5",{element(e){heading={text:""};const current=heading;e.onEndTag(()=>{current.text=current.text.trim()})},text(t){if(heading)heading.text+=t.text}})
    .on("table",{element(e){table={group:heading?.text||"",table:[],teamIndex:-1};const current=table;e.onEndTag(()=>{if(current.teamIndex>=1&&current.table.length)groups.push({group:current.group,table:current.table})})}})
    .on("table tr",{element(e){if(!table)return;row=[];const current=row,owner=table;e.onEndTag(()=>{
      const headers=current.map(c=>c.text.trim().toUpperCase());const teamHeader=headers.indexOf("TEAM");if(teamHeader>=1&&headers.includes("PTS")){owner.teamIndex=teamHeader;return}
      const linkedIndex=current.findIndex(c=>c.slug),teamIndex=linkedIndex>=1?linkedIndex:owner.teamIndex;
      if(owner.teamIndex<1||teamIndex<1||!current[teamIndex])return;
      const [position]=numbers([current[teamIndex-1].text]),stats=numbers(current.slice(teamIndex+1,teamIndex+9).map(c=>c.text));
      if(stats.length!==8||!Number.isInteger(position)||position<1||stats.some(n=>!Number.isFinite(n)))return;
      const team=current[teamIndex];if(!team.text.trim())return;
      const [playedGames,won,draw,lost,goalsFor,goalsAgainst,goalDifference,points]=stats;
      owner.table.push({position,playedGames,won,draw,lost,goalsFor,goalsAgainst,goalDifference,points,competitionName:SORARE_COMPETITIONS.find(c=>c.code===league)?.name,team:{name:team.text.trim(),slug:team.slug,crest:team.crest}});
    })}})
    .on("table tr th,table tr td",{element(){cell={text:""};if(row)row.push(cell)},text(t){if(cell)cell.text+=t.text}})
    .on("table td a[href]",{element(e){const href=e.getAttribute("href")||"";const match=href.match(/\/football\/teams\/([a-z0-9-]+)(?:[/?#]|$)/);if(cell&&match)cell.slug=match[1]}})
    .on("table td img",{element(e){const src=e.getAttribute("src")||"";if(cell&&/^https:\/\//.test(src))cell.crest=src}});
  await parser.transform(response).arrayBuffer();
  return groups;
}
async function espnStandings(league){
  const codes={WC:"fifa.world","sr-ligapro":"ecu.1",EL:"uefa.europa",UCL:"uefa.europa.conf","sr-superlig":"tur.1","sr-superleague":"sui.1","sr-laligaHypermotion":"esp.2","sr-laligahypermotion":"esp.2","sr-kleague1":"kor.1","sr-primeradivisiondelperu":"per.1","sr-eliteserien":"nor.1","sr-primeraa":"col.1","sr-supersporthnl":"cro.1","sr-primeradivisiondechile":"chi.1"};
  if(!codes[league])return [];
  const response=await fetch("https://site.api.espn.com/apis/v2/sports/soccer/"+codes[league]+"/standings");if(!response.ok)return [];
  const data=await response.json();
  const sections=[data,...(data.children||[])];
  const names={playedGames:"gamesPlayed",won:"wins",draw:"ties",lost:"losses",goalsFor:"pointsFor",goalsAgainst:"pointsAgainst",goalDifference:"pointDifferential",points:"points"};
  return sections.flatMap(group=>{const entries=group.standings?.entries||[];if(!entries.length)return [];
    const table=entries.filter(row=>row.team?.displayName).map((row,i)=>{const stats=new Map((row.stats||[]).map(stat=>[stat.name,stat.value]));return {position:stats.get("rank")??i+1,...Object.fromEntries(Object.entries(names).map(([key,name])=>[key,stats.get(name)])),competitionName:SORARE_COMPETITIONS.find(c=>c.code===league)?.name,team:{name:row.team.displayName,shortName:row.team.shortDisplayName,crest:row.team.logos?.[0]?.href}}});
    return table.length?[{group:group.name||"",table}]:[];
  });
}
// Club logos for clubs Sorare returns without a picture. Ids are ESPN team logo ids, matched by exact normalised name.
function crestKey(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/gi,'o').replace(/æ/gi,'ae').replace(/ß/g,'ss').replace(/ı/g,'i').toLowerCase().replace(/[^a-z0-9]+/g,' ').split(' ').filter(function(t){return t&&!/^(fc|afc|sc|cf|cd|ac|sv|vfb|vfl|fk|if|bk|ff|il|ssc|us|uc|as|ss|sd|ud|cs|ca|rc|rcd|kv|nk|pfc|jk|club|calcio|futbol|futebol|clube|spor|kulubu|de|the)$/.test(t)}).join('')}
const CREST_IDS=new Map("1heidenheim1846:6418 1magdeburg:10382 1nurnberg:269 1unionberlin:598 2mayo:6097 aalesund:3278 aarhusgymnastikforening:7853 aberdeen:263 abha:21833 academiapuertocabello:18995 academico:21607 academicoviseu:21607 accrington:2731 accringtonstanley:2731 adelaideunited:5321 adelaideutd:5321 adodenhaag:2726 adt:21314 aekathens:887 aeklarnaca:4039 afukuoka:7107 agf:7853 agrupaciondeportivaceuta:5404 aguilasdoradas:9762 aik:994 ajauxerre:172 ajax:139 ajaxamsterdam:139 akhmatgrozny:2991 akrontogliatti:22271 akrontolyatti:22271 alahli:8346 alahlijeddah:8346 alain:7128 alainscc:7128 alajuelense:2057 alanyaspor:9078 alaves:96 albacete:2737 albion:21403 aldiriyah:131746 aldosivi:9739 alettifaq:8363 alfaisaly:21446 alfateh:13033 alfayha:21827 alhazem:21964 alhilal:929 alhilalriyadh:929 alianza:9761 alianzaatl:5267 alianzaatletico:5267 alianzalima:2680 alittihad:2276 alittihadjeddah:2276 alkhaleej:21829 alkholood:22028 almerecity:5291 almeria:6832 alnassr:817 alqadsiah:22022 alquadisiyaalkhubar:22022 alriyadh:21965 alsadd:7135 alshabab:793 altaawoun:18459 alverca:21613 alwasl:8365 alwaysready:19425 amedsfk:132335 amedsportiffaaliyetler:132335 ameliano:21313 america:227 americacali:8109 americamg:6154 americamineiro:6154 anderlecht:441 andorra:20179 angers:7868 annecy:18066 anorthosis:2550 antwerp:17544 apoel:2497 apoelnicosia:2497 apollonlimassol:525 araratarmenia:20024 arezzo:3345 argentinos:3 argentinosjuniors:3 aris:11553 arislimassol:21530 arminiabielefeld:2506 arouca:15784 arsenal:359 ascoli:3346 ascolipicchio1898:3346 asdromagnacentrocesena:3337 asterastrip:8354 asterastripoli:8354 astonvilla:362 atalanta:105 athletic:93 athleticopr:3458 atlanta:18418 atlantaunited:18418 atlante:226 atlas:216 atlasguadalajara:216 atletico:1068 atleticobragantino:6079 atleticobucaramanga:6137 atleticogimnasiayesgrimamendoza:11972 atleticogo:10357 atleticogoianiense:10357 atleticograu:20293 atleticojunior:4815 atleticomadrid:1068 atleticomg:7632 atleticonacional:5264 atleticosanluis:15720 atleticotucuman:9785 atljunior:4815 atlnacional:5264 atlsanluis:15720 atltucuman:9785 atromitos:6790 aucas:6017 auckland:22344 audaxitaliano:4138 augsburg:3841 austin:20906 austrialustenau:21540 austriavienna:1382 auxerre:172 avai:9966 avellino:4055 avispafukuoka:7107 azalkmaar:140 bahia:9967 baltika:21949 baltikakaliningrad:21949 banfield:235 barcelona:2686 barnet:280 barnsley:397 barracas:10060 barracascentral:10060 basel:989 bayerleverkusen:131 bayern:132 bayernmunich:132 beijing:2052 beijingguoan:2052 beitar:5218 beitarjerusalem:5218 belgrano:4 belgranocordoba:4 benevento:4059 benfica:1929 slbenfica:1929 sportingportugal:2250 besiktas:1895 betis:244 bielefeld:2506 birmingham:392 birminghamcity:392 blackburn:365 blackburnrovers:365 blackpool:346 blooming:6047 boca:5 bocajuniors:5 bochum:121 bodoglimt:2980 bolivar:2681 bologna1909:107 bologna:107 bolton:358 boltonwanderers:358 borac:20710 boracbanjaluka:20710 boro:369 borussiadortmund:124 borussiamonchengladbach:268 bostonriver:9999 botafogo:6086 botafogosp:10281 boulogne:7869 boulognesurmercotedopale:7869 bournemouth:349 boyacachico:5480 bradford:387 bradfordcity:387 braga:2994 bragantino:6079 bremen:137 brentford:337 brest:6997 brighton:331 brightonhovealbion:331 brisbane:5326 brisbaneroar:5326 bristolcity:333 bristolrovers:308 bromley:3129 brommapojkar:8221 brommapojkarna:8221 brondby:575 brugge:570 bucaramanga:6137 bulobulo:22137 burgos:12597 buriram:7138 buriramunited:7138 burnley:379 burtonalbion:2567 buyuksehirbelediyeerzurum:19267 cadiz:3842 cagliari:2925 cajamarca:131655 cali:2672 cambridge:351 cambridgeunited:351 cambuur:3736 carabobo:6037 caracas:4811 cardiff:347 cardiffcity:347 carrarese:3988 cartagines:7239 casapia:21581 castellon:4438 catanzaro2011:3257 catanzaro:3257 caykurrizespor:7656 ccmariners:5325 ccordobase:11989 cdnacional:3472 ceara:9969 celje:3362 celtafortuna:131858 celtavigo:85 celtic:256 centralcoastmariners:5325 centralcordobasantiagodelestero:11989 centralespanol:131688 cerclebrugge:3610 cerclebruggeksv:3610 cerezoosaka:7109 cerro:5490 cerrolargo:9902 cerroporteno:2671 cesabadell:11487 cesena:3337 ceuta:5404 cfpuniversidadchile:4139 cfrcluj:5260 cfrclujnapoca:5260 chapecoense:9318 charlotte:21300 charlton:372 charltonathletic:372 chelsea:363 cheltenham:320 cheltenhamtown:320 chengdu:21355 chengdurongcheng:21355 chesterfield:343 chicago:182 chicagofire:182 chico:5480 chongqing:131704 chongqingtonglianglong:131704 cienciano:3372 ciencianodelcusco:3372 cincinnati:18267 cipetrolero:20889 cittadipalermo:2923 clermontfoot:3171 cobresal:4133 colchester:339 colchesterunited:339 colocolo:2688 cologne:122 colorado:184 coloradorapids:184 columbus:183 columbuscrew:183 comerciantesunidos:18153 comerunid:18153 como:2572 concepcion:8110 coquimbo:8186 coquimbounido:8186 cordoba:8447 corinthians:874 coritiba:3456 coritibafbc:3456 corum:132334 cottbus:123 coventry:388 coventrycity:388 cpalace:384 craiova:8089 crawley:2594 crawleytown:2594 crb:9970 cremonese:4050 crewe:396 crewealexandra:396 criciuma:9971 cruzazul:218 cruzeiro:2022 crystalpalace:384 csdcolocolo:2688 csdmacara:18439 cskamoscow:1963 cskasofia:10834 cucuta:6101 cucutadeportivo:6101 cuenca:4812 cuiaba:17313 cusco:11995 dalianyingbo:22537 dallas:185 danubio:4817 darmstadt98:3812 darmstadt:3812 darultazim:17689 dbucuresti:2496 dcunited:193 ddresden:7017 defensayjusticia:8950 defensor:1007 defensorsporting:1007 defyjus:8950 degerfors:20856 delfin:1011 denbosch:271 deportesconcepcion:8110 deporteslimache:19195 deportestolima:5489 deportivo:90 deportivocali:2672 deportivocuenca:4812 deportivogarcilaso:21819 deportivolaguaira:17090 deportivomaldonado:10000 deportivomoquegua:131654 deportivonublensesadp:7427 deportivoolimpia:884 deportivopasto:5485 deportivopereira:5486 deportivorecoleta:22517 deportivoriestra:17702 deportivotachira:4818 deprecoleta:22517 derby:374 derbycounty:374 dijonfco:3170 dinamobucuresti:2496 dinamomoscow:596 dinamozagreb:597 djurgarden:2339 dmakhachkala:22300 doncaster:279 doncasterrovers:279 dordrecht:4426 doremo:4936 dortmund:124 dulittoraldunkerque:7732 dundee:261 dundeeunited:264 dundeeutd:264 dunkerque:7732 dynamodresden:7017 dynamomakhachkala:22300 ebraunschweig:3067 egnatia:21943 eibar:3752 eindhoven:3732 eintrachtfrankfurt:125 elche:3751 eldense:7320 elfsborg:529 elversberg:10388 emelec:2668 emmen:3707 empoli:2574 energiecottbus:123 erzurum:19267 erzurumbb:19267 espanyol:88 estoril:12216 estrela:21610 estudianteslaplata:8 estudiantesriocuarto:19685 everton:368 evertonvinadelmar:4129 excelsior:2566 exeter:324 exetercity:324 eyupspor:20729 fagianookayama:22522 fakelvoronezh:21539 falkirk:254 famalicao:12698 fckobenhavn:909 fcsb:484 fenerbahce:436 ferencvaros:622 feyenoord:142 feyenoordrotterdam:142 fiorentina:109 flamengo:819 fleetwoodtown:3891 fluminense:3445 fortalezaceif:4928 fortuna:143 fortunasittard:143 frankfurt:125 fredrikstad:3039 freiburg:126 frosinone:4057 fulham:370 gais:8222 galatasaray:432 gambaosaka:7102 garcilaso:21819 gaziantep:20070 gazovikorenburg:18285 genclerbirli:996 genclerbirligi:996 genk:938 genoa:3263 getafe:2922 gijon:3788 gillingham:389 gilvicente:3699 gimnasialaplata:9 gimnasialp:9 gimnasiam:11972 gimnasiamendoza:11972 gimnasiayesgrimalaplata:9 girona:9812 gladbach:268 goaheadeagles:3706 goias:3395 goteborg:2556 goztepe:789 graafschap:144 granada:3747 grasshoppers:492 grasshopperzurich:492 grazer:21846 grazerak:21846 gremio:6273 grenoble:6994 greutherfurth:3070 grimsby:386 grimsbytown:386 groningen:145 guabira:9497 guadalajara:219 guarani:7385 guayaquil:11124 guayaquilcity:11124 guingamp:171 hacken:7834 hajduksplit:489 halmstads:3017 hamarkameratene:21380 hamarkameratenefotball:21380 hamburg:127 hammarby:2495 hannover96:2428 hannover:2428 hapoelbeer:13083 hapoelbeersheva:13083 heartofmidlothian:262 hearts:262 heerenveen:146 heidenheim:6418 hellasverona:119 helmond:3775 helmondsport:3775 henan:8240 heracles:3708 heraclesalmelo:3708 hertha:129 herthaberlin:129 hibernian:258 hoffenheim:7911 holsteinkiel:7884 horsens:3585 houston:6077 houstondynamo:6077 huachipato:4134 huancayo:10318 huddersfield:335 huddersfieldtown:335 hull:306 hullcity:306 huracan:10 iberia1999:20025 ifkgoteborg:2556 iksirius:8547 ikstart:6750 inddelvalle:17086 independiente:11 independientedelvalle:17086 independientemedellin:2690 independientepetrolero:20889 independienterivadavia:9744 independientesantafe:5488 independientesantafesa:5488 indmedellin:2690 indrivadavia:9744 instituto:2975 institutocordoba:2975 interbogota:7445 interdescaldes:20703 intermiami:20232 intermilan:110 internacional:1936 internacionalbogota:7445 internazionale:110 ipswich:373 ipswichtown:373 iraklis:2575 istanbulbasaksehir:7914 istanbulbb:7914 jablonec:7922 jagiellonia:11505 jagielloniabialystok:11505 jaguares:10309 jaguarescordoba:10309 jefunitedichiharachiba:7111 jefutdchiba:7111 johordarultazim:17689 jongajax:10597 jongaz:18748 jongpsv:9983 jongutrecht:18278 joskoried:3759 juanpabloii:22534 juarez:17851 juventud:8416 juventude:6270 juventus:111 juvestabia:3975 kaagent:3611 kairatalmaty:2528 kaiserslautern:130 kalamata:132429 kalmar:3052 kansascity:186 karlsruher:4471 kashima:7115 kashimaantlers:7115 kashiwa:7476 kashiwareysol:7476 kasimpasa:6870 kaunozalgiris:20028 kawasaki:7112 kawasakifrontale:7112 kfum:22165 kfumfotball:22165 kfumoslo:22165 kifisia:21969 kilmarnock:260 kkslechpoznan:2990 kobenhavn:909 kocaelispor:995 konyaspor:7648 kortrijk:5786 krasnodar:11336 kristiansund:6672 krylia:3850 kryliasovetov:3850 ksegnatiarrogozhine:21943 kupskuopio:8169 kvcwesterlo:606 kyotosanga:21361 lafc:18966 lagalaxy:187 laguaira:17090 lalouviere:131235 lanus:12 laserena:4137 lasklinz:4411 laspalmas:98 lausannesport:11551 lausannesports:11551 lazio:112 ldu:4816 lecce:113 lechpoznan:2990 leeds:357 leedsunited:357 leganes:17534 lehavre:3236 leicester:375 leicestercity:375 lemans:2697 lens:175 leon:228 leones:131702 levadiakos:5276 levante:1538 leverkusen:131 levskisofia:490 leytonorient:309 liaoning:131705 liaoningtieren:131705 libertadecuador:21843 ligaquito:4816 lille:166 lillestrom:987 lillestromsk:987 limache:19195 lincolncity:314 lincolnredimps:17856 liverpool:364 llaneros:7915 lokomotiv:442 lokomotivmoscow:442 lommelsk:22269 londrina:17333 lorient:273 loschankas:22168 lugano:7672 luqueno:5583 luton:301 lutontown:301 luzern:7640 lyngby:7860 lyngbyboldklub:7860 lyon:167 maastricht:3730 macara:18439 macarthur:19340 maccabihaifa:611 maccabitelaviv:524 machidazelvia:22167 magdeburg:10382 mainz:2950 makhachkala:22300 malaga:99 maldonado:10000 mallorca:84 malmo:2720 manchestercity:382 manchesterunited:360 mancity:382 mansfield:304 mansfieldtown:304 mantafc:10307 mantova:3991 manutd:360 maritimo:552 marseille:176 mctorque:19002 mechelen:7879 melbournec:11143 melbournecity:11143 melbournev:5328 melbournevictory:5328 melgar:7312 metropolitanos:13481 metz:177 miami:20232 middlesbrough:369 midtjylland:572 milan:103 millonarios:5484 millonariossa:5484 millwall:391 miltonkeynesdons:390 minnesota:17362 minnesotaunited:17362 mirassol:9169 mitohollyhock:131701 mjallby:20301 mjallbyaif:20301 mkdons:390 modena:2573 molde:2715 monaco:174 monagas:6041 monterrey:220 montevideocitytorque:19002 montevideowanderers:5501 montpellier:274 montreal:9720 monza:4007 moquegua:131654 moreirense:3696 motherwell:266 mushucruna:17176 mvvmaastricht:3730 nacbreda:141 nacional:3472 nacionalasuncion:5584 nacionalpotosi:10311 nagoya:7108 nagoyagrampus:7108 nancy:3267 nancylorraine:3267 nantes:165 napoli:114 nashville:18986 nautico:7633 nec:147 necaxa:229 necnijmegen:147 neom:130899 newcastle:361 newcastlejets:5323 newcastleunited:361 newells:14 newellsoldboys:14 newengland:189 newenglandrevolution:189 newport:635 newportcounty:635 newyorkcity:17606 nice:2502 nordsjaelland:3101 northampton:353 northamptontown:353 norwichcity:381 nottinghamforest:393 nottmforest:393 nottscounty:340 novorizontino:18127 npotosi:10311 nublense:7427 nycfc:17606 odense:11550 odenseboldklub:11550 ofi:1010 oficrete:1010 ohiggins:6072 ohleuven:5579 okayama:22522 oldham:332 oldhamathletic:332 olympiacos:435 omonia:617 omonianicosia:617 oncecaldas:2919 operariopr:18187 orenburg:18285 orense:20695 orgryte:131552 orgryteis:131552 orlando:12011 orlandocity:12011 osasuna:97 osnabruck:7013 otelulgalati:2942 oxfordunited:311 oxfordutd:311 pachuca:234 paderborn07:3307 paderborn:3307 padova:3952 pafos:22281 palermo:2923 palestino:4422 palmeiras:2029 panathinaikos:443 panetolikos:11431 paok:605 paphos:22281 paris:6851 parissaintgermain:160 parma:115 pasto:5485 pau:10678 peczwolle:2565 penarol:2683 pereira:5486 perthglory:5322 peterborough:342 peterboroughunited:342 philadelphia:10739 philadelphiaunion:10739 pisa:3956 platense:7764 plymouth:307 plymouthargyle:307 pohangsteelers:9693 pontepreta:3459 port:17757 portland:9723 portlandtimbers:9723 portmti:17757 porto:437 portsmouth:385 portvale:348 preston:394 prestonnorthend:394 progreso:6866 psg:160 psv:148 psveindhoven:148 puebla:231 puertocabello:18995 pumasunam:233 qingdaohainiu:21910 qingdaowc:22198 qingdaowestcoast:22198 qpr:334 queensparkrangers:334 queretaro:222 raallalouviere:131235 racing:87 racinggenk:938 racingm:9903 racingmontevideo:9903 racingsantander:87 randers:3132 rangers:257 rapidbucuresti:545 rapidvienna:519 ratchaburi:17760 rayo:101 rayovallecano:101 rbleipzig:11420 rbsalzburg:2790 rbucuresti:545 reading:338 realbetis:244 realceltavigoii:85 realespana:7245 realmadrid:86 realoviedo:92 realsaltlake:4771 realsociedad:89 realsociedadii:20983 realsociedadiisanse:20983 realvalladolid:95 redbullbragantino:6079 redbullnewyork:190 redbullny:190 redimps:17856 redstar93:11884 redstarbelgrade:2290 reims:3243 remo:4936 rennes:169 rheindorf:4405 rheindorfaltach:4405 riestra:17702 riga:19246 rioave:3822 riverplate:16 rkcwaalwijk:155 rochdale:303 rodajc:149 rodajckerkrade:149 rodezaveyron:7719 rodina:21927 rodinamoscow:21927 rodinamoskva:21927 roma:104 rosariocentral:17 rosenborg:438 rostov:3852 rotherham:402 rotherhamunited:402 royalcharleroi:3616 rubinkazan:3851 rubionu:10080 sabadell:11487 sabah:21922 saburtalotbilisi:20025 saintetienne:178 salfordcity:4703 saltlake:4771 sampdoria:2734 samsunspor:11429 sanantoniobulobulo:22137 sandefjord:3279 sandiego:22529 sanfreccehiroshima:7114 sanfreece:7114 sanjose:191 sanjoseearthquakes:191 sanktgallen1879:557 santaclara:12215 santafe:5488 saobernardo:11268 saopaulo:2026 sarmientoj:10158 sarmientojunin:10158 sarpsborg:5002 sassuolo:3997 sbratislava:521 schalke04:133 schalke:133 seattle:9726 seattlesounders:9726 servette:20032 sevilla:243 shakhtar:493 shakhtardonetsk:493 shandong:7521 shandongtaishan:7521 shanghaiport:15515 shanghaishenhua:977 sheffieldunited:398 sheffieldutd:398 sheffieldwed:399 sheffieldwednesday:399 shenzhen:22199 shenzhenxinpengcheng:22199 shimizu:7104 shimizuspulse:7104 shrewsbury:302 shrewsburytown:302 silkeborg:607 sinttruidense:936 sion:3076 sirius:8547 skbrann:620 sksturmgraz:3746 slaviaprague:494 slovanbratislava:521 sochaux:272 sociedadanonimadeportivaamericasa:8109 sonderjyske:8118 sonderjyskefodbold:8118 sonderjyskelitesportfodbold:8118 southampton:376 spartak:1941 spartakmoscow:1941 spartaprague:433 spartarotterdam:151 sport:7635 sportboys:5570 sporthuancayo:10318 sporting:2250 sportingcp:2250 sportingcristal:2673 sportingcristalsac:2673 sportinggijon:3788 sportingkansascity:186 sportivoameliano:21313 sportivoluqueno:5583 sportivosanlorenzo:17671 sportivotrinidense:7466 spurs:367 spvgggreutherfurth:3070 ssajagielloniabiaystok:11505 stadelaval:3266 stadelavalloismayenne:3266 stadereims:3243 staderennais:169 standardliege:559 stetienne:178 stevenage:285 stgallen:557 stjohnstone:267 stlouis:21812 stlouiscity:21812 stmirren:250 stockport:400 stockportcounty:400 stoke:336 stokecity:336 stpauli:270 strasbourg:180 sturmgraz:3746 stuttgart:134 sudtirol:11139 sunderland:366 swansea:318 swanseacity:318 swarovskitirol:18794 swindon:341 swindontown:341 sydney:5327 tachira:4818 talleres:19 tallerescordoba:19 tecnicou:9292 tecnicouniversitario:9292 telstar:3735 tenerife:245 thun:3024 tianjin:8239 tianjinjinmentiger:8239 tigre:7767 tigres:232 tigresuanl:232 tijuana:10125 tokyo:3384 tokyoverdy1969:3393 tokyoverdy:3393 tolima:5489 toluca:223 toposs:3728 torino:239 toronto:7318 torreense:21615 tottenhamhotspur:367 toulouse:179 trabzonspor:997 tranmere:345 tranmererovers:345 trinidense:7466 tromso:5270 troyes:170 tsghoffenheim:7911 tsveintrachtbraunschweig:3067 tsvhartberg:6907 twente:152 uchile:4139 uconcepcion:5362 ucv:10094 udinese:118 unam:233 uniaotorreense:21615 unionberlin:598 unionesportivaarezzo:3345 unionlacalera:10144 unionsantafe:20 unionsf:20 unionsg:5807 unionstgilloise:5807 universidadcatolica:885 universidadcatolicadelecuador:9283 universidadcatolicaquito:9283 universidadchile:4139 universidadconcepcion:5362 universitario:2685 universitateacraiova:8089 urawareddiamonds:3385 urawareds:3385 utc:10122 utrecht:153 valencia:94 valerenga:2791 valerengafotball:2791 valladolid:95 vancouver:9727 vancouverwhitecaps:9727 vasco:3454 vascodagama:3454 vasteras:22163 vasterassk:22163 velez:21 velezsarsfield:21 venezia:17530 verona:119 viborg:3153 vicenza:120 vienna:1382 viking:510 viktoriaplzen:11706 vilanova:9973 villarreal:102 virtusentella:11137 visselkobe:7477 vitesse:154 vitoria:5309 vitoriaguimaraes:5309 volendam:2727 volos:20043 volosnfc:20043 voronezh:21539 vvaren:19001 vvarennagasaki:19001 vvvvenlo:3731 waaslandbeveren:13450 walsall:401 wanderers:5501 watford:395 wellington:8352 wellingtonphoenix:8352 werderbremen:137 westbrom:383 westbromwichalbion:383 westerlo:606 westernsydney:13696 westernsydneywanderers:13696 westham:371 westhamunited:371 wigan:350 wiganathletic:350 willemii:156 wimbledon:3802 winterthur:20996 wolfsberger:13294 wolfsburg:138 wolverhamptonwanderers:380 wolves:380 wrexham:352 wsgswarovskitirol:18794 wuhanthreetowns:21506 wuhantt:21506 wycombe:344 wycombewanderers:344 xelajumc:7259 yenicorumspor:132334 yingbo:22537 yokohamafm:7116 yokohamafmarinos:7116 yorkcity:315 youngboys:2722 yunnan:22536 yunnanyukun:22536 zenit:2533 zenitstpetersburg:2533 zhejiang:18203 zhejiangprofessional:18203 zultewaregem:4691 zurich:3019".split(' ').map(function(x){return x.split(':')}));
async function standingCrestImage(request,env,ctx){
  const id=sportApiLeagueId(new URL(request.url).searchParams.get("id"));
  if(!id||!env.SPORTAPI_API_KEY)return new Response(null,{status:404});
  const key=new Request(new URL("/cache/standing-crest-v1/"+id,request.url));
  const hit=await caches.default.match(key);if(hit)return hit;
  const upstream=await fetch("https://sportapi.ai/api/teams/"+id+"/logo",{headers:{"X-Api-Key":env.SPORTAPI_API_KEY},redirect:"error"});
  const type=(upstream.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  if(!upstream.ok||!["image/png","image/svg+xml","image/jpeg","image/webp"].includes(type)){
    return new Response(null,{status:404,headers:{"cache-control":"public, max-age=3600"}});
  }
  const response=new Response(upstream.body,{headers:{"content-type":type,"cache-control":"public, max-age=604800","x-content-type-options":"nosniff","content-security-policy":"sandbox; default-src 'none'"}});
  ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
function eligiblePlayerForm(player,key){
  return Number.isFinite(player[key])&&(key==="l5"?player.games5>=4:player.games15>=11);
}
const centreFormScores=playerAverageFields([[5,"FIVE"],[15,"FIFTEEN"]]);
function isDomesticCompetition(competition){return competition&&!["National teams","European club competitions"].includes(competition.group);}
function matchesFormCompetition(item,competition){
  const names=[item.name,item.displayName].filter(Boolean);
  if(competition.code==="PL"){
    return item.slug===sorareLeaguePath("PL")||names.some(value=>
      /^(?:english premier league|english league players)$/i.test(value.trim()));
  }
  const key=competitionKey(competition.name);
  return (names.length?names:[item.slug]).some(value=>value&&competitionKey(value)===key);
}
function playsInDomesticCompetition(club,competition){
  return (club?.activeCompetitions||[]).some(item=>matchesFormCompetition(item,competition));
}
async function competitionPlayerForm(request,env,ctx,league){
  const origin=new URL(request.url).origin;
  const competition=SORARE_COMPETITIONS.find(item=>item.code===league);
  if(!competition)return null;
  const key=new Request(origin+"/cache/sorare-stat-leagues-v1");
  const cached=await caches.default.match(key);
  let leagues=cached?await cached.json():[];
  if(!cached){
    const result=await gql(env,"query{football{leaguesOpenForGameStats{slug name displayName}}}",{}).catch(()=>null);
    leagues=result?.d?.data?.football?.leaguesOpenForGameStats||[];
    if(leagues.length)ctx.waitUntil(caches.default.put(key,Response.json(leagues,{headers:{"cache-control":"public, max-age=86400"}})));
  }
  const fallback=sorareLeaguePath(league);
  const exact=leagues.find(item=>item.slug===fallback)||leagues.find(item=>matchesFormCompetition(item,competition));
  const slug=exact?.slug||fallback;
  if(!slug)return null;
  const national=competition.group==="National teams";
  const teamField=national?"activeNationalTeam":"activeClub";
  const domestic=isDomesticCompetition(competition);
  const fields="slug displayName squaredPictureUrl "+centreFormScores+" team:"+teamField+"{slug name pictureUrl"+(domestic?" activeCompetitions{slug name}":"")+"}";
  const query="query($slug:String!){football{competition(slug:$slug){slug name displayName teams(first:50){nodes{slug}} five:orderedPlayers(first:30,limit:LAST_5){nodes{"+fields+"}} fifteen:orderedPlayers(first:30,limit:LAST_15){nodes{"+fields+"}}}}}";
  const result=await gql(env,query,{slug}).catch(()=>null);
  const rankings=result?.d?.data?.football?.competition;
  if(!rankings||!matchesFormCompetition(rankings,competition))return null;
  const members=new Set((rankings.teams?.nodes||[]).map(team=>team.slug));
  const tableUrl=new URL("/api/centre?section=table&league="+encodeURIComponent(league),origin);
  const table=await centreData(new Request(tableUrl),env,ctx).catch(()=>null);
  const standings=table?.ok?(await table.json()).groups||[]:[];
  if(league==="PL"&&!standings.length)return null;
  const standingTeams=new Map(standings.flatMap(group=>group.table).filter(row=>row.team?.slug).map(row=>[row.team.slug,row.team]));
  const tableMembers=new Set(standingTeams.keys());
  const players=new Map();
  for(const player of [...(rankings?.five?.nodes||[]),...(rankings?.fifteen?.nodes||[])]){
    if(player?.slug&&members.has(player.team?.slug)&&(!tableMembers.size||tableMembers.has(player.team.slug))&&(!domestic||playsInDomesticCompetition(player.team,competition))&&(eligiblePlayerForm(player,"l5")||eligiblePlayerForm(player,"l15")))players.set(player.slug,{...player,teamSlug:player.team.slug,team:player.team.name,crest:player.team.pictureUrl||standingTeams.get(player.team.slug)?.crest||null});
  }
  return players.size?{players:[...players.values()],formAvailable:true,partial:false}:null;
}
async function leaguePlayerReports(request,env,ctx,league,availability){
  const url=new URL("/api/centre?section=table",request.url);
  url.searchParams.set("league",league);
  const table=await centreData(new Request(url),env,ctx);
  const standings=table.ok?(await table.json()).groups||[]:[];
  const teams=standings.flatMap(group=>group.table.map(row=>row.team));
  const slugs=new Set(teams.map(team=>team.slug).filter(Boolean));
  const competition=SORARE_COMPETITIONS.find(item=>item.code===league);
  if(competition&&(availability||league!=="PL")&&(!slugs.size||teams.some(team=>!team.slug))){
    const matches=await centreData(new Request(new URL("/api/centre?section=matches",request.url)),env,ctx).catch(()=>null);
    const games=matches?.ok?(await matches.json()).games||[]:[];
    for(const game of games){
      if(!game.competition||!matchesFormCompetition(game.competition,competition))continue;
      for(const team of [game.homeTeam,game.awayTeam])if(team?.slug)slugs.add(team.slug);
    }
  }
  if(!slugs.size)throw Error("No Sorare teams could be matched to this competition.");
  const domestic=isDomesticCompetition(competition);
  const scores=centreFormScores+(domestic?" activeClub{slug activeCompetitions{slug name}}":"");
  const reports="injuries{active kind details startDate expectedEndDate} suspensions{active kind reason startDate endDate competition{displayName slug}}";
  const players=new Map(),covered=new Set();
  let formAvailable=false,newsAvailable=false;
  let pending=[...slugs].map(slug=>({slug,after:null}));
  let partial=!teams.length||slugs.size<new Set(teams.map(team=>team.slug||team.name)).size;
  for(let page=0;page<3&&pending.length;page++){
    const next=[];
    for(let i=0;i<pending.length;i+=4){
      const batch=pending.slice(i,i+4);
      const args=batch.map((_,j)=>"$s"+j+":String!,$a"+j+":String").join(",");
      const variables=Object.fromEntries(batch.flatMap((team,j)=>[["s"+j,team.slug],["a"+j,team.after]]));
      async function fetchSquads(fields){
        const aliases=batch.map((_,j)=>"t"+j+":team(slug:$s"+j+"){name pictureUrl activePlayers(first:30,after:$a"+j+"){nodes{slug displayName squaredPictureUrl cardPositions "+fields+"} pageInfo{hasNextPage endCursor}}}").join(" ");
        const result=await gql(env,"query("+args+"){"+aliases+"}",variables).catch(()=>null);
        return result?.d?.data||null;
      }
      const data=await fetchSquads(availability?reports:scores);
      const separate=await Promise.all(batch.map(async(team,j)=>{
        if(data?.["t"+j]?.activePlayers)return null;
        const fields=availability?reports:scores;
        const query="query($slug:String!,$after:String){team(slug:$slug){name pictureUrl activePlayers(first:30,after:$after){nodes{slug displayName squaredPictureUrl cardPositions "+fields+"} pageInfo{hasNextPage endCursor}}}}";
        const result=await gql(env,query,{slug:team.slug,after:team.after}).catch(()=>null);
        return result?.d?.data?.team||null;
      }));
      const scoreSquads=availability?null:data,newsSquads=availability?data:null;
      batch.forEach((team,j)=>{
        const stats=availability?null:(scoreSquads?.["t"+j]||separate[j]),reports=availability?(newsSquads?.["t"+j]||separate[j]):null,squad=stats||reports,roster=squad?.activePlayers;
        if(!Array.isArray(roster?.nodes)){partial=true;return;}
        covered.add(team.slug);
        const statPlayers=stats?.activePlayers?.nodes||[],reportPlayers=reports?.activePlayers?.nodes||[];
        formAvailable||=statPlayers.some(player=>player&&("l5" in player||"l15" in player));
        newsAvailable||=reportPlayers.some(player=>player&&(Array.isArray(player.injuries)||Array.isArray(player.suspensions)));
        if(availability?!reports:!stats)partial=true;
        for(const player of [...statPlayers,...reportPlayers]){
          if(!player?.slug||(!availability&&domestic&&(!playsInDomesticCompetition(player.activeClub,competition)||player.activeClub?.slug!==team.slug)))continue;
          const previous=players.get(player.slug);
          players.set(player.slug,{...previous,...player,teamPicture:squad.pictureUrl,teamSlug:previous?.teamSlug||team.slug,team:previous?.team||squad.name});
        }
        if(roster.pageInfo?.hasNextPage&&roster.pageInfo.endCursor&&roster.pageInfo.endCursor!==team.after)next.push({...team,after:roster.pageInfo.endCursor});
      });
    }
    pending=next;
  }
  if(!covered.size)throw Error("Sorare did not return squad data for this competition.");
  const news=[],form=[],competitionName=competitionKey(competition?.name);
  for(const player of players.values()){
    const items=[
      ...(player.injuries||[]).filter(item=>item.active).map(item=>({kind:"Injury",until:item.expectedEndDate,detail:item.details||item.kind||"",date:item.startDate})),
      ...(player.suspensions||[]).filter(item=>item.active&&(!item.competition||!competitionName||
        [item.competition.displayName,item.competition.slug].some(name=>name&&competitionKey(name)===competitionName)))
        .map(item=>({kind:"Suspension",until:item.endDate,detail:item.reason||item.kind||"",date:item.startDate}))
    ];
    for(const item of items)news.push({...item,slug:player.slug,name:player.displayName,photo:player.squaredPictureUrl,crest:player.teamPicture,team:player.team});
    if(eligiblePlayerForm(player,"l5")||eligiblePlayerForm(player,"l15"))form.push({slug:player.slug,displayName:player.displayName,squaredPictureUrl:player.squaredPictureUrl,team:player.team,crest:player.teamPicture,teamSlug:player.teamSlug,position:(player.cardPositions||[])[0]||null,l5:player.l5??null,l15:player.l15??null,games5:player.games5??null,games15:player.games15??null});
  }
  news.sort((a,b)=>(b.date||"").localeCompare(a.date||"")||a.name.localeCompare(b.name));
  const playersToShow=new Map();
  for(const key of ["l5","l15"]){
    const other=key==="l5"?"l15":"l5";
    const top=form.filter(player=>eligiblePlayerForm(player,key)).sort((a,b)=>b[key]-a[key]||(b[other]??-1)-(a[other]??-1)||a.displayName.localeCompare(b.displayName)).slice(0,12);
    for(const player of top)playersToShow.set(player.slug,player);
  }
  return {news,players:[...playersToShow.values()],formAvailable,newsAvailable,partial:partial||pending.length>0};
}

async function centreData(request,env,ctx){
  const url=new URL(request.url),goodKey=new Request(url.origin+"/cache/last-good/centre"+url.search);
  let fresh=null,failure="";
  try{fresh=await centreDataFresh(request,env,ctx);if(fresh.ok){const copy=fresh.clone(),body=await copy.text();ctx.waitUntil(caches.default.put(goodKey,new Response(body,{headers:{"content-type":"application/json; charset=utf-8","cache-control":"public, max-age=604800","x-observed-at":String(Date.now())}})));return fresh}failure="status "+fresh.status}catch(e){failure=e?.message||"error"}
  const old=await caches.default.match(goodKey);
  if(old){const data=await old.json().catch(()=>null);if(data){const seen=Number(old.headers.get("x-observed-at"))||null;return Response.json({...data,stale:true,asOf:data.asOf||seen,attemptAt:Date.now(),failure},{headers:{"cache-control":"no-store"}})}}
  return fresh||json({error:"Football data unavailable"},502);
}
async function centreDataFresh(request,env,ctx){
  const url=new URL(request.url),section=url.searchParams.get("section"),league=url.searchParams.get("league")||"PL";
  if(!["matches","table","form","availability","leagues","leaders"].includes(section)||(["table","form","availability","leaders"].includes(section)&&!["PL","PPL","PD","CL","EL","UCL","BL1","DED","BSA","FL1","ELC","SA","WC","EC"].includes(league)&&!(league.startsWith("sp-")&&sportApiLeagueId(league.slice(3)))&&!/^sr-[a-z0-9]{1,80}$/.test(league)))return json({error:"Invalid selection"},400);
  const past=section==="matches"&&url.searchParams.get("period")==="past";
  const key=new Request(url.origin+"/cache/centre-"+(section==="leaders"?"v1":section==="form"?"v32":section==="availability"?"v27":section==="table"?"v24":section==="matches"?"v22":"v21")+"/"+section+"/"+(["table","form","availability","leaders"].includes(section)?league:past?"past":"all"));
  const hit=await caches.default.match(key);if(hit)return hit;
  let data;
  if(section==="leagues"){

    

    const available=env.SPORTAPI_API_KEY?await sportApiLeagues(env,ctx,url.origin).catch(()=>[]):[];
    const legacy=SORARE_COMPETITIONS;
    const leagues=new Map();

    for(const item of legacy)leagues.set(competitionKey(item.name),item);
    for(const x of Array.isArray(available)?available:[]){
      const id=sportApiLeagueId(x.id);if(!x.name||!id)continue;
      const key=competitionKey(x.name),slugKey=competitionKey(x.slug);
      const previous=leagues.get(key)||leagues.get(slugKey);if(!previous)continue;
      const geo=String(x.geo||"").toLowerCase();leagues.set(previous?competitionKey(previous.name):"sp-"+id,{code:previous.code,name:previous.name,group:previous.group,geo:/^[a-z]{2}(?:-(eng|sct|wls|nir))?$/.test(geo)?geo:previous?.geo||({mls:"us",j1league:"jp",kleague1:"kr"})[key]||""});
    }
    data={leagues:[...leagues.values()]};
  }else if(section==="table"){
    const onlySport=league.startsWith("sp-")||league.startsWith("sr-");
    const preferSport=onlySport||["EL","UCL"].includes(league)||!env.FOOTBALL_DATA_API_KEY;
    async function footballData(){
      if(!env.FOOTBALL_DATA_API_KEY||onlySport)return null;
      const response=await fetch("https://api.football-data.org/v4/competitions/"+league+"/standings",{headers:{"X-Auth-Token":env.FOOTBALL_DATA_API_KEY}});
      if(response.status===403)return json({error:"This competition is not available on your football-data.org plan."},403);
      if(!response.ok)return json({error:"Standings unavailable for this competition."},502);
      const body=await response.json();
      return (body.standings||[]).filter(g=>g.table?.length&&(!g.type||g.type==="TOTAL"));
    }
    const sport=()=>env.SPORTAPI_API_KEY?sportApiStandings(env,ctx,url.origin,league):null;
    const first=await Promise.resolve().then(preferSport?sport:footballData).catch(()=>null);
    const size=groups=>Array.isArray(groups)?groups.reduce((n,g)=>n+g.table.length,0):0;
    const incomplete=!size(first)||first.some(g=>Math.max(...g.table.map(row=>Number(row.position)||0))>g.table.length);
    const second=incomplete?await Promise.resolve().then(preferSport?footballData:sport).catch(()=>null):null;
    let groups=size(second)>size(first)?second:Array.isArray(first)?first:Array.isArray(second)?second:null;
    const sorareRows=await sorarePublicStandings(league).catch(()=>[]);
    if(size(sorareRows)>size(groups))groups=sorareRows;
    if(!size(groups)||(league==="UCL"&&size(groups)<36)){const alternate=await espnStandings(league).catch(()=>[]);if(size(alternate)>size(groups))groups=alternate;}
    if(!size(groups))return json({error:"No data"},404);
    if(env.SORARE_API_KEY){
      const clubKey=new Request(url.origin+"/cache/club-catalog");
      let clubs=(await (await caches.default.match(clubKey))?.json())?.clubs;
      if(!clubs){const result=await gql(env,queries.clubs,{}).catch(()=>null);clubs=result?.d.data?.football?.clubsReady||[];if(clubs.length)ctx.waitUntil(caches.default.put(clubKey,Response.json({clubs},{headers:{"cache-control":"public, max-age=3600"}})));}
      const nameKey=value=>norm(value||"").replace(/[^a-z0-9 ]/g,"").replace(/\b(fc|afc|sc|cf|cd|ac|sv|vfb|fk|club|futebol|de|the)\b/g,"").replace(/\s/g,"");
      const aliases={"juventus":"juventus-torino","sunderland":"sunderland-afc","olympiakos":"olympiacos-fc","olympiacos":"olympiacos-fc","ferencvaros":"ferencvarosi-tc","nec":"nec-nijmegen","leverkusen":"bayer-04-leverkusen","benfica":"sl-benfica","slbenfica":"benfica","bayernmunchen":"bayern-munich","internazionalemilano":"inter","athletic":"athletic-club","parissaintgermain":"paris-saint-germain"};
      const byName=new Map();for(const club of clubs){for(const name of [club.name,club.slug.replace(/-/g," ")]){const k=nameKey(name);if(k)byName.set(k,byName.has(k)&&byName.get(k)!==club.slug?null:club.slug);}}
      for(const group of groups)for(const row of group.table){const t=row.team;if(!t)continue;if(t.slug){t.crest=t.crest||clubs.find(c=>c.slug===t.slug)?.pictureUrl;continue}for(const name of [t.name,t.shortName,t.providerSlug?.replace(/-/g," ")]){const k=nameKey(name),alias=aliases[k];const slug=byName.get(k)||clubs.find(c=>c.slug===alias||nameKey(c.name)===nameKey(alias)&&alias)?.slug;if(slug){t.slug=slug;t.crest=clubs.find(c=>c.slug===slug)?.pictureUrl||t.crest;break;}}}
    }
    groups=groups.map(group=>({...group,table:group.table.filter(row=>row.team?.name)})).filter(group=>group.table.length);
    if(groups.some(g=>g.table.some(row=>String(row.form||"").match(/[WDL]/g)?.length!==5)))await completeStandingForm(env,groups,league).catch(()=>{});
    if(groups.length)await addStandingMovement(url.origin,league,groups).catch(()=>{});
    data={groups,asOf:Date.now()};
  }else if(section==="leaders"){
    if(!env.SPORTAPI_API_KEY)return json({error:"Leaders unavailable."},503);
    data=await sportApiLeaders(env,ctx,url.origin,league).catch(()=>null);
    if(!data)return json({error:"League leaders unavailable for this competition."},502);
  }else if(section==="form"||section==="availability"){
    if(!env.SORARE_API_KEY)return json({error:"Sorare API key not configured."},503);
    try{
      data=(section==="form"?await competitionPlayerForm(request,env,ctx,league):null)||
        await leaguePlayerReports(request,env,ctx,league,section==="availability");
    }catch(error){
      const detail=["Sorare did not return squad data for this competition.","No Sorare teams could be matched to this competition."].find(message=>message===error.message);
      return json({error:detail||"Sorare player data could not be loaded."},502);
    }
  }else{
    if(!env.SORARE_API_KEY)return json({error:"Sorare API key not configured"},503);
    const r=await gql(env,"query{so5{so5Fixtures(first:24,sport:FOOTBALL,eventType:CLASSIC){nodes{slug startDate endDate}}}}",{});
    if(!r.ok)throw Error(r.err);
    const now=Date.now(),from=new Date(now-(past?9*86400000:36*3600000)).toISOString(),to=new Date(now+(past?0:8*86400000)).toISOString();
    const fixtures=r.d.data.so5.so5Fixtures.nodes.filter(f=>f.startDate<=to&&f.endDate>=from).slice(0,6);
    const q="query($slug:String!,$from:ISO8601DateTime!,$to:ISO8601DateTime!){so5{so5Fixture(slug:$slug){games(fromDate:$from,toDate:$to){id date statusTyped minute homeScore awayScore homeFormation{startingLineupAvailable} awayFormation{startingLineupAvailable} competition{displayName slug} homeTeam{slug name pictureUrl} awayTeam{slug name pictureUrl}}}}}";
    const results=await Promise.allSettled(fixtures.map(async f=>{const g=await gql(env,q,{slug:f.slug,from,to});if(!g.ok)throw Error(g.err);return g.d.data.so5.so5Fixture.games}));
    if(results.length&&results.every(x=>x.status==="rejected"))throw Error("Match feed unavailable");
    data={asOf:Date.now(),games:[...new Map(results.flatMap(x=>x.status==="fulfilled"?x.value:[]).filter(g=>g?.id).map(g=>[g.id,g])).values()]};
  }
  const response=Response.json(data,{headers:{"cache-control":"public, max-age="+(section==="matches"?(past?900:45):section==="leagues"?86400:section==="table"?14400:section==="leaders"?21600:["form","availability"].includes(section)?(data.partial?900:14400):600)}});ctx.waitUntil(caches.default.put(key,response.clone()));return response;
}
const SORARE_COMPETITIONS = [["PL","Premier League","gb-eng","England"],["PPL","Liga Portugal","pt","Portugal"],["PD","La Liga","es","Spain"],["CL","Champions League","eu","European club competitions"],["EL","Europa League","eu","European club competitions"],["UCL","Conference League","eu","European club competitions"],["BL1","Bundesliga","de","Germany"],["DED","Eredivisie","nl","Netherlands"],["BSA","Brasileirão Série A","br","Brazil"],["FL1","Ligue 1","fr","France"],["ELC","Championship","gb-eng","England"],["SA","Serie A","it","Italy"],[null,"2. Bundesliga","de","Germany"],[null,"Austrian Bundesliga","at","Austria"],[null,"Africa Cup of Nations","","National teams"],[null,"Chinese Super League","cn","China"],[null,"Concacaf Gold Cup","","National teams"],[null,"Copa América","","National teams"],[null,"Danish Superliga","dk","Denmark"],[null,"Eliteserien","no","Norway"],["EC","European Championship","eu","National teams"],[null,"J1 League","jp","Japan"],[null,"Jupiler Pro League","be","Belgium"],[null,"K League 1","kr","South Korea"],[null,"La Liga Hypermotion","es","Spain"],[null,"Liga MX","mx","Mexico"],[null,"Liga Pro","ec","Ecuador"],[null,"Ligue 2","fr","France"],[null,"Major League Soccer","us","United States"],[null,"Nations League","eu","National teams"],[null,"Primera A","co","Colombia"],[null,"Primera División de Chile","cl","Chile"],[null,"Primera División del Perú","pe","Peru"],[null,"Russian Premier League","ru","Russia"],[null,"Scottish Premiership","gb-sct","Scotland"],[null,"Serie B","it","Italy"],[null,"Super League","ch","Switzerland"],[null,"Süper Lig","tr","Türkiye"],[null,"Superliga Argentina de Fútbol","ar","Argentina"],[null,"SuperSport HNL","hr","Croatia"],["WC","World Cup","","National teams"]].map(([code,name,geo,group])=>({code:code||"sr-"+competitionKey(name),name,geo,group}));
export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runServerAlerts(env).catch(e => console.log('alerts-error', String(e && e.message || e).slice(0, 300))));
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.png" || url.pathname === "/favicon.ico") {
      if (!["GET", "HEAD"].includes(request.method)) return new Response(null, {status: 405, headers: {allow: "GET, HEAD"}});
      const icon = request.method === "HEAD" ? null : Uint8Array.from(atob(SITE_ICON_PNG), ch => ch.charCodeAt(0));
      return new Response(icon, {headers: {"content-type": "image/png", "cache-control": "public, max-age=86400", "x-content-type-options": "nosniff"}});
    }
    if (url.pathname.startsWith('/auth/') || ['/api/account','/api/gallery','/api/offers','/api/watchlists','/api/alerts'].includes(url.pathname)) { try { const renewed=url.pathname.startsWith('/api/')?await renewSession(request,env):null;const response=await accountRoute(renewed?renewed.request:request,env);if(!renewed)return response;const headers=new Headers(response.headers);headers.append('set-cookie',renewed.cookie);return new Response(response.body,{status:response.status,headers}); } catch(e) { return privateJson({error:e.message||'Account unavailable'},503); } }
    if (request.method !== 'GET') return json({ error: 'Method not allowed' }, 405);
    if (url.pathname==='/api/crest') {const id=CREST_IDS.get(crestKey((url.searchParams.get('n')||'').slice(0,120)));return id?new Response(null,{status:302,headers:{location:'https://a.espncdn.com/i/teamlogos/soccer/500/'+id+'.png','cache-control':'public, max-age=86400'}}):new Response(null,{status:404,headers:{'cache-control':'public, max-age=3600'}})}
    if (url.pathname==='/api/standing-crest') {try{return await standingCrestImage(request,env,ctx)}catch{return new Response(null,{status:404})}}
    if (url.pathname==='/api/reward-pools') {try{return await rewardPoolData(request,env,ctx)}catch{return json({error:'Reward pools unavailable'},502)}}
    if (url.pathname==='/api/public-gameweeks') {try{return await publicGameweekData(request,env,ctx)}catch{return json({error:'Leaderboards unavailable'},502)}}
    if (url.pathname==='/api/player-history') {try{return await playerHistory(request,env,ctx)}catch{return json({error:'History unavailable'},502)}}
    if (url.pathname==='/api/team-usage') {try{return await teamUsageData(request,env,ctx)}catch{return json({error:'Recent starts unavailable'},502)}}
    if (url.pathname==='/api/head-to-head') {try{return await headToHeadData(request,env,ctx)}catch{return json({error:'Previous meetings unavailable'},502)}}
    if (url.pathname==='/api/centre') {try{return await centreData(request,env,ctx)}catch{return json({error:'Football data unavailable'},502)}}
    if (url.pathname==='/api/season-capabilities') { if (!env.SORARE_API_KEY) return json({error:'API key not configured'},503); try{return await seasonCapabilities(env)}catch{return json({error:'Schema introspection unavailable'},502)} }
    if(url.pathname==='/api/builder-history'){try{return await builderHistory(request,env,ctx)}catch{return json({error:'Player Gameweek history unavailable'},502)}}
    if(url.pathname==='/api/exchange-rates'){
      const key=new Request(url.origin+'/cache/eur-rates'),hit=await caches.default.match(key);if(hit)return hit;
      try{const response=await fetch('https://api.coinbase.com/v2/exchange-rates?currency=EUR');if(!response.ok)throw Error();const rates=(await response.json()).data.rates,USD=Number(rates.USD),ETH=Number(rates.ETH);if(!(USD>0&&ETH>0))throw Error();const out=new Response(JSON.stringify({USD,ETH}),{headers:{'content-type':'application/json','cache-control':'public, max-age=3600'}});ctx.waitUntil(caches.default.put(key,out.clone()));return out}catch{return json({error:'Exchange rates unavailable'},503)}
    }
    if (url.pathname==='/api/public-gallery') { if (!env.SORARE_API_KEY) return json({error:'API key not configured'},503); try{return await cachedMarket(request,env,ctx,publicGallery)}catch{return json({error:'This gallery is unavailable'},502)} }
    if (url.pathname==='/api/floor') { if (!env.SORARE_API_KEY) return json({error:'API key not configured'},503); try{return await cachedMarket(request,env,ctx,floorRoute)}catch{return json({error:'Floor price unavailable'},502)} }
    if (url.pathname==='/api/prices') { if (!env.SORARE_API_KEY) return json({error:'API key not configured'},503); try{return await cachedMarket(request,env,ctx,priceRoute)}catch{return json({error:'Price data unavailable'},502)} }
    if (url.pathname === '/' || url.pathname === '/profile' || url.pathname === '/settings' || url.pathname === '/gallery' || url.pathname === '/trades' || url.pathname === '/trade-simulator' || url.pathname === '/watchlists' || url.pathname === '/builder' || url.pathname === '/rewards' || url.pathname === '/gameweeks' || /^\/(gameweeks|players|clubs|teams|games|gallery|managers)\/[\w-]+$/.test(url.pathname))
      return new Response(HTML(), { headers: { 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' } });
    const m = url.pathname.match(/^\/api\/(search|player|managers|manager|clubs|club|nations|game)$/);
    if (!m) return json({ error: 'Not found' }, 404);
    const origin = request.headers.get('origin');
    if ((origin && origin !== url.origin) || request.headers.get('sec-fetch-site') === 'cross-site') return json({ error: 'Origin not allowed' }, 403);
    if (!env.SORARE_API_KEY) return json({ error: 'SORARE_API_KEY is not configured' }, 503);
    const kind = m[1];
    const val = (url.searchParams.get(['search', 'managers', 'clubs', 'nations'].includes(kind) ? 'q' : kind === 'game' ? 'id' : 'slug') || '').trim();
    if (val.length < 2 || val.length > 100 || (['player', 'manager', 'club'].includes(kind) && !/^[\w-]+$/.test(val)) || (kind === 'game' && !/^Game:[\w-]+$/.test(val))) return json({ error: 'Invalid query' }, 400);
    try {
      if (kind === 'nations') {
        const en=new Intl.DisplayNames(["en"],{type:"region",fallback:"none"}),pt=new Intl.DisplayNames(["pt"],{type:"region",fallback:"none"}),term=norm(val),list=[];
        for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){
          const code=String.fromCharCode(a,b),name=en.of(code),local=pt.of(code);
          if(!name)continue;
          const names=[code,name,local].filter(Boolean).map(norm);
          const rank=names.includes(term)?0:names.some(n=>n.startsWith(term))?1:names.some(n=>n.includes(term))?2:3;
          if(rank<3)list.push({code,name,rank});
        }
        list.sort((a,b)=>a.rank-b.rank||a.name.localeCompare(b.name));
        const found=await Promise.allSettled(list.slice(0,8).map(async x=>{
          const key=new Request(url.origin+"/cache/nation-v2-"+x.code),hit=await caches.default.match(key);if(hit)return hit.json();
          const fields="slug name pictureUrl";
          let r=await gql(env,`query($code:String!){football{nationalTeam(countryCode:$code){${fields}}}}`,{code:x.code});
          let team=r.d.data?.football?.nationalTeam;
          if(!team){
            r=await gql(env,`query($slugs:[String!]!){football{nationalTeams(slugs:$slugs){${fields}}}}`,{slugs:[norm(x.name).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")]});
            team=r.d.data?.football?.nationalTeams?.[0];
          }
          if(team)ctx.waitUntil(caches.default.put(key,new Response(JSON.stringify(team),{headers:{"cache-control":"public, max-age=3600"}})));
          return team;
        }));
        return json({teams:found.flatMap(x=>x.status==="fulfilled"&&x.value?[x.value]:[])});
      }
      if (kind === 'clubs') {
        const ck = new Request(url.origin + '/cache/club-catalog');
        const hit = await caches.default.match(ck);
        let list;
        if (hit) list = (await hit.json()).clubs;
        else {
          const r = await gql(env, queries.clubs, {});
          if (!r.ok) return json({ error: r.err || 'Sorare API error' }, 502);
          list = r.d.data.football.clubsReady;
          ctx.waitUntil(caches.default.put(ck, new Response(JSON.stringify({ clubs: list }), { headers: { 'cache-control': 'public, max-age=3600' } })));
        }
        return json({ clubs: list.filter((c) => norm(c.name).includes(norm(val))).slice(0, 12) });
      }
      if (kind === 'manager' && readCookie(request, '__Host-si_session')) {
        try {
          const renewed = await renewSession(request, env);
          const sess = await session(renewed ? renewed.request : request, env);
          if (sess) {
            const me = await authGql(env, sess.access, 'query { currentUser { slug } }');
            if (me.currentUser?.slug === val) {
              const own = await managerData(env, val, (url.searchParams.get('fixture') || '').replace(/[^\w-]/g, ''), sess.access);
              return privateJson(own, 200, renewed ? { 'set-cookie': renewed.cookie } : {});
            }
          }
        } catch (e) { console.log('owner-error', String(e && e.message || e).slice(0, 500)); }
      }
      const key = new Request(url.origin + '/cache/' + (kind === 'managers' ? 'managers-v2' : kind === 'manager' ? 'manager-v8' : kind === 'player' ? 'player-v10' : kind === 'game' ? 'game-v6' : kind === 'club' ? 'club-v5' : kind) + '?v=' + encodeURIComponent(val.toLowerCase()) + '&f=' + (url.searchParams.get('fixture') || '') + '&after=' + encodeURIComponent(url.searchParams.get('after') || ''));
      const hit = await caches.default.match(key);
      if (hit) return hit;
      let out;
      if (kind === 'player') out = await playerData(env, { slug: val });
      else if (kind === 'managers') out = await searchManagers(env, val);
      else if (kind === 'manager') out = await managerData(env, val, (url.searchParams.get('fixture') || '').replace(/[^\w-]/g, ''));
      else if (kind === 'game') out = await gameData(env, val);
      else if (kind === 'club') { const after=url.searchParams.get('after')||null;if(after&&after.length>1000)return json({error:'Invalid cursor'},400);const r=await gql(env,queries.club,{slug:val,after});if(!r.ok)throw new Error(r.err||'Could not load team');out=r.d.data;const past=await gql(env,queries.recentTeamGames,{slug:val,start:new Date(Date.now()-180*86400000).toISOString(),end:new Date().toISOString()}).catch(()=>null);out.team.recentGames=past?.d.data?.team?.anyGames?.nodes||[]; }
      else {
        const r = await gql(env, queries[kind], kind === 'search' ? { q: val } : { slug: val });
        if (!r.ok) return json({ error: r.err || 'Sorare API error' }, 502);
        out = r.d.data;
      }
      const resp = new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=' + (kind === 'manager' || kind === 'game' ? 30 : 120) + '', 'x-content-type-options': 'nosniff' } });
      ctx.waitUntil(caches.default.put(key, resp.clone()));
      return resp;
    } catch (e) {
      return json({ error: e.message || 'Could not reach Sorare' }, 502);
    }
  },
};