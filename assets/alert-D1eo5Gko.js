
/**
 * 由 Fantastic-mobile 提供技术支持
 * Powered by Fantastic-mobile
 * https://fantastic-mobile.hurui.me
 */
  
import{t as e}from"./AppPageLayout-D9FxQIMs.js";import{$ as t,Z as n,m as r,s as i}from"./src-wcx4_nXa.js";import{I as a,Z as o,_ as s,d as c,f as l,g as u,m as d,v as f}from"./runtime-core.esm-bundler-B0RW457Z.js";var p={};function m(e,t){let r=n;return a(),l(r,{icon:`i-lucide:info`,title:`提示信息`,description:`这是一条普通提示，用于展示页面说明或操作反馈。`})}var h=t(p,[[`render`,m]]),g={},_={class:`space-y-4`};function v(e,t){let r=n;return a(),d(`div`,_,[s(r,{icon:`i-lucide:info`,title:`普通提示`,description:`数据已同步完成，可以继续后续操作。`}),s(r,{icon:`i-lucide:circle-alert`,title:`危险提示`,description:`删除后数据将无法恢复，请谨慎操作。`,variant:`destructive`})])}var y=t(g,[[`render`,v]]),b={};function x(e,t){let i=r,d=n;return a(),l(d,{icon:`i-lucide:terminal`,title:`命令执行完成`},{description:o(()=>[c(`div`,null,[t[1]||(t[1]=u(` 已成功生成文件，可继续进行下一步操作。 `,-1)),s(i,{variant:`link`,class:`px-0 h-auto`},{default:o(()=>[...t[0]||(t[0]=[u(` 查看详情 `,-1)])]),_:1})])]),_:1})}var S=t(b,[[`render`,x]]),C=f({__name:`index`,setup(t){return(t,n)=>{let r=i,u=e;return a(),l(u,{navbar:``},{default:o(()=>[c(`div`,null,[s(r,null,{default:o(()=>[s(h)]),_:1}),s(r,{title:`不同样式`},{default:o(()=>[s(y)]),_:1}),s(r,{title:`自定义描述`},{default:o(()=>[s(S)]),_:1})])]),_:1})}}});export{C as default};