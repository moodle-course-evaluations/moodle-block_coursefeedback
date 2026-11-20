import{useAsync as e}from"@moodle/lms/block_coursefeedback/util";import{loadAmdModule as m}from"@moodle/lms/block_coursefeedback/amd";function p({identifier:r,component:o="core",a:n}){return e(`${r}, ${o}`,()=>m("core/str").then(({getString:t})=>t(r,o,n)))}export{p as default};
//# sourceMappingURL=lang_str.js.map
