window.__ModuleLoader__.load({id:'@local/dsh-painting-workbench',factory(require){
var module={exports:{}},exports=module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// painting-workbench/studio-client.jsx
var studio_client_exports = {};
__export(studio_client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(studio_client_exports);
var import_react = __toESM(require("react"), 1);

// painting-workbench/studio.css
var studio_default = 'html[data-danqing-theme="light"]{--dq-paper:#f6f3eb;--dq-card:#fcfaf5;--dq-ink:#303d36;--dq-muted:#767b70;--dq-line:#dcded1;--dq-accent:#994536;--dq-tint:#ecefe5;--dsw-alias-bg-base:#f6f3eb;--dsw-alias-bg-layer-1:#fcfaf5;--dsw-alias-bg-layer-2:#eeeee5;--dsw-alias-label-primary:#303d36;--dsw-alias-label-secondary:#767b70;--dsw-alias-border-l1:#dcded1;--dsw-alias-brand-primary:#994536}\nhtml[data-danqing-theme="dark"]{--dq-paper:#1a211f;--dq-card:#222b27;--dq-ink:#e3e4d7;--dq-muted:#a5ad9e;--dq-line:#3e4941;--dq-accent:#e49a7c;--dq-tint:#2b3730;--dsw-alias-bg-base:#1a211f;--dsw-alias-bg-layer-1:#222b27;--dsw-alias-bg-layer-2:#2b3730;--dsw-alias-label-primary:#e3e4d7;--dsw-alias-label-secondary:#a5ad9e;--dsw-alias-border-l1:#3e4941;--dsw-alias-brand-primary:#e49a7c}\n.dq-studio{flex:none;box-sizing:border-box;width:100%;padding:18px clamp(20px,3vw,46px) 0;background:var(--dq-paper);color:var(--dq-ink);border-bottom:1px solid var(--dq-line);max-height:65vh;overflow:auto;scrollbar-width:thin;font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}\n.dq-studio *{box-sizing:border-box}.dq-studio button,.dq-studio a{font:inherit;color:inherit}.dq-studio button{cursor:pointer;border:0;background:transparent;padding:6px 9px;border-radius:4px}.dq-studio button:disabled{cursor:default;opacity:.45}.dq-studio :focus-visible{outline:2px solid var(--dq-accent);outline-offset:3px}.dq-studio button[aria-pressed=true]{color:var(--dq-accent)}\n.dq-mast{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-bottom:14px;border-bottom:1px solid var(--dq-line)}.dq-identity{display:flex;gap:16px;align-items:center}.dq-seal{font-family:"Songti SC","Noto Serif SC",serif;font-size:21px;line-height:1.05;border:1px solid var(--dq-accent);padding:5px 7px;color:var(--dq-accent);transform:rotate(-3deg)}.dq-kicker{font-size:9px;letter-spacing:2.4px;color:var(--dq-muted);margin:0 0 5px}.dq-mast h1{font-family:"Songti SC","Noto Serif SC",serif;font-size:31px;letter-spacing:5px;line-height:1.2;font-weight:500;margin:0}.dq-mast h1 span{font-size:13px;letter-spacing:1px;color:var(--dq-muted)}.dq-tools{display:flex;align-items:center;gap:7px;font-size:11px}.dq-service{display:flex;gap:7px;align-items:center;color:var(--dq-muted);margin-right:10px}.dq-service i{width:5px;height:5px;border-radius:50%;background:var(--dq-accent)}.dq-service.is-online i{background:#6c886a}\n.dq-intro{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:12px 0 15px}.dq-intro>p{font-family:"Songti SC","Noto Serif SC",serif;font-size:16px;letter-spacing:1.2px;margin:0}.dq-modes{display:flex;border:1px solid var(--dq-line);padding:3px;border-radius:5px;font-size:11px}.dq-modes button{padding:5px 16px}.dq-modes button[aria-pressed=true]{background:var(--dq-ink);color:var(--dq-paper)}\n.dq-stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:32px}.dq-source,.dq-output{min-width:0}.dq-section-label{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:9px;letter-spacing:1.5px;color:var(--dq-muted);margin-bottom:9px}.dq-section-label b{font-size:12px;letter-spacing:1px;color:var(--dq-ink);font-weight:400;margin-left:10px}.dq-section-label>span:last-child{letter-spacing:.5px;white-space:nowrap}.dq-image{position:relative;display:flex;align-items:center;justify-content:center;height:clamp(180px,26vh,320px);background:var(--dq-card);border:1px solid var(--dq-line);overflow:hidden}.dq-input{background:var(--dq-tint)}.dq-image .dq-image-open{position:absolute;inset:0;width:100%;height:100%;padding:12px;border-radius:0}.dq-image img{display:block;width:100%;height:100%;object-fit:contain}.dq-upload-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;gap:8px!important}.dq-upload-empty strong{font-weight:400;font-family:"Songti SC","Noto Serif SC",serif;font-size:19px;letter-spacing:1px}.dq-upload-empty>span:last-child{font-size:11px;color:var(--dq-muted)}.dq-upload-sign{display:grid;place-items:center;border:1px solid var(--dq-line);width:36px;height:36px;border-radius:50%;font-size:21px;color:var(--dq-muted);margin-bottom:5px}.dq-caption{min-height:35px;display:flex;gap:8px;justify-content:space-between;align-items:center;font-size:10px;color:var(--dq-muted)}.dq-caption>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.dq-caption>div{display:flex;flex-shrink:0}.dq-caption button{padding:4px 6px;font-size:10px}.dq-caption button:first-child{color:var(--dq-accent)}\n.dq-reference{display:flex;align-items:center;gap:12px;min-height:72px;border-top:1px solid var(--dq-line);padding:12px 0}.dq-reference-image{width:62px;height:62px;flex:none;border:1px dashed var(--dq-line)!important;background:var(--dq-card)!important;display:grid;place-items:center;padding:3px!important;font-size:21px!important}.dq-reference-image img{height:100%;width:100%;object-fit:cover}.dq-reference-info{min-width:0;flex:1}.dq-reference-info .dq-section-label{margin-bottom:3px;font-size:8px}.dq-reference-info .dq-section-label b{font-size:10px}.dq-reference-info p{margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}.dq-reference-info small{font-size:10px;color:var(--dq-muted)}.dq-reference-actions{display:flex;flex-direction:column;align-items:flex-end;font-size:10px;flex-shrink:0}.dq-reference-actions button:first-child{border-bottom:1px solid var(--dq-accent);border-radius:0;color:var(--dq-accent);padding:3px 0}.dq-reference-actions button:last-child:not(:first-child){padding:3px 0;color:var(--dq-muted)}\n.dq-stack{position:relative;margin-right:8px;isolation:isolate}.dq-stack.has-history:before,.dq-stack.has-history:after{content:"";position:absolute;inset:0;border:1px solid var(--dq-line);background:var(--dq-tint);z-index:-1;transform:translate(7px,5px) rotate(1deg)}.dq-stack.has-history:before{transform:translate(3px,3px) rotate(-.6deg)}.dq-edition{position:absolute;bottom:10px;right:10px;padding:3px 8px;background:var(--dq-card);font-size:9px;color:var(--dq-muted);letter-spacing:1px;pointer-events:none}.dq-empty{text-align:center;padding:15px;max-width:330px}.dq-empty h2{font-family:"Songti SC","Noto Serif SC",serif;font-size:20px;font-weight:400;letter-spacing:2px;margin:0 0 6px}.dq-empty p{font-size:11px;color:var(--dq-muted);margin:0}.dq-landscape{width:min(270px,100%);height:96px;stroke:var(--dq-muted);stroke-width:.7;opacity:.6}.dq-result-actions{display:flex;align-items:center;gap:8px;min-height:35px;font-size:10px;color:var(--dq-muted)}.dq-result-actions>span{margin-left:auto}.dq-result-actions button{font-size:10px;padding:5px 0;margin-right:10px}.dq-download{margin-left:auto;color:var(--dq-accent)!important;text-decoration:none;border-bottom:1px solid var(--dq-accent);padding:1px 0}.dq-history-head{display:flex;justify-content:space-between;font-size:10px;color:var(--dq-muted);border-top:1px solid var(--dq-line);padding-top:9px}.dq-history-head small{font-size:10px;letter-spacing:1px}.dq-history{display:flex;align-items:center;gap:8px;overflow:auto;min-height:68px;padding:7px 2px 10px;scrollbar-width:thin}.dq-history>button{position:relative;flex:none;width:64px;height:48px;padding:3px;border:1px solid transparent;border-radius:0;background:var(--dq-card)}.dq-history img{width:100%;height:100%;object-fit:contain}.dq-history button.is-selected{border-color:var(--dq-accent)}.dq-history button>span{position:absolute;bottom:1px;right:1px;background:var(--dq-card);padding:0 3px;font-size:8px}.dq-history p{font-size:10px;color:var(--dq-muted);margin:0}\n.dq-bottom{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--dq-line);padding:9px 0 10px;gap:12px}.dq-quick{display:flex;gap:9px;align-items:center;flex-wrap:wrap;font-size:10px}.dq-quick>span{color:var(--dq-muted);margin-right:6px}.dq-quick button{border:1px solid var(--dq-line);padding:4px 9px;border-radius:3px;font-size:10px}.dq-folio{font-size:8px;letter-spacing:1.5px;color:var(--dq-muted);white-space:nowrap}.dq-job,.dq-hint,.dq-error{font-size:12px;margin:7px 0}.dq-job,.dq-hint{color:var(--dq-muted)}.dq-error{color:var(--dq-accent)}.dq-loading{position:absolute;inset:0;display:grid;place-items:center;background:var(--dq-card);opacity:.93;font-size:12px}.dq-file{display:none}\n.dq-dialog{color:var(--dq-ink);background:var(--dq-paper);border:1px solid var(--dq-line);border-radius:8px;width:min(840px,calc(100vw - 40px));max-height:85vh;padding:24px;box-shadow:0 28px 90px #0003}.dq-dialog::backdrop{background:#101d18a6;backdrop-filter:blur(6px)}.dq-modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:20px}.dq-modal-head h2{font:400 24px/1.4 "Songti SC","Noto Serif SC",serif;margin:0 0 5px}.dq-modal-head p:not(.dq-kicker){font-size:12px;color:var(--dq-muted);margin:0}.dq-modal-head button{white-space:nowrap;border:1px solid var(--dq-line);padding:5px 11px}.dq-presets{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:20px 12px}.dq-presets>button{display:flex;flex-direction:column;text-align:left;padding:0;border:1px solid transparent;border-radius:0;overflow:hidden}.dq-presets>button[aria-pressed=true]{outline:2px solid var(--dq-accent);outline-offset:4px}.dq-presets img{width:100%;height:130px;object-fit:cover;border:1px solid var(--dq-line);background:var(--dq-card)}.dq-presets span{font-size:12px;margin-top:8px;line-height:1.4}.dq-presets small{font-size:10px;color:var(--dq-muted);margin-top:3px}.dq-lightbox{width:min(1200px,calc(100vw - 40px));max-height:95vh}.dq-lightbox>img{display:block;width:100%;height:70vh;object-fit:contain}.dq-lightbox-nav{display:flex;justify-content:center;gap:20px;padding-top:12px}\nhtml:has(.dq-studio) [data-conversation-content]{min-height:0}html:has(.dq-studio) [data-conversation-scroll]{min-height:190px}html:has(.dq-studio) [data-content-phase="hero"] [data-composer-seat]{margin-top:0}html:has(.dq-studio) [data-slot="conversation.hero.brand.mark"],html:has(.dq-studio) [data-slot="conversation.hero.frame"] canvas{display:none}\n@media(hover:hover){.dq-studio button:not(:disabled):hover{background:var(--dq-tint)}.dq-presets button:hover img{filter:brightness(1.05)}.dq-download:hover{opacity:.7}}\n@media(max-width:1100px){.dq-mast{gap:8px}.dq-service{display:none}.dq-stage{gap:20px}.dq-mast h1 span{font-size:11px;letter-spacing:0}.dq-quick>span{display:none}.dq-intro>p{font-size:14px}.dq-presets{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media(max-width:700px){.dq-studio{max-height:64vh;padding:12px 16px 0}.dq-stage{grid-template-columns:minmax(0,1fr);gap:12px}.dq-image{height:220px}.dq-mast h1{font-size:25px}.dq-mast h1 span,.dq-kicker,.dq-intro>p,.dq-folio{display:none}.dq-mast{padding-bottom:10px}.dq-seal{font-size:15px;padding:4px 5px}.dq-tools{gap:0}.dq-tools button{font-size:10px}.dq-intro{padding:9px 0;justify-content:flex-end}.dq-result-actions{flex-wrap:wrap}.dq-bottom{align-items:flex-start}.dq-dialog{padding:18px}.dq-presets{grid-template-columns:repeat(2,minmax(0,1fr))}.dq-presets img{height:145px}.dq-modal-head h2{font-size:20px}.dq-caption>span{max-width:35%}}\n@media(pointer:coarse){.dq-studio button{min-height:34px}.dq-studio input,.dq-studio textarea{font-size:16px}}\n@media(prefers-reduced-motion:reduce){.dq-studio *{scroll-behavior:auto}}\n\nhtml:has(.dq-studio) [data-conversation-hero]{display:none}\n\n/* The native theme declares aliases on body; override that same inheritance seat. */\nhtml[data-danqing-theme] body{--dsw-alias-bg-base:var(--dq-paper);--dsw-alias-bg-layer-1:var(--dq-card);--dsw-alias-bg-layer-2:var(--dq-tint);--dsw-alias-bg-layer-3:var(--dq-card);--dsw-alias-bg-module-platform:var(--dq-paper);--dsw-alias-bg-overlay:var(--dq-tint);--dsw-alias-label-primary:var(--dq-ink);--dsw-alias-label-primary-dimmed:var(--dq-ink);--dsw-alias-label-secondary:var(--dq-muted);--dsw-alias-label-tertiary:var(--dq-muted);--dsw-alias-label-caption:var(--dq-muted);--dsw-alias-border-l1:var(--dq-line);--dsw-alias-border-l2:var(--dq-line);--dsw-alias-border-l3:var(--dq-line);--dsw-alias-brand-primary:var(--dq-accent);--dsw-alias-interactive-bg-hover:var(--dq-tint);--dsw-alias-interactive-bg-hover-solid:var(--dq-tint);--dsw-alias-interactive-bg-active:var(--dq-tint);color-scheme:light}\nhtml[data-danqing-theme="dark"] body{color-scheme:dark}\n.dq-tools,.dq-section-label,.dq-caption,.dq-caption button,.dq-reference-info small,.dq-reference-actions,.dq-result-actions,.dq-result-actions button,.dq-history-head,.dq-history-head small,.dq-history p,.dq-quick,.dq-quick button{font-size:12px}\n.dq-section-label{letter-spacing:1px}.dq-caption{min-height:39px}.dq-reference-info .dq-section-label{font-size:10px}.dq-reference-info p{font-size:13px}.dq-reference-actions{gap:4px}.dq-history{min-height:74px}.dq-history>button{width:76px;height:54px}.dq-quick button{padding:5px 12px}.dq-folio{font-size:9px}\nhtml[data-danqing-theme] body{--dsw-specific-sidebar-fill:var(--dq-paper);--dsw-specific-input-major:var(--dq-card);--dsw-specific-login-input:var(--dq-card);--dsw-specific-selector:var(--dq-tint);--dsw-specific-tip:var(--dq-tint);--dsw-specific-bubble:var(--dq-tint);--dsw-specific-bubble-highlight:var(--dq-tint);--dsw-specific-menu:var(--dq-card);--dsw-menu-surface-fill:var(--dq-card);--dsw-alias-menu-group-header-fill:var(--dq-tint);--dsw-alias-button-elevated-fill:var(--dq-card);--dsw-alias-button-floating-fill:var(--dq-card);--dsw-alias-button-floating-hover:var(--dq-tint);--dsw-alias-state-business-primary:var(--dq-accent);--dsw-alias-button-info-fill:var(--dq-accent);--dsw-alias-button-info-hover:var(--dq-accent);--dsw-alias-link:var(--dq-accent);--dsw-specific-sidebar-nav-item-active:var(--dq-tint);--dsw-specific-sidebar-nav-item-active-accent:var(--dq-tint);--dsw-focus-ring-color:var(--dq-accent)}\n';

// painting-workbench/studio-client.jsx
var PREFIX = "/api/painting-workbench";
var zh = {
  brand: "\u4E39\u9752",
  title: "\u56FE\u50CF\u5DE5\u4F5C\u5BA4",
  atelier: "DANQING \xB7 DIGITAL ATELIER",
  subtitle: "\u4EE5\u50CF\u7D20\u4E3A\u58A8\uFF0C\u8BA9\u753B\u610F\u65B0\u751F\u3002",
  sr: "\u6E05\u6670\u4FEE\u590D",
  transfer: "\u8272\u5F69\u8FC1\u79FB",
  light: "\u6D45\u8272",
  dark: "\u6DF1\u8272",
  connecting: "\u6B63\u5728\u8FDE\u63A5\u56FE\u50CF\u670D\u52A1\u2026",
  online: "\u56FE\u50CF\u670D\u52A1\u5DF2\u8FDE\u63A5",
  offline: "\u56FE\u50CF\u670D\u52A1\u672A\u8FDE\u63A5",
  retry: "\u91CD\u8BD5\u8FDE\u63A5",
  input: "\u539F\u4F5C",
  inputTag: "INPUT",
  inputEmpty: "\u4ECE\u4E00\u5E45\u753B\u5F00\u59CB",
  inputHint: "\u62D6\u5165\u753B\u4F5C\uFF0C\u6216\u70B9\u51FB\u4E0A\u4F20",
  inputNote: "\u4E5F\u53EF\u4EE5\u76F4\u63A5\u5728\u4E0B\u65B9\u5BF9\u8BDD\u4E2D\u8C03\u7528\u5386\u53F2\u8D44\u4EA7",
  reference: "\u53C2\u8003",
  referenceTag: "REFERENCE",
  referenceEmpty: "\u653E\u5165\u4E00\u5E45\u8272\u5F69\u53C2\u8003",
  referenceHint: "\u8D85\u5206\u65F6\u4E0D\u4F7F\u7528\u53C2\u8003\u56FE",
  referenceTransfer: "\u8FC1\u79FB\u65F6\u4F7F\u7528\u5B83\u7684\u8272\u5F69",
  upload: "\u4E0A\u4F20\u753B\u4F5C",
  replace: "\u66F4\u6362",
  clear: "\u79FB\u9664",
  choosePreset: "\u753B\u4F5C\u8272\u8C31",
  presetTitle: "\u5341\u5E45\u753B\uFF0C\u5341\u79CD\u8272\u5F69\u7075\u611F",
  presetHint: "\u9009\u53D6\u53C2\u8003\u753B\u4F5C\uFF0C\u4E0D\u4F1A\u7ACB\u5373\u6267\u884C\u4EFB\u52A1",
  close: "\u5173\u95ED",
  current: "\u5F53\u524D\u4F5C\u54C1",
  currentTag: "CURRENT",
  emptyTitle: "\u9759\u5019\u4E00\u7B14\u65B0\u610F",
  emptyHint: "\u5728\u4E0B\u65B9\u8BF4\u8BF4\u4F60\u7684\u60F3\u6CD5\uFF0C\u6210\u54C1\u4F1A\u5728\u8FD9\u91CC\u94FA\u5F00",
  history: "\u4F5C\u54C1\u53E0\u6808",
  historyEmpty: "\u6BCF\u6B21\u751F\u6210\uFF0C\u90FD\u4F1A\u7559\u4E0B\u4E00\u9875",
  selected: "\u5DF2\u9009",
  edition: "\u4F5C\u54C1",
  inputUse: "\u8BBE\u4E3A\u539F\u4F5C",
  referenceUse: "\u8BBE\u4E3A\u53C2\u8003",
  download: "\u4E0B\u8F7D\u4F5C\u54C1",
  zoom: "\u67E5\u770B\u5927\u56FE",
  assets: "\u5386\u53F2\u539F\u4F5C",
  assetHint: "\u91CD\u65B0\u4F7F\u7528\u672C\u5BF9\u8BDD\u4E2D\u4E0A\u4F20\u8FC7\u7684\u56FE\u7247",
  uploading: "\u6B63\u5728\u4E0A\u4F20\u2026",
  busy: "\u6B63\u5728\u4FDD\u5B58\u2026",
  pending: "\u6B63\u5728\u521B\u4F5C",
  failed: "\u672A\u80FD\u5B8C\u6210",
  session: "\u5148\u5728\u4E0B\u65B9\u9009\u62E9\u6216\u65B0\u5EFA\u5BF9\u8BDD\uFF0C\u5373\u53EF\u653E\u5165\u753B\u4F5C",
  quality: "\u63D0\u5347\u6E05\u6670\u5EA6",
  spots: "\u53BB\u9664\u767D\u70B9",
  colors: "\u53C2\u8003\u914D\u8272",
  enhance: "\u8272\u5F69\u589E\u5F3A",
  enhancing: "\u6B63\u5728\u51C6\u5907\u53C2\u8003\u2026",
  enhanceHint: "\u4F7F\u7528\u771F\u5B9E\u7167\u7247\u7684\u4E30\u5BCC\u8272\u5F69\uFF0C\u6E29\u548C\u63D0\u9AD8\u9C9C\u8273\u5EA6\u4E0E\u5BF9\u6BD4\u5EA6",
  quickHint: "\u9009\u62E9\u4E00\u4E2A\u8D77\u70B9\uFF0C\u6216\u81EA\u7531\u63CF\u8FF0\u4F60\u7684\u60F3\u6CD5",
  qualityPrompt: "\u8BF7\u628A\u5DE5\u4F5C\u533A\u539F\u4F5C\u505A4\u500D\u8D85\u5206\uFF0C\u4FDD\u7559\u6784\u56FE\u3001\u58A8\u7EBF\u548C\u539F\u6709\u8272\u5F69\uFF1B\u4E0D\u4F7F\u7528\u53C2\u8003\u56FE\u3002",
  spotsPrompt: "\u8BF7\u53BB\u9664\u5F53\u524D\u9009\u5B9A\u4F5C\u54C1\u4E2D\u7684\u767D\u70B9\uFF1B\u6CA1\u6709\u6210\u54C1\u65F6\u5904\u7406\u5DE5\u4F5C\u533A\u539F\u4F5C\uFF0C\u4FDD\u7559\u753B\u4F5C\u539F\u6709\u98CE\u8C8C\u3002",
  colorsPrompt: "\u8BF7\u4EE5\u5DE5\u4F5C\u533A\u539F\u4F5C\u4E3A\u6765\u6E90\uFF0C\u6309\u53C2\u8003\u56FE\u7684\u8272\u8C03\u505A\u8272\u5F69\u8FC1\u79FB\uFF0C\u4FDD\u7559\u539F\u4F5C\u6784\u56FE\u3002",
  enhancePrompt: "\u8BF7\u5BF9\u5F53\u524D\u9009\u5B9A\u4F5C\u54C1\u505A\u8272\u5F69\u589E\u5F3A\uFF1B\u6CA1\u6709\u6210\u54C1\u65F6\u5904\u7406\u5DE5\u4F5C\u533A\u539F\u4F5C\u3002\u4F7F\u7528\u5DE5\u4F5C\u533A\u4E2D\u201C\u8272\u5F69\u589E\u5F3A \xB7 \u771F\u5B9E\u679C\u852C\u7167\u7247\u201D\u4F5C\u4E3A\u989C\u8272\u53C2\u8003\uFF0C\u901A\u8FC7ColorFM\u8272\u5F69\u8FC1\u79FB\u6E29\u548C\u63D0\u9AD8\u9C9C\u8273\u5EA6\u4E0E\u5BF9\u6BD4\u5EA6\uFF0Cstrength=0.35\u3002\u4FDD\u7559\u53E4\u753B\u7684\u6784\u56FE\u3001\u58A8\u7EBF\u3001\u7EB8\u5F20\u8D28\u611F\u548C\u660E\u6697\u5C42\u6B21\uFF0C\u4E0D\u6DFB\u52A0\u53C2\u8003\u7167\u7247\u4E2D\u7684\u7269\u4F53\uFF0C\u4E0D\u989D\u5916\u8D85\u5206\u3002",
  uploadError: "\u4E0A\u4F20\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u56FE\u7247\u540E\u91CD\u8BD5",
  loadError: "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u56FE\u50CF\u5DE5\u4F5C\u533A",
  sizeError: "\u8BF7\u9009\u62E925 MB\u4EE5\u5185\u7684\u56FE\u7247",
  typeError: "\u8BF7\u9009\u62E9\u56FE\u7247\u6587\u4EF6",
  missing: "\u8BF7\u5148\u653E\u5165\u539F\u4F5C\u548C\u53C2\u8003\u56FE\uFF0C\u6216\u5728\u5BF9\u8BDD\u4E2D\u6307\u5B9A\u5386\u53F2\u8D44\u4EA7",
  previous: "\u4E0A\u4E00\u5E45",
  next: "\u4E0B\u4E00\u5E45",
  collapse: "\u6536\u8D77\u753B\u53F0",
  expand: "\u5C55\u5F00\u753B\u53F0"
};
var en = {
  brand: "DanQing",
  title: "Image atelier",
  atelier: "DANQING \xB7 DIGITAL ATELIER",
  subtitle: "A new life for every brushstroke.",
  sr: "Restore",
  transfer: "Color study",
  light: "Light",
  dark: "Dark",
  connecting: "Connecting to image service\u2026",
  online: "Image service connected",
  offline: "Image service unavailable",
  retry: "Reconnect",
  input: "Original",
  inputTag: "INPUT",
  inputEmpty: "Begin with an artwork",
  inputHint: "Drop an image, or choose a file",
  inputNote: "You can also work with past assets in the conversation below",
  reference: "Reference",
  referenceTag: "REFERENCE",
  referenceEmpty: "Add a color reference",
  referenceHint: "Not used for restoration",
  referenceTransfer: "Its palette guides color transfer",
  upload: "Upload artwork",
  replace: "Replace",
  clear: "Remove",
  choosePreset: "Palette collection",
  presetTitle: "Ten paintings. Ten color stories.",
  presetHint: "Selecting a reference does not start a task",
  close: "Close",
  current: "Current artwork",
  currentTag: "CURRENT",
  emptyTitle: "Room for a new impression",
  emptyHint: "Describe your idea below. Your results will unfold here.",
  history: "Artwork stack",
  historyEmpty: "Every creation leaves another page",
  selected: "Selected",
  edition: "Artwork",
  inputUse: "Use as original",
  referenceUse: "Use as reference",
  download: "Download",
  zoom: "View full image",
  assets: "Past originals",
  assetHint: "Reuse an image uploaded in this conversation",
  uploading: "Uploading\u2026",
  busy: "Saving\u2026",
  pending: "Creating",
  failed: "Not completed",
  session: "Choose or create a conversation below to add artwork",
  quality: "Restore detail",
  spots: "Remove white spots",
  colors: "Match reference colors",
  enhance: "Enhance colors",
  enhancing: "Preparing reference\u2026",
  enhanceHint: "Gently improve vibrancy and contrast with a colorful real photograph",
  quickHint: "Choose a starting point, or describe an idea below",
  qualityPrompt: "Upscale the workspace input 4x, retaining composition, ink lines and colors. Do not use the reference.",
  spotsPrompt: "Remove white spots from the selected result, or the workspace input if no result exists. Preserve the painting\u2019s character.",
  colorsPrompt: "Transfer the workspace reference colors to the workspace input while retaining its composition.",
  enhancePrompt: "Enhance the selected result, or the workspace input if no result exists. Use the workspace reference marked color-enhancement, a real fruit-and-vegetable photograph, with ColorFM color transfer at strength=0.35 to gently improve vibrancy and contrast. Retain composition, ink lines, paper texture and tonal detail. Do not add objects from the reference or upscale the image.",
  uploadError: "Upload failed. Check the image and try again.",
  loadError: "The image workspace is unavailable.",
  sizeError: "Choose an image smaller than 25 MB.",
  typeError: "Choose an image file.",
  missing: "Add an original and reference, or name historical assets in chat.",
  previous: "Previous",
  next: "Next",
  collapse: "Collapse atelier",
  expand: "Expand atelier"
};
async function read(path, options = {}) {
  const response = await fetch(PREFIX + path, options);
  const data = await response.json();
  if (!response.ok) throw Error(data.error || "HTTP " + response.status);
  return data;
}
var imageUrl = (asset) => asset?.url ? PREFIX + asset.url : void 0;
var displayName = (asset, t) => asset?.result_id ? { sr: t("sr"), restore: t("sr"), pipeline: t("current"), transfer: t("transfer"), repair_spots: t("spots"), repair_downsample_sr: t("spots"), repair_then_sr: t("spots") + " \xB7 " + t("sr") }[asset.name] || t("current") : asset?.name;
var dimensions = (asset) => asset?.width && asset?.height ? `${asset.width} \xD7 ${asset.height}` : "";
function Landscape() {
  return /* @__PURE__ */ import_react.default.createElement("svg", { className: "dq-landscape", viewBox: "0 0 360 130", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react.default.createElement("path", { d: "M5 119 64 82 98 93 149 31 189 77 213 63 265 110 305 89 355 119" }), /* @__PURE__ */ import_react.default.createElement("path", { d: "m96 119 54-70 9 33 20 12 23 25M17 125h325M61 80l13 19 15 3M224 71l-3 33 26 15" }), /* @__PURE__ */ import_react.default.createElement("circle", { cx: "272", cy: "26", r: "12" }));
}
function Studio(props) {
  const { sessionId, inputActions, t } = props;
  const [board, setBoard] = (0, import_react.useState)(null), [error, setError] = (0, import_react.useState)(""), [busy, setBusy] = (0, import_react.useState)("");
  const [online, setOnline] = (0, import_react.useState)(null), [presets, setPresets] = (0, import_react.useState)([]), [showPresets, setShowPresets] = (0, import_react.useState)(false);
  const [showAssets, setShowAssets] = (0, import_react.useState)(false), [view, setView] = (0, import_react.useState)(null), [collapsed, setCollapsed] = (0, import_react.useState)(false);
  const [theme, setTheme] = (0, import_react.useState)(() => {
    const saved = localStorage.getItem("danqing.theme");
    return ["light", "dark"].includes(saved) ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const inputRef = (0, import_react.useRef)(null), referenceRef = (0, import_react.useRef)(null), dialogRef = (0, import_react.useRef)(null), presetRef = (0, import_react.useRef)(null), assetRef = (0, import_react.useRef)(null);
  const scope = (0, import_react.useRef)(sessionId), mutation = (0, import_react.useRef)(0);
  scope.current = sessionId;
  const currentBoard = board?.sessionId === sessionId ? board : null;
  const results = currentBoard?.results || [];
  const selected = results.find((item) => item.id === currentBoard?.selected) || results[0];
  const ordered = selected ? [selected, ...results.filter((item) => item.id !== selected.id)] : results;
  const endpoint = "/studio?session=" + encodeURIComponent(sessionId || "");
  const alive = (target) => scope.current === target;
  (0, import_react.useEffect)(() => {
    document.title = "\u4E39\u9752 \xB7 DanQing";
  }, []);
  (0, import_react.useEffect)(() => {
    document.documentElement.dataset.danqingTheme = theme;
    localStorage.setItem("danqing.theme", theme);
  }, [theme]);
  (0, import_react.useEffect)(() => {
    const target = sessionId, controller = new AbortController();
    let stopped = false, timer;
    setError("");
    setBusy("");
    setShowPresets(false);
    setShowAssets(false);
    setView(null);
    const poll = async () => {
      if (target && !document.hidden) {
        const version = mutation.current;
        try {
          const data = await read("/studio?session=" + encodeURIComponent(target), { signal: controller.signal });
          if (stopped || !alive(target)) return;
          if (version !== mutation.current) {
            timer = setTimeout(poll, 2200);
            return;
          }
          setBoard((old) => JSON.stringify(old) === JSON.stringify(data) ? old : data);
          setError((old) => old === t("loadError") ? "" : old);
        } catch (e) {
          if (!stopped && !controller.signal.aborted && alive(target)) setError(t("loadError"));
        }
      }
      if (!stopped) timer = setTimeout(poll, 2200);
    };
    poll();
    return () => {
      stopped = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [sessionId, t]);
  const connect = async () => {
    try {
      await read("/api/config");
      setOnline(true);
    } catch {
      setOnline(false);
    }
  };
  (0, import_react.useEffect)(() => {
    let live = true;
    read("/api/config").then(() => {
      if (live) setOnline(true);
    }, () => {
      if (live) setOnline(false);
    });
    return () => {
      live = false;
    };
  }, []);
  (0, import_react.useEffect)(() => {
    if (view) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [view]);
  (0, import_react.useEffect)(() => {
    if (showPresets) presetRef.current?.showModal();
    else presetRef.current?.close();
  }, [showPresets]);
  (0, import_react.useEffect)(() => {
    if (showAssets) assetRef.current?.showModal();
    else assetRef.current?.close();
  }, [showAssets]);
  async function mutate(patch) {
    const target = sessionId;
    if (!target || busy) return;
    const version = ++mutation.current;
    setBusy(patch.action === "enhance" ? "enhance" : "save");
    setError("");
    try {
      await read(endpoint, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(patch) });
      const data = await read(endpoint);
      if (alive(target) && mutation.current === version) {
        setBoard(data);
        return data;
      }
    } catch (e) {
      if (alive(target)) setError(e.message);
    } finally {
      if (alive(target) && mutation.current === version) setBusy("");
    }
  }
  async function upload(slot, file) {
    if (!sessionId || !file || busy) return;
    if (!file.type.startsWith("image/")) {
      setError(t("typeError"));
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setError(t("sizeError"));
      return;
    }
    const target = sessionId, version = ++mutation.current;
    setBusy(slot);
    setError("");
    const form = new FormData();
    form.append("image", file, file.name);
    try {
      await read("/studio/upload?session=" + encodeURIComponent(target) + "&slot=" + slot + "&name=" + encodeURIComponent(file.name), { method: "POST", body: form });
      const data = await read(endpoint);
      if (alive(target) && mutation.current === version) setBoard(data);
    } catch (e) {
      if (alive(target)) setError(e.message || t("uploadError"));
    } finally {
      if (alive(target) && mutation.current === version) setBusy("");
    }
  }
  const drop = (slot) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    upload(slot, e.dataTransfer.files[0]);
  };
  const drag = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const pickPresets = async () => {
    setError("");
    try {
      const data = await read("/api/color-presets");
      setPresets(data.presets);
      setShowPresets(true);
    } catch (e) {
      setError(e.message);
    }
  };
  const prompt = (key) => {
    if (!inputActions) return;
    if (key === "colorsPrompt" && (!currentBoard?.input || !currentBoard?.reference)) {
      setError(t("missing"));
      return;
    }
    inputActions.insertText(t(key), inputActions.captureInsertion());
  };
  const enhance = async () => {
    if (!inputActions || !sessionId || busy) return;
    const target = sessionId, insertion = inputActions.captureInsertion();
    const data = await mutate({ action: "enhance" });
    if (data && alive(target)) {
      if (data.reference?.purpose !== "color-enhancement") {
        setError(t("loadError"));
        return;
      }
      inputActions.insertText(t("enhancePrompt"), insertion);
    }
  };
  const backdrop = (setter) => (e) => {
    if (e.target === e.currentTarget) setter(false);
  };
  const mode = currentBoard?.mode || "sr";
  return /* @__PURE__ */ import_react.default.createElement("section", { className: "dq-studio" + (collapsed ? " dq-collapsed" : ""), "aria-label": t("title") }, /* @__PURE__ */ import_react.default.createElement("header", { className: "dq-mast" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-identity" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-seal", "aria-hidden": "true" }, "\u4E39", /* @__PURE__ */ import_react.default.createElement("br", null), "\u9752"), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dq-kicker" }, t("atelier")), /* @__PURE__ */ import_react.default.createElement("h1", null, t("brand"), /* @__PURE__ */ import_react.default.createElement("span", null, " / ", t("title"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-tools" }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-service " + (online ? "is-online" : "") }, /* @__PURE__ */ import_react.default.createElement("i", null), online === null ? t("connecting") : online ? t("online") : t("offline")), online === false && /* @__PURE__ */ import_react.default.createElement("button", { onClick: connect }, t("retry")), /* @__PURE__ */ import_react.default.createElement("button", { "aria-label": theme === "light" ? t("dark") : t("light"), onClick: () => setTheme(theme === "light" ? "dark" : "light") }, theme === "light" ? t("dark") : t("light")), /* @__PURE__ */ import_react.default.createElement("button", { "aria-expanded": !collapsed, onClick: () => setCollapsed(!collapsed) }, collapsed ? t("expand") : t("collapse")))), !collapsed && /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-intro" }, /* @__PURE__ */ import_react.default.createElement("p", null, t("subtitle")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-modes", role: "group", "aria-label": t("title") }, /* @__PURE__ */ import_react.default.createElement("button", { disabled: !sessionId || !!busy, "aria-pressed": mode === "sr", onClick: () => mutate({ mode: "sr" }) }, t("sr")), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !sessionId || !!busy, "aria-pressed": mode === "transfer", onClick: () => mutate({ mode: "transfer" }) }, t("transfer")))), !sessionId && /* @__PURE__ */ import_react.default.createElement("p", { className: "dq-hint" }, t("session")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-stage" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-source" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-section-label" }, /* @__PURE__ */ import_react.default.createElement("span", null, t("inputTag"), " ", /* @__PURE__ */ import_react.default.createElement("b", null, t("input"))), /* @__PURE__ */ import_react.default.createElement("span", null, dimensions(currentBoard?.input))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-image dq-input " + (!currentBoard?.input ? "is-empty" : ""), onDragOver: drag, onDrop: drop("input") }, currentBoard?.input ? /* @__PURE__ */ import_react.default.createElement("button", { className: "dq-image-open", onClick: () => setView(currentBoard.input), "aria-label": t("zoom") }, /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(currentBoard.input), alt: currentBoard.input.name })) : /* @__PURE__ */ import_react.default.createElement("button", { className: "dq-upload-empty", disabled: !sessionId || !!busy, onClick: () => inputRef.current?.click() }, /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-upload-sign" }, "\uFF0B"), /* @__PURE__ */ import_react.default.createElement("strong", null, t("inputEmpty")), /* @__PURE__ */ import_react.default.createElement("span", null, t("inputHint"))), busy === "input" && /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-loading", role: "status" }, t("uploading"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-caption" }, /* @__PURE__ */ import_react.default.createElement("span", { title: currentBoard?.input?.name }, currentBoard?.input?.name || t("inputNote")), /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => inputRef.current?.click() }, currentBoard?.input ? t("replace") : t("upload")), currentBoard?.input && /* @__PURE__ */ import_react.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "input", clear: true }) }, t("clear")), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => setShowAssets(true) }, t("assets")))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-reference", onDragOver: drag, onDrop: drop("reference") }, /* @__PURE__ */ import_react.default.createElement("button", { className: "dq-reference-image", disabled: !sessionId || !!busy, onClick: () => referenceRef.current?.click(), "aria-label": t("reference") }, currentBoard?.reference ? /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(currentBoard.reference), alt: currentBoard.reference.name }) : /* @__PURE__ */ import_react.default.createElement("span", null, "\uFF0B")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-reference-info" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-section-label" }, /* @__PURE__ */ import_react.default.createElement("span", null, t("referenceTag"), " ", /* @__PURE__ */ import_react.default.createElement("b", null, t("reference")))), /* @__PURE__ */ import_react.default.createElement("p", null, busy === "reference" ? t("uploading") : currentBoard?.reference?.name || t("referenceEmpty")), /* @__PURE__ */ import_react.default.createElement("small", null, mode === "sr" ? t("referenceHint") : t("referenceTransfer"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-reference-actions" }, /* @__PURE__ */ import_react.default.createElement("button", { disabled: !sessionId || !!busy, onClick: pickPresets }, t("choosePreset"), " ", /* @__PURE__ */ import_react.default.createElement("span", { "aria-hidden": "true" }, "\u2197")), currentBoard?.reference && /* @__PURE__ */ import_react.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "reference", clear: true }) }, t("clear"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-output" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-section-label" }, /* @__PURE__ */ import_react.default.createElement("span", null, t("currentTag"), " ", /* @__PURE__ */ import_react.default.createElement("b", null, t("current"))), /* @__PURE__ */ import_react.default.createElement("span", null, dimensions(selected))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-stack " + (results.length > 1 ? "has-history" : "") }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-image dq-result " + (!selected ? "is-empty" : "") }, selected ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { className: "dq-image-open", onClick: () => setView(selected), "aria-label": t("zoom") }, /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(selected), alt: t("current") })), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-edition" }, t("edition"), " ", results.length - results.findIndex((item) => item.id === selected.id), " / ", results.length)) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-empty" }, /* @__PURE__ */ import_react.default.createElement(Landscape, null), /* @__PURE__ */ import_react.default.createElement("h2", null, t("emptyTitle")), /* @__PURE__ */ import_react.default.createElement("p", null, t("emptyHint"))))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-result-actions" }, selected ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "input", result_id: selected.id }) }, t("inputUse")), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "reference", result_id: selected.id }) }, t("referenceUse")), /* @__PURE__ */ import_react.default.createElement("a", { className: "dq-download", href: imageUrl(selected), download: true }, t("download"), " ", /* @__PURE__ */ import_react.default.createElement("span", { "aria-hidden": "true" }, "\u2193"))) : /* @__PURE__ */ import_react.default.createElement("span", null, t("historyEmpty"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-history-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, t("history")), /* @__PURE__ */ import_react.default.createElement("small", null, results.length ? String(results.length).padStart(2, "0") : "\u2014")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-history", "aria-label": t("history") }, ordered.map((item, i) => /* @__PURE__ */ import_react.default.createElement("button", { key: item.id, className: selected?.id === item.id ? "is-selected" : "", "aria-pressed": selected?.id === item.id, "aria-label": t("edition") + " " + (results.length - results.findIndex((x) => x.id === item.id)), onClick: () => mutate({ selected: item.id }), disabled: !!busy }, /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(item), alt: "" }), /* @__PURE__ */ import_react.default.createElement("span", null, i === 0 ? t("selected") : String(results.length - results.findIndex((x) => x.id === item.id)).padStart(2, "0")))), !results.length && /* @__PURE__ */ import_react.default.createElement("p", null, t("historyEmpty"))))), /* @__PURE__ */ import_react.default.createElement("footer", { className: "dq-bottom" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-quick" }, /* @__PURE__ */ import_react.default.createElement("span", null, t("quickHint")), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !inputActions, onClick: () => prompt("qualityPrompt") }, t("quality"), " \u2197"), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !inputActions, onClick: () => prompt("spotsPrompt") }, t("spots"), " \u2197"), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !inputActions, onClick: () => prompt("colorsPrompt") }, t("colors"), " \u2197"), /* @__PURE__ */ import_react.default.createElement("button", { disabled: !inputActions || !sessionId || !!busy, "aria-busy": busy === "enhance", title: t("enhanceHint"), onClick: enhance }, busy === "enhance" ? t("enhancing") : t("enhance"), " \u2197")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-folio" }, "DANQING / 01")), currentBoard?.pending?.map((job) => /* @__PURE__ */ import_react.default.createElement("p", { key: job.id, className: "dq-job", role: "status" }, job.status === "error" ? t("failed") : t("pending"), typeof job.message === "string" ? " \xB7 " + job.message : ""))), error && /* @__PURE__ */ import_react.default.createElement("p", { className: "dq-error", role: "alert" }, error), /* @__PURE__ */ import_react.default.createElement("input", { ref: inputRef, className: "dq-file", type: "file", accept: "image/*", "aria-label": t("input"), onChange: (e) => {
    upload("input", e.target.files?.[0]);
    e.target.value = "";
  } }), /* @__PURE__ */ import_react.default.createElement("input", { ref: referenceRef, className: "dq-file", type: "file", accept: "image/*", "aria-label": t("reference"), onChange: (e) => {
    upload("reference", e.target.files?.[0]);
    e.target.value = "";
  } }), /* @__PURE__ */ import_react.default.createElement("dialog", { ref: presetRef, className: "dq-dialog dq-preset-dialog", onCancel: () => setShowPresets(false), onClick: backdrop(setShowPresets) }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("p", { className: "dq-kicker" }, "PALETTE COLLECTION"), /* @__PURE__ */ import_react.default.createElement("h2", null, t("presetTitle")), /* @__PURE__ */ import_react.default.createElement("p", null, t("presetHint"))), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => setShowPresets(false) }, t("close"), " \xD7")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-presets" }, presets.map((preset) => /* @__PURE__ */ import_react.default.createElement("button", { disabled: !!busy, key: preset.id, "aria-pressed": currentBoard?.reference?.preset_id === preset.id, onClick: async () => {
    await mutate({ slot: "reference", preset_id: preset.id });
    setShowPresets(false);
  } }, /* @__PURE__ */ import_react.default.createElement("img", { src: PREFIX + preset.thumbnail_url, alt: "" }), /* @__PURE__ */ import_react.default.createElement("span", null, preset.title || preset.name || preset.id), /* @__PURE__ */ import_react.default.createElement("small", null, preset.artist || preset.author || ""))))), /* @__PURE__ */ import_react.default.createElement("dialog", { ref: assetRef, className: "dq-dialog", onCancel: () => setShowAssets(false), onClick: backdrop(setShowAssets) }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react.default.createElement("div", null, /* @__PURE__ */ import_react.default.createElement("h2", null, t("assets")), /* @__PURE__ */ import_react.default.createElement("p", null, t("assetHint"))), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => setShowAssets(false) }, t("close"), " \xD7")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-presets" }, currentBoard?.assets?.map((asset) => /* @__PURE__ */ import_react.default.createElement("button", { key: asset.image_id, disabled: !!busy, onClick: async () => {
    await mutate({ slot: "input", image_id: asset.image_id });
    setShowAssets(false);
  } }, /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(asset), alt: "" }), /* @__PURE__ */ import_react.default.createElement("span", null, asset.name))), !currentBoard?.assets?.length && /* @__PURE__ */ import_react.default.createElement("p", null, t("inputHint")))), /* @__PURE__ */ import_react.default.createElement("dialog", { ref: dialogRef, className: "dq-dialog dq-lightbox", onCancel: () => setView(null), onClick: (e) => {
    if (e.target === e.currentTarget) setView(null);
  } }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react.default.createElement("span", null, displayName(view, t) || t("current"), " \xB7 ", dimensions(view)), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => setView(null) }, t("close"), " \xD7")), view && /* @__PURE__ */ import_react.default.createElement("img", { src: imageUrl(view), alt: displayName(view, t) || t("current") }), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-lightbox-nav" }, view?.id && results.length > 1 && /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, ["previous", "next"].map((direction, i) => /* @__PURE__ */ import_react.default.createElement("button", { key: direction, onClick: () => {
    const n = results.findIndex((x) => x.id === view.id);
    setView(results[(n + (i ? 1 : -1) + results.length) % results.length]);
  } }, t(direction)))))));
}
var inject = ["slots", "locale"];
function apply(ctx) {
  ctx.effect(() => {
    const sheet = document.createElement("style"), old = document.documentElement.dataset.danqingTheme, title = document.title;
    sheet.textContent = studio_default;
    sheet.dataset.danqing = "";
    document.head.appendChild(sheet);
    const saved = localStorage.getItem("danqing.theme");
    document.documentElement.dataset.danqingTheme = ["light", "dark"].includes(saved) ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.title = "\u4E39\u9752 \xB7 DanQing";
    return () => {
      sheet.remove();
      document.title = title;
      if (old === void 0) delete document.documentElement.dataset.danqingTheme;
      else document.documentElement.dataset.danqingTheme = old;
    };
  }, "danqing: application theme");
  ctx.effect(() => ctx.locale.register("danqing", { zh, en }), "danqing: dictionaries");
  const t = ctx.locale.bind("danqing");
  const registration = { name: "conversation.workspace", priority: 200, locale: "danqing" };
  ctx.slots.inject("conversation.workspace", () => ctx.slots.register(registration, Studio));
  const Mark = () => /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-sidebar-seal", "aria-hidden": "true", style: { fontFamily: "serif", color: "var(--dq-accent,#9f4436)", fontSize: 17, border: "1px solid currentColor", padding: "2px 4px", transform: "rotate(-3deg)" } }, "\u4E39");
  const Name = () => /* @__PURE__ */ import_react.default.createElement("span", { style: { fontFamily: "Songti SC, Noto Serif SC, serif", fontSize: 22, letterSpacing: 5, fontWeight: 500 } }, t("brand"));
  ctx.slots.inject("sidebar.brand.mark", () => ctx.slots.register({ name: "sidebar.brand.mark", priority: 200 }, Mark));
  ctx.slots.inject("sidebar.brand.name", () => ctx.slots.register({ name: "sidebar.brand.name", priority: 200 }, Name));
}

return module.exports;
}})
