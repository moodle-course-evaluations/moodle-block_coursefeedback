import{useEffect as u,useState as c}from"react";function a(o,r){let[s,t]=c(o);return u(()=>{r().then(e=>t(e)).catch(e=>t(()=>{throw e}))}),s}export{a as useAsync};
//# sourceMappingURL=util.js.map
