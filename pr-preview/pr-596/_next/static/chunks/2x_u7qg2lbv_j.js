(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,34424,a=>{var b=(0,a.i(19524).p)(()=>`
  /* Font Awesome icon styling - consolidated */
  .label-icon {
    display: inline-block;
    height: 1em;
    overflow: visible;
    vertical-align: -0.125em;
  }
  
  .node .label-icon path {
    fill: currentColor;
    stroke: revert;
    stroke-width: revert;
  }
`,"getIconStyles");a.s(["f",0,b])},82346,a=>{var b=a.i(28557),c=a.i(19524),d=a.i(39941);a.i(47716);var e=a.i(23685),f=(0,c.p)((a,b)=>{let c=a.append("rect");if(c.attr("x",b.x),c.attr("y",b.y),c.attr("fill",b.fill),c.attr("stroke",b.stroke),c.attr("width",b.width),c.attr("height",b.height),b.name&&c.attr("name",b.name),b.rx&&c.attr("rx",b.rx),b.ry&&c.attr("ry",b.ry),void 0!==b.attrs)for(let a in b.attrs)c.attr(a,b.attrs[a]);return b.class&&c.attr("class",b.class),c},"drawRect"),g=(0,c.p)((a,b)=>{f(a,{x:b.startx,y:b.starty,width:b.stopx-b.startx,height:b.stopy-b.starty,fill:b.fill,stroke:b.stroke,class:"rect"}).lower()},"drawBackgroundRect"),h=(0,c.p)((a,c)=>{let d=c.text.replace(b.d," "),e=a.append("text");e.attr("x",c.x),e.attr("y",c.y),e.attr("class","legend"),e.style("text-anchor",c.anchor),c.class&&e.attr("class",c.class);let f=e.append("tspan");return f.attr("x",c.x+2*c.textMargin),f.text(d),e},"drawText"),i=(0,c.p)((a,b,c,e)=>{let f=a.append("image");f.attr("x",b),f.attr("y",c);let g=(0,d.sanitizeUrl)(e);f.attr("xlink:href",g)},"drawImage"),j=(0,c.p)((a,b,c,e)=>{let f=a.append("use");f.attr("x",b),f.attr("y",c);let g=(0,d.sanitizeUrl)(e);f.attr("xlink:href",`#${g}`)},"drawEmbeddedImage"),k=(0,c.p)(()=>({x:0,y:0,width:100,height:100,fill:"#EDF2AE",stroke:"#666",anchor:"start",rx:0,ry:0}),"getNoteRect"),l=(0,c.p)(()=>({x:0,y:0,width:100,height:100,"text-anchor":"start",style:"#666",textMargin:0,rx:0,ry:0,tspan:!0}),"getTextObj"),m=(0,c.p)(()=>{let a=(0,e.f)(".mermaidTooltip");return a.empty()&&(a=(0,e.f)("body").append("div").attr("class","mermaidTooltip").style("opacity",0).style("position","absolute").style("text-align","center").style("max-width","200px").style("padding","2px").style("font-size","12px").style("background","#ffffde").style("border","1px solid #333").style("border-radius","2px").style("pointer-events","none").style("z-index","100")),a},"createTooltip");a.s(["A",0,i,"J",0,f,"K",0,h,"N",0,j,"W",0,l,"Z",0,g,"f",0,k,"m",0,m])},5885,a=>{var b=a.i(28557),c=a.i(8324),d=a.i(19524),e=(0,d.p)((a,d,e,h)=>{a.attr("class",e);let{width:i,height:j,x:k,y:l}=f(a,d);(0,b.m)(a,j,i,h);let m=g(k,l,i,j,d);a.attr("viewBox",m),c.d.debug(`viewBox configured: ${m} with padding: ${d}`)},"setupViewPortForSVG"),f=(0,d.p)((a,b)=>{let c=a.node()?.getBBox()||{width:0,height:0,x:0,y:0};return{width:c.width+2*b,height:c.height+2*b,x:c.x,y:c.y}},"calculateDimensionsWithPadding"),g=(0,d.p)((a,b,c,d,e)=>`${a-e} ${b-e} ${c} ${d}`,"createViewBox");a.s(["f",0,e])},60755,a=>{var b=a.i(19524);a.i(47716);var c=a.i(23685),d=(0,b.p)((a,b)=>{let d;return"sandbox"===b&&(d=(0,c.f)("#i"+a)),("sandbox"===b?(0,c.f)(d.nodes()[0].contentDocument.body):(0,c.f)("body")).select(`[id="${a}"]`)},"getDiagramElement");a.s(["f",0,d])},47221,a=>{var b=a.i(22864);a.i(60755),a.i(5885),a.i(60210),a.i(10827),a.i(82346),a.i(20022),a.i(41646),a.i(28903),a.i(42197),a.i(57518),a.i(40516),a.i(7559),a.i(89739),a.i(28557),a.i(8324);var c=(0,a.i(19524).p)(a=>`${(0,b.v)(a)}
  .swimlane.cluster:not([data-color-id]) rect {
    stroke: ${a.clusterBorder} !important;
  }
  [data-look="neo"].cluster rect {
    filter: none;
  }
`,"getStyles"),d=(0,b.g)({styles:c});a.s(["diagram",0,d])}]);})()