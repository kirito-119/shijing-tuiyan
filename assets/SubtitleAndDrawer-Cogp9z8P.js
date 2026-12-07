import{c as n,r as h,j as s}from"./index-BPtWRnII.js";import{u as r,d as L,H as b}from"./student-D-OgjNMz.js";/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=n("AudioLines",[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=n("Focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=n("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=n("LocateFixed",[["line",{x1:"2",x2:"5",y1:"12",y2:"12",key:"bvdh0s"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12",key:"1tbv5k"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5",key:"11lu5j"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}],["circle",{cx:"12",cy:"12",r:"7",key:"fim9np"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=n("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]),C=["误解","动摇","附和","理解"];function E({entry:o}){var i;if(o.role!=="t"||!o.move&&!o.moveName)return null;const t=o.move??((i=Object.entries(b).find(([,l])=>l===o.moveName))==null?void 0:i[0]),c=o.moveName||o.move&&b[o.move],x=[t,c].filter(Boolean).join(" · ");return s.jsx("span",{className:"studio-move-label",title:"话语策略",children:x})}function R({state:o}){return s.jsx("div",{className:"studio-cognition",role:"img","aria-label":`认知状态：${o}`,children:C.map((t,c)=>s.jsxs("span",{"data-tone":c,"data-active":t===o||void 0,children:[s.jsx("i",{}),t]},t))})}function B(){const o=r(e=>e.turnInFlight),t=r(e=>e.drawerOpen),c=r(e=>e.setDrawerOpen),x=r(e=>e.dialogueLog),i=r(e=>e.branches[e.activeBranchId]),l=r(e=>e.preset),m=r(e=>e.nodeIdx),p=r(e=>{var a;return(((a=e.launchConfig)==null?void 0:a.mode)??e.practiceMode)==="guided"}),v=r(e=>e.error),d=h.useRef(null),u=h.useRef(!0),g=x.flatMap((e,a)=>e.action==="think"?[]:[{entry:e,index:a}]),M=g.filter(({entry:e})=>e.n===m),k=t?g:M;h.useEffect(()=>{u.current=!0},[m]),h.useEffect(()=>{u.current&&d.current&&(d.current.scrollTop=d.current.scrollHeight)},[k.length,t,m,o]);function N(){u.current=!0,c(!t)}return s.jsxs("div",{className:"studio-dialogue",children:[s.jsxs("div",{className:"studio-dialogue-tools",children:[s.jsx("h2",{children:"课堂对话"}),s.jsxs("button",{className:"studio-quiet-button",type:"button",onClick:N,"aria-pressed":t,title:t?"当前环节":"完整对话",children:[t?s.jsx(O,{size:15}):s.jsx(F,{size:15}),t?"当前环节":"完整对话"]})]}),s.jsx("div",{className:"studio-message-scroll",ref:d,tabIndex:0,role:"region","aria-label":t?"完整对话":"环节对话",onScroll:e=>{const a=e.currentTarget;u.current=a.scrollHeight-a.clientHeight-a.scrollTop<32},children:s.jsxs("ol",{className:"studio-messages",role:"log","aria-label":"课堂消息",children:[k.map(({entry:e,index:a})=>{var y;const j=e.role==="s"?l.students.findIndex(({id:H})=>H===e.who):-1,f=l.students[j],w=((y=i==null?void 0:i.snapshots[a])==null?void 0:y.studentObserved[e.who])??"未表态",z={t:"教师",s:f?L(f,j):"学生",board:"板书",sys:"课堂情境"}[e.role];return s.jsxs("li",{className:"studio-message-row","data-role":e.role,children:[e.role==="s"&&s.jsx("span",{className:"studio-message-avatar","aria-hidden":"true",children:s.jsx(S,{size:15,strokeWidth:1.6})}),s.jsxs("div",{className:"studio-message","data-role":e.role,children:[s.jsxs("div",{className:"studio-message-meta",children:[s.jsx("strong",{children:z}),s.jsx("code",{children:e.id})]}),s.jsx("p",{children:e.text}),p&&e.role==="t"&&s.jsx(E,{entry:e}),p&&e.role==="s"&&s.jsx(R,{state:w})]})]},e.id)}),o&&s.jsxs("li",{className:"studio-message-waiting",children:[s.jsx(I,{size:15}),"学生思考中"]})]})}),v&&s.jsx("p",{className:"studio-feedback",role:"alert",children:v})]})}export{I as A,R as C,A as F,B as S,E as T,C as o};
