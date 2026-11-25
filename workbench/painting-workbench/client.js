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
var import_react3 = __toESM(require("react"), 1);

// painting-workbench/studio.css
var studio_default = 'html[data-danqing-theme="light"]{--dq-paper:#f6f3eb;--dq-card:#fcfaf5;--dq-ink:#303d36;--dq-muted:#767b70;--dq-line:#dcded1;--dq-accent:#994536;--dq-tint:#ecefe5;--dsw-alias-bg-base:#f6f3eb;--dsw-alias-bg-layer-1:#fcfaf5;--dsw-alias-bg-layer-2:#eeeee5;--dsw-alias-label-primary:#303d36;--dsw-alias-label-secondary:#767b70;--dsw-alias-border-l1:#dcded1;--dsw-alias-brand-primary:#994536}\nhtml[data-danqing-theme="dark"]{--dq-paper:#1a211f;--dq-card:#222b27;--dq-ink:#e3e4d7;--dq-muted:#a5ad9e;--dq-line:#3e4941;--dq-accent:#e49a7c;--dq-tint:#2b3730;--dsw-alias-bg-base:#1a211f;--dsw-alias-bg-layer-1:#222b27;--dsw-alias-bg-layer-2:#2b3730;--dsw-alias-label-primary:#e3e4d7;--dsw-alias-label-secondary:#a5ad9e;--dsw-alias-border-l1:#3e4941;--dsw-alias-brand-primary:#e49a7c}\nhtml[data-danqing-theme] body{--dsw-alias-bg-base:var(--dq-paper);--dsw-alias-bg-layer-1:var(--dq-card);--dsw-alias-bg-layer-2:var(--dq-tint);--dsw-alias-bg-layer-3:var(--dq-card);--dsw-alias-bg-module-platform:var(--dq-paper);--dsw-alias-bg-overlay:var(--dq-tint);--dsw-alias-label-primary:var(--dq-ink);--dsw-alias-label-primary-dimmed:var(--dq-ink);--dsw-alias-label-secondary:var(--dq-muted);--dsw-alias-label-tertiary:var(--dq-muted);--dsw-alias-label-caption:var(--dq-muted);--dsw-alias-border-l1:var(--dq-line);--dsw-alias-border-l2:var(--dq-line);--dsw-alias-border-l3:var(--dq-line);--dsw-alias-brand-primary:var(--dq-accent);--dsw-alias-interactive-bg-hover:var(--dq-tint);--dsw-alias-interactive-bg-hover-solid:var(--dq-tint);--dsw-alias-interactive-bg-active:var(--dq-tint);color-scheme:light}\nhtml[data-danqing-theme="dark"] body{color-scheme:dark}\nhtml[data-danqing-theme] body{--dsw-specific-sidebar-fill:var(--dq-paper);--dsw-specific-input-major:var(--dq-card);--dsw-specific-login-input:var(--dq-card);--dsw-specific-selector:var(--dq-tint);--dsw-specific-tip:var(--dq-tint);--dsw-specific-bubble:var(--dq-tint);--dsw-specific-bubble-highlight:var(--dq-tint);--dsw-specific-menu:var(--dq-card);--dsw-menu-surface-fill:var(--dq-card);--dsw-alias-menu-group-header-fill:var(--dq-tint);--dsw-alias-button-elevated-fill:var(--dq-card);--dsw-alias-button-floating-fill:var(--dq-card);--dsw-alias-button-floating-hover:var(--dq-tint);--dsw-alias-state-business-primary:var(--dq-accent);--dsw-alias-button-info-fill:var(--dq-accent);--dsw-alias-button-info-hover:var(--dq-accent);--dsw-alias-link:var(--dq-accent);--dsw-specific-sidebar-nav-item-active:var(--dq-tint);--dsw-specific-sidebar-nav-item-active-accent:var(--dq-tint);--dsw-focus-ring-color:var(--dq-accent)}\n.dq-dialog{color:var(--dq-ink);background:var(--dq-paper);border:1px solid var(--dq-line);border-radius:8px;width:min(840px,calc(100vw - 40px));max-height:85vh;padding:24px;box-shadow:0 28px 90px #0003}.dq-dialog::backdrop{background:#101d18a6;backdrop-filter:blur(6px)}.dq-modal-head{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:20px}.dq-modal-head h2{font:400 24px/1.4 "Songti SC","Noto Serif SC",serif;margin:0 0 5px}.dq-modal-head p:not(.dq-kicker){font-size:12px;color:var(--dq-muted);margin:0}.dq-modal-head button{white-space:nowrap;border:1px solid var(--dq-line);padding:5px 11px}.dq-presets{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:20px 12px}.dq-presets>button{display:flex;flex-direction:column;text-align:left;padding:0;border:1px solid transparent;border-radius:0;overflow:hidden}.dq-presets>button[aria-pressed=true]{outline:2px solid var(--dq-accent);outline-offset:4px}.dq-presets img{width:100%;height:130px;object-fit:cover;border:1px solid var(--dq-line);background:var(--dq-card)}.dq-presets span{font-size:12px;margin-top:8px;line-height:1.4}.dq-presets small{font-size:10px;color:var(--dq-muted);margin-top:3px}.dq-lightbox{width:min(1200px,calc(100vw - 40px));max-height:95vh}.dq-lightbox>img{display:block;width:100%;height:70vh;object-fit:contain}.dq-lightbox-nav{display:flex;justify-content:center;gap:20px;padding-top:12px}\n/* Native conversation remains mounted in the right track, including its composer and overlays. */\nhtml:has(.dq-studio) [data-conversation-content]{display:grid;grid-template-columns:minmax(0,1fr) clamp(340px,30%,460px);grid-template-rows:minmax(0,1fr);min-height:0;height:100%;--dsh-chat-content-width:100%;--dsh-composer-card-max-width:calc(100% - 24px);--dsh-composer-side-clearance:8px;--dsh-composer-text-max-height:220px}\nhtml:has(.dq-studio) [data-conversation-content]>[data-slot="conversation.workspace"]{display:contents}\nhtml:has(.dq-studio) [data-conversation-content]>[data-slot="conversation.hero.frame"]{grid-column:2;grid-row:1;min-width:0;min-height:0;display:flex!important;flex-direction:column;padding-top:52px;border-left:1px solid var(--dq-line)}\nhtml:has(.dq-studio) [data-conversation-scroll]{min-height:0;flex:1;justify-content:flex-start!important}\nhtml:has(.dq-studio) [data-composer-seat]{margin-top:auto!important;--dsh-composer-text-max-height:220px}\nhtml:has(.dq-studio) [data-conversation-hero]{display:none}\nhtml:has(.dq-studio) [data-phase]:has(>.dq-studio),html:has(.dq-studio) [data-phase]:has(>[data-conversation-content]){position:relative}\nhtml:has(.dq-studio) [data-slot="conversation.header"]{display:block!important;position:absolute;right:0;top:0;width:clamp(340px,30%,460px);height:52px;z-index:12;border-left:1px solid var(--dq-line);background:var(--dq-paper)}\nhtml:has(.dq-studio) [data-slot="conversation.header"]>header{min-height:52px;height:52px;padding:3px 12px 0;gap:0;border-bottom:1px solid var(--dq-line)}\nhtml:has(.dq-studio) [data-slot="conversation.header"] [role="tablist"]{margin-top:0;gap:16px;padding:0;min-height:20px}\nhtml:has(.dq-studio) [data-slot="conversation.header"] [role="tab"]{font-size:11px;min-height:20px;line-height:16px;padding-top:2px;padding-bottom:3px;margin-top:0}\nhtml:has(.dq-studio) [data-slot="conversation.header"] [data-conversation-header-leading]{display:none}\n.dq-studio{grid-column:1;grid-row:1;display:flex;flex-direction:column;position:relative;min-width:0;min-height:0;height:100%;background:var(--dq-paper);color:var(--dq-ink);font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;isolation:isolate}\n.dq-studio *,.dq-result-card *{box-sizing:border-box}.dq-studio button,.dq-studio a,.dq-result-card button,.dq-result-card a{font:inherit;color:inherit}.dq-studio button,.dq-result-card button{cursor:pointer;border:0;background:transparent;padding:5px 10px;border-radius:4px}.dq-studio button:disabled,.dq-result-card button:disabled{cursor:default;opacity:.45}.dq-studio :focus-visible,.dq-result-card :focus-visible{outline:2px solid var(--dq-accent);outline-offset:3px}.dq-studio button[aria-pressed=true]{color:var(--dq-accent);background:var(--dq-card)}\n.dq-mast{height:52px;min-height:52px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 22px;border-bottom:1px solid var(--dq-line)}.dq-identity{display:flex;gap:9px;align-items:center}.dq-seal{font-family:"Songti SC",serif;color:var(--dq-accent);border:1px solid currentColor;width:25px;height:28px;display:grid;place-items:center;font-size:18px;transform:rotate(-3deg)}.dq-mast h1{font:500 22px/1.2 "Songti SC","Noto Serif SC",serif;letter-spacing:3px;margin:0}.dq-mast h1 span{font:400 11px/1.2 -apple-system,sans-serif;color:var(--dq-muted);letter-spacing:1px}.dq-tools{display:flex;align-items:center;gap:8px;font-size:11px}.dq-service{display:flex;align-items:center;gap:6px;color:var(--dq-muted);font-size:10px}.dq-service i{width:5px;height:5px;border-radius:50%;background:var(--dq-accent)}.dq-service.is-online i{background:#71856b}\n.dq-workspace{position:relative;display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}.dq-canvas-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 20px;min-height:54px;z-index:3}.dq-compare-modes{display:flex;align-items:center;padding:3px;border:1px solid var(--dq-line);border-radius:6px;background:var(--dq-tint)}.dq-compare-modes button{font-size:12px;padding:5px 12px;border:1px solid transparent;white-space:nowrap}.dq-compare-modes button[aria-pressed=true]{border-color:var(--dq-line);box-shadow:0 1px 3px #00000008;color:var(--dq-ink)}.dq-material-toggle{font-size:12px!important;color:var(--dq-muted)!important}\n.dq-stage{position:relative;flex:1;min-height:120px;margin:0 20px;background:color-mix(in srgb,var(--dq-tint) 65%,var(--dq-paper));border:1px solid var(--dq-line);border-radius:4px;overflow:hidden}.dq-canvas-shell{position:absolute;inset:0 0 100px;min-height:0}.dq-canvas{position:absolute;inset:14px 16px 36px;display:flex;gap:24px;touch-action:none;user-select:none;cursor:grab}.dq-canvas:active{cursor:grabbing}.dq-pane{position:relative;flex:1;min-width:0;overflow:hidden}.dq-pane>img,.dq-wipe-original>img{position:absolute;left:50%;top:50%;max-width:none;max-height:none;object-fit:contain;transform-origin:center;pointer-events:none;user-select:none;box-shadow:0 4px 24px #00000012}.dq-wipe-original{position:absolute;inset:0;pointer-events:none}.dq-canvas-label{position:absolute;top:10px;left:10px;font-size:10px;letter-spacing:1px;background:var(--dq-card);color:var(--dq-ink);padding:4px 8px;border:1px solid var(--dq-line);border-radius:3px;pointer-events:none}.dq-label-right{left:auto;right:10px}.dq-wipe-line{position:absolute;top:0;bottom:0;width:1px;background:var(--dq-card);box-shadow:0 0 3px #0008;pointer-events:none}.dq-wipe-line>span{position:absolute;top:50%;left:0;transform:translate(-50%,-50%);display:grid;place-items:center;width:34px;height:42px;background:var(--dq-card);border:1px solid var(--dq-line);border-radius:5px;color:var(--dq-accent);font-size:17px;box-shadow:0 2px 8px #0002}.dq-wipe-control{position:absolute;top:0;bottom:0;width:32px;cursor:ew-resize;touch-action:none;outline:0}.dq-pane:has(.dq-wipe-control:focus-visible) .dq-wipe-line>span{outline:2px solid var(--dq-accent);outline-offset:3px}\n.dq-camera{position:absolute;bottom:0;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:2px;white-space:nowrap;font-size:11px;background:var(--dq-card);border:1px solid var(--dq-line);border-radius:6px;padding:2px;box-shadow:0 2px 8px #00000006}.dq-camera button{padding:4px 8px;min-height:28px}.dq-camera-value{min-width:48px;font-variant-numeric:tabular-nums}.dq-camera-divider{height:16px;width:1px;background:var(--dq-line);margin:0 4px}\n.dq-filmstrip{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);max-width:calc(100% - 28px);display:flex;align-items:center;gap:12px;padding:8px 10px;background:var(--dq-card);border:1px solid var(--dq-line);border-radius:8px;box-shadow:0 4px 18px #00000008;font-size:10px}.dq-film-label{color:var(--dq-muted);writing-mode:vertical-rl;letter-spacing:2px}.dq-film-scroll{display:flex;align-items:center;gap:8px;overflow:auto;min-width:0;padding:2px;scrollbar-width:thin}.dq-film-scroll>button{position:relative;width:50px;height:50px;flex:none;padding:2px;border:1px solid var(--dq-line);border-radius:3px;background:var(--dq-paper)}.dq-film-scroll>button[aria-pressed=true]{border-color:var(--dq-accent);outline:1px solid var(--dq-accent);outline-offset:1px}.dq-film-scroll img{width:100%;height:100%;object-fit:contain}.dq-film-scroll button>span{position:absolute;bottom:1px;right:1px;background:var(--dq-card);font-size:9px;padding:0 3px;line-height:14px}.dq-film-scroll>small{white-space:nowrap;color:var(--dq-muted);padding:0 10px}.dq-film-download{white-space:nowrap;text-decoration:none;border-left:1px solid var(--dq-line);padding:4px 0 4px 10px;color:var(--dq-accent)!important}\n.dq-canvas-status{display:flex;justify-content:space-between;gap:10px;min-height:30px;align-items:center;padding:0 22px;font-size:10px;color:var(--dq-muted);font-variant-numeric:tabular-nums}.dq-bottom{padding:8px 20px 14px}.dq-quick{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap}.dq-quick button{font-size:12px;border:1px solid var(--dq-line);background:var(--dq-card);border-radius:4px;padding:6px 12px}.dq-progress{padding:0 20px 8px;font-size:12px;color:var(--dq-muted)}.dq-error{font-size:12px;padding:8px 20px;margin:0;color:var(--dq-accent)}.dq-file{display:none}\n.dq-welcome{position:absolute;inset:0 0 100px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px}.dq-welcome h2{font:400 28px/1.4 "Songti SC",serif;letter-spacing:4px;margin:0}.dq-welcome p{margin:0;color:var(--dq-muted);font:400 14px/1.6 "Songti SC",serif}.dq-welcome button{margin-top:12px;padding:9px 22px;background:var(--dq-ink);color:var(--dq-card)}.dq-welcome small{color:var(--dq-muted);max-width:280px}.dq-landscape{width:min(260px,80%);height:90px;stroke:var(--dq-muted);stroke-width:.7;opacity:.5}\n.dq-materials{position:absolute;right:12px;top:12px;width:min(330px,calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;background:var(--dq-card);border:1px solid var(--dq-line);border-radius:8px;box-shadow:0 12px 36px #0002;padding:12px;z-index:5}.dq-material-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.dq-material-head strong{font-weight:500}.dq-material{display:flex;gap:12px;padding:12px 0;border-top:1px solid var(--dq-line)}.dq-material>div{min-width:0;flex:1}.dq-material strong{font-weight:500;font-size:12px}.dq-material p{font-size:11px;color:var(--dq-muted);overflow-wrap:anywhere;margin:3px 0}.dq-material small{font-size:10px;color:var(--dq-muted)}.dq-material-image{width:66px;height:76px;padding:3px!important;background:var(--dq-tint)!important;border:1px dashed var(--dq-line)!important;flex:none}.dq-material-image img{width:100%;height:100%;object-fit:contain}.dq-material-actions{display:flex;flex-wrap:wrap;gap:3px}.dq-material-actions button{font-size:11px;padding:4px 6px;color:var(--dq-accent)}\n.dq-result-card{display:inline-flex;vertical-align:middle;align-items:center;max-width:100%;width:300px;border:1px solid var(--dq-line);background:var(--dq-card);border-radius:7px;overflow:hidden;color:var(--dq-ink);line-height:1.4;white-space:normal}.dq-result-card-main{flex:1;min-width:0;display:flex;gap:10px;align-items:center;text-align:left;padding:8px!important}.dq-result-card-main>img{width:42px!important;height:48px!important;object-fit:contain;border-radius:2px}.dq-result-card-main>span{display:flex;flex-direction:column;gap:3px}.dq-result-card-main>span:last-child{margin-left:auto;color:var(--dq-accent)}.dq-result-card strong{font-size:12px;font-weight:500}.dq-result-card small{font-size:10px;color:var(--dq-muted)}.dq-result-card>a{padding:10px;border-left:1px solid var(--dq-line);text-decoration:none;color:var(--dq-accent)}.dq-message-cards{display:flex;gap:8px;flex-wrap:wrap}.dq-chat-fallback{max-width:100%;max-height:120px;object-fit:contain}\nhtml:has(.dq-studio) [data-chat-flow]{font-size:13px;--dsh-content-font-size:13px}html:has(.dq-studio) [data-conversation-content] [data-side]{display:none}html:has(.dq-studio) [data-composer-seat]>*{width:100%;padding-bottom:10px}\n@media(hover:hover){.dq-studio button:not(:disabled):hover,.dq-result-card button:hover{background:var(--dq-tint)}.dq-film-download:hover{color:var(--dq-ink)!important}}\n@media(max-width:1200px){.dq-service{font-size:0}.dq-service i{width:6px;height:6px}.dq-mast{padding:0 16px}.dq-mast h1 span{display:none}.dq-compare-modes button{padding:5px 8px}.dq-canvas-top{padding:10px 12px}.dq-stage{margin:0 12px}.dq-film-label{display:none}.dq-canvas-status>span:nth-child(2){display:none}}\n@media(max-width:850px){html:has(.dq-studio) [data-conversation-content]{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(360px,58%) minmax(200px,42%)}html:has(.dq-studio) [data-conversation-content]>[data-slot="conversation.hero.frame"]{grid-column:1;grid-row:2;border-left:0;border-top:1px solid var(--dq-line);padding-top:0}html:has(.dq-studio) [data-slot="conversation.header"]{display:none!important}.dq-mast{height:44px;min-height:44px}.dq-mast h1{font-size:20px}.dq-canvas-top{min-height:44px;padding:6px 10px}.dq-compare-modes button{font-size:11px;padding:4px 7px}.dq-material-toggle{font-size:11px!important;padding:5px!important}.dq-stage{margin:0 10px;min-height:100px}.dq-canvas-shell{bottom:68px}.dq-canvas{inset:6px 8px 32px;gap:10px}.dq-camera{font-size:10px}.dq-camera button{padding:2px 6px;min-height:24px}.dq-filmstrip{bottom:7px;padding:4px 6px;gap:6px}.dq-film-scroll>button{width:36px;height:36px}.dq-film-download{font-size:10px;padding-left:6px}.dq-canvas-status{min-height:22px;padding:0 12px;font-size:9px}.dq-bottom{padding:2px 10px 7px}.dq-quick{gap:5px}.dq-quick button{font-size:11px;padding:5px 7px}.dq-welcome{bottom:70px}.dq-welcome h2{font-size:22px}.dq-welcome .dq-landscape{height:45px}.dq-dialog{padding:18px}.dq-presets{grid-template-columns:repeat(2,minmax(0,1fr))}.dq-presets img{height:130px}.dq-materials{max-height:calc(100% - 16px);top:8px;right:8px}}\n@media(pointer:coarse){.dq-studio input,.dq-studio textarea{font-size:16px}.dq-material-actions button{min-height:32px}}\n@media(prefers-reduced-motion:reduce){.dq-studio *{scroll-behavior:auto}}\n\nhtml:has(.dq-studio) [data-slot="conversation.header"] [data-slot="conversation.session.header"]>div:first-child{min-height:24px;height:24px}html:has(.dq-studio) [data-slot="conversation.header"] div:has(>[data-conversation-tabs]){margin-top:0;min-height:22px;height:22px;padding-left:0}.dq-nav-toggle{font-size:14px!important;color:var(--dq-muted)!important;padding:4px!important}\n';

