import React,{useEffect,useRef,useState} from "react";
import {createRoot} from "react-dom/client";
import {GlassScene,GlassSurface,GlassButton,GlassSwitch,GlassSlider,GlassSegmented,GlassSegmentedItem,GlassToolbar,GlassToolbarButton,GlassTabBar,GlassTab,GlassMenu,GlassMenuTrigger,GlassMenuPopup,GlassMenuItem,GlassSelect,GlassSelectTrigger,GlassSelectPopup,GlassSelectOption,GlassDialog,GlassDialogTrigger,GlassDialogPopup,GlassDialogTitle,GlassDialogDescription,GlassDialogActions,GlassDialogAction,GlassDialogClose,GlassCallout,GlassSearchField,GlassComposer,GlassNotice} from "@moerat/liquid-glass/react";

const initial={enabled:true,size:16,material:"clear"};
function read(){try{return {...initial,...JSON.parse(localStorage.getItem("batoon-view")||"{}")}}catch{return initial}}
function save(value){try{localStorage.setItem("batoon-view",JSON.stringify(value))}catch{};window.dispatchEvent(new CustomEvent("batoon:view",{detail:value}));}
function theme(){return document.body.dataset.mdColorScheme==="slate"?"slate":"default";}
function setTheme(next){if(next===theme())return;const radios=[...document.querySelectorAll('input[name="__palette"]')];const radio=radios.find(x=>x.dataset.mdColorScheme===next);if(radio)radio.click();else document.body.dataset.mdColorScheme=next;}
function App({close}){
 const [view,setView]=useState(read),[mode,setMode]=useState(theme),[tab,setTab]=useState("read"),[filter,setFilter]=useState(""),[notice,setNotice]=useState(false),[help,setHelp]=useState(false);
 const helpRef=useRef(null);const links=[["شروع","quickstart/"],["راهنمای پیام","routing/"],["مرجع API","api-at-a-glance/"],["نمونه‌ها","examples/"]];
 const update=(patch)=>setView(v=>({...v,...patch}));
 useEffect(()=>{save(view);},[view]);
 function find(q){if(!q.trim())return;close();setTimeout(()=>{const input=document.querySelector(".md-search__input");if(input){input.focus();input.value=q;input.dispatchEvent(new Event("input",{bubbles:true}));input.dispatchEvent(new KeyboardEvent("keyup",{key:q.slice(-1),bubbles:true}));}},150);}
 const base=new URL("../../../",import.meta.url);
 return <GlassScene className="prefs-scene" appearance={mode==="slate"?"dark":"light"} material={view.material} adaptive={false} specular>
  <div className="prefs-photo" aria-hidden="true"/>
  <GlassSurface className="prefs-body" radius={28} material={view.material} enter>
   <div className="prefs-top"><h2>تنظیم نمایش</h2><GlassToolbar aria-label="ابزارها" radius="capsule"><GlassToolbarButton aria-label="بستن" onClick={close}>×</GlassToolbarButton><GlassToolbarButton aria-label="راهنما" ref={helpRef} onClick={()=>setHelp(v=>!v)}>؟</GlassToolbarButton></GlassToolbar></div>
   {help&&<GlassCallout className="prefs-help" pointAt={helpRef.current}>تنظیم‌ها فقط در همین مرورگر ذخیره می‌شوند.</GlassCallout>}
   <GlassTabBar value={tab} onValueChange={setTab} labelsInGlass={false} aria-label="بخش تنظیمات"><GlassTab value="read" icon="Aa" label="مطالعه"/><GlassTab value="find" icon="⌕" label="جست‌وجو"/></GlassTabBar>
   {tab==="read"?<div className="prefs-page">
    <div className="prefs-row"><span>رنگ رابط</span><GlassSegmented value={mode} onValueChange={v=>{setMode(v);setTheme(v)}} kind="radio" aria-label="رنگ رابط" labelsInGlass={false}><GlassSegmentedItem value="default">روشن</GlassSegmentedItem><GlassSegmentedItem value="slate">تیره</GlassSegmentedItem></GlassSegmented></div>
    <div className="prefs-row"><label>شکست نور</label><GlassSwitch checked={view.enabled} onCheckedChange={enabled=>update({enabled})} aria-label="شکست نور"/></div>
    <div className="prefs-row"><span>نوع شیشه</span><GlassSelect value={view.material} onValueChange={material=>update({material})}><GlassSelectTrigger aria-label="نوع شیشه"/><GlassSelectPopup width={150}><GlassSelectOption value="clear">شفاف</GlassSelectOption><GlassSelectOption value="regular">مات</GlassSelectOption></GlassSelectPopup></GlassSelect></div>
    <div className="prefs-row"><span>اندازهٔ متن</span><output>{Math.round(view.size)}</output></div><GlassSlider min={14} max={22} step={1} value={view.size} onValueChange={size=>update({size})} aria-label="اندازهٔ متن"/>
    <div className="prefs-footer"><GlassMenu><GlassMenuTrigger>گزینه‌ها</GlassMenuTrigger><GlassMenuPopup width={180}><GlassMenuItem onSelect={()=>{setView(initial);setNotice(true)}}>بازنشانی تنظیمات</GlassMenuItem><GlassMenuItem onSelect={()=>setTab("find")}>یافتن راهنما</GlassMenuItem></GlassMenuPopup></GlassMenu><GlassDialog><GlassDialogTrigger>ذخیره</GlassDialogTrigger><GlassDialogPopup width={280}><GlassDialogTitle>تنظیم نمایش</GlassDialogTitle><GlassDialogDescription>تنظیم‌ها در همین مرورگر ذخیره شده‌اند.</GlassDialogDescription><GlassDialogActions><GlassDialogClose>بازگشت</GlassDialogClose><GlassDialogAction onClick={close}>تمام</GlassDialogAction></GlassDialogActions></GlassDialogPopup></GlassDialog></div>
   </div>:<div className="prefs-page"><GlassSearchField value={filter} onValueChange={setFilter} label="فیلتر راهنماها" placeholder="نام بخش"/><ul className="prefs-links">{links.filter(([label])=>label.includes(filter)).map(([label,url])=><li key={url}><a href={new URL(url,base)}>{label}</a></li>)}</ul><GlassComposer label="عبارت جست‌وجو" placeholder="جست‌وجوی کامل مستندات" sendLabel="جست‌وجو" onSend={find}/></div>}
   <div className="prefs-dots" role="group" aria-label="صفحهٔ تنظیمات">{["read","find"].map((item,i)=><GlassButton key={item} aria-label={i===0?"مطالعه":"جست‌وجو"} aria-pressed={tab===item} onClick={()=>setTab(item)} className={tab===item?"active":""}>●</GlassButton>)}</div>
   {notice&&<GlassNotice onDismiss={()=>setNotice(false)}>تنظیم پیش‌فرض بازگردانده شد.</GlassNotice>}
  </GlassSurface>
 </GlassScene>
}
export function openPreferences(){
 const dialog=document.createElement("dialog");dialog.className="prism-preferences";dialog.dir="rtl";document.body.append(dialog);
 const root=createRoot(dialog);const close=()=>{dialog.close();};dialog.addEventListener("close",()=>{root.unmount();dialog.remove();window.dispatchEvent(new CustomEvent("batoon:prefs",{detail:false}));},{once:true});
 window.dispatchEvent(new CustomEvent("batoon:prefs",{detail:true}));root.render(<App close={close}/>);dialog.showModal();
}
