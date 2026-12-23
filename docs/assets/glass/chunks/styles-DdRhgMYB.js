// src/core/tone.ts
var e = .5, t = "lg-boost", n = "lg-boost-pacer", r = "lg-boost-mark", i = "lg-pad", a = "lg-pad-scroller", o = "lg-tripwire", s = "lg-fresh", c = `
[data-lg-canvas]{position:absolute;display:block;z-index:-1;pointer-events:none;margin:0;padding:0;border:0;max-width:none;max-height:none;background:none}
[data-lg-surface]{isolation:isolate}
[data-lg-fallback]>[data-lg-canvas]{display:none}
.${t}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none}
.${n}{position:absolute;top:0;left:0;width:8px;height:8px;overflow:scroll;scrollbar-width:none;pointer-events:none}
.${n}::-webkit-scrollbar{display:none}
.${n}>*{visibility:hidden}
.${r}{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;background:color-mix(in srgb,currentColor 1%,transparent);animation:lg-rate 1s linear infinite}
@keyframes lg-rate{to{transform:translateX(1px)}}
.${s}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none;animation:lg-scroll-fresh linear both;animation-timeline:scroll(root)}
@keyframes lg-scroll-fresh{from,to{outline-color:transparent}}
.${o}{position:absolute;left:0;width:1px;pointer-events:none;opacity:0;contain:strict}
.${i}{position:absolute;inset:0;z-index:1;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.${a}{position:absolute;top:0;left:0;transform-origin:0 0;overflow:scroll;overscroll-behavior:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.${a}::-webkit-scrollbar{display:none}
.${a}>*{visibility:hidden}
@layer liquid-glass{
[data-lg-labels],[data-lg-labels] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}
[data-lg-labels] svg,[data-lg-labels] svg *{fill:transparent!important;stroke:transparent!important}
[data-lg-labels] :is(img,picture,video){opacity:0!important}
:where([data-lg-fallback]){background-color:var(--lg-fallback-light,rgb(250 250 252 / .78))}
:where([data-lg-fallback][data-lg-appearance=dark]){background-color:var(--lg-fallback-dark,rgb(44 44 46 / .78))}
:where([data-lg-button]){-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-button-gap,4px);box-sizing:border-box;min-height:var(--lg-button-height,28px);padding:0 var(--lg-button-padding,10px);margin:0;border:0;border-radius:var(--lg-button-radius,999px);background:none;color:inherit;font:inherit;line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
:where([data-lg-button-face]){display:inline-flex;align-items:inherit;justify-content:inherit;gap:inherit;min-width:0}
:where([data-lg-button]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
@keyframes lg-enter{from{opacity:0;transform:translateY(-12px) scale(.93)}}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-scene] [data-lg-enter]:not([data-lg-entered],[data-lg-fallback])){opacity:.001}
 :where([data-lg-enter]:is([data-lg-entered],[data-lg-fallback])){animation:lg-enter 360ms cubic-bezier(.2,.8,.2,1)}
}
:where([data-lg-field],[data-lg-notice]){display:flex;align-items:center;gap:8px;box-sizing:border-box;min-width:0;min-height:46px;padding:5px 6px 5px 16px;border-radius:999px}
:where([data-lg-field]>svg){opacity:.7;flex:none}
:where([data-lg-expand]){padding-left:5px}
:where([data-lg-expand=false]){pointer-events:none}
:where([data-lg-expand=false])>button{pointer-events:auto}
:where([data-lg-expand=false])>input{opacity:0}
:where([data-lg-expand=false][data-lg-fallback]){clip-path:circle(23px at 23px 50%)}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-expand=true])>input{transition:opacity 140ms ease-out 90ms}
 :where([data-lg-expand=true]:has(input:focus-visible)){animation:lg-search-focus 240ms}
}
@keyframes lg-search-focus{from,70%{outline-color:transparent}}
:where([data-lg-field]>input){appearance:none;min-width:0;flex:1;background:transparent;border:0;padding:0;outline:none;color:inherit;font:inherit;font-size:16px;line-height:1.4}
:where([data-lg-field]>input)::placeholder{color:currentColor;opacity:.65}
:where([data-lg-field]>input)::-webkit-search-cancel-button{appearance:none}
:where([data-lg-field]:has(input:focus-visible),[data-lg-field]>button:focus-visible,[data-lg-notice]>button:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-field],[data-lg-notice])>button{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:36px;min-height:36px;border:none;border-radius:999px;padding:0 6px;color:inherit;font:inherit;font-weight:600;background:none;cursor:pointer;touch-action:manipulation}
:where([data-lg-field])>button[data-lg-send]{background:var(--lg-send,#007aff);color:white}
:where([data-lg-field],[data-lg-notice])>button:disabled{opacity:.45;cursor:default}
:where([data-lg-field],[data-lg-notice])>button:active:not(:disabled){opacity:.7}
:where([data-lg-notice]){border-radius:22px;font-size:14px}
:where([data-lg-notice])>output{flex:1;overflow-wrap:anywhere}
:where([data-lg-button]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-segmented]){--_lg-selection:var(--lg-segment-selected-color,#0091ff);display:inline-flex;align-items:stretch;box-sizing:border-box;padding:var(--lg-segmented-padding,3px);border-radius:var(--lg-segmented-radius,999px);-webkit-tap-highlight-color:transparent;touch-action:pan-y}
:where([data-lg-segment]){display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-segment-gap,6px);flex:1 1 0;min-width:0;min-height:var(--lg-segment-height,26px);box-sizing:border-box;padding:0 var(--lg-segment-padding,10px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline-offset:-3px}
:where([data-lg-segment]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-segmented]):active [data-lg-segment]:focus,[data-lg-segment]:focus:not(:focus-visible){outline:none}
@media(hover:hover) and (pointer:fine){
  :where([data-lg-fallback] [data-lg-segment]){transition:background-color 160ms ease-out}
  :where([data-lg-fallback] [data-lg-segment]:hover:not(:disabled,[data-selected])){background-color:rgb(0 0 0 / .05)}
  :where([data-lg-fallback][data-lg-appearance=dark] [data-lg-segment]:hover:not(:disabled,[data-selected])){background-color:rgb(255 255 255 / .08)}
}
:where([data-lg-switch]){
  appearance:none;position:relative;display:inline-block;flex:none;box-sizing:border-box;
  width:var(--lg-switch-width,54px);height:var(--lg-switch-height,24px);padding:0;margin:0;border:0;border-radius:999px;
  background:none;cursor:pointer;vertical-align:middle;
  -webkit-tap-highlight-color:transparent;touch-action:pan-y
}
:where([data-lg-switch]:has([data-lg-switch-thumb][data-lg-appearance=dark])){color-scheme:dark}
:where([data-lg-switch]:has([data-lg-switch-thumb][data-lg-appearance=light])){color-scheme:light}
:where([data-lg-switch-track]){
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:var(--lg-switch-off,light-dark(#e9e9ea,#59595e));
  --_lg-r:min(31.25%,calc(var(--lg-switch-height,24px) / 2))
}
:where([data-lg-switch][data-lg-on]>[data-lg-switch-track]){background:var(--lg-switch-on,light-dark(#34c759,#30d158))}
@media(prefers-reduced-motion:no-preference){
  :where([data-lg-switch-track]){transition:background-color .4s cubic-bezier(.24,.6,.34,1)}
}
:where([data-lg-switch]):disabled{opacity:var(--lg-disabled-opacity,.5);cursor:default}
:where([data-lg-switch]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-switch-thumb]){
  position:absolute;top:50%;transform:translateY(-50%);inset-inline-start:var(--lg-switch-inset,2px);
  width:var(--lg-switch-thumb-width,32px);height:calc(100% - 2 * var(--lg-switch-inset,2px));
  border-radius:999px;pointer-events:none
}
:where([data-lg-thumb-face]){position:absolute;inset:0;border-radius:inherit;background:#fff;box-shadow:var(--lg-thumb-shadow,0 1px 2px rgb(0 0 0 / .1),0 3px 12px rgb(0 0 0 / .1));pointer-events:none}
:where([data-lg-switch-thumb]>[data-lg-thumb-face]){background:none;box-shadow:var(--lg-thumb-shadow,0 1px 4px rgb(0 0 0 / .1))}
:where([data-lg-switch-thumb]>[data-lg-thumb-face])::before{
  content:"";position:absolute;inset:0;border-radius:inherit;background:var(--lg-switch-thumb,#fff);
  --_lg-r:31.25%
}
@supports (clip-path:shape(from 0 0,hline to 100%,vline to 100%,close)){
  :where([data-lg-switch-thumb]>[data-lg-thumb-face])::before{border-radius:0}
}
/* A circular end eases into a longer, continuous shoulder over 1.6 radii.
   Clip the paint only, leaving the raised lens, shadow and hit area intact. */
:where([data-lg-switch-track]),:where([data-lg-switch-thumb]>[data-lg-thumb-face])::before{
  --_lg-a:calc(.105 * var(--_lg-r));--_lg-b:calc(.293 * var(--_lg-r));
  --_lg-c:calc(.544 * var(--_lg-r));--_lg-d:calc(.75 * var(--_lg-r));--_lg-e:calc(1.6 * var(--_lg-r));
  clip-path:shape(from 0 50%,
    curve to var(--_lg-b) 14.65% with 0 36.74% / var(--_lg-a) 24%,
    curve to var(--_lg-e) 0 with var(--_lg-c) 2.1% / var(--_lg-d) 0,
    hline to calc(100% - var(--_lg-e)),
    curve to calc(100% - var(--_lg-b)) 14.65% with calc(100% - var(--_lg-d)) 0 / calc(100% - var(--_lg-c)) 2.1%,
    curve to 100% 50% with calc(100% - var(--_lg-a)) 24% / 100% 36.74%,
    curve to calc(100% - var(--_lg-b)) 85.35% with 100% 63.26% / calc(100% - var(--_lg-a)) 76%,
    curve to calc(100% - var(--_lg-e)) 100% with calc(100% - var(--_lg-c)) 97.9% / calc(100% - var(--_lg-d)) 100%,
    hline to var(--_lg-e),
    curve to var(--_lg-b) 85.35% with var(--_lg-d) 100% / var(--_lg-c) 97.9%,
    curve to 0 50% with var(--_lg-a) 76% / 0 63.26%, close)
}
:where([data-lg-slider]){
  --_lg-half:calc(var(--lg-slider-thumb-width,37px) / 2);
  --_lg-progress:var(--_lg-position,var(--lg-slider-fraction));
  --_lg-pull:0px;
  position:relative;display:block;box-sizing:border-box;min-width:80px;height:var(--lg-slider-height,44px);
  -webkit-tap-highlight-color:transparent;touch-action:pan-y;-webkit-user-select:none;user-select:none
}
:where([data-lg-slider]:has([data-lg-slider-thumb][data-lg-appearance=dark])){color-scheme:dark}
:where([data-lg-slider]:has([data-lg-slider-thumb][data-lg-appearance=light])){color-scheme:light}
:where([data-lg-slider][data-disabled]){opacity:var(--lg-disabled-opacity,.5)}
:where([data-lg-slider-track]){
  position:absolute;inset-inline:min(0px,var(--_lg-pull)) min(0px,calc(-1 * var(--_lg-pull)));top:0;bottom:0;
  height:calc(var(--lg-slider-track-height,6px) * var(--_lg-thickness,1));margin-block:auto;border-radius:999px;
  background:var(--lg-slider-track,light-dark(#00000019,#ffffff19));overflow:hidden;pointer-events:none
}
:where([data-lg-slider-fill]){
  /* Follow the centre of the thumb, easing into a completely empty or full track at the ends. */
  --_lg-travel:calc(100% - 2 * var(--_lg-half));
  --_lg-at:calc(var(--_lg-travel) * var(--_lg-progress));
  width:clamp(100% - 2 * (var(--_lg-travel) - var(--_lg-at)),var(--_lg-half) + var(--_lg-at),2 * var(--_lg-at));
  height:100%;background:var(--lg-slider-fill,light-dark(#0088ff,#0091ff));border-radius:inherit
}
:where([data-lg-slider-rail]){position:absolute;top:0;bottom:0;inset-inline:var(--_lg-half);pointer-events:none}
:where([data-lg-slider-thumb]){
  position:absolute;top:0;bottom:0;inset-inline-start:calc(100% * var(--_lg-progress) + var(--_lg-pull));
  width:var(--lg-slider-thumb-width,37px);height:var(--lg-slider-thumb-height,24px);margin-block:auto;
  margin-inline-start:calc(-1 * var(--_lg-half));border-radius:999px;pointer-events:auto
}
:where([data-lg-slider-thumb]>[data-lg-thumb-face]){
  background:var(--lg-slider-thumb,#fff);
  box-shadow:var(--lg-thumb-shadow,0 1px 10px rgb(0 0 0 / .15))
}
:where([data-lg-slider-ticks]){position:absolute;inset-inline:calc(var(--_lg-half) - 1px);top:calc(50% + 7px);display:flex;justify-content:space-between;pointer-events:none}
:where([data-lg-slider-ticks]>span){width:2px;height:2px;border-radius:50%;background:currentColor;opacity:.5}
:where([data-lg-slider-thumb]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
:where([data-lg-toolbar]){display:inline-flex;align-items:center;gap:var(--lg-toolbar-gap,4px);box-sizing:border-box;padding:var(--lg-toolbar-padding,3px);border-radius:999px;--icon-size:14px}
:where([data-lg-toolbar][data-orientation=vertical]){flex-direction:column}
:where([data-lg-toolbar-item]){-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-width:var(--lg-toolbar-item-size,22px);height:var(--lg-toolbar-item-size,22px);padding:0 var(--lg-toolbar-item-padding,0px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;outline-offset:-2px}
:where([data-lg-toolbar-item][aria-pressed=true]){background:color-mix(in srgb,currentColor 12%,transparent)}
:where([data-lg-toolbar-item]>svg){width:14px;height:14px}
:where([data-lg-toolbar-item]):disabled{cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-toolbar-spacer]){flex:1 0 var(--lg-toolbar-space,8px);align-self:stretch;pointer-events:none}
:where([data-lg-toolbar-spacer][data-sizing=fixed]){flex-grow:0}
:where([data-lg-toolbar-separator]){flex:none;align-self:stretch;width:1px;margin:5px 2px;background:currentColor;opacity:.14}
:where([data-lg-tabbar]){--_lg-selection:var(--lg-tab-selected-color,#0091ff);--lg-segmented-padding:4px;padding-inline:9px;--lg-segment-height:50px;--lg-segment-padding:2px;--lg-segment-gap:0px;width:calc(var(--lg-tab-count,5) * var(--lg-tab-width,80px) + 18px);max-width:100%;font-size:10px;font-weight:600;letter-spacing:.01em}
:where([data-lg-tab]){flex:1 1 0;min-width:0;flex-direction:column;gap:var(--lg-tab-gap,1px);padding-top:1px}
[data-lg-segmented]:is([data-lg-native-labels],[data-lg-fallback]) [data-lg-segment][data-selected]{color:var(--_lg-selection)!important}
:where([data-lg-segmented][data-lg-fallback] [data-lg-segment][data-selected]){background:rgb(0 0 0 / .075)}
:where([data-lg-segmented][data-lg-fallback][data-lg-appearance=dark] [data-lg-segment][data-selected]){background:rgb(0 0 0 / .34)}
:where([data-lg-tab-icon]){display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--lg-tab-icon-size,28px);height:var(--lg-tab-icon-size,28px);--icon-size:var(--lg-tab-icon-size,28px)}
[data-lg-tab-icon]>:is(svg,img){width:100%!important;height:100%!important;max-width:none!important}
:where([data-lg-tab-icon]>img){border-radius:50%;object-fit:cover}
:where([data-lg-tab-label]){max-width:100%;overflow:hidden;text-overflow:ellipsis;line-height:12px;white-space:nowrap}
:where([data-lg-menu-popup]){
  display:flex;flex-direction:column;box-sizing:border-box;width:var(--lg-menu-width,256px);max-width:calc(100vw - 16px);
  outline:none;font:var(--lg-menu-font,400 17px/22px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif);
  letter-spacing:-.025em;-webkit-font-smoothing:antialiased;transform-origin:top center;
  -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none
}
:where([data-lg-menu-clip]){position:relative;z-index:1;display:flex;flex-direction:column;min-height:0;border-radius:inherit;opacity:var(--lg-menu-content,1)}
/* Keep the drop visible even if the worker is still producing its first frame. */
:where([data-lg-menu-popup]:not([data-lg-entered],[data-lg-fallback])>[data-lg-menu-clip]){
  background:light-dark(rgb(250 250 252 / .9),rgb(43 43 45 / .9))
}
:where([data-lg-menu-content]){
  position:relative;box-sizing:border-box;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;
  padding:var(--lg-menu-padding,6px);border-radius:inherit;
  /* Rows at the panel's top and bottom edge round concentric with it: its radius less its inset. */
  --_lg-edge:max(var(--lg-menu-row-radius,13px),calc(var(--lg-menu-radius,32px) - var(--lg-menu-padding,6px)))
}
:where([data-lg-menu-content])::-webkit-scrollbar{display:none}
:where([data-lg-menu-content]:has(>[data-lg-menu-heading]:first-child)){padding-block-start:14px}
:where([data-lg-menu-active]){background:var(--lg-row-tint,color-mix(in srgb,currentColor 8%,transparent))}
:where([data-lg-menu-item][data-lg-menu-current]){background:color-mix(in srgb,currentColor 8%,transparent)}
:where([data-lg-menu-popup][data-lg-menu-covered]){scale:.96875}
:where([data-lg-menu-covered]>[data-lg-menu-clip]){opacity:.5}
:where([data-lg-menu-face]){display:inline-flex;align-items:center;justify-content:center;gap:inherit;opacity:var(--lg-menu-icon,1);transform:var(--lg-menu-icon-transform,none)}
:where([data-lg-button][data-lg-hidden][data-lg-face-proxied]){opacity:0}
:where([data-lg-face-proxied]>[data-lg-button-face]){visibility:hidden}
:where([data-lg-menu-face-proxy]){position:absolute;z-index:0;box-sizing:border-box;display:inline-flex;align-items:center;white-space:nowrap;pointer-events:none;transform-origin:center}
:where([data-lg-menu-face-proxy]>[data-lg-menu-face]){opacity:1;transform:none}
:where([data-lg-menu-item]){
  display:flex;position:relative;align-items:center;gap:14px;min-height:var(--lg-menu-row,44px);
  box-sizing:border-box;padding:5px 16px;padding-inline-start:38px;border-radius:var(--lg-menu-row-radius,13px);
  color:inherit;text-decoration:none;cursor:default;outline:none;touch-action:manipulation
}
:where([data-lg-menu-content]>[data-lg-menu-item]:first-child,[data-lg-menu-content]>[data-lg-menu-submenu]:first-child>[data-lg-menu-item]){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-item]:last-child,[data-lg-menu-content]>[data-lg-menu-submenu]:last-child>[data-lg-menu-item]){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child>[data-lg-menu-item]:first-child){border-start-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child>[data-lg-menu-item]:last-child){border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child>[data-lg-menu-item]:first-child){border-end-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child>[data-lg-menu-item]:last-child){border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:first-child>[data-lg-menu-item]:first-child){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:last-child>[data-lg-menu-item]:last-child){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-item][aria-disabled=true]){opacity:var(--lg-disabled-opacity,.32)}
:where([data-lg-menu-popup]:not([data-lg-pointer])>[data-lg-menu-clip]>[data-lg-menu-content] [data-lg-menu-item]:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:-3px}
:where([data-lg-menu-popup][data-lg-pointer] [data-lg-menu-item]:focus){outline:none}
:where([data-lg-menu-item]:active:not([aria-disabled=true])){background:color-mix(in srgb,currentColor 10%,transparent)}
:where([data-lg-menu-destructive]){color:var(--lg-menu-destructive,light-dark(#bd1525,#ff9098))}
:where([data-lg-menu-icon]){display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;flex:none}
:where([data-lg-menu-icon]>svg){width:100%;height:100%}
:where([data-lg-menu-label]){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-menu-subtitle]){display:block;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:18px;opacity:.76}
:where([data-lg-menu-item]:has([data-lg-menu-subtitle])){min-height:61px}
:where([data-lg-menu-detail]){flex:none;text-align:end;font-size:14px;opacity:.72}
:where([data-lg-menu-check],[data-lg-menu-chevron]){flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-menu-check]){position:absolute;inset-inline-start:12px}
:where([data-lg-menu-chevron]){width:16px;height:16px}
:where([data-lg-menu-subtrigger]:dir(rtl) [data-lg-menu-chevron]){transform:scaleX(-1)}
:where([data-lg-menu-heading]){padding:9px 38px 11px;font-size:13px;line-height:18px;font-weight:500;opacity:.73}
:where([data-lg-menu-separator]){height:1px;margin:10px 18px;background:currentColor;opacity:.12;transform:scaleY(.75)}
:where([data-lg-menu-actions]){display:flex;align-items:stretch}
:where([data-lg-menu-actions]>[data-lg-menu-item]){flex:1;min-width:0;flex-direction:column;justify-content:center;gap:5px;min-height:58px;padding:4px 1px;font-size:12px;font-weight:550;line-height:16px}
:where([data-lg-menu-actions] [data-lg-menu-label]){flex:none;max-width:100%}
:where([data-lg-menu-actions] [data-lg-menu-icon]){width:24px;height:24px}
:where([data-lg-menu-back]){padding-inline-start:24px;font-weight:550;min-height:50px}
:where([data-lg-menu-stacked] [data-lg-menu-chevron]){animation:lg-turn .28s cubic-bezier(.2,.8,.2,1)}
@keyframes lg-turn{from{transform:rotate(-90deg)}}
@media (prefers-reduced-motion:no-preference){
  :where([data-lg-menu-item]){transition:background-color .1s ease-out}
  :where([data-lg-menu-active]){transition-duration:45ms}
}
@media (prefers-reduced-motion:reduce){:where([data-lg-menu-stacked] [data-lg-menu-chevron]){animation:none}}
:where([data-lg-select-trigger]){justify-content:flex-start;min-width:var(--lg-select-width,180px);min-height:var(--lg-select-height,36px);padding-inline:14px 10px;text-align:start}
:where([data-lg-select-trigger]:not([data-lg-menu-face-proxy])){position:relative}
:where([data-lg-select-ring]){position:absolute;inset:0;border-radius:inherit;pointer-events:none;transition:box-shadow 140ms ease}
:where([data-lg-select-trigger][data-size=sm]){min-height:var(--lg-select-height-sm,30px);padding-inline:11px 8px;font-size:13px}
:where([data-lg-select-trigger][data-invalid]>[data-lg-select-ring],[data-lg-menu-face-proxy][data-lg-select-trigger][data-invalid]){box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*100%),transparent),0 0 0 3px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*18%),transparent)}
:where([data-lg-select-trigger][data-invalid]):focus-visible{outline-color:var(--lg-invalid,light-dark(#ff3b30,#ff453a))}
:where([data-lg-select-trigger][data-invalid] [data-lg-select-chevron]){color:var(--lg-invalid,light-dark(#ff3b30,#ff453a));opacity:.92}
:where([data-lg-select-trigger]>[data-lg-button-face]){flex:1}
:where([data-lg-select-trigger] [data-lg-menu-face]){flex:1;min-width:0;justify-content:space-between;gap:10px}
:where([data-lg-select-value]){display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1}
:where([data-lg-select-text]){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-select-icon]){display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;opacity:.88}
:where([data-lg-select-trigger][data-size=sm] [data-lg-select-icon]){width:14px;height:14px}
:where([data-lg-select-icon]>svg,[data-lg-select-value]>svg){width:100%;height:100%;flex:none}
:where([data-lg-select-value]>svg){width:16px;height:16px}
:where([data-lg-select-trigger][data-placeholder] [data-lg-select-value]){opacity:var(--lg-select-placeholder-opacity,.62)}
:where([data-lg-select-chevron],[data-lg-select-check]){flex:none;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-select-chevron]){width:14px;height:14px;stroke-width:2.4;opacity:.72}
:where([data-lg-select-trigger][data-size=sm] [data-lg-select-chevron]){width:13px;height:13px}
:where([data-lg-select-popup]){width:max-content;min-width:var(--lg-anchor-width,0px);font-size:15px;line-height:20px}
:where([data-lg-select-popup] [data-lg-menu-content]:has(>[data-lg-select-group]:first-child>[data-lg-select-label]:first-child)){padding-block-start:8px}
:where([data-lg-select-label]){padding:6px 14px 4px;font-size:12px;line-height:16px}
:where([data-lg-select-option]){gap:10px;min-height:var(--lg-select-row,36px);padding-block:4px;padding-inline:14px 12px}
:where([data-lg-select-option]>[data-lg-menu-icon]){width:16px;height:16px;opacity:.88}
:where([data-lg-select-option]>[data-lg-menu-label]){display:flex;flex-direction:column;gap:1px}
:where([data-lg-select-option-title]){display:inline-flex;align-items:center;gap:8px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where([data-lg-select-option-title]>svg){width:16px;height:16px;flex:none}
:where([data-lg-select-option]:has([data-lg-menu-subtitle])){min-height:54px;padding-block:7px}
:where([data-lg-select-check]){width:16px;height:16px;stroke-width:2.4}
:where([data-lg-select-popup] [data-lg-menu-separator]){margin:6px 14px}
:where([data-lg-menu-content][data-scroll-top]:not([data-scroll-bottom])){mask-image:linear-gradient(to bottom,transparent,black 24px);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px)}
:where([data-lg-menu-content][data-scroll-bottom]:not([data-scroll-top])){mask-image:linear-gradient(to top,transparent,black 24px);-webkit-mask-image:linear-gradient(to top,transparent,black 24px)}
:where([data-lg-menu-content][data-scroll-top][data-scroll-bottom]){mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent)}
:where([data-lg-scroll-cue]){position:absolute;inset-inline:0;z-index:2;height:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.62;transition:opacity 120ms ease}
:where([data-lg-scroll-cue=up]){top:2px}
:where([data-lg-scroll-cue=down]){bottom:2px}
:where([data-lg-scroll-cue]:hover){opacity:1}
:where([data-lg-scroll-cue]>svg){width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
:where([data-lg-dialog-overlay]){position:fixed;inset:0;z-index:45;display:grid;place-items:center;padding:16px;box-sizing:border-box}
:where([data-lg-dialog-overlay][data-contained]){position:absolute}
:where([data-lg-dialog-backdrop]){position:absolute;inset:0;z-index:0}
:where([data-lg-dialog-backdrop][data-dim]){background:var(--lg-dialog-backdrop,light-dark(rgb(0 0 0 / .18),rgb(0 0 0 / .44)))}
:where([data-lg-dialog-popup]){
  position:relative;z-index:1;box-sizing:border-box;
  width:min(var(--lg-dialog-width,300px),calc(100% - 8px));max-width:100%;
  outline:none;text-align:start;
  font:var(--lg-dialog-font,400 14.5px/20px -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter Variable",system-ui,sans-serif);
  letter-spacing:-.014em;-webkit-font-smoothing:antialiased;
  --_lg-dialog-sec:rgb(0 0 0 / .09);--_lg-dialog-sec-hover:rgb(0 0 0 / .135);--_lg-dialog-sec-active:rgb(0 0 0 / .17)
}
:where([data-lg-dialog-popup]:is([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone]))){
  --_lg-dialog-sec:rgb(255 255 255 / .14);--_lg-dialog-sec-hover:rgb(255 255 255 / .2);--_lg-dialog-sec-active:rgb(255 255 255 / .24)
}
:where([data-lg-dialog-content]){
  position:relative;z-index:1;box-sizing:border-box;display:flex;flex-direction:column;
  padding:var(--lg-dialog-padding,20px 14px 14px);border-radius:inherit
}
:where([data-lg-dialog-popup]:not([data-lg-entered],[data-lg-fallback])>[data-lg-dialog-content]){
  background:light-dark(rgb(250 250 252 / .9),rgb(36 36 40 / .9))
}
:where([data-lg-dialog-title]){
  margin:0;padding-inline:8px;font-size:17px;line-height:22px;font-weight:680;letter-spacing:-.022em;text-wrap:balance
}
:where([data-lg-dialog-description]){
  margin:8px 0 0;padding-inline:8px;font-size:14.5px;line-height:20px;font-weight:400;opacity:.84;text-wrap:pretty
}
:where([data-lg-dialog-actions]){
  display:flex;align-items:stretch;gap:10px;margin-top:20px
}
:where([data-lg-dialog-actions][data-direction=vertical]){flex-direction:column;gap:8px}
:where([data-lg-dialog-action]){
  -webkit-appearance:none;appearance:none;flex:1 1 0;min-width:0;min-height:var(--lg-dialog-action-height,42px);
  padding:0 16px;margin:0;border:0;border-radius:999px;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  font-family:inherit;font-size:16px;line-height:20px;font-weight:550;letter-spacing:-.018em;white-space:nowrap;cursor:pointer;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
  background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec));color:inherit;
  transition:background-color 140ms ease,filter 140ms ease
}
:where([data-lg-dialog-action=primary]){
  background:var(--lg-dialog-action-bg,var(--lg-dialog-primary,#0088ff));color:#fff;font-weight:580
}
:where([data-lg-dialog-action=destructive]){
  background:var(--lg-dialog-action-bg,var(--lg-dialog-destructive,light-dark(#ff3b30,#ff453a)));color:#fff;font-weight:580
}
@media (hover:hover) and (pointer:fine){
  :where([data-lg-dialog-action=secondary]:hover:not(:disabled)){background:var(--_lg-dialog-sec-hover)}
  :where([data-lg-dialog-action=primary]:hover:not(:disabled),[data-lg-dialog-action=destructive]:hover:not(:disabled)){filter:brightness(1.06)}
}
:where([data-lg-flex],[data-lg-menu-item],[data-lg-dialog-action],[data-lg-toolbar-item],[data-lg-field]>button,[data-lg-notice]>button){--_lg-action-transform:none;transform:var(--_lg-action-transform,none)}
:where([data-lg-dialog-action]:active:not(:disabled)){transition-duration:80ms}
:where([data-lg-dialog-action=secondary]:active:not(:disabled)){background:var(--_lg-dialog-sec-active)}
:where([data-lg-dialog-action]:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-dialog-action]:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
@media (prefers-reduced-motion:reduce){:where([data-lg-dialog-action]){transition:none}}
@media (prefers-contrast:more),(prefers-reduced-transparency:reduce){
  [data-lg-menu-clip],[data-lg-dialog-content]{background:light-dark(white,#171719);color:light-dark(black,white)}
  [data-lg-menu-heading],[data-lg-menu-subtitle],[data-lg-menu-detail],[data-lg-select-value],[data-lg-select-chevron],[data-lg-dialog-description]{opacity:1}
  [data-lg-menu-active]{outline:2px solid currentColor;outline-offset:-2px}
}
@media (forced-colors:active){
  :is([data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup])>[data-lg-canvas]{visibility:hidden}
  [data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup],[data-lg-dialog-action]{background:Canvas;color:CanvasText;border:1px solid CanvasText}
  [data-lg-dialog-action=primary]{background:Highlight;color:HighlightText}
  [data-lg-button][data-lg-hidden]{opacity:0}
  [data-lg-menu-item]:focus{forced-color-adjust:none;background:Highlight;color:HighlightText;outline:none}
  [data-lg-menu-item][aria-disabled=true]{color:GrayText;opacity:1}
  [data-lg-select-value],[data-lg-select-chevron]{opacity:1}
}
:where([data-lg-color-picker]){position:relative;display:inline-block;width:var(--lg-color-wheel-size,240px);height:var(--lg-color-wheel-size,240px);-webkit-tap-highlight-color:transparent}
:where([data-lg-color-picker][data-disabled]){opacity:var(--lg-disabled-opacity,.45);pointer-events:none}
:where([data-lg-color-wheel-colors],[data-lg-color-wheel]){position:absolute;inset:0;border-radius:50%}
:where([data-lg-color-wheel-colors]){background:radial-gradient(closest-side,#fff,rgb(255 255 255 / 0)),conic-gradient(from 90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);box-shadow:0 10px 34px rgb(0 0 0 / .1)}
:where([data-lg-color-wheel]){cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;outline:none}
:where([data-lg-color-wheel]):focus-visible{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:4px}
:where([data-lg-color-knob],[data-lg-color-point]){position:absolute;translate:-50% -50%;border-radius:50%;pointer-events:none}
:where([data-lg-color-knob]){width:14px;height:14px;background:var(--lg-color);box-shadow:0 0 0 2px #fff,0 1px 4px rgb(0 0 0 / .3)}
:where([data-lg-color-point]){width:6px;height:6px;background:var(--lg-color);box-shadow:0 0 0 1.5px rgb(255 255 255 / .95),0 0 0 2.5px rgb(0 0 0 / .16)}
[data-lg-surface][data-lg-appearance=dark][data-lg-tone=light]:not([data-lg-labels]){color:var(--lg-label-light,#000)!important}
[data-lg-surface][data-lg-appearance=light][data-lg-tone=dark]:not([data-lg-labels]){color:var(--lg-label-dark,#fff)!important}
[data-lg-surface][data-lg-fading]:not([data-lg-labels]){transition:color ${e}s cubic-bezier(.45,0,.55,1)!important}
}
`, l = /* @__PURE__ */ new WeakSet();
function u(e = typeof document > "u" ? void 0 : document) {
	if (!e || l.has(e)) return;
	let t = e.head ?? e.documentElement;
	if (!t) return;
	l.add(e);
	let n = e.createElement("style");
	n.setAttribute("data-lg-styles", ""), n.textContent = c, d(e, "liquid-glass") ? t.append(n) : t.prepend(n);
}
function d(e, t) {
	let n = typeof CSSLayerStatementRule < "u", r = typeof CSSLayerBlockRule < "u";
	if (!n && !r) return !1;
	let i = (e) => {
		for (let i of e) if (n && i instanceof CSSLayerStatementRule && i.nameList.includes(t) || r && i instanceof CSSLayerBlockRule && i.name === t) return !0;
		return !1;
	};
	for (let t of e.styleSheets) try {
		if (i(t.cssRules)) return !0;
	} catch {}
	return !1;
}
// src/core/spring.ts
var f = {
	displacement: 1e-4,
	speed: .001
}, p = (e = 0) => ({
	value: e,
	velocity: 0,
	target: e,
	params: null,
	active: !1
}), m = (e) => ({
	...e,
	clamp: !0
});
function h(e, t, n, r) {
	e.target = t, e.params = n, e.active = !0, r !== void 0 && (e.velocity = r);
}
function g(e, t) {
	e.value = t, e.target = t, e.velocity = 0, e.active = !1;
}
function _(e, t, n, r) {
	let i = 2 * Math.PI / e.response, a = e.dampingRatio;
	if (a < 1) {
		let e = i * Math.sqrt(1 - a * a), o = Math.exp(-a * i * r), s = (n + a * i * t) / e, c = Math.cos(e * r), l = Math.sin(e * r);
		return {
			offset: o * (t * c + s * l),
			velocity: o * ((s * e - a * i * t) * c - (t * e + a * i * s) * l)
		};
	}
	if (a === 1) {
		let e = n + i * t, a = Math.exp(-i * r);
		return {
			offset: (t + e * r) * a,
			velocity: (e - i * (t + e * r)) * a
		};
	}
	let o = i * Math.sqrt(a * a - 1), s = -a * i + o, c = -a * i - o, l = (n - s * t) / (c - s), u = t - l, d = Math.exp(s * r), f = Math.exp(c * r);
	return {
		offset: u * d + l * f,
		velocity: u * s * d + l * c * f
	};
}
function v(e, t) {
	if (!e.active || !e.params || !(t > 0)) return e.active;
	let n = e.value - e.target, { offset: r, velocity: i } = _(e.params, n, e.velocity, t), a = e.params.clamp === !0 && (r === 0 || n !== 0 && Math.sign(r) !== Math.sign(n)), o = Math.abs(r) < f.displacement && Math.abs(i) < f.speed;
	return a || o ? (e.value = e.target, e.velocity = 0, e.active = !1) : (e.value = e.target + r, e.velocity = i), e.active;
}
function y(e, t, n, r, i) {
	let a = 2 * Math.PI / r.response, o = t + (a * a * (n - e) - 2 * r.dampingRatio * a * t) * i;
	return {
		value: e + o * i,
		rate: o
	};
}
function b([e, t, n, r], i, a = 24) {
	if (i <= 0) return 0;
	if (i >= 1) return 1;
	let o = (e, t, n) => {
		let r = 1 - e;
		return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
	}, s = 0, c = 1, l = i;
	for (let t = 0; t < a; t += 1) l = (s + c) / 2, o(l, e, n) < i ? s = l : c = l;
	return o(l, t, r);
}
var x = .99, S = {
	rise: {
		dampingRatio: .8,
		response: .18
	},
	fall: {
		dampingRatio: 1,
		response: .44
	},
	slice: 1 / 120,
	gone: .001,
	restValue: 5e-4,
	restRate: .005
}, C = {
	limit: 32,
	crossLimit: 12,
	drift: 1.1,
	resistance: .12,
	squeeze: .38,
	segmentLimit: 6
}, w = {
	lift: {
		rise: {
			dampingRatio: .54,
			response: .18
		},
		fall: {
			dampingRatio: .45,
			response: .3
		},
		fallsIfPeakedOnRelease: !0
	},
	scale: 1 + 16 / 90,
	measuredSize: 90,
	pullLimit: 32,
	actionLimit: 4,
	drift: 1.1,
	minimumGrow: 5.5,
	follow: {
		dampingRatio: .82,
		response: .14
	},
	settle: {
		dampingRatio: .62,
		response: .33
	}
}, T = {
	lift: {
		rise: m({
			dampingRatio: .85,
			response: .185
		}),
		fall: m({
			dampingRatio: .86,
			response: .225
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: m({
		dampingRatio: .84,
		response: .315
	}),
	snap: m({
		dampingRatio: .86,
		response: .245
	}),
	follow: {
		dampingRatio: .84,
		response: .19
	},
	growRise: {
		dampingRatio: .74,
		response: .235
	},
	growFall: {
		dampingRatio: .78,
		response: .265
	},
	recoil: {
		dampingRatio: .62,
		response: .33
	},
	pressWidth: 1.047,
	pressHeight: 1.06,
	outsetAlong: .28,
	outsetAcross: .22,
	magnify: 1.12,
	followSlopPx: 2,
	minLiftMs: 135
}, E = {
	fade: {
		dampingRatio: 1,
		response: .16
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	ink: .48
}, D = {
	spring: {
		dampingRatio: .52,
		response: .235
	},
	fastAt: 850,
	fastest: .108,
	jolt: 6,
	narrowest: -.115,
	widest: .14
}, O = {
	lift: {
		rise: {
			dampingRatio: .82,
			response: .18
		},
		fall: m({
			dampingRatio: .9,
			response: .245
		}),
		fallsIfPeakedOnRelease: !0
	},
	tap: {
		dampingRatio: .84,
		response: .34
	},
	snap: {
		dampingRatio: .86,
		response: .32
	},
	follow: {
		dampingRatio: .82,
		response: .14
	},
	outsetAlong: .4,
	outsetAcross: .34,
	followSlopPx: 3,
	magnify: 1.19,
	minLiftMs: 180
}, k = {
	spring: {
		dampingRatio: .48,
		response: .26
	},
	fastAt: 520,
	fastest: .09,
	jolt: 5.5,
	narrowest: -.06,
	widest: .11
}, A = 2.4, j = 1.65, ee = {
	fade: {
		dampingRatio: 1,
		response: .28
	},
	slide: {
		dampingRatio: .9,
		response: .15
	},
	leadSeconds: .012,
	maxLead: .18
}, M = {
	growX: 10.5 / 37,
	growY: 7 / 24,
	lift: {
		rise: {
			dampingRatio: .8,
			response: .18
		},
		fall: {
			dampingRatio: 1,
			response: .39
		},
		fallsIfPeakedOnRelease: !0
	},
	follow: {
		dampingRatio: 1,
		response: .315
	},
	edge: {
		dampingRatio: .78,
		response: .24
	},
	pullLimit: 12,
	pullStretch: .2,
	trackSqueeze: .4,
	deform: {
		spring: {
			dampingRatio: .5,
			response: .415
		},
		fastAt: 520,
		fastest: .1,
		jolt: 7.4,
		lag: .011,
		maxOffset: 4.5,
		narrowest: -.135,
		widest: .13
	}
}, N = {
	travel: {
		dampingRatio: .84,
		response: .31
	},
	follow: {
		dampingRatio: .82,
		response: .23
	},
	pullLimit: .4,
	lift: {
		rise: m({
			dampingRatio: .78,
			response: .16
		}),
		fall: m({
			dampingRatio: .87,
			response: .28
		}),
		fallsIfPeakedOnRelease: !0
	},
	minLiftMs: 200,
	growX: .45,
	growY: .325,
	stretchMax: .075,
	stretchPerSpeed: 55e-5,
	stretchSpring: {
		dampingRatio: .48,
		response: .2
	},
	dragCommit: .4,
	dragSlop: 3
}, P = () => ({
	phase: "resting",
	value: p(0)
}), F = (e, t) => {
	e.phase = "falling", h(e.value, 0, t.fall);
};
function te(e, t) {
	e.phase = "rising", h(e.value, 1, t.rise);
}
function ne(e, t) {
	let n = e.phase === "rising" || e.phase === "waiting", r = t.fallsIfPeakedOnRelease && e.value.value >= .99;
	n && !r ? e.phase = "waiting" : F(e, t);
}
function I(e, t, n) {
	v(e.value, t);
	let r = e.value.value >= x;
	e.phase === "rising" && r ? e.phase = "peaked" : e.phase === "waiting" && r ? F(e, n) : e.phase === "falling" && !e.value.active && (e.phase = "resting");
}
var L = (e) => e.value.active || e.phase === "waiting", R = () => ({
	state: { phase: "idle" },
	value: 0,
	rate: 0
}), z = (e) => e.state.phase === "rising" || e.state.phase === "full";
function B(e) {
	e.state = { phase: "rising" };
}
function V(e) {
	e.state.phase === "rising" ? e.state = { phase: "finishing" } : e.state.phase === "full" && (e.state = {
		phase: "lingering",
		wait: 0,
		waitRate: 0
	});
}
function H(e) {
	switch (e.state.phase) {
		case "rising":
		case "full": return Math.abs(e.value - 1) > S.restValue || Math.abs(e.rate) > S.restRate;
		case "lingering": return !0;
		case "idle":
		case "finishing":
		case "falling": return e.value > 0;
	}
}
var U = (e, t) => {
	let n = y(e.value, e.rate, 1, S.rise, t);
	return e.value = n.value, e.rate = n.rate, e.value >= 1;
};
function W(e, t) {
	let { state: n } = e;
	switch (n.phase) {
		case "idle": return;
		case "rising":
			U(e, t) && (e.state = { phase: "full" });
			return;
		case "full":
			U(e, t);
			return;
		case "finishing":
			if (e.value <= 0) {
				e.state = { phase: "idle" };
				return;
			}
			U(e, t) && (e.state = { phase: "falling" });
			return;
		case "lingering": {
			U(e, t);
			let r = y(n.wait, n.waitRate, 1, S.rise, t);
			e.state = r.value >= 1 ? { phase: "falling" } : {
				phase: "lingering",
				wait: r.value,
				waitRate: r.rate
			};
			return;
		}
		case "falling": {
			let n = y(e.value, e.rate, 0, S.fall, t), r = n.value <= S.gone;
			e.value = r ? 0 : n.value, e.rate = r ? 0 : n.rate, r && (e.state = { phase: "idle" });
			return;
		}
	}
}
function G(e, t) {
	for (let n = t; n > 0; n -= S.slice) W(e, Math.min(S.slice, n));
}
// src/motion/range.ts
var K = (e, t, n) => Math.min(Math.max(e, t), n);
function q(e, { min: t, max: n, step: r }) {
	if (!(n > t)) return t;
	let i = K(e, t, n);
	if (r > 0) {
		i = t + Math.round((i - t) / r) * r;
		let e = (String(r).split(".")[1] ?? "").length;
		i = K(Number(i.toFixed(e)), t, n);
	}
	return i;
}
var J = (e, { min: t, max: n }) => n > t ? K((e - t) / (n - t), 0, 1) : 0, Y = (e, t, n) => q(n.min + (t > 0 ? K(e / t, 0, 1) : 0) * (n.max - n.min), n), X = {
	dampingRatio: .74,
	response: .36
}, re = {
	dampingRatio: .86,
	response: .435
}, ie = {
	dampingRatio: 1,
	response: .2
}, ae = {
	dampingRatio: .74,
	response: .33
}, oe = {
	dampingRatio: .64,
	response: .41
}, se = {
	dampingRatio: .75,
	response: .41
}, ce = {
	dampingRatio: .92,
	response: .4
}, Z = {
	dampingRatio: .76,
	response: .54
}, le = 1.24;
function ue() {
	return {
		open: p(0),
		travel: p(0),
		kick: p(0),
		scale: p(le),
		round: p(1),
		label: p(0),
		trigger: p(1)
	};
}
function de(e, t, n) {
	let r = +!!t;
	h(e.open, r, t ? X : re), h(e.travel, r, t ? ie : ae);
	let i = Math.abs(e.open.value - r) >= .999 && Math.abs(e.kick.velocity) < .01;
	if (h(e.kick, 0, t ? oe : se, i ? t ? 6.6 : 5.6 : void 0), h(e.scale, t ? 1 : .86, Z), h(e.round, 1 - r, ce), h(e.label, r, {
		dampingRatio: 1,
		response: t ? .28 : .114
	}), h(e.trigger, 1 - r, t ? {
		dampingRatio: .78,
		response: .165
	} : {
		dampingRatio: .66,
		response: .235
	}), n) for (let t of Object.values(e)) g(t, t.target);
}
function fe(e, t) {
	let n = e.open.value, r = v(e.open, t);
	for (let n of [
		e.travel,
		e.kick,
		e.scale,
		e.label
	]) r = v(n, t) || r;
	let i = e.open.value, a = (e) => n === i ? t : t * $((i - e) / (i - n));
	return (!e.open.target || i > .78) && (r = v(e.round, !e.open.target || n >= .78 ? t : a(.78)) || r), (e.open.target || i < .44) && (r = v(e.trigger, e.open.target || n <= .44 ? t : a(.44)) || r), r;
}
var Q = (e, t, n) => e + (t - e) * n, $ = (e) => Math.min(1, Math.max(0, e));
function pe(e, t) {
	let { panel: n, button: r, seedless: i } = t, a = t.side === "top" || t.side === "bottom", o = r.x + r.width / 2, s = r.y + r.height / 2, c = n.x + n.width / 2 - o, l = n.y + n.height / 2 - s, u = Math.max(0, e.open.value), d = i ? 0 : 18 / 56 * Math.min(r.width, r.height), f = Q(d, n.width, u), p = f * Q(1, n.height / Math.max(1, n.width), u), m = i ? 0 : .25 * e.travel.value, h = $(u / .25), g = i ? 0 : e.kick.value * (1 - $(-e.open.velocity) * (1 - h * h * (3 - 2 * h))), _ = o + c * (u + m * (1 - u) + (a ? 0 : g)) - f / 2, v = t.side === "top" ? 1 : t.side === "bottom" ? 0 : .5, y = n.y + v * n.height, b = Q(s + (v - .5) * d + l * m, y, u) + l * g - v * p, x = t.pressed, S = Math.max(0, e.trigger.value), C = S * (x && r.width ? x.width / r.width : 1), w = S * (x && r.height ? x.height / r.height : 1), T = r.width * C, E = r.height * w, D = Math.max(0, Math.min(f, p) / 2), O = c * m + (x ? x.x + (x.width - r.width) / 2 : 0) * S, k = l * m + (x ? x.y + (x.height - r.height) / 2 : 0) * S;
	if (!i && C > 0) {
		let t = _ + f / 2, n = b + D + (p - 2 * D) * v, r = t - o - O, i = n - s - k, a = $(1 - .86 * (D + Math.min(T, E) / 2) / Math.max(1, Math.hypot(r, i))) * $(Math.abs(e.open.velocity) / 3);
		O += r * a, k += i * a;
	}
	let A = t.listbox ? $((u - .62) / .32) : 0, j = 1 - A * A * (3 - 2 * A);
	return {
		panel: {
			x: _,
			y: b,
			width: f,
			height: p
		},
		corner: Q(Math.min(D, t.radius), D, $(e.round.value)),
		button: {
			x: o + O - T / 2,
			y: s + k - E / 2,
			width: T,
			height: E
		},
		buttonScale: C,
		buttonScaleY: w,
		tx: O,
		ty: k,
		merge: i ? 0 : Math.min(r.width, r.height) * .43 * $(u / .125),
		grown: u,
		iconAlpha: i ? 1 - $(u) : $(e.trigger.value),
		contentAlpha: $(e.label.value),
		contentScale: Q(1, e.scale.value, j),
		blur: 3.4 * (1 - $(e.label.value)),
		shift: {
			x: (_ + f / 2 - n.x - n.width / 2) * j,
			y: (b + v * p - y) * j
		},
		anchorRest: `50% ${v * 100}%`
	};
}
export { N as A, r as B, w as C, M as D, A as E, g as F, a as G, s as H, h as I, o as K, y as L, p as M, b as N, C as O, _ as P, v as R, E as S, O as T, u as U, n as V, i as W, I as _, q as a, ee as b, P as c, te as d, ne as f, V as g, z as h, fe as i, m as j, j as k, R as l, B as m, pe as n, Y as o, H as p, e as q, de as r, J as s, ue as t, L as u, G as v, k as w, T as x, D as y, t as z };