// painting-workbench/comparison.jsx
var import_react = __toESM(require("react"), 1);

// painting-workbench/compare-math.js
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function fitImage(width, height, ratio) {
  const w = Math.min(Math.max(1, width), Math.max(1, height) * ratio);
  return { width: w, height: w / ratio };
}
function zoomCamera(camera, zoom, anchor) {
  const scale = clamp(zoom, 1, 8);
  const ratio = scale / camera.scale;
  return { scale, x: anchor.x - (anchor.x - camera.x) * ratio, y: anchor.y - (anchor.y - camera.y) * ratio };
}
function boundCamera(camera) {
  const edge = (camera.scale - 1) / 2;
  if (edge === 0) return { scale: 1, x: 0, y: 0 };
  return { scale: camera.scale, x: clamp(camera.x, -edge, edge), y: clamp(camera.y, -edge, edge) };
}

// painting-workbench/comparison.jsx
function Comparison({ original, result, mode, t, imageUrl: imageUrl2, originalOnly, onOpen }) {
  const host = (0, import_react.useRef)(null), drag = (0, import_react.useRef)(null), wipeDrag = (0, import_react.useRef)(null), cameraRef = (0, import_react.useRef)({ scale: 1, x: 0, y: 0 });
  const [camera, setCamera] = (0, import_react.useState)(cameraRef.current), [split, setSplit] = (0, import_react.useState)(50);
  const [size, setSize] = (0, import_react.useState)({ width: 1, height: 1 }), [natural, setNatural] = (0, import_react.useState)({});
  const update = (next) => {
    cameraRef.current = boundCamera(next);
    setCamera(cameraRef.current);
  };
  const base = result || original;
  const ratio = (base?.width || natural[base?.url]?.width || 1) / (base?.height || natural[base?.url]?.height || 1);
  const paired = !!original && !!result && !originalOnly;
  const side = mode === "side" && paired;
  const shown = originalOnly ? original : result || original;
  const fit = fitImage((size.width - (side ? 24 : 0)) / (side ? 2 : 1), size.height, ratio);
  const fitRef = (0, import_react.useRef)(fit);
  fitRef.current = fit;
  (0, import_react.useEffect)(() => {
    update({ scale: 1, x: 0, y: 0 });
    setSplit(50);
  }, [original?.url, result?.url]);
  (0, import_react.useEffect)(() => {
    const element = host.current;
    const observer = new ResizeObserver(([entry]) => setSize({ width: entry.contentRect.width, height: entry.contentRect.height }));
    observer.observe(element);
    const wheel = (e) => {
      if (!base) return;
      e.preventDefault();
      const pane = e.target.closest(".dq-pane") || element, rect = pane.getBoundingClientRect(), fitted = fitRef.current;
      update(zoomCamera(
        cameraRef.current,
        cameraRef.current.scale * Math.exp(-clamp(e.deltaY, -120, 120) * 3e-3),
        { x: (e.clientX - rect.left - rect.width / 2) / fitted.width, y: (e.clientY - rect.top - rect.height / 2) / fitted.height }
      ));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => {
      observer.disconnect();
      element.removeEventListener("wheel", wheel);
    };
  }, [!!base]);
  const start = (e) => {
    if (e.button !== 0 || e.target.closest("button,input,[role=slider]")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, camera: cameraRef.current };
  };
  const move = (e) => {
    const state = drag.current;
    if (!state || state.id !== e.pointerId) return;
    update({ ...state.camera, x: state.camera.x + (e.clientX - state.x) / fit.width, y: state.camera.y + (e.clientY - state.y) / fit.height });
  };
  const end = () => {
    drag.current = null;
  };
  const image = (asset, label) => asset && /* @__PURE__ */ import_react.default.createElement("img", { draggable: "false", src: imageUrl2(asset), alt: label, onLoad: (e) => {
    const img = e.currentTarget;
    setNatural((old) => old[asset.url] ? old : { ...old, [asset.url]: { width: img.naturalWidth, height: img.naturalHeight } });
  }, style: { width: fit.width, height: fit.height, transform: `translate(calc(-50% + ${camera.x * fit.width}px),calc(-50% + ${camera.y * fit.height}px)) scale(${camera.scale})` } });
  return /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-canvas-shell" }, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-canvas " + (side ? "dq-side" : ""), ref: host, onPointerDown: start, onPointerMove: move, onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end, onDoubleClick: () => update({ scale: 1, x: 0, y: 0 }) }, side ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-pane" }, image(original, t("input")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-canvas-label" }, t("input"))), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-pane" }, image(result, t("current")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-canvas-label" }, t("current")))) : /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-pane" }, paired && mode === "wipe" ? /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, image(result, t("current")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-wipe-original", style: { clipPath: `inset(0 ${100 - split}% 0 0)` } }, image(original, t("input"))), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-canvas-label" }, t("input")), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-canvas-label dq-label-right" }, t("current")), /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-wipe-line", style: { left: split + "%" } }, /* @__PURE__ */ import_react.default.createElement("span", { "aria-hidden": "true" }, "\u2039 \u203A")), /* @__PURE__ */ import_react.default.createElement(
    "div",
    {
      className: "dq-wipe-control",
      role: "slider",
      tabIndex: 0,
      "aria-label": t("wipePosition"),
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": Math.round(split),
      style: { left: `calc(${split}% - 16px)` },
      onPointerDown: (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        e.preventDefault();
        wipeDrag.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e) => {
        if (wipeDrag.current === e.pointerId) {
          const rect = e.currentTarget.parentElement.getBoundingClientRect();
          setSplit(clamp((e.clientX - rect.left) / rect.width * 100, 0, 100));
        }
      },
      onPointerUp: () => {
        wipeDrag.current = null;
      },
      onPointerCancel: () => {
        wipeDrag.current = null;
      },
      onLostPointerCapture: () => {
        wipeDrag.current = null;
      },
      onKeyDown: (e) => {
        if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
          e.preventDefault();
          setSplit((value) => e.key === "Home" ? 0 : e.key === "End" ? 100 : clamp(value + (e.key === "ArrowLeft" ? -2 : 2), 0, 100));
        }
      }
    }
  )) : /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, image(shown, originalOnly || !result ? t("input") : t("current")), shown && /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-canvas-label" }, originalOnly || !result ? t("input") : t("current"))))), base && /* @__PURE__ */ import_react.default.createElement("div", { className: "dq-camera", role: "group", "aria-label": t("zoomTools") }, /* @__PURE__ */ import_react.default.createElement("button", { title: t("zoomOut"), "aria-label": t("zoomOut"), disabled: camera.scale <= 1, onClick: () => update(zoomCamera(cameraRef.current, camera.scale / 1.25, { x: 0, y: 0 })) }, "\u2212"), /* @__PURE__ */ import_react.default.createElement("button", { className: "dq-camera-value", title: t("fit"), onClick: () => update({ scale: 1, x: 0, y: 0 }) }, Math.round(camera.scale * 100), "%"), /* @__PURE__ */ import_react.default.createElement("button", { title: t("zoomIn"), "aria-label": t("zoomIn"), disabled: camera.scale >= 8, onClick: () => update(zoomCamera(cameraRef.current, camera.scale * 1.25, { x: 0, y: 0 })) }, "\uFF0B"), /* @__PURE__ */ import_react.default.createElement("span", { className: "dq-camera-divider" }), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => update({ scale: 1, x: 0, y: 0 }) }, t("fit")), /* @__PURE__ */ import_react.default.createElement("button", { onClick: () => onOpen(shown || base) }, t("zoom"))));
}

