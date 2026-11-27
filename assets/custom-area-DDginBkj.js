
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-D9FxQIMs.js";import{a as t,m as n}from"./src-wcx4_nXa.js";import{B as r,I as i,Z as a,_ as o,at as s,bt as c,d as l,dt as u,f as d,g as f,v as p,zt as m}from"./runtime-core.esm-bundler-B0RW457Z.js";import{n as h}from"./index-B_IwjBcl.js";import{_ as g}from"./useApi-SF8tY_yo-B_4wqH5Z.js";var _={class:`p-4 flex flex-col gap-4`},v=p({__name:`custom-area`,setup(p){let v=g(),y=u(!1),b=u(!1),x=[{name:`选项一`},{name:`选项二`},{name:`选项三`}];function S(e){b.value=!1,h(e.name)}return(u,p)=>{let h=t,g=n,C=r(`van-action-sheet`),w=e;return i(),d(w,{navbar:``},{"navbar-start":a(()=>[o(h,{modelValue:c(y),"onUpdate:modelValue":p[0]||(p[0]=e=>s(y)?y.value=e:null),size:`16px`},null,8,[`modelValue`])]),"navbar-end":a(()=>[o(g,{size:`sm`,onClick:p[1]||(p[1]=e=>b.value=!0)},{default:a(()=>[...p[4]||(p[4]=[f(` 操作按钮 `,-1)])]),_:1}),o(C,{show:c(b),"onUpdate:show":p[2]||(p[2]=e=>s(b)?b.value=e:null),actions:x,onSelect:S},null,8,[`show`])]),default:a(()=>[l(`div`,_,[l(`div`,null,` Switch: `+m(c(y)),1),o(g,{onClick:p[3]||(p[3]=e=>c(v).back())},{default:a(()=>[...p[5]||(p[5]=[f(` 返回 `,-1)])]),_:1})])]),_:1})}}});export{v as default};