// painting-workbench/result-card.jsx
var import_react2 = __toESM(require("react"), 1);
var PREFIX = "/api/painting-workbench";
function resultId(src) {
  try {
    const url = new URL(src, document.baseURI);
    if (url.origin !== location.origin) return null;
    return /^\/api\/painting-workbench\/files\/([a-f0-9]{32})(?:-sr|-ct)?\.png$/.exec(url.pathname)?.[1] || null;
  } catch {
    return null;
  }
}
function ResultCard({ sessionId, matched, src, alt, t, images, renderFactorySlot, loadImage, align, compact, thumbnail }) {
  const image = images?.[0], name = image?.attachment?.name || "";
  const id = matched || /^painting-([a-f0-9]{32})-preview\./.exec(name)?.[1];
  const [result, setResult] = (0, import_react2.useState)(null), [busy, setBusy] = (0, import_react2.useState)(false), [error, setError] = (0, import_react2.useState)(""), [active, setActive] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    let live = true;
    setResult(null);
    if (id && sessionId) fetch(PREFIX + "/studio?session=" + encodeURIComponent(sessionId)).then((r) => {
      if (!r.ok) throw Error();
      return r.json();
    }).then((data) => {
      const index = data.results.findIndex((item) => item.id === id);
      if (live) setResult(index < 0 ? null : { ...data.results[index], version: data.results.length - index });
    }).catch(() => {
    });
    return () => {
      live = false;
    };
  }, [sessionId, id]);
  if (!result) return images ? renderFactorySlot("conversation.images.content", { images, loadImage, align, compact: true, thumbnail: true }) : /* @__PURE__ */ import_react2.default.createElement("img", { className: "dq-chat-fallback", src, alt });
  const url = PREFIX + result.url;
  async function select() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(PREFIX + "/studio?session=" + encodeURIComponent(sessionId), { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ selected: id }) });
      if (!response.ok) throw Error(t("loadError"));
      setActive(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ import_react2.default.createElement("span", { className: "dq-result-card" }, /* @__PURE__ */ import_react2.default.createElement("button", { className: "dq-result-card-main", disabled: busy, onClick: select, title: t("showOnCanvas") }, /* @__PURE__ */ import_react2.default.createElement("img", { src: url, alt: "", loading: "lazy" }), /* @__PURE__ */ import_react2.default.createElement("span", null, /* @__PURE__ */ import_react2.default.createElement("strong", null, t("edition"), " ", String(result.version).padStart(2, "0")), /* @__PURE__ */ import_react2.default.createElement("small", null, result.width && result.height ? `${result.width} \xD7 ${result.height} \xB7 ` : "", busy ? t("busy") : active ? t("shownOnCanvas") : t("showOnCanvas"))), /* @__PURE__ */ import_react2.default.createElement("span", { "aria-hidden": "true" }, "\u2197")), /* @__PURE__ */ import_react2.default.createElement("a", { href: url, download: true, title: t("download"), "aria-label": t("download") }, "\u2193"), error && /* @__PURE__ */ import_react2.default.createElement("small", { role: "alert" }, error));
}
function MessageResultCards(props) {
  const { images, ...rest } = props;
  return /* @__PURE__ */ import_react2.default.createElement("div", { className: "dq-message-cards" }, images.map((image, i) => /^painting-([a-f0-9]{32})-preview\./.test(image.attachment?.name || "") ? /* @__PURE__ */ import_react2.default.createElement(ResultCard, { key: image.attachment.attachmentId, ...rest, images: [image] }) : props.renderFactorySlot("conversation.images.content", { images: [image], loadImage: props.loadImage, align: props.align, compact: props.compact, thumbnail: props.thumbnail })));
}

// painting-workbench/studio-client.jsx
var PREFIX2 = "/api/painting-workbench";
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
  inputNote: "\u4E5F\u53EF\u4EE5\u76F4\u63A5\u5728\u53F3\u4FA7\u5BF9\u8BDD\u4E2D\u8C03\u7528\u5386\u53F2\u8D44\u4EA7",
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
  emptyHint: "\u5728\u53F3\u4FA7\u8BF4\u8BF4\u4F60\u7684\u60F3\u6CD5\uFF0C\u6210\u54C1\u4F1A\u5728\u8FD9\u91CC\u94FA\u5F00",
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
  session: "\u5148\u9009\u62E9\u6216\u65B0\u5EFA\u5BF9\u8BDD\uFF0C\u5373\u53EF\u653E\u5165\u753B\u4F5C",
  wipe: "\u5377\u5E18\u5BF9\u6BD4",
  side: "\u5E76\u6392\u5BF9\u6BD4",
  single: "\u4EC5\u770B\u6210\u56FE",
  wipePosition: "\u539F\u56FE\u663E\u793A\u6BD4\u4F8B",
  zoomTools: "\u7F29\u653E\u4E0E\u5E73\u79FB",
  zoomIn: "\u653E\u5927",
  zoomOut: "\u7F29\u5C0F",
  fit: "\u9002\u5E94\u753B\u5E03",
  compareHint: "\u6EDA\u8F6E\u7F29\u653E \xB7 \u62D6\u52A8\u753B\u9762 \xB7 \u53CC\u51FB\u590D\u4F4D",
  showOnCanvas: "\u5728\u753B\u5E03\u4E2D\u67E5\u770B",
  shownOnCanvas: "\u5DF2\u5207\u6362\u81F3\u753B\u5E03",
  materials: "\u56FE\u50CF\u7D20\u6750",
  hideMaterials: "\u6536\u8D77\u7D20\u6750",
  showMaterials: "\u539F\u4F5C\u4E0E\u53C2\u8003",
  versions: "\u7248\u672C",
  originalVersion: "\u539F\u56FE",
  noResult: "\u7B49\u5F85\u7B2C\u4E00\u7248\u4F5C\u54C1",
  chat: "\u521B\u4F5C\u5BF9\u8BDD",
  navigation: "\u4EFB\u52A1\u4E0E\u5DE5\u4F5C\u533A",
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
  inputNote: "You can also work with past assets in the conversation",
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
  emptyHint: "Describe your idea in chat. Your results will unfold here.",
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
  wipe: "Wipe",
  side: "Side by side",
  single: "Result only",
  wipePosition: "Original image reveal",
  zoomTools: "Zoom and pan",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  fit: "Fit",
  compareHint: "Scroll to zoom \xB7 Drag to pan \xB7 Double-click to reset",
  showOnCanvas: "View on canvas",
  shownOnCanvas: "Shown on canvas",
  materials: "Image materials",
  hideMaterials: "Hide materials",
  showMaterials: "Original and reference",
  versions: "Versions",
  originalVersion: "Original",
  noResult: "Waiting for the first version",
  chat: "Creative dialogue",
  navigation: "Tasks and workspaces",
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
  const response = await fetch(PREFIX2 + path, options);
  const data = await response.json();
  if (!response.ok) throw Error(data.error || "HTTP " + response.status);
  return data;
}
var imageUrl = (asset) => asset?.url ? PREFIX2 + asset.url : void 0;
var displayName = (asset, t) => asset?.result_id ? { sr: t("sr"), restore: t("sr"), pipeline: t("current"), transfer: t("transfer"), repair_spots: t("spots"), repair_downsample_sr: t("spots"), repair_then_sr: t("spots") + " \xB7 " + t("sr") }[asset.name] || t("current") : asset?.name;
var dimensions = (asset) => asset?.width && asset?.height ? `${asset.width} \xD7 ${asset.height}` : "";
function Landscape() {
  return /* @__PURE__ */ import_react3.default.createElement("svg", { className: "dq-landscape", viewBox: "0 0 360 130", fill: "none", "aria-hidden": "true" }, /* @__PURE__ */ import_react3.default.createElement("path", { d: "M5 119 64 82 98 93 149 31 189 77 213 63 265 110 305 89 355 119" }), /* @__PURE__ */ import_react3.default.createElement("path", { d: "m96 119 54-70 9 33 20 12 23 25M17 125h325M61 80l13 19 15 3M224 71l-3 33 26 15" }), /* @__PURE__ */ import_react3.default.createElement("circle", { cx: "272", cy: "26", r: "12" }));
}
function Studio(props) {
  const { sessionId, inputActions, toggleNavigation, t } = props;
  const [board, setBoard] = (0, import_react3.useState)(null), [error, setError] = (0, import_react3.useState)(""), [busy, setBusy] = (0, import_react3.useState)("");
  const [online, setOnline] = (0, import_react3.useState)(null), [presets, setPresets] = (0, import_react3.useState)([]), [showPresets, setShowPresets] = (0, import_react3.useState)(false);
  const [showAssets, setShowAssets] = (0, import_react3.useState)(false), [view, setView] = (0, import_react3.useState)(null);
  const [compareMode, setCompareMode] = (0, import_react3.useState)("wipe"), [originalOnly, setOriginalOnly] = (0, import_react3.useState)(false), [showMaterials, setShowMaterials] = (0, import_react3.useState)(false);
  const [useWorkspaceOriginal, setUseWorkspaceOriginal] = (0, import_react3.useState)(false);
  const [theme, setTheme] = (0, import_react3.useState)(() => {
    const saved = localStorage.getItem("danqing.theme");
    return ["light", "dark"].includes(saved) ? saved : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const inputRef = (0, import_react3.useRef)(null), referenceRef = (0, import_react3.useRef)(null), dialogRef = (0, import_react3.useRef)(null), presetRef = (0, import_react3.useRef)(null), assetRef = (0, import_react3.useRef)(null);
  const materialRef = (0, import_react3.useRef)(null), materialToggleRef = (0, import_react3.useRef)(null);
  const scope = (0, import_react3.useRef)(sessionId), mutation = (0, import_react3.useRef)(0);
  scope.current = sessionId;
  const currentBoard = board?.sessionId === sessionId ? board : null;
  const results = currentBoard?.results || [];
  const selected = results.find((item) => item.id === currentBoard?.selected) || results[0];
  const comparisonOriginal = (useWorkspaceOriginal ? currentBoard?.input : selected?.original) || currentBoard?.input;
  const ordered = [...results].reverse();
  (0, import_react3.useEffect)(() => {
    setOriginalOnly(false);
    setUseWorkspaceOriginal(false);
  }, [currentBoard?.selected, currentBoard?.selectedRevision, results[0]?.id]);
  const endpoint = "/studio?session=" + encodeURIComponent(sessionId || "");
  const alive = (target) => scope.current === target;
  (0, import_react3.useEffect)(() => {
    document.title = "\u4E39\u9752 \xB7 DanQing";
  }, []);
  (0, import_react3.useEffect)(() => {
    document.documentElement.dataset.danqingTheme = theme;
    localStorage.setItem("danqing.theme", theme);
  }, [theme]);
  (0, import_react3.useEffect)(() => {
    const target = sessionId, controller = new AbortController();
    let stopped = false, timer;
    setOriginalOnly(false);
    setUseWorkspaceOriginal(false);
    setShowMaterials(false);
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
  (0, import_react3.useEffect)(() => {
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
  (0, import_react3.useEffect)(() => {
    if (view) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [view]);
  (0, import_react3.useEffect)(() => {
    if (showPresets) presetRef.current?.showModal();
    else presetRef.current?.close();
  }, [showPresets]);
  (0, import_react3.useEffect)(() => {
    if (showAssets) assetRef.current?.showModal();
    else assetRef.current?.close();
  }, [showAssets]);
  (0, import_react3.useEffect)(() => {
    if (!showMaterials) return;
    const close = (event) => {
      if (event.type === "keydown" && event.key !== "Escape") return;
      if (event.type === "pointerdown" && (materialRef.current?.contains(event.target) || materialToggleRef.current?.contains(event.target))) return;
      const restore = materialRef.current?.contains(document.activeElement);
      setShowMaterials(false);
      if (restore) materialToggleRef.current?.focus();
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [showMaterials]);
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
        if (patch.slot === "input") {
          setUseWorkspaceOriginal(true);
          setOriginalOnly(true);
        }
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
      if (alive(target) && mutation.current === version) {
        setBoard(data);
        if (slot === "input") {
          setUseWorkspaceOriginal(true);
          setOriginalOnly(true);
        }
      }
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
  return /* @__PURE__ */ import_react3.default.createElement("section", { className: "dq-studio", "aria-label": t("title") }, /* @__PURE__ */ import_react3.default.createElement("header", { className: "dq-mast" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-identity" }, /* @__PURE__ */ import_react3.default.createElement("button", { className: "dq-nav-toggle", onClick: toggleNavigation, title: t("navigation"), "aria-label": t("navigation") }, "\u2630"), /* @__PURE__ */ import_react3.default.createElement("span", { className: "dq-seal", "aria-hidden": "true" }, "\u4E39"), /* @__PURE__ */ import_react3.default.createElement("h1", null, t("brand"), /* @__PURE__ */ import_react3.default.createElement("span", null, " / ", t("title")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-tools" }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dq-service " + (online ? "is-online" : ""), title: online ? t("online") : t("offline") }, /* @__PURE__ */ import_react3.default.createElement("i", null), online === null ? t("connecting") : online ? t("online") : t("offline")), online === false && /* @__PURE__ */ import_react3.default.createElement("button", { onClick: connect }, t("retry")), /* @__PURE__ */ import_react3.default.createElement("button", { "aria-label": theme === "light" ? t("dark") : t("light"), onClick: () => setTheme(theme === "light" ? "dark" : "light") }, theme === "light" ? t("dark") : t("light")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-workspace" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-canvas-top" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-compare-modes", role: "group", "aria-label": t("title") }, ["wipe", "side", "single"].map((value) => /* @__PURE__ */ import_react3.default.createElement("button", { key: value, "aria-pressed": compareMode === value && !originalOnly, onClick: () => {
    setCompareMode(value);
    setOriginalOnly(false);
  } }, t(value)))), /* @__PURE__ */ import_react3.default.createElement("button", { className: "dq-material-toggle", ref: materialToggleRef, "aria-expanded": showMaterials, onClick: () => setShowMaterials(!showMaterials) }, t("showMaterials"), " ", showMaterials ? "\u2212" : "\uFF0B")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-stage" }, /* @__PURE__ */ import_react3.default.createElement(Comparison, { original: comparisonOriginal, result: selected, mode: compareMode, originalOnly, t, imageUrl, onOpen: setView }), !selected && !currentBoard?.input && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-welcome", onDragOver: drag, onDrop: drop("input") }, /* @__PURE__ */ import_react3.default.createElement(Landscape, null), /* @__PURE__ */ import_react3.default.createElement("h2", null, t("inputEmpty")), /* @__PURE__ */ import_react3.default.createElement("p", null, t("subtitle")), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => inputRef.current?.click() }, t("upload"), " \uFF0B"), /* @__PURE__ */ import_react3.default.createElement("small", null, sessionId ? t("inputHint") : t("session"))), showMaterials && /* @__PURE__ */ import_react3.default.createElement("aside", { className: "dq-materials", ref: materialRef, "aria-label": t("materials") }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material-head" }, /* @__PURE__ */ import_react3.default.createElement("strong", null, t("materials")), /* @__PURE__ */ import_react3.default.createElement("button", { "aria-label": t("hideMaterials"), onClick: () => setShowMaterials(false) }, "\xD7")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material", onDragOver: drag, onDrop: drop("input") }, /* @__PURE__ */ import_react3.default.createElement("button", { className: "dq-material-image", disabled: !sessionId || !!busy, onClick: () => inputRef.current?.click(), "aria-label": t("input") }, currentBoard?.input ? /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(currentBoard.input), alt: "" }) : "\uFF0B"), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, t("input")), /* @__PURE__ */ import_react3.default.createElement("p", null, currentBoard?.input?.name || t("inputHint")), /* @__PURE__ */ import_react3.default.createElement("small", null, dimensions(currentBoard?.input)), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material-actions" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => inputRef.current?.click() }, currentBoard?.input ? t("replace") : t("upload")), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => setShowAssets(true) }, t("assets")), currentBoard?.input && /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "input", clear: true }) }, t("clear"))))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material", onDragOver: drag, onDrop: drop("reference") }, /* @__PURE__ */ import_react3.default.createElement("button", { className: "dq-material-image", disabled: !sessionId || !!busy, onClick: () => referenceRef.current?.click(), "aria-label": t("reference") }, currentBoard?.reference ? /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(currentBoard.reference), alt: "" }) : "\uFF0B"), /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("strong", null, t("reference")), /* @__PURE__ */ import_react3.default.createElement("p", null, currentBoard?.reference?.name || t("referenceEmpty")), /* @__PURE__ */ import_react3.default.createElement("small", null, mode === "sr" ? t("referenceHint") : t("referenceTransfer")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material-actions" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !sessionId || !!busy, onClick: () => referenceRef.current?.click() }, t("replace")), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !sessionId || !!busy, onClick: pickPresets }, t("choosePreset")), currentBoard?.reference && /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "reference", clear: true }) }, t("clear"))))), selected && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-material-actions" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "input", result_id: selected.id }) }, t("inputUse")), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !!busy, onClick: () => mutate({ slot: "reference", result_id: selected.id }) }, t("referenceUse")))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-filmstrip", "aria-label": t("history") }, /* @__PURE__ */ import_react3.default.createElement("span", { className: "dq-film-label" }, t("versions")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-film-scroll" }, comparisonOriginal && /* @__PURE__ */ import_react3.default.createElement("button", { "aria-pressed": originalOnly, onClick: () => setOriginalOnly(true), title: t("originalVersion") }, /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(comparisonOriginal), alt: "" }), /* @__PURE__ */ import_react3.default.createElement("span", null, t("originalVersion"))), ordered.map((item, i) => /* @__PURE__ */ import_react3.default.createElement("button", { key: item.id, "aria-pressed": !originalOnly && selected?.id === item.id, "aria-label": t("edition") + " " + (i + 1), title: t("edition") + " " + (i + 1), onClick: () => {
    setOriginalOnly(false);
    mutate({ selected: item.id });
  }, disabled: !!busy }, /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(item), alt: "" }), /* @__PURE__ */ import_react3.default.createElement("span", null, String(i + 1).padStart(2, "0")))), !results.length && /* @__PURE__ */ import_react3.default.createElement("small", null, t("noResult"))), selected && /* @__PURE__ */ import_react3.default.createElement("a", { className: "dq-film-download", href: imageUrl(originalOnly ? comparisonOriginal : selected), download: true, title: t("download") }, t("download"), " \u2193"))), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-canvas-status" }, /* @__PURE__ */ import_react3.default.createElement("span", null, dimensions(originalOnly ? comparisonOriginal : selected || currentBoard?.input)), /* @__PURE__ */ import_react3.default.createElement("span", null, t("compareHint")), /* @__PURE__ */ import_react3.default.createElement("span", null, selected && !originalOnly ? t("edition") + " " + (results.length - results.findIndex((item) => item.id === selected.id)) : t("originalVersion"))), /* @__PURE__ */ import_react3.default.createElement("footer", { className: "dq-bottom" }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-quick" }, /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !inputActions || !!busy, onClick: () => prompt("qualityPrompt") }, t("quality"), " \u2197"), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !inputActions || !!busy, onClick: () => prompt("spotsPrompt") }, t("spots"), " \u2197"), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !inputActions || !!busy, onClick: () => {
    setShowMaterials(true);
    prompt("colorsPrompt");
  } }, t("colors"), " \u2197"), /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !inputActions || !sessionId || !!busy, "aria-busy": busy === "enhance", title: t("enhanceHint"), onClick: enhance }, busy === "enhance" ? t("enhancing") : t("enhance"), " \u2197"))), (busy || currentBoard?.pending?.length > 0) && /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-progress", role: "status" }, busy ? busy === "enhance" ? t("enhancing") : busy === "input" || busy === "reference" ? t("uploading") : t("busy") : currentBoard.pending.map((job) => job.status === "error" ? t("failed") : t("pending")).join(" \xB7 ")), error && /* @__PURE__ */ import_react3.default.createElement("p", { className: "dq-error", role: "alert" }, error)), /* @__PURE__ */ import_react3.default.createElement("input", { ref: inputRef, className: "dq-file", type: "file", accept: "image/*", "aria-label": t("input"), onChange: (e) => {
    upload("input", e.target.files?.[0]);
    e.target.value = "";
  } }), /* @__PURE__ */ import_react3.default.createElement("input", { ref: referenceRef, className: "dq-file", type: "file", accept: "image/*", "aria-label": t("reference"), onChange: (e) => {
    upload("reference", e.target.files?.[0]);
    e.target.value = "";
  } }), /* @__PURE__ */ import_react3.default.createElement("dialog", { ref: presetRef, className: "dq-dialog dq-preset-dialog", onCancel: () => setShowPresets(false), onClick: backdrop(setShowPresets) }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("p", { className: "dq-kicker" }, "PALETTE COLLECTION"), /* @__PURE__ */ import_react3.default.createElement("h2", null, t("presetTitle")), /* @__PURE__ */ import_react3.default.createElement("p", null, t("presetHint"))), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setShowPresets(false) }, t("close"), " \xD7")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-presets" }, presets.map((preset) => /* @__PURE__ */ import_react3.default.createElement("button", { disabled: !!busy, key: preset.id, "aria-pressed": currentBoard?.reference?.preset_id === preset.id, onClick: async () => {
    await mutate({ slot: "reference", preset_id: preset.id });
    setShowPresets(false);
  } }, /* @__PURE__ */ import_react3.default.createElement("img", { src: PREFIX2 + preset.thumbnail_url, alt: "" }), /* @__PURE__ */ import_react3.default.createElement("span", null, preset.title || preset.name || preset.id), /* @__PURE__ */ import_react3.default.createElement("small", null, preset.artist || preset.author || ""))))), /* @__PURE__ */ import_react3.default.createElement("dialog", { ref: assetRef, className: "dq-dialog", onCancel: () => setShowAssets(false), onClick: backdrop(setShowAssets) }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react3.default.createElement("div", null, /* @__PURE__ */ import_react3.default.createElement("h2", null, t("assets")), /* @__PURE__ */ import_react3.default.createElement("p", null, t("assetHint"))), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setShowAssets(false) }, t("close"), " \xD7")), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-presets" }, currentBoard?.assets?.map((asset) => /* @__PURE__ */ import_react3.default.createElement("button", { key: asset.image_id, disabled: !!busy, onClick: async () => {
    await mutate({ slot: "input", image_id: asset.image_id });
    setShowAssets(false);
  } }, /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(asset), alt: "" }), /* @__PURE__ */ import_react3.default.createElement("span", null, asset.name))), !currentBoard?.assets?.length && /* @__PURE__ */ import_react3.default.createElement("p", null, t("inputHint")))), /* @__PURE__ */ import_react3.default.createElement("dialog", { ref: dialogRef, className: "dq-dialog dq-lightbox", onCancel: () => setView(null), onClick: (e) => {
    if (e.target === e.currentTarget) setView(null);
  } }, /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-modal-head" }, /* @__PURE__ */ import_react3.default.createElement("span", null, displayName(view, t) || t("current"), " \xB7 ", dimensions(view)), /* @__PURE__ */ import_react3.default.createElement("button", { onClick: () => setView(null) }, t("close"), " \xD7")), view && /* @__PURE__ */ import_react3.default.createElement("img", { src: imageUrl(view), alt: displayName(view, t) || t("current") }), /* @__PURE__ */ import_react3.default.createElement("div", { className: "dq-lightbox-nav" }, view?.id && results.length > 1 && /* @__PURE__ */ import_react3.default.createElement(import_react3.default.Fragment, null, ["previous", "next"].map((direction, i) => /* @__PURE__ */ import_react3.default.createElement("button", { key: direction, onClick: () => {
    const n = results.findIndex((x) => x.id === view.id);
    setView(results[(n + (i ? 1 : -1) + results.length) % results.length]);
  } }, t(direction)))))));
}
var inject = ["slots", "locale", "layout"];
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
  ctx.slots.inject("conversation.chat.markdown.image", () => ctx.slots.register({ name: "conversation.chat.markdown.image", locale: "danqing", select: ({ src }) => resultId(src) }, ResultCard));
  ctx.slots.inject("conversation.chat.message.images", () => ctx.slots.register({ name: "conversation.chat.message.images", priority: 200, locale: "danqing" }, MessageResultCards));
  const registration = { name: "conversation.workspace", priority: 200, locale: "danqing", inject: () => ({ toggleNavigation: () => ctx.layout.toggleSidebar() }) };
  ctx.slots.inject("conversation.workspace", () => ctx.slots.register(registration, Studio));
  const Mark = () => /* @__PURE__ */ import_react3.default.createElement("span", { className: "dq-sidebar-seal", "aria-hidden": "true", style: { fontFamily: "serif", color: "var(--dq-accent,#9f4436)", fontSize: 17, border: "1px solid currentColor", padding: "2px 4px", transform: "rotate(-3deg)" } }, "\u4E39");
  const Name = () => /* @__PURE__ */ import_react3.default.createElement("span", { style: { fontFamily: "Songti SC, Noto Serif SC, serif", fontSize: 22, letterSpacing: 5, fontWeight: 500 } }, t("brand"));
  ctx.slots.inject("sidebar.brand.mark", () => ctx.slots.register({ name: "sidebar.brand.mark", priority: 200 }, Mark));
  ctx.slots.inject("sidebar.brand.name", () => ctx.slots.register({ name: "sidebar.brand.name", priority: 200 }, Name));
}

return module.exports;
}})
