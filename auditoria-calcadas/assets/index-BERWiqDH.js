var Sg=Object.defineProperty;var Ig=(e,t,r)=>t in e?Sg(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var ho=(e,t,r)=>Ig(e,typeof t!="symbol"?t+"":t,r);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const s of n.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(i){if(i.ep)return;i.ep=!0;const n=r(i);fetch(i.href,n)}})();/*!
 * ONNX Runtime Web v1.22.0
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var $n=Object.defineProperty,Tg=Object.getOwnPropertyDescriptor,Eg=Object.getOwnPropertyNames,Cg=Object.prototype.hasOwnProperty,zg=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),P=(e,t)=>()=>(e&&(t=e(e=0)),t),Yt=(e,t)=>{for(var r in t)$n(e,r,{get:t[r],enumerable:!0})},Og=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Eg(t))!Cg.call(e,i)&&i!==r&&$n(e,i,{get:()=>t[i],enumerable:!(a=Tg(t,i))||a.enumerable});return e},Sr=e=>Og($n({},"__esModule",{value:!0}),e),nr,yt,Ft,mo,Yd,Jd=P(()=>{nr=new Map,yt=[],Ft=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=nr.get(e);if(a===void 0)nr.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let i=yt.indexOf(e);i!==-1&&yt.splice(i,1);for(let n=0;n<yt.length;n++)if(nr.get(yt[n]).priority<=r){yt.splice(n,0,e);return}yt.push(e)}return}throw new TypeError("not a valid backend")},mo=async e=>{let t=nr.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},Yd=async e=>{let t=e.executionProviders||[],r=t.map(l=>typeof l=="string"?l:l.name),a=r.length===0?yt:r,i,n=[],s=new Set;for(let l of a){let d=await mo(l);typeof d=="string"?n.push({name:l,err:d}):(i||(i=d),i===d&&s.add(l))}if(!i)throw new Error(`no available backend found. ERR: ${n.map(l=>`[${l.name}] ${l.err}`).join(", ")}`);for(let{name:l,err:d}of n)r.includes(l)&&console.warn(`removing requested execution provider "${l}" from session options because it is not available: ${d}`);let u=t.filter(l=>s.has(typeof l=="string"?l:l.name));return[i,new Proxy(e,{get:(l,d)=>d==="executionProviders"?u:Reflect.get(l,d)})]}}),Ag=P(()=>{Jd()}),ep,Bg=P(()=>{ep="1.22.0"}),Ja,Ge,tp=P(()=>{Bg(),Ja="warning",Ge={wasm:{},webgl:{},webgpu:{},versions:{common:ep},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Ja=e}},get logLevel(){return Ja}},Object.defineProperty(Ge,"logLevel",{enumerable:!0})}),ge,Rg=P(()=>{tp(),ge=Ge}),rp,ap,Mg=P(()=>{rp=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let i,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],n=e.dims[3]):(i=e.dims[3],n=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",u=t?.norm,l,d;u===void 0||u.mean===void 0?l=[255,255,255,255]:typeof u.mean=="number"?l=[u.mean,u.mean,u.mean,u.mean]:(l=[u.mean[0],u.mean[1],u.mean[2],0],u.mean[3]!==void 0&&(l[3]=u.mean[3])),u===void 0||u.bias===void 0?d=[0,0,0,0]:typeof u.bias=="number"?d=[u.bias,u.bias,u.bias,u.bias]:(d=[u.bias[0],u.bias[1],u.bias[2],0],u.bias[3]!==void 0&&(d[3]=u.bias[3]));let c=n*i,f=0,h=c,g=c*2,y=-1;s==="RGBA"?(f=0,h=c,g=c*2,y=c*3):s==="RGB"?(f=0,h=c,g=c*2):s==="RBG"&&(f=0,g=c,h=c*2);for(let b=0;b<n;b++)for(let k=0;k<i;k++){let $=(e.data[f++]-d[0])*l[0],w=(e.data[h++]-d[1])*l[1],S=(e.data[g++]-d[2])*l[2],x=y===-1?255:(e.data[y++]-d[3])*l[3];a.fillStyle="rgba("+$+","+w+","+S+","+x+")",a.fillRect(k,b,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},ap=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let i,n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(i=e.dims[2],n=e.dims[1],s=e.dims[3]):(i=e.dims[3],n=e.dims[2],s=e.dims[1]);let u=t!==void 0&&t.format!==void 0?t.format:"RGB",l=t?.norm,d,c;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],255],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?c=[0,0,0,0]:typeof l.bias=="number"?c=[l.bias,l.bias,l.bias,l.bias]:(c=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(c[3]=l.bias[3]));let f=n*i;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let h=4,g=0,y=1,b=2,k=3,$=0,w=f,S=f*2,x=-1;u==="RGBA"?($=0,w=f,S=f*2,x=f*3):u==="RGB"?($=0,w=f,S=f*2):u==="RBG"&&($=0,S=f,w=f*2),a=r.createImageData(i,n);for(let I=0;I<n*i;g+=h,y+=h,b+=h,k+=h,I++)a.data[g]=(e.data[$++]-c[0])*d[0],a.data[y]=(e.data[w++]-c[1])*d[1],a.data[b]=(e.data[S++]-c[2])*d[2],a.data[k]=x===-1?255:(e.data[x++]-c[3])*d[3]}else throw new Error("Can not access image data");return a}}),Hr,ip,np,sp,op,up,Ng=P(()=>{vn(),Hr=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,i=t.norm??{mean:255,bias:0},n,s;typeof i.mean=="number"?n=[i.mean,i.mean,i.mean,i.mean]:n=[i.mean[0],i.mean[1],i.mean[2],i.mean[3]??255],typeof i.bias=="number"?s=[i.bias,i.bias,i.bias,i.bias]:s=[i.bias[0],i.bias[1],i.bias[2],i.bias[3]??0];let u=t.format!==void 0?t.format:"RGBA",l=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",d=r*a,c=l==="RGBA"?new Float32Array(d*4):new Float32Array(d*3),f=4,h=0,g=1,y=2,b=3,k=0,$=d,w=d*2,S=-1;u==="RGB"&&(f=3,h=0,g=1,y=2,b=-1),l==="RGBA"?S=d*3:l==="RBG"?(k=0,w=d,$=d*2):l==="BGR"&&(w=0,$=d,k=d*2);for(let x=0;x<d;x++,h+=f,y+=f,g+=f,b+=f)c[k++]=(e[h]+s[0])/n[0],c[$++]=(e[g]+s[1])/n[1],c[w++]=(e[y]+s[2])/n[2],S!==-1&&b!==-1&&(c[S++]=(e[b]+s[3])/n[3]);return l==="RGBA"?new Ue("float32",c,[1,4,r,a]):new Ue("float32",c,[1,3,r,a])},ip=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,i=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,n=typeof e=="string",s,u=t??{},l=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},d=c=>typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||c instanceof OffscreenCanvas?c.getContext("2d"):null;if(r){let c=l();c.width=e.width,c.height=e.height;let f=d(c);if(f!=null){let h=e.height,g=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(h=t.resizedHeight,g=t.resizedWidth),t!==void 0){if(u=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");u.tensorFormat="RGBA",u.height=h,u.width=g}else u.tensorFormat="RGBA",u.height=h,u.width=g;f.drawImage(e,0,0),s=f.getImageData(0,0,g,h).data}else throw new Error("Can not access image data")}else if(a){let c,f;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(c=t.resizedHeight,f=t.resizedWidth):(c=e.height,f=e.width),t!==void 0&&(u=t),u.format="RGBA",u.height=c,u.width=f,t!==void 0){let h=l();h.width=f,h.height=c;let g=d(h);if(g!=null)g.putImageData(e,0,0),s=g.getImageData(0,0,f,c).data;else throw new Error("Can not access image data")}else s=e.data}else if(i){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let c=l();c.width=e.width,c.height=e.height;let f=d(c);if(f!=null){let h=e.height,g=e.width;return f.drawImage(e,0,0,g,h),s=f.getImageData(0,0,g,h).data,u.height=h,u.width=g,Hr(s,u)}else throw new Error("Can not access image data")}else{if(n)return new Promise((c,f)=>{let h=l(),g=d(h);if(!e||!g)return f();let y=new Image;y.crossOrigin="Anonymous",y.src=e,y.onload=()=>{h.width=y.width,h.height=y.height,g.drawImage(y,0,0,h.width,h.height);let b=g.getImageData(0,0,h.width,h.height);u.height=h.height,u.width=h.width,c(Hr(b.data,u))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return Hr(s,u);throw new Error("Input data provided is not supported - aborted tensor creation")},np=(e,t)=>{let{width:r,height:a,download:i,dispose:n}=t,s=[1,a,r,4];return new Ue({location:"texture",type:"float32",texture:e,dims:s,download:i,dispose:n})},sp=(e,t)=>{let{dataType:r,dims:a,download:i,dispose:n}=t;return new Ue({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:i,dispose:n})},op=(e,t)=>{let{dataType:r,dims:a,download:i,dispose:n}=t;return new Ue({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:i,dispose:n})},up=(e,t,r)=>new Ue({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Tt,_r,ei,lp,Dg=P(()=>{Tt=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),_r=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),ei=!1,lp=()=>{if(!ei){ei=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(Tt.set("int64",BigInt64Array),_r.set(BigInt64Array,"int64")),t&&(Tt.set("uint64",BigUint64Array),_r.set(BigUint64Array,"uint64")),a?(Tt.set("float16",r),_r.set(r,"float16")):Tt.set("float16",Uint16Array)}}}),dp,pp,Pg=P(()=>{vn(),dp=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},pp=(e,t)=>{switch(e.location){case"cpu":return new Ue(e.type,e.data,t);case"cpu-pinned":return new Ue({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Ue({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Ue({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Ue({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Ue,vn=P(()=>{Mg(),Ng(),Dg(),Pg(),Ue=class{constructor(e,t,r){lp();let a,i;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,i=e.dims,e.location){case"cpu-pinned":{let s=Tt.get(a);if(!s)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,u;if(typeof e=="string")if(a=e,u=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let l=Tt.get(e);if(l===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&l===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${l.name} as data.`);e==="uint64"||e==="int64"?s=l.from(t,BigInt):s=l.from(t)}else if(t instanceof l)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&l!==Uint16Array)s=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${l}`)}else if(u=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let l=typeof e[0];if(l==="string")a="string",s=e;else if(l==="boolean")a="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${l}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",s=Uint8Array.from(e);else{let l=_r.get(e.constructor);if(l===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=l,s=e}if(u===void 0)u=[s.length];else if(!Array.isArray(u))throw new TypeError("A tensor's dims must be a number array");i=u,this.cpuData=s,this.dataLocation="cpu"}let n=dp(i);if(this.cpuData&&n!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(n/2)===this.cpuData.length))throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=i,this.size=n}static async fromImage(e,t){return ip(e,t)}static fromTexture(e,t){return np(e,t)}static fromGpuBuffer(e,t){return sp(e,t)}static fromMLTensor(e,t){return op(e,t)}static fromPinnedBuffer(e,t,r){return up(e,t,r)}toDataURL(e){return rp(this,e)}toImageData(e){return ap(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return pp(this,e)}}}),He,cp=P(()=>{vn(),He=Ue}),ca,ti,nt,Ye,fp=P(()=>{tp(),ca=(e,t)=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||console.timeStamp(`${e}::ORT::${t}`)},ti=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],a=!1;for(let i=0;i<r.length;i++){if(a&&!r[i].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[i].trim().split(" ")[1]}`;t&&(n+=`::${t}`),ca("CPU",n);return}r[i].includes("TRACE_FUNC")&&(a=!0)}},nt=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||ti("BEGIN",e)},Ye=e=>{(typeof Ge.trace>"u"?!Ge.wasm.trace:!Ge.trace)||ti("END",e)}}),hp,Ug=P(()=>{Jd(),cp(),fp(),hp=class mp{constructor(t){this.handler=t}async run(t,r,a){nt();let i={},n={};if(typeof t!="object"||t===null||t instanceof He||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof He)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let d of r){if(typeof d!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(d)===-1)throw new RangeError(`'fetches' contains invalid output name: ${d}.`);i[d]=null}if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let d=!1,c=Object.getOwnPropertyNames(r);for(let f of this.outputNames)if(c.indexOf(f)!==-1){let h=r[f];(h===null||h instanceof He)&&(d=!0,s=!1,i[f]=h)}if(d){if(typeof a=="object"&&a!==null)n=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else n=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let d of this.inputNames)if(typeof t[d]>"u")throw new Error(`input '${d}' is missing in 'feeds'.`);if(s)for(let d of this.outputNames)i[d]=null;let u=await this.handler.run(t,i,n),l={};for(let d in u)if(Object.hasOwnProperty.call(u,d)){let c=u[d];c instanceof He?l[d]=c:l[d]=new He(c.type,c.data,c.dims)}return Ye(),l}async release(){return this.handler.dispose()}static async create(t,r,a,i){nt();let n,s={};if(typeof t=="string"){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let c=t,f=0,h=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(f=r,!Number.isSafeInteger(f))throw new RangeError("'byteOffset' must be an integer.");if(f<0||f>=c.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${c.byteLength}).`);if(h=t.byteLength-f,typeof a=="number"){if(h=a,!Number.isSafeInteger(h))throw new RangeError("'byteLength' must be an integer.");if(h<=0||f+h>c.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${c.byteLength-f}].`);if(typeof i=="object"&&i!==null)s=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");n=new Uint8Array(c,f,h)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[u,l]=await Yd(s),d=await u.createInferenceSessionHandler(n,l);return Ye(),new mp(d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),xn,Wg=P(()=>{Ug(),xn=hp}),Lg=P(()=>{}),qg=P(()=>{}),Vg=P(()=>{}),Gg=P(()=>{}),Hg={};Yt(Hg,{InferenceSession:()=>xn,TRACE:()=>ca,TRACE_FUNC_BEGIN:()=>nt,TRACE_FUNC_END:()=>Ye,Tensor:()=>He,env:()=>ge,registerBackend:()=>Ft});var Je=P(()=>{Ag(),Rg(),Wg(),cp(),Lg(),qg(),fp(),Vg(),Gg()}),kn=P(()=>{}),gp={};Yt(gp,{default:()=>yp});var ri,ai,yp,Fg=P(()=>{xh(),Lt(),Sn(),ri="ort-wasm-proxy-worker",ai=globalThis.self?.name===ri,ai&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":In(r.wasm).then(()=>{Vn(r).then(()=>{postMessage({type:t})},a=>{postMessage({type:t,err:a})})},a=>{postMessage({type:t,err:a})});break;case"init-ep":{let{epName:a,env:i}=r;Gn(i,a).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})});break}case"copy-from":{let{buffer:a}=r,i=ba(a);postMessage({type:t,out:i});break}case"create":{let{model:a,options:i}=r;Hn(a,i).then(n=>{postMessage({type:t,out:n})},n=>{postMessage({type:t,err:n})});break}case"release":Fn(r),postMessage({type:t});break;case"run":{let{sessionId:a,inputIndices:i,inputs:n,outputIndices:s,options:u}=r;jn(a,i,n,s,new Array(s.length).fill(null),u).then(l=>{l.some(d=>d[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:l},Zn([...n,...l]))},l=>{postMessage({type:t,err:l})});break}case"end-profiling":Kn(r),postMessage({type:t});break;default:}}catch(a){postMessage({type:t,err:a})}}),yp=ai?null:e=>new Worker(e??Pe,{type:"module",name:ri})}),_p={};Yt(_p,{default:()=>bp});var ii,ni,bp,go,jg=P(()=>{ni=(ii=import.meta.url,async function(e={}){var t,r,a=e,i=new Promise((o,p)=>{t=o,r=p}),n=typeof window=="object",s=typeof WorkerGlobalScope<"u",u=s&&self.name?.startsWith("em-pthread");a.mountExternalData=(o,p)=>{o.startsWith("./")&&(o=o.substring(2)),(a.Fb||(a.Fb=new Map)).set(o,p)},a.unmountExternalData=()=>{delete a.Fb};var l=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,qc:!0}).buffer.constructor;let d=o=>async(...p)=>{try{if(a.Gb)throw Error("Session already started");let m=a.Gb={ec:p[0],errors:[]},_=await o(...p);if(a.Gb!==m)throw Error("Session mismatch");a.Kb?.flush();let v=m.errors;if(0<v.length){let T=await Promise.all(v);if(T=T.filter(B=>B),0<T.length)throw Error(T.join(`
`))}return _}finally{a.Gb=null}};a.jsepInit=(o,p)=>{if(o==="webgpu"){[a.Kb,a.Vb,a.Zb,a.Lb,a.Yb,a.kb,a.$b,a.bc,a.Wb,a.Xb,a.ac]=p;let m=a.Kb;a.jsepRegisterBuffer=(_,v,T,B)=>m.registerBuffer(_,v,T,B),a.jsepGetBuffer=_=>m.getBuffer(_),a.jsepCreateDownloader=(_,v,T)=>m.createDownloader(_,v,T),a.jsepOnCreateSession=_=>{m.onCreateSession(_)},a.jsepOnReleaseSession=_=>{m.onReleaseSession(_)},a.jsepOnRunStart=_=>m.onRunStart(_),a.cc=(_,v)=>{m.upload(_,v)}}else if(o==="webnn"){let m=p[0];[a.oc,a.Ob,a.webnnEnsureTensor,a.Pb,a.webnnDownloadTensor]=p.slice(1),a.webnnReleaseTensorId=a.Ob,a.webnnUploadTensor=a.Pb,a.webnnOnRunStart=_=>m.onRunStart(_),a.webnnOnRunEnd=m.onRunEnd.bind(m),a.webnnRegisterMLContext=(_,v)=>{m.registerMLContext(_,v)},a.webnnOnReleaseSession=_=>{m.onReleaseSession(_)},a.webnnCreateMLTensorDownloader=(_,v)=>m.createMLTensorDownloader(_,v),a.webnnRegisterMLTensor=(_,v,T,B)=>m.registerMLTensor(_,v,T,B),a.webnnCreateMLContext=_=>m.createMLContext(_),a.webnnRegisterMLConstant=(_,v,T,B,D,q)=>m.registerMLConstant(_,v,T,B,D,a.Fb,q),a.webnnRegisterGraphInput=m.registerGraphInput.bind(m),a.webnnIsGraphInput=m.isGraphInput.bind(m),a.webnnRegisterGraphOutput=m.registerGraphOutput.bind(m),a.webnnIsGraphOutput=m.isGraphOutput.bind(m),a.webnnCreateTemporaryTensor=m.createTemporaryTensor.bind(m),a.webnnIsGraphInputOutputTypeSupported=m.isGraphInputOutputTypeSupported.bind(m)}};let c=()=>{let o=(p,m,_)=>(...v)=>{let T=tt,B=m?.();v=p(...v);let D=m?.();return B!==D&&(p=D,_(B),m=_=null),tt!=T?new Promise((q,Z)=>{Ha={resolve:q,reject:Z}}):v};(()=>{for(let p of["_OrtAppendExecutionProvider","_OrtCreateSession","_OrtRun","_OrtRunWithBinding","_OrtBindInput"])a[p]=o(a[p],()=>a[p],m=>a[p]=m)})(),d!==void 0&&(a._OrtRun=d(a._OrtRun),a._OrtRunWithBinding=d(a._OrtRunWithBinding)),c=void 0};a.asyncInit=()=>{c?.()};var f,h,g=Object.assign({},a),y=(o,p)=>{throw p},b="";(n||s)&&(s?b=self.location.href:typeof document<"u"&&document.currentScript&&(b=document.currentScript.src),ii&&(b=ii),b=b.startsWith("blob:")?"":b.slice(0,b.replace(/[?#].*/,"").lastIndexOf("/")+1),s&&(h=o=>{var p=new XMLHttpRequest;return p.open("GET",o,!1),p.responseType="arraybuffer",p.send(null),new Uint8Array(p.response)}),f=async o=>{if(K(o))return new Promise((m,_)=>{var v=new XMLHttpRequest;v.open("GET",o,!0),v.responseType="arraybuffer",v.onload=()=>{v.status==200||v.status==0&&v.response?m(v.response):_(v.status)},v.onerror=_,v.send(null)});var p=await fetch(o,{credentials:"same-origin"});if(p.ok)return p.arrayBuffer();throw Error(p.status+" : "+p.url)});var k=console.log.bind(console),$=console.error.bind(console),w=k,S=$;Object.assign(a,g),g=null;var x,I,C,E,O,N,U,G,H,J,W,re,Q,V=a.wasmBinary,oe=!1,K=o=>o.startsWith("file://");function ue(){return x.buffer!=E.buffer&&ve(),E}function M(){return x.buffer!=E.buffer&&ve(),O}function L(){return x.buffer!=E.buffer&&ve(),N}function te(){return x.buffer!=E.buffer&&ve(),U}function A(){return x.buffer!=E.buffer&&ve(),G}function ae(){return x.buffer!=E.buffer&&ve(),H}function Be(){return x.buffer!=E.buffer&&ve(),J}function Le(){return x.buffer!=E.buffer&&ve(),Q}if(u){let o=function(p){try{var m=p.data,_=m.Cb;if(_==="load"){let v=[];self.onmessage=T=>v.push(T),self.startWorker=()=>{postMessage({Cb:"loaded"});for(let T of v)o(T);self.onmessage=o};for(let T of m.Sb)a[T]&&!a[T].proxy||(a[T]=(...B)=>{postMessage({Cb:"callHandler",Rb:T,args:B})},T=="print"&&(w=a[T]),T=="printErr"&&(S=a[T]));x=m.lc,ve(),ke(m.mc)}else if(_==="run"){om(m.Bb),Za(m.Bb,0,0,1,0,0),os(),Va(m.Bb),_e||(to(),_e=!0);try{um(m.hc,m.Ib)}catch(v){if(v!="unwind")throw v}}else m.target!=="setimmediate"&&(_==="checkMailbox"?_e&&Rr():_&&(S(`worker: received unknown command ${_}`),S(m)))}catch(v){throw ro(),v}};var ke,_e=!1;S=function(...p){p=p.join(" "),console.error(p)},self.alert=function(...p){postMessage({Cb:"alert",text:p.join(" "),jc:qr()})},self.onunhandledrejection=p=>{throw p.reason||p},self.onmessage=o}function ve(){var o=x.buffer;a.HEAP8=E=new Int8Array(o),a.HEAP16=N=new Int16Array(o),a.HEAPU8=O=new Uint8Array(o),a.HEAPU16=U=new Uint16Array(o),a.HEAP32=G=new Int32Array(o),a.HEAPU32=H=new Uint32Array(o),a.HEAPF32=J=new Float32Array(o),a.HEAPF64=Q=new Float64Array(o),a.HEAP64=W=new BigInt64Array(o),a.HEAPU64=re=new BigUint64Array(o)}function Br(){u?startWorker(a):Y.Da()}u||(x=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0}),ve());var Jt,er=0,tr=null;function es(){if(--er==0&&tr){var o=tr;tr=null,o()}}function pt(o){throw S(o="Aborted("+o+")"),oe=!0,o=new WebAssembly.RuntimeError(o+". Build with -sASSERTIONS for more info."),r(o),o}function ts(){return{a:{L:sm,Aa:nm,b:dm,$:ps,A:hs,pa:ms,X:ys,Z:_s,qa:bs,na:ws,ga:$s,ma:vs,J:xs,Y:ks,V:Ss,oa:Is,W:Ts,va:pm,E:cm,Q:fm,O:mm,D:ym,v:_m,r:bm,P:wm,z:Tm,R:Em,ja:Cm,T:zm,aa:Om,M:Am,F:Bm,ia:Va,sa:Rm,t:Mm,Ca:Nm,w:Um,o:Wm,m:qm,c:Wa,Ba:Vm,n:Gm,j:jm,u:Km,p:Zm,f:Xm,s:Qm,l:Ym,e:Jm,k:eg,h:tg,g:rg,d:ag,da:ig,ea:ng,fa:sg,ba:Ls,ca:qs,N:Vs,xa:ug,ua:dg,i:pg,C:cg,G:fg,ta:lg,x:hg,ra:mg,U:gg,q:og,y:yg,K:_g,S:bg,za:wg,ya:$g,ka:js,la:Ks,_:Na,B:Zs,I:Xs,ha:Qs,H:Ys,a:x,wa:Ma}}}var Aa={840156:(o,p,m,_,v)=>{if(a===void 0||!a.Fb)return 1;if((o=Se(Number(o>>>0))).startsWith("./")&&(o=o.substring(2)),!(o=a.Fb.get(o)))return 2;if(p=Number(p>>>0),m=Number(m>>>0),_=Number(_>>>0),p+m>o.byteLength)return 3;try{let T=o.subarray(p,p+m);switch(v){case 0:M().set(T,_>>>0);break;case 1:a.nc?a.nc(_,T):a.cc(_,T);break;default:return 4}return 0}catch{return 4}},840980:(o,p,m)=>{a.Pb(o,M().subarray(p>>>0,p+m>>>0))},841044:()=>a.oc(),841086:o=>{a.Ob(o)},841123:()=>{a.Wb()},841154:()=>{a.Xb()},841183:()=>{a.ac()},841208:o=>a.Vb(o),841241:o=>a.Zb(o),841273:(o,p,m)=>{a.Lb(Number(o),Number(p),Number(m),!0)},841336:(o,p,m)=>{a.Lb(Number(o),Number(p),Number(m))},841393:()=>typeof wasmOffsetConverter<"u",841450:o=>{a.kb("Abs",o,void 0)},841501:o=>{a.kb("Neg",o,void 0)},841552:o=>{a.kb("Floor",o,void 0)},841605:o=>{a.kb("Ceil",o,void 0)},841657:o=>{a.kb("Reciprocal",o,void 0)},841715:o=>{a.kb("Sqrt",o,void 0)},841767:o=>{a.kb("Exp",o,void 0)},841818:o=>{a.kb("Erf",o,void 0)},841869:o=>{a.kb("Sigmoid",o,void 0)},841924:(o,p,m)=>{a.kb("HardSigmoid",o,{alpha:p,beta:m})},842003:o=>{a.kb("Log",o,void 0)},842054:o=>{a.kb("Sin",o,void 0)},842105:o=>{a.kb("Cos",o,void 0)},842156:o=>{a.kb("Tan",o,void 0)},842207:o=>{a.kb("Asin",o,void 0)},842259:o=>{a.kb("Acos",o,void 0)},842311:o=>{a.kb("Atan",o,void 0)},842363:o=>{a.kb("Sinh",o,void 0)},842415:o=>{a.kb("Cosh",o,void 0)},842467:o=>{a.kb("Asinh",o,void 0)},842520:o=>{a.kb("Acosh",o,void 0)},842573:o=>{a.kb("Atanh",o,void 0)},842626:o=>{a.kb("Tanh",o,void 0)},842678:o=>{a.kb("Not",o,void 0)},842729:(o,p,m)=>{a.kb("Clip",o,{min:p,max:m})},842798:o=>{a.kb("Clip",o,void 0)},842850:(o,p)=>{a.kb("Elu",o,{alpha:p})},842908:o=>{a.kb("Gelu",o,void 0)},842960:o=>{a.kb("Relu",o,void 0)},843012:(o,p)=>{a.kb("LeakyRelu",o,{alpha:p})},843076:(o,p)=>{a.kb("ThresholdedRelu",o,{alpha:p})},843146:(o,p)=>{a.kb("Cast",o,{to:p})},843204:o=>{a.kb("Add",o,void 0)},843255:o=>{a.kb("Sub",o,void 0)},843306:o=>{a.kb("Mul",o,void 0)},843357:o=>{a.kb("Div",o,void 0)},843408:o=>{a.kb("Pow",o,void 0)},843459:o=>{a.kb("Equal",o,void 0)},843512:o=>{a.kb("Greater",o,void 0)},843567:o=>{a.kb("GreaterOrEqual",o,void 0)},843629:o=>{a.kb("Less",o,void 0)},843681:o=>{a.kb("LessOrEqual",o,void 0)},843740:(o,p,m,_,v)=>{a.kb("ReduceMean",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},843915:(o,p,m,_,v)=>{a.kb("ReduceMax",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844089:(o,p,m,_,v)=>{a.kb("ReduceMin",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844263:(o,p,m,_,v)=>{a.kb("ReduceProd",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844438:(o,p,m,_,v)=>{a.kb("ReduceSum",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844612:(o,p,m,_,v)=>{a.kb("ReduceL1",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844785:(o,p,m,_,v)=>{a.kb("ReduceL2",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},844958:(o,p,m,_,v)=>{a.kb("ReduceLogSum",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845135:(o,p,m,_,v)=>{a.kb("ReduceSumSquare",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845315:(o,p,m,_,v)=>{a.kb("ReduceLogSumExp",o,{keepDims:!!p,noopWithEmptyAxes:!!m,axes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},845495:o=>{a.kb("Where",o,void 0)},845548:(o,p,m)=>{a.kb("Transpose",o,{perm:p?Array.from(A().subarray(Number(p)>>>0,Number(m)>>>0)):[]})},845672:(o,p,m,_)=>{a.kb("DepthToSpace",o,{blocksize:p,mode:Se(m),format:_?"NHWC":"NCHW"})},845805:(o,p,m,_)=>{a.kb("DepthToSpace",o,{blocksize:p,mode:Se(m),format:_?"NHWC":"NCHW"})},845938:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce,Gt)=>{a.kb("ConvTranspose",o,{format:q?"NHWC":"NCHW",autoPad:p,dilations:[m],group:_,kernelShape:[v],pads:[T,B],strides:[D],wIsConst:()=>!!ue()[Z>>>0],outputPadding:se?Array.from(A().subarray(Number(se)>>>0,Number(pe)>>>0)):[],outputShape:me?Array.from(A().subarray(Number(me)>>>0,Number(Ce)>>>0)):[],activation:Se(Gt)})},846371:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("ConvTranspose",o,{format:D?"NHWC":"NCHW",autoPad:p,dilations:Array.from(A().subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:_,kernelShape:Array.from(A().subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from(A().subarray(Number(T)>>>0,4+(Number(T)>>>0)>>>0)),strides:Array.from(A().subarray(Number(B)>>>0,2+(Number(B)>>>0)>>>0)),wIsConst:()=>!!ue()[q>>>0],outputPadding:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],outputShape:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[],activation:Se(Ce)})},847032:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce,Gt)=>{a.kb("ConvTranspose",o,{format:q?"NHWC":"NCHW",autoPad:p,dilations:[m],group:_,kernelShape:[v],pads:[T,B],strides:[D],wIsConst:()=>!!ue()[Z>>>0],outputPadding:se?Array.from(A().subarray(Number(se)>>>0,Number(pe)>>>0)):[],outputShape:me?Array.from(A().subarray(Number(me)>>>0,Number(Ce)>>>0)):[],activation:Se(Gt)})},847465:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("ConvTranspose",o,{format:D?"NHWC":"NCHW",autoPad:p,dilations:Array.from(A().subarray(Number(m)>>>0,2+(Number(m)>>>0)>>>0)),group:_,kernelShape:Array.from(A().subarray(Number(v)>>>0,2+(Number(v)>>>0)>>>0)),pads:Array.from(A().subarray(Number(T)>>>0,4+(Number(T)>>>0)>>>0)),strides:Array.from(A().subarray(Number(B)>>>0,2+(Number(B)>>>0)>>>0)),wIsConst:()=>!!ue()[q>>>0],outputPadding:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],outputShape:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[],activation:Se(Ce)})},848126:(o,p)=>{a.kb("GlobalAveragePool",o,{format:p?"NHWC":"NCHW"})},848217:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("AveragePool",o,{format:Ce?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(q)>>>0)):[],pads:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[]})},848696:(o,p)=>{a.kb("GlobalAveragePool",o,{format:p?"NHWC":"NCHW"})},848787:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("AveragePool",o,{format:Ce?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(q)>>>0)):[],pads:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[]})},849266:(o,p)=>{a.kb("GlobalMaxPool",o,{format:p?"NHWC":"NCHW"})},849353:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("MaxPool",o,{format:Ce?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(q)>>>0)):[],pads:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[]})},849828:(o,p)=>{a.kb("GlobalMaxPool",o,{format:p?"NHWC":"NCHW"})},849915:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce)=>{a.kb("MaxPool",o,{format:Ce?"NHWC":"NCHW",auto_pad:p,ceil_mode:m,count_include_pad:_,storage_order:v,dilations:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[],kernel_shape:D?Array.from(A().subarray(Number(D)>>>0,Number(q)>>>0)):[],pads:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],strides:pe?Array.from(A().subarray(Number(pe)>>>0,Number(me)>>>0)):[]})},850390:(o,p,m,_,v)=>{a.kb("Gemm",o,{alpha:p,beta:m,transA:_,transB:v})},850494:o=>{a.kb("MatMul",o,void 0)},850548:(o,p,m,_)=>{a.kb("ArgMax",o,{keepDims:!!p,selectLastIndex:!!m,axis:_})},850656:(o,p,m,_)=>{a.kb("ArgMin",o,{keepDims:!!p,selectLastIndex:!!m,axis:_})},850764:(o,p)=>{a.kb("Softmax",o,{axis:p})},850827:(o,p)=>{a.kb("Concat",o,{axis:p})},850887:(o,p,m,_,v)=>{a.kb("Split",o,{axis:p,numOutputs:m,splitSizes:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},851043:o=>{a.kb("Expand",o,void 0)},851097:(o,p)=>{a.kb("Gather",o,{axis:Number(p)})},851168:(o,p)=>{a.kb("GatherElements",o,{axis:Number(p)})},851247:(o,p)=>{a.kb("GatherND",o,{batch_dims:Number(p)})},851326:(o,p,m,_,v,T,B,D,q,Z,se)=>{a.kb("Resize",o,{antialias:p,axes:m?Array.from(A().subarray(Number(m)>>>0,Number(_)>>>0)):[],coordinateTransformMode:Se(v),cubicCoeffA:T,excludeOutside:B,extrapolationValue:D,keepAspectRatioPolicy:Se(q),mode:Se(Z),nearestMode:Se(se)})},851688:(o,p,m,_,v,T,B)=>{a.kb("Slice",o,{starts:p?Array.from(A().subarray(Number(p)>>>0,Number(m)>>>0)):[],ends:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[],axes:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[]})},851952:o=>{a.kb("Tile",o,void 0)},852004:(o,p,m)=>{a.kb("InstanceNormalization",o,{epsilon:p,format:m?"NHWC":"NCHW"})},852118:(o,p,m)=>{a.kb("InstanceNormalization",o,{epsilon:p,format:m?"NHWC":"NCHW"})},852232:o=>{a.kb("Range",o,void 0)},852285:(o,p)=>{a.kb("Einsum",o,{equation:Se(p)})},852366:(o,p,m,_,v)=>{a.kb("Pad",o,{mode:p,value:m,pads:_?Array.from(A().subarray(Number(_)>>>0,Number(v)>>>0)):[]})},852509:(o,p,m,_,v,T)=>{a.kb("BatchNormalization",o,{epsilon:p,momentum:m,spatial:!!v,trainingMode:!!_,format:T?"NHWC":"NCHW"})},852678:(o,p,m,_,v,T)=>{a.kb("BatchNormalization",o,{epsilon:p,momentum:m,spatial:!!v,trainingMode:!!_,format:T?"NHWC":"NCHW"})},852847:(o,p,m)=>{a.kb("CumSum",o,{exclusive:Number(p),reverse:Number(m)})},852944:(o,p,m)=>{a.kb("DequantizeLinear",o,{axis:p,blockSize:m})},853034:(o,p,m,_,v)=>{a.kb("GridSample",o,{align_corners:p,mode:Se(m),padding_mode:Se(_),format:v?"NHWC":"NCHW"})},853204:(o,p,m,_,v)=>{a.kb("GridSample",o,{align_corners:p,mode:Se(m),padding_mode:Se(_),format:v?"NHWC":"NCHW"})},853374:(o,p)=>{a.kb("ScatterND",o,{reduction:Se(p)})},853459:(o,p,m,_,v,T,B,D,q)=>{a.kb("Attention",o,{numHeads:p,isUnidirectional:m,maskFilterValue:_,scale:v,doRotary:T,qkvHiddenSizes:B?Array.from(A().subarray(Number(D)>>>0,Number(D)+B>>>0)):[],pastPresentShareBuffer:!!q})},853731:o=>{a.kb("BiasAdd",o,void 0)},853786:o=>{a.kb("BiasSplitGelu",o,void 0)},853847:o=>{a.kb("FastGelu",o,void 0)},853903:(o,p,m,_,v,T,B,D,q,Z,se,pe,me,Ce,Gt,kg)=>{a.kb("Conv",o,{format:pe?"NHWC":"NCHW",auto_pad:p,dilations:m?Array.from(A().subarray(Number(m)>>>0,Number(_)>>>0)):[],group:v,kernel_shape:T?Array.from(A().subarray(Number(T)>>>0,Number(B)>>>0)):[],pads:D?Array.from(A().subarray(Number(D)>>>0,Number(q)>>>0)):[],strides:Z?Array.from(A().subarray(Number(Z)>>>0,Number(se)>>>0)):[],w_is_const:()=>!!ue()[Number(me)>>>0],activation:Se(Ce),activation_params:Gt?Array.from(Be().subarray(Number(Gt)>>>0,Number(kg)>>>0)):[]})},854487:o=>{a.kb("Gelu",o,void 0)},854539:(o,p,m,_,v,T,B,D,q)=>{a.kb("GroupQueryAttention",o,{numHeads:p,kvNumHeads:m,scale:_,softcap:v,doRotary:T,rotaryInterleaved:B,smoothSoftmax:D,localWindowSize:q})},854756:(o,p,m,_)=>{a.kb("LayerNormalization",o,{axis:p,epsilon:m,simplified:!!_})},854867:(o,p,m,_)=>{a.kb("LayerNormalization",o,{axis:p,epsilon:m,simplified:!!_})},854978:(o,p,m,_,v,T)=>{a.kb("MatMulNBits",o,{k:p,n:m,accuracyLevel:_,bits:v,blockSize:T})},855105:(o,p,m,_,v,T)=>{a.kb("MultiHeadAttention",o,{numHeads:p,isUnidirectional:m,maskFilterValue:_,scale:v,doRotary:T})},855264:(o,p)=>{a.kb("QuickGelu",o,{alpha:p})},855328:(o,p,m,_,v)=>{a.kb("RotaryEmbedding",o,{interleaved:!!p,numHeads:m,rotaryEmbeddingDim:_,scale:v})},855467:(o,p,m)=>{a.kb("SkipLayerNormalization",o,{epsilon:p,simplified:!!m})},855569:(o,p,m)=>{a.kb("SkipLayerNormalization",o,{epsilon:p,simplified:!!m})},855671:(o,p,m,_)=>{a.kb("GatherBlockQuantized",o,{gatherAxis:p,quantizeAxis:m,blockSize:_})},855792:o=>{a.$b(o)},855826:(o,p)=>a.bc(Number(o),Number(p),a.Gb.ec,a.Gb.errors)};function nm(o,p,m){return Ms(async()=>{await a.Yb(Number(o),Number(p),Number(m))})}function sm(){return typeof wasmOffsetConverter<"u"}class Ba{constructor(p){ho(this,"name","ExitStatus");this.message=`Program terminated with exit(${p})`,this.status=p}}var rs=o=>{o.terminate(),o.onmessage=()=>{}},Ra=[],as=o=>{ft.length==0&&(ls(),us(ft[0]));var p=ft.pop();if(!p)return 6;rr.push(p),vt[o.Bb]=p,p.Bb=o.Bb;var m={Cb:"run",hc:o.fc,Ib:o.Ib,Bb:o.Bb};return p.postMessage(m,o.Nb),0},ct=0,be=(o,p,...m)=>{for(var _=2*m.length,v=Ya(),T=Qa(8*_),B=T>>>3,D=0;D<m.length;D++){var q=m[D];typeof q=="bigint"?(W[B+2*D]=1n,W[B+2*D+1]=q):(W[B+2*D]=0n,Le()[B+2*D+1>>>0]=q)}return o=ao(o,0,_,T,p),Gr(v),o};function Ma(o){if(u)return be(0,1,o);if(C=o,!(0<ct)){for(var p of rr)rs(p);for(p of ft)rs(p);ft=[],rr=[],vt={},oe=!0}y(0,new Ba(o))}function is(o){if(u)return be(1,0,o);Na(o)}var Na=o=>{if(C=o,u)throw is(o),"unwind";Ma(o)},ft=[],rr=[],ns=[],vt={},ss=o=>{var p=o.Bb;delete vt[p],ft.push(o),rr.splice(rr.indexOf(o),1),o.Bb=0,io(p)};function os(){ns.forEach(o=>o())}var us=o=>new Promise(p=>{o.onmessage=v=>{var T=(v=v.data).Cb;if(v.Hb&&v.Hb!=qr()){var B=vt[v.Hb];B?B.postMessage(v,v.Nb):S(`Internal error! Worker sent a message "${T}" to target pthread ${v.Hb}, but that thread no longer exists!`)}else T==="checkMailbox"?Rr():T==="spawnThread"?as(v):T==="cleanupThread"?ss(vt[v.ic]):T==="loaded"?(o.loaded=!0,p(o)):T==="alert"?alert(`Thread ${v.jc}: ${v.text}`):v.target==="setimmediate"?o.postMessage(v):T==="callHandler"?a[v.Rb](...v.args):T&&S(`worker sent an unknown command ${T}`)},o.onerror=v=>{throw S(`worker sent an error! ${v.filename}:${v.lineno}: ${v.message}`),v};var m,_=[];for(m of[])a.propertyIsEnumerable(m)&&_.push(m);o.postMessage({Cb:"load",Sb:_,lc:x,mc:I})});function ls(){var o=new Worker((()=>{let p=URL;return import.meta.url>"file:"&&import.meta.url<"file;"?new p("ort.webgpu.bundle.min.mjs",import.meta.url):new URL(import.meta.url)})(),{type:"module",workerData:"em-pthread",name:"em-pthread"});ft.push(o)}var om=o=>{ve();var p=ae()[o+52>>>2>>>0];o=ae()[o+56>>>2>>>0],oo(p,p-o),Gr(p)},um=(o,p)=>{ct=0,o=uo(o,p),0<ct?C=o:Xa(o)};class lm{constructor(p){this.Jb=p-24}}function dm(o,p,m){var _=new lm(o>>>=0);throw p>>>=0,m>>>=0,ae()[_.Jb+16>>>2>>>0]=0,ae()[_.Jb+4>>>2>>>0]=p,ae()[_.Jb+8>>>2>>>0]=m,o}function ds(o,p,m,_){return u?be(2,1,o,p,m,_):ps(o,p,m,_)}function ps(o,p,m,_){if(o>>>=0,m>>>=0,_>>>=0,l===void 0)return 6;var v=[];return u&&v.length===0?ds(o,p>>>=0,m,_):(o={fc:m,Bb:o,Ib:_,Nb:v},u?(o.Cb="spawnThread",postMessage(o,v),0):as(o))}var cs=typeof TextDecoder<"u"?new TextDecoder:void 0,fs=(o,p=0,m=NaN)=>{var _=(p>>>=0)+m;for(m=p;o[m]&&!(m>=_);)++m;if(16<m-p&&o.buffer&&cs)return cs.decode(o.buffer instanceof ArrayBuffer?o.subarray(p,m):o.slice(p,m));for(_="";p<m;){var v=o[p++];if(128&v){var T=63&o[p++];if((224&v)==192)_+=String.fromCharCode((31&v)<<6|T);else{var B=63&o[p++];65536>(v=(240&v)==224?(15&v)<<12|T<<6|B:(7&v)<<18|T<<12|B<<6|63&o[p++])?_+=String.fromCharCode(v):(v-=65536,_+=String.fromCharCode(55296|v>>10,56320|1023&v))}}else _+=String.fromCharCode(v)}return _},Se=(o,p)=>(o>>>=0)?fs(M(),o,p):"";function hs(o,p,m){return u?be(3,1,o,p,m):0}function ms(o,p){if(u)return be(4,1,o,p)}var gs=o=>{for(var p=0,m=0;m<o.length;++m){var _=o.charCodeAt(m);127>=_?p++:2047>=_?p+=2:55296<=_&&57343>=_?(p+=4,++m):p+=3}return p},Vt=(o,p,m)=>{var _=M();if(p>>>=0,0<m){var v=p;m=p+m-1;for(var T=0;T<o.length;++T){var B=o.charCodeAt(T);if(55296<=B&&57343>=B&&(B=65536+((1023&B)<<10)|1023&o.charCodeAt(++T)),127>=B){if(p>=m)break;_[p++>>>0]=B}else{if(2047>=B){if(p+1>=m)break;_[p++>>>0]=192|B>>6}else{if(65535>=B){if(p+2>=m)break;_[p++>>>0]=224|B>>12}else{if(p+3>=m)break;_[p++>>>0]=240|B>>18,_[p++>>>0]=128|B>>12&63}_[p++>>>0]=128|B>>6&63}_[p++>>>0]=128|63&B}}_[p>>>0]=0,o=p-v}else o=0;return o};function ys(o,p){if(u)return be(5,1,o,p)}function _s(o,p,m){if(u)return be(6,1,o,p,m)}function bs(o,p,m){return u?be(7,1,o,p,m):0}function ws(o,p){if(u)return be(8,1,o,p)}function $s(o,p,m){if(u)return be(9,1,o,p,m)}function vs(o,p,m,_){if(u)return be(10,1,o,p,m,_)}function xs(o,p,m,_){if(u)return be(11,1,o,p,m,_)}function ks(o,p,m,_){if(u)return be(12,1,o,p,m,_)}function Ss(o){if(u)return be(13,1,o)}function Is(o,p){if(u)return be(14,1,o,p)}function Ts(o,p,m){if(u)return be(15,1,o,p,m)}var Es,ht,pm=()=>pt(""),et=o=>{for(var p="";M()[o>>>0];)p+=Es[M()[o++>>>0]];return p},Da={},Pa={};function st(o,p,m={}){return function(_,v,T={}){var B=v.name;if(!_)throw new ht(`type "${B}" must have a positive integer typeid pointer`);if(Pa.hasOwnProperty(_)){if(T.Tb)return;throw new ht(`Cannot register type '${B}' twice`)}Pa[_]=v,Da.hasOwnProperty(_)&&(v=Da[_],delete Da[_],v.forEach(D=>D()))}(o,p,m)}var Cs=(o,p,m)=>{switch(p){case 1:return m?_=>ue()[_>>>0]:_=>M()[_>>>0];case 2:return m?_=>L()[_>>>1>>>0]:_=>te()[_>>>1>>>0];case 4:return m?_=>A()[_>>>2>>>0]:_=>ae()[_>>>2>>>0];case 8:return m?_=>W[_>>>3]:_=>re[_>>>3];default:throw new TypeError(`invalid integer width (${p}): ${o}`)}};function cm(o,p,m){m>>>=0,st(o>>>=0,{name:p=et(p>>>0),fromWireType:_=>_,toWireType:function(_,v){if(typeof v!="bigint"&&typeof v!="number")throw v=v===null?"null":(_=typeof v)=="object"||_==="array"||_==="function"?v.toString():""+v,new TypeError(`Cannot convert "${v}" to ${this.name}`);return typeof v=="number"&&(v=BigInt(v)),v},Db:mt,readValueFromPointer:Cs(p,m,p.indexOf("u")==-1),Eb:null})}var mt=8;function fm(o,p,m,_){st(o>>>=0,{name:p=et(p>>>0),fromWireType:function(v){return!!v},toWireType:function(v,T){return T?m:_},Db:mt,readValueFromPointer:function(v){return this.fromWireType(M()[v>>>0])},Eb:null})}var Ua=[],ot=[];function Wa(o){9<(o>>>=0)&&--ot[o+1]==0&&(ot[o]=void 0,Ua.push(o))}var Re=o=>{if(!o)throw new ht("Cannot use deleted val. handle = "+o);return ot[o]},qe=o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let p=Ua.pop()||ot.length;return ot[p]=o,ot[p+1]=1,p}};function La(o){return this.fromWireType(ae()[o>>>2>>>0])}var hm={name:"emscripten::val",fromWireType:o=>{var p=Re(o);return Wa(o),p},toWireType:(o,p)=>qe(p),Db:mt,readValueFromPointer:La,Eb:null};function mm(o){return st(o>>>0,hm)}var gm=(o,p)=>{switch(p){case 4:return function(m){return this.fromWireType(Be()[m>>>2>>>0])};case 8:return function(m){return this.fromWireType(Le()[m>>>3>>>0])};default:throw new TypeError(`invalid float width (${p}): ${o}`)}};function ym(o,p,m){m>>>=0,st(o>>>=0,{name:p=et(p>>>0),fromWireType:_=>_,toWireType:(_,v)=>v,Db:mt,readValueFromPointer:gm(p,m),Eb:null})}function _m(o,p,m,_,v){if(o>>>=0,m>>>=0,p=et(p>>>0),v===-1&&(v=4294967295),v=D=>D,_===0){var T=32-8*m;v=D=>D<<T>>>T}var B=p.includes("unsigned")?function(D,q){return q>>>0}:function(D,q){return q};st(o,{name:p,fromWireType:v,toWireType:B,Db:mt,readValueFromPointer:Cs(p,m,_!==0),Eb:null})}function bm(o,p,m){function _(T){var B=ae()[T>>>2>>>0];return T=ae()[T+4>>>2>>>0],new v(ue().buffer,T,B)}var v=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][p];st(o>>>=0,{name:m=et(m>>>0),fromWireType:_,Db:mt,readValueFromPointer:_},{Tb:!0})}function wm(o,p){st(o>>>=0,{name:p=et(p>>>0),fromWireType:function(m){for(var _,v=ae()[m>>>2>>>0],T=m+4,B=T,D=0;D<=v;++D){var q=T+D;D!=v&&M()[q>>>0]!=0||(B=Se(B,q-B),_===void 0?_=B:(_+="\0",_+=B),B=q+1)}return rt(m),_},toWireType:function(m,_){_ instanceof ArrayBuffer&&(_=new Uint8Array(_));var v=typeof _=="string";if(!(v||_ instanceof Uint8Array||_ instanceof Uint8ClampedArray||_ instanceof Int8Array))throw new ht("Cannot pass non-string to std::string");var T=v?gs(_):_.length,B=Vr(4+T+1),D=B+4;if(ae()[B>>>2>>>0]=T,v)Vt(_,D,T+1);else if(v)for(v=0;v<T;++v){var q=_.charCodeAt(v);if(255<q)throw rt(B),new ht("String has UTF-16 code units that do not fit in 8 bits");M()[D+v>>>0]=q}else for(v=0;v<T;++v)M()[D+v>>>0]=_[v];return m!==null&&m.push(rt,B),B},Db:mt,readValueFromPointer:La,Eb(m){rt(m)}})}var zs=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,$m=(o,p)=>{for(var m=o>>1,_=m+p/2;!(m>=_)&&te()[m>>>0];)++m;if(32<(m<<=1)-o&&zs)return zs.decode(M().slice(o,m));for(m="",_=0;!(_>=p/2);++_){var v=L()[o+2*_>>>1>>>0];if(v==0)break;m+=String.fromCharCode(v)}return m},vm=(o,p,m)=>{if(m??(m=2147483647),2>m)return 0;var _=p;m=(m-=2)<2*o.length?m/2:o.length;for(var v=0;v<m;++v){var T=o.charCodeAt(v);L()[p>>>1>>>0]=T,p+=2}return L()[p>>>1>>>0]=0,p-_},xm=o=>2*o.length,km=(o,p)=>{for(var m=0,_="";!(m>=p/4);){var v=A()[o+4*m>>>2>>>0];if(v==0)break;++m,65536<=v?(v-=65536,_+=String.fromCharCode(55296|v>>10,56320|1023&v)):_+=String.fromCharCode(v)}return _},Sm=(o,p,m)=>{if(p>>>=0,m??(m=2147483647),4>m)return 0;var _=p;m=_+m-4;for(var v=0;v<o.length;++v){var T=o.charCodeAt(v);if(55296<=T&&57343>=T&&(T=65536+((1023&T)<<10)|1023&o.charCodeAt(++v)),A()[p>>>2>>>0]=T,(p+=4)+4>m)break}return A()[p>>>2>>>0]=0,p-_},Im=o=>{for(var p=0,m=0;m<o.length;++m){var _=o.charCodeAt(m);55296<=_&&57343>=_&&++m,p+=4}return p};function Tm(o,p,m){if(o>>>=0,p>>>=0,m=et(m>>>=0),p===2)var _=$m,v=vm,T=xm,B=D=>te()[D>>>1>>>0];else p===4&&(_=km,v=Sm,T=Im,B=D=>ae()[D>>>2>>>0]);st(o,{name:m,fromWireType:D=>{for(var q,Z=ae()[D>>>2>>>0],se=D+4,pe=0;pe<=Z;++pe){var me=D+4+pe*p;pe!=Z&&B(me)!=0||(se=_(se,me-se),q===void 0?q=se:(q+="\0",q+=se),se=me+p)}return rt(D),q},toWireType:(D,q)=>{if(typeof q!="string")throw new ht(`Cannot pass non-string to C++ string type ${m}`);var Z=T(q),se=Vr(4+Z+p);return ae()[se>>>2>>>0]=Z/p,v(q,se+4,Z+p),D!==null&&D.push(rt,se),se},Db:mt,readValueFromPointer:La,Eb(D){rt(D)}})}function Em(o,p){st(o>>>=0,{Ub:!0,name:p=et(p>>>0),Db:0,fromWireType:()=>{},toWireType:()=>{}})}function Cm(o){Za(o>>>0,!s,1,!n,131072,!1),os()}var qa=o=>{if(!oe)try{if(o(),!(0<ct))try{u?Xa(C):Na(C)}catch(p){p instanceof Ba||p=="unwind"||y(0,p)}}catch(p){p instanceof Ba||p=="unwind"||y(0,p)}};function Va(o){o>>>=0,typeof Atomics.kc=="function"&&(Atomics.kc(A(),o>>>2,o).value.then(Rr),o+=128,Atomics.store(A(),o>>>2,1))}var Rr=()=>{var o=qr();o&&(Va(o),qa(so))};function zm(o,p){(o>>>=0)==p>>>0?setTimeout(Rr):u?postMessage({Hb:o,Cb:"checkMailbox"}):(o=vt[o])&&o.postMessage({Cb:"checkMailbox"})}var Ga=[];function Om(o,p,m,_,v){for(p>>>=0,_/=2,Ga.length=_,m=v>>>0>>>3,v=0;v<_;v++)Ga[v]=W[m+2*v]?W[m+2*v+1]:Le()[m+2*v+1>>>0];return(p?Aa[p]:xg[o])(...Ga)}var Am=()=>{ct=0};function Bm(o){o>>>=0,u?postMessage({Cb:"cleanupThread",ic:o}):ss(vt[o])}function Rm(o){}var Mr=(o,p)=>{var m=Pa[o];if(m===void 0)throw o=eo(o),m=et(o),rt(o),new ht(`${p} has unknown type ${m}`);return m},Os=(o,p,m)=>{var _=[];return o=o.toWireType(_,m),_.length&&(ae()[p>>>2>>>0]=qe(_)),o};function Mm(o,p,m){return p>>>=0,m>>>=0,o=Re(o>>>0),p=Mr(p,"emval::as"),Os(p,m,o)}function Nm(o,p){return p>>>=0,o=Re(o>>>0),(p=Mr(p,"emval::as")).toWireType(null,o)}var Nr=o=>{try{o()}catch(p){pt(p)}},gt=0,tt=null,As=0,Dr=[],Bs={},Rs={},Dm=0,Ha=null,Pm=[];function Ms(o){return function(p){if(!oe){if(gt===0){var m=!1,_=!1;p((v=0)=>{if(!oe&&(As=v,m=!0,_)){gt=2,Nr(()=>co(tt)),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.resume(),v=!1;try{var T=function(){var q=A()[tt+8>>>2>>>0];return q=Y[Rs[q]],--ct,q()}()}catch(q){T=q,v=!0}var B=!1;if(!tt){var D=Ha;D&&(Ha=null,(v?D.reject:D.resolve)(T),B=!0)}if(v&&!B)throw T}}),_=!0,m||(gt=1,tt=function(){var v=Vr(65548),T=v+12;ae()[v>>>2>>>0]=T,ae()[v+4>>>2>>>0]=T+65536,T=Dr[0];var B=Bs[T];return B===void 0&&(B=Dm++,Bs[T]=B,Rs[B]=T),T=B,A()[v+8>>>2>>>0]=T,v}(),typeof MainLoop<"u"&&MainLoop.Qb&&MainLoop.pause(),Nr(()=>lo(tt)))}else gt===2?(gt=0,Nr(fo),rt(tt),tt=null,Pm.forEach(qa)):pt(`invalid state: ${gt}`);return As}}(p=>{o().then(p)})}function Um(o){return o>>>=0,Ms(async()=>{var p=await Re(o);return qe(p)})}var Pr=[];function Wm(o,p,m,_){return m>>>=0,_>>>=0,(o=Pr[o>>>0])(null,p=Re(p>>>0),m,_)}var Lm={},Ur=o=>{var p=Lm[o];return p===void 0?et(o):p};function qm(o,p,m,_,v){return m>>>=0,_>>>=0,v>>>=0,(o=Pr[o>>>0])(p=Re(p>>>0),p[m=Ur(m)],_,v)}function Vm(o,p){return p>>>=0,(o=Re(o>>>0))==Re(p)}var Ns=()=>typeof globalThis=="object"?globalThis:Function("return this")();function Gm(o){return(o>>>=0)==0?qe(Ns()):(o=Ur(o),qe(Ns()[o]))}var Hm=o=>{var p=Pr.length;return Pr.push(o),p},Fm=(o,p)=>{for(var m=Array(o),_=0;_<o;++_)m[_]=Mr(ae()[p+4*_>>>2>>>0],"parameter "+_);return m},Ds=(o,p)=>Object.defineProperty(p,"name",{value:o});function jm(o,p,m){var _=(p=Fm(o,p>>>0)).shift();o--;var v=`return function (obj, func, destructorsRef, args) {
`,T=0,B=[];m===0&&B.push("obj");for(var D=["retType"],q=[_],Z=0;Z<o;++Z)B.push("arg"+Z),D.push("argType"+Z),q.push(p[Z]),v+=`  var arg${Z} = argType${Z}.readValueFromPointer(args${T?"+"+T:""});
`,T+=p[Z].Db;return v+=`  var rv = ${m===1?"new func":"func.call"}(${B.join(", ")});
`,_.Ub||(D.push("emval_returnValue"),q.push(Os),v+=`  return emval_returnValue(retType, destructorsRef, rv);
`),D.push(v+`};
`),o=function(se){var pe=Function;if(!(pe instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof pe} which is not a function`);var me=Ds(pe.name||"unknownFunctionName",function(){});return me.prototype=pe.prototype,me=new me,(se=pe.apply(me,se))instanceof Object?se:me}(D)(...q),m=`methodCaller<(${p.map(se=>se.name).join(", ")}) => ${_.name}>`,Hm(Ds(m,o))}function Km(o){return o=Ur(o>>>0),qe(a[o])}function Zm(o,p){return p>>>=0,o=Re(o>>>0),p=Re(p),qe(o[p])}function Xm(o){9<(o>>>=0)&&(ot[o+1]+=1)}function Qm(){return qe([])}function Ym(o){o=Re(o>>>0);for(var p=Array(o.length),m=0;m<o.length;m++)p[m]=o[m];return qe(p)}function Jm(o){return qe(Ur(o>>>0))}function eg(){return qe({})}function tg(o){for(var p=Re(o>>>=0);p.length;){var m=p.pop();p.pop()(m)}Wa(o)}function rg(o,p,m){p>>>=0,m>>>=0,o=Re(o>>>0),p=Re(p),m=Re(m),o[p]=m}function ag(o,p){return p>>>=0,o=(o=Mr(o>>>0,"_emval_take_value")).readValueFromPointer(p),qe(o)}function ig(o,p){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),p>>>=0,o=new Date(1e3*o),A()[p>>>2>>>0]=o.getUTCSeconds(),A()[p+4>>>2>>>0]=o.getUTCMinutes(),A()[p+8>>>2>>>0]=o.getUTCHours(),A()[p+12>>>2>>>0]=o.getUTCDate(),A()[p+16>>>2>>>0]=o.getUTCMonth(),A()[p+20>>>2>>>0]=o.getUTCFullYear()-1900,A()[p+24>>>2>>>0]=o.getUTCDay(),o=(o.getTime()-Date.UTC(o.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,A()[p+28>>>2>>>0]=o}var Ps=o=>o%4==0&&(o%100!=0||o%400==0),Us=[0,31,60,91,121,152,182,213,244,274,305,335],Ws=[0,31,59,90,120,151,181,212,243,273,304,334];function ng(o,p){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),p>>>=0,o=new Date(1e3*o),A()[p>>>2>>>0]=o.getSeconds(),A()[p+4>>>2>>>0]=o.getMinutes(),A()[p+8>>>2>>>0]=o.getHours(),A()[p+12>>>2>>>0]=o.getDate(),A()[p+16>>>2>>>0]=o.getMonth(),A()[p+20>>>2>>>0]=o.getFullYear()-1900,A()[p+24>>>2>>>0]=o.getDay();var m=(Ps(o.getFullYear())?Us:Ws)[o.getMonth()]+o.getDate()-1|0;A()[p+28>>>2>>>0]=m,A()[p+36>>>2>>>0]=-60*o.getTimezoneOffset(),m=new Date(o.getFullYear(),6,1).getTimezoneOffset();var _=new Date(o.getFullYear(),0,1).getTimezoneOffset();o=0|(m!=_&&o.getTimezoneOffset()==Math.min(_,m)),A()[p+32>>>2>>>0]=o}function sg(o){o>>>=0;var p=new Date(A()[o+20>>>2>>>0]+1900,A()[o+16>>>2>>>0],A()[o+12>>>2>>>0],A()[o+8>>>2>>>0],A()[o+4>>>2>>>0],A()[o>>>2>>>0],0),m=A()[o+32>>>2>>>0],_=p.getTimezoneOffset(),v=new Date(p.getFullYear(),6,1).getTimezoneOffset(),T=new Date(p.getFullYear(),0,1).getTimezoneOffset(),B=Math.min(T,v);return 0>m?A()[o+32>>>2>>>0]=+(v!=T&&B==_):0<m!=(B==_)&&(v=Math.max(T,v),p.setTime(p.getTime()+6e4*((0<m?B:v)-_))),A()[o+24>>>2>>>0]=p.getDay(),m=(Ps(p.getFullYear())?Us:Ws)[p.getMonth()]+p.getDate()-1|0,A()[o+28>>>2>>>0]=m,A()[o>>>2>>>0]=p.getSeconds(),A()[o+4>>>2>>>0]=p.getMinutes(),A()[o+8>>>2>>>0]=p.getHours(),A()[o+12>>>2>>>0]=p.getDate(),A()[o+16>>>2>>>0]=p.getMonth(),A()[o+20>>>2>>>0]=p.getYear(),o=p.getTime(),BigInt(isNaN(o)?-1:o/1e3)}function Ls(o,p,m,_,v,T,B){return u?be(16,1,o,p,m,_,v,T,B):-52}function qs(o,p,m,_,v,T){if(u)return be(17,1,o,p,m,_,v,T)}var ar={},og=()=>performance.timeOrigin+performance.now();function Vs(o,p){if(u)return be(18,1,o,p);if(ar[o]&&(clearTimeout(ar[o].id),delete ar[o]),!p)return 0;var m=setTimeout(()=>{delete ar[o],qa(()=>no(o,performance.timeOrigin+performance.now()))},p);return ar[o]={id:m,rc:p},0}function ug(o,p,m,_){o>>>=0,p>>>=0,m>>>=0,_>>>=0;var v=new Date().getFullYear(),T=new Date(v,0,1).getTimezoneOffset();v=new Date(v,6,1).getTimezoneOffset();var B=Math.max(T,v);ae()[o>>>2>>>0]=60*B,A()[p>>>2>>>0]=+(T!=v),o=(p=D=>{var q=Math.abs(D);return`UTC${0<=D?"-":"+"}${String(Math.floor(q/60)).padStart(2,"0")}${String(q%60).padStart(2,"0")}`})(T),p=p(v),v<T?(Vt(o,m,17),Vt(p,_,17)):(Vt(o,_,17),Vt(p,m,17))}var lg=()=>Date.now();function dg(o,p,m){return 0<=o&&3>=o?(o===0?o=Date.now():o=performance.timeOrigin+performance.now(),W[m>>>0>>>3]=BigInt(Math.round(1e6*o)),0):28}var Fa=[],Gs=(o,p)=>{Fa.length=0;for(var m;m=M()[o++>>>0];){var _=m!=105;p+=(_&=m!=112)&&p%8?4:0,Fa.push(m==112?ae()[p>>>2>>>0]:m==106?W[p>>>3]:m==105?A()[p>>>2>>>0]:Le()[p>>>3>>>0]),p+=_?8:4}return Fa};function pg(o,p,m){return o>>>=0,p=Gs(p>>>0,m>>>0),Aa[o](...p)}function cg(o,p,m){return o>>>=0,p=Gs(p>>>0,m>>>0),Aa[o](...p)}var fg=()=>{};function hg(o,p){return S(Se(o>>>0,p>>>0))}var mg=()=>{throw ct+=1,"unwind"};function gg(){return 4294901760}var yg=()=>navigator.hardwareConcurrency;function _g(){return pt("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function bg(o){o>>>=0;var p=M().length;if(o<=p||4294901760<o)return!1;for(var m=1;4>=m;m*=2){var _=p*(1+.2/m);_=Math.min(_,o+100663296);e:{_=(Math.min(4294901760,65536*Math.ceil(Math.max(o,_)/65536))-x.buffer.byteLength+65535)/65536|0;try{x.grow(_),ve();var v=1;break e}catch{}v=void 0}if(v)return!0}return!1}var Wr=()=>(pt("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),ir={},Hs=o=>{o.forEach(p=>{Wr()})};function wg(){var o=Error().stack.toString().split(`
`);return o[0]=="Error"&&o.shift(),Hs(o),ir.Mb=Wr(),ir.dc=o,ir.Mb}function $g(o,p,m){if(o>>>=0,p>>>=0,ir.Mb==o)var _=ir.dc;else(_=Error().stack.toString().split(`
`))[0]=="Error"&&_.shift(),Hs(_);for(var v=3;_[v]&&Wr()!=o;)++v;for(o=0;o<m&&_[o+v];++o)A()[p+4*o>>>2>>>0]=Wr();return o}var ja,Ka={},Fs=()=>{if(!ja){var o,p={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:"./this.program"};for(o in Ka)Ka[o]===void 0?delete p[o]:p[o]=Ka[o];var m=[];for(o in p)m.push(`${o}=${p[o]}`);ja=m}return ja};function js(o,p){if(u)return be(19,1,o,p);o>>>=0,p>>>=0;var m=0;return Fs().forEach((_,v)=>{var T=p+m;for(v=ae()[o+4*v>>>2>>>0]=T,T=0;T<_.length;++T)ue()[v++>>>0]=_.charCodeAt(T);ue()[v>>>0]=0,m+=_.length+1}),0}function Ks(o,p){if(u)return be(20,1,o,p);o>>>=0,p>>>=0;var m=Fs();ae()[o>>>2>>>0]=m.length;var _=0;return m.forEach(v=>_+=v.length+1),ae()[p>>>2>>>0]=_,0}function Zs(o){return u?be(21,1,o):52}function Xs(o,p,m,_){return u?be(22,1,o,p,m,_):52}function Qs(o,p,m,_){return u?be(23,1,o,p,m,_):70}var vg=[null,[],[]];function Ys(o,p,m,_){if(u)return be(24,1,o,p,m,_);p>>>=0,m>>>=0,_>>>=0;for(var v=0,T=0;T<m;T++){var B=ae()[p>>>2>>>0],D=ae()[p+4>>>2>>>0];p+=8;for(var q=0;q<D;q++){var Z=M()[B+q>>>0],se=vg[o];Z===0||Z===10?((o===1?w:S)(fs(se)),se.length=0):se.push(Z)}v+=D}return ae()[_>>>2>>>0]=v,0}u||function(){for(var o=a.numThreads-1;o--;)ls();Ra.unshift(()=>{er++,function(p){u?p():Promise.all(ft.map(us)).then(p)}(()=>es())})}();for(var Js=Array(256),Lr=0;256>Lr;++Lr)Js[Lr]=String.fromCharCode(Lr);Es=Js,ht=a.BindingError=class extends Error{constructor(o){super(o),this.name="BindingError"}},a.InternalError=class extends Error{constructor(o){super(o),this.name="InternalError"}},ot.push(0,1,void 0,1,null,1,!0,1,!1,1),a.count_emval_handles=()=>ot.length/2-5-Ua.length;var Y,xg=[Ma,is,ds,hs,ms,ys,_s,bs,ws,$s,vs,xs,ks,Ss,Is,Ts,Ls,qs,Vs,js,Ks,Zs,Xs,Qs,Ys];(async function(){function o(_,v){return Y=_.exports,Y=function(){var T=Y,B={};for(let[D,q]of Object.entries(T))B[D]=typeof q=="function"?(...Z)=>{Dr.push(D);try{return q(...Z)}finally{oe||(Dr.pop(),tt&&gt===1&&Dr.length===0&&(gt=0,ct+=1,Nr(po),typeof Fibers<"u"&&Fibers.sc()))}}:q;return B}(),Y=function(){var T=Y,B=q=>Z=>q(Z)>>>0,D=q=>()=>q()>>>0;return(T=Object.assign({},T)).Ea=B(T.Ea),T.gb=D(T.gb),T.ib=B(T.ib),T.ub=B(T.ub),T.vb=D(T.vb),T.__cxa_get_exception_ptr=B(T.__cxa_get_exception_ptr),T}(),ns.push(Y.jb),I=v,es(),Y}er++;var p=ts();if(a.instantiateWasm)return new Promise(_=>{a.instantiateWasm(p,(v,T)=>{o(v,T),_(v.exports)})});if(u)return new Promise(_=>{ke=v=>{var T=new WebAssembly.Instance(v,ts());_(o(T,v))}});Jt??(Jt=a.locateFile?a.locateFile?a.locateFile("ort-wasm-simd-threaded.jsep.wasm",b):b+"ort-wasm-simd-threaded.jsep.wasm":new URL(""+new URL("ort-wasm-simd-threaded.jsep-CLPRrI3A.wasm",import.meta.url).href,import.meta.url).href);try{var m=await async function(_){var v=Jt;if(!V&&typeof WebAssembly.instantiateStreaming=="function"&&!K(v))try{var T=fetch(v,{credentials:"same-origin"});return await WebAssembly.instantiateStreaming(T,_)}catch(B){S(`wasm streaming compile failed: ${B}`),S("falling back to ArrayBuffer instantiation")}return async function(B,D){try{var q=await async function(Z){if(!V)try{var se=await f(Z);return new Uint8Array(se)}catch{}if(Z==Jt&&V)Z=new Uint8Array(V);else{if(!h)throw"both async and sync fetching of the wasm failed";Z=h(Z)}return Z}(B);return await WebAssembly.instantiate(q,D)}catch(Z){S(`failed to asynchronously prepare wasm: ${Z}`),pt(Z)}}(v,_)}(p);return o(m.instance,m.module)}catch(_){return r(_),Promise.reject(_)}})();var eo=o=>(eo=Y.Ea)(o),to=()=>(to=Y.Fa)();a._OrtInit=(o,p)=>(a._OrtInit=Y.Ga)(o,p),a._OrtGetLastError=(o,p)=>(a._OrtGetLastError=Y.Ha)(o,p),a._OrtCreateSessionOptions=(o,p,m,_,v,T,B,D,q,Z)=>(a._OrtCreateSessionOptions=Y.Ia)(o,p,m,_,v,T,B,D,q,Z),a._OrtAppendExecutionProvider=(o,p,m,_,v)=>(a._OrtAppendExecutionProvider=Y.Ja)(o,p,m,_,v),a._OrtAddFreeDimensionOverride=(o,p,m)=>(a._OrtAddFreeDimensionOverride=Y.Ka)(o,p,m),a._OrtAddSessionConfigEntry=(o,p,m)=>(a._OrtAddSessionConfigEntry=Y.La)(o,p,m),a._OrtReleaseSessionOptions=o=>(a._OrtReleaseSessionOptions=Y.Ma)(o),a._OrtCreateSession=(o,p,m)=>(a._OrtCreateSession=Y.Na)(o,p,m),a._OrtReleaseSession=o=>(a._OrtReleaseSession=Y.Oa)(o),a._OrtGetInputOutputCount=(o,p,m)=>(a._OrtGetInputOutputCount=Y.Pa)(o,p,m),a._OrtGetInputOutputMetadata=(o,p,m,_)=>(a._OrtGetInputOutputMetadata=Y.Qa)(o,p,m,_),a._OrtFree=o=>(a._OrtFree=Y.Ra)(o),a._OrtCreateTensor=(o,p,m,_,v,T)=>(a._OrtCreateTensor=Y.Sa)(o,p,m,_,v,T),a._OrtGetTensorData=(o,p,m,_,v)=>(a._OrtGetTensorData=Y.Ta)(o,p,m,_,v),a._OrtReleaseTensor=o=>(a._OrtReleaseTensor=Y.Ua)(o),a._OrtCreateRunOptions=(o,p,m,_)=>(a._OrtCreateRunOptions=Y.Va)(o,p,m,_),a._OrtAddRunConfigEntry=(o,p,m)=>(a._OrtAddRunConfigEntry=Y.Wa)(o,p,m),a._OrtReleaseRunOptions=o=>(a._OrtReleaseRunOptions=Y.Xa)(o),a._OrtCreateBinding=o=>(a._OrtCreateBinding=Y.Ya)(o),a._OrtBindInput=(o,p,m)=>(a._OrtBindInput=Y.Za)(o,p,m),a._OrtBindOutput=(o,p,m,_)=>(a._OrtBindOutput=Y._a)(o,p,m,_),a._OrtClearBoundOutputs=o=>(a._OrtClearBoundOutputs=Y.$a)(o),a._OrtReleaseBinding=o=>(a._OrtReleaseBinding=Y.ab)(o),a._OrtRunWithBinding=(o,p,m,_,v)=>(a._OrtRunWithBinding=Y.bb)(o,p,m,_,v),a._OrtRun=(o,p,m,_,v,T,B,D)=>(a._OrtRun=Y.cb)(o,p,m,_,v,T,B,D),a._OrtEndProfiling=o=>(a._OrtEndProfiling=Y.db)(o),a._JsepOutput=(o,p,m)=>(a._JsepOutput=Y.eb)(o,p,m),a._JsepGetNodeName=o=>(a._JsepGetNodeName=Y.fb)(o);var qr=()=>(qr=Y.gb)(),rt=a._free=o=>(rt=a._free=Y.hb)(o),Vr=a._malloc=o=>(Vr=a._malloc=Y.ib)(o),Za=(o,p,m,_,v,T)=>(Za=Y.lb)(o,p,m,_,v,T),ro=()=>(ro=Y.mb)(),ao=(o,p,m,_,v)=>(ao=Y.nb)(o,p,m,_,v),io=o=>(io=Y.ob)(o),Xa=o=>(Xa=Y.pb)(o),no=(o,p)=>(no=Y.qb)(o,p),so=()=>(so=Y.rb)(),oo=(o,p)=>(oo=Y.sb)(o,p),Gr=o=>(Gr=Y.tb)(o),Qa=o=>(Qa=Y.ub)(o),Ya=()=>(Ya=Y.vb)(),uo=a.dynCall_ii=(o,p)=>(uo=a.dynCall_ii=Y.wb)(o,p),lo=o=>(lo=Y.xb)(o),po=()=>(po=Y.yb)(),co=o=>(co=Y.zb)(o),fo=()=>(fo=Y.Ab)();return a.stackSave=()=>Ya(),a.stackRestore=o=>Gr(o),a.stackAlloc=o=>Qa(o),a.setValue=function(o,p,m="i8"){switch(m.endsWith("*")&&(m="*"),m){case"i1":case"i8":ue()[o>>>0]=p;break;case"i16":L()[o>>>1>>>0]=p;break;case"i32":A()[o>>>2>>>0]=p;break;case"i64":W[o>>>3]=BigInt(p);break;case"float":Be()[o>>>2>>>0]=p;break;case"double":Le()[o>>>3>>>0]=p;break;case"*":ae()[o>>>2>>>0]=p;break;default:pt(`invalid type for setValue: ${m}`)}},a.getValue=function(o,p="i8"){switch(p.endsWith("*")&&(p="*"),p){case"i1":case"i8":return ue()[o>>>0];case"i16":return L()[o>>>1>>>0];case"i32":return A()[o>>>2>>>0];case"i64":return W[o>>>3];case"float":return Be()[o>>>2>>>0];case"double":return Le()[o>>>3>>>0];case"*":return ae()[o>>>2>>>0];default:pt(`invalid type for getValue: ${p}`)}},a.UTF8ToString=Se,a.stringToUTF8=Vt,a.lengthBytesUTF8=gs,function o(){if(0<er)tr=o;else if(u)t(a),Br();else{for(;0<Ra.length;)Ra.shift()(a);0<er?tr=o:(a.calledRun=!0,oe||(Br(),t(a)))}}(),a.PTR_SIZE=4,i}),bp=ni,go=globalThis.self?.name?.startsWith("em-pthread"),go&&ni()}),si,tn,yo,Pe,wp,Fr,_o,bo,oi,wo,ui,$p,li,vp,Sn=P(()=>{kn(),si=typeof location>"u"?void 0:location.origin,tn=import.meta.url>"file:"&&import.meta.url<"file;",yo=()=>{{if(tn){let e=URL;return new URL(new e("ort.webgpu.bundle.min.mjs",import.meta.url).href,si).href}return import.meta.url}},Pe=yo(),wp=()=>{if(Pe&&!Pe.startsWith("blob:"))return Pe.substring(0,Pe.lastIndexOf("/")+1)},Fr=(e,t)=>{try{let r=t??Pe;return(r?new URL(e,r):new URL(e)).origin===si}catch{return!1}},_o=(e,t)=>{let r=t??Pe;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},bo=(e,t)=>`${t??"./"}${e}`,oi=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},wo=async e=>(await import(e)).default,ui=(Fg(),Sr(gp)).default,$p=async()=>{if(!Pe)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Fr(Pe))return[void 0,ui()];let e=await oi(Pe);return[e,ui(e)]},li=(jg(),Sr(_p)).default,vp=async(e,t,r)=>{if(!e&&!t&&li&&Pe&&Fr(Pe))return[void 0,li];{let a="ort-wasm-simd-threaded.jsep.mjs",i=e??_o(a,t),n=r&&i&&!Fr(i,t),s=n?await oi(i):i??bo(a,t);return[n?s:void 0,await wo(s)]}}}),di,jr,sr,pi,$o,vo,xo,In,ye,Lt=P(()=>{Sn(),jr=!1,sr=!1,pi=!1,$o=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},vo=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},xo=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},In=async e=>{if(jr)return Promise.resolve();if(sr)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(pi)throw new Error("previous call to 'initializeWebAssembly()' failed.");sr=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!xo())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!vo())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let a=$o();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let i=e.wasmPaths,n=typeof i=="string"?i:void 0,s=i?.mjs,u=s?.href??s,l=i?.wasm,d=l?.href??l,c=e.wasmBinary,[f,h]=await vp(u,n,r>1),g=!1,y=[];if(t>0&&y.push(new Promise(b=>{setTimeout(()=>{g=!0,b()},t)})),y.push(new Promise((b,k)=>{let $={numThreads:r};if(c)$.wasmBinary=c;else if(d||n)$.locateFile=w=>d??n+w;else if(u&&u.indexOf("blob:")!==0)$.locateFile=w=>new URL(w,u).href;else if(f){let w=wp();w&&($.locateFile=S=>w+S)}h($).then(w=>{sr=!1,jr=!0,di=w,b(),f&&URL.revokeObjectURL(f)},w=>{sr=!1,pi=!0,k(w)})})),await Promise.race(y),g)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},ye=()=>{if(jr&&di)return di;throw new Error("WebAssembly is not initialized yet.")}}),Qe,fa,he,Tn=P(()=>{Lt(),Qe=(e,t)=>{let r=ye(),a=r.lengthBytesUTF8(e)+1,i=r._malloc(a);return r.stringToUTF8(e,i,a),t.push(i),i},fa=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([i,n])=>{let s=t?t+i:i;if(typeof n=="object")fa(n,s+".",r,a);else if(typeof n=="string"||typeof n=="number")a(s,n.toString());else if(typeof n=="boolean")a(s,n?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof n}`)})},he=e=>{let t=ye(),r=t.stackSave();try{let a=t.PTR_SIZE,i=t.stackAlloc(2*a);t._OrtGetLastError(i,i+a);let n=Number(t.getValue(i,a===4?"i32":"i64")),s=t.getValue(i+a,"*"),u=s?t.UTF8ToString(s):"";throw new Error(`${e} ERROR_CODE: ${n}, ERROR_MESSAGE: ${u}`)}finally{t.stackRestore(r)}}}),xp,Kg=P(()=>{Lt(),Tn(),xp=e=>{let t=ye(),r=0,a=[],i=e||{};try{if(e?.logSeverityLevel===void 0)i.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)i.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(i.terminate=!1);let n=0;return e?.tag!==void 0&&(n=Qe(e.tag,a)),r=t._OrtCreateRunOptions(i.logSeverityLevel,i.logVerbosityLevel,!!i.terminate,n),r===0&&he("Can't create run options."),e?.extra!==void 0&&fa(e.extra,"",new WeakSet,(s,u)=>{let l=Qe(s,a),d=Qe(u,a);t._OrtAddRunConfigEntry(r,l,d)!==0&&he(`Can't set a run config entry: ${s} - ${u}.`)}),[r,a]}catch(n){throw r!==0&&t._OrtReleaseRunOptions(r),a.forEach(s=>t._free(s)),n}}}),ko,So,Io,or,To,kp,Zg=P(()=>{Lt(),Tn(),ko=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},So=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Io=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},or=(e,t,r,a)=>{let i=Qe(t,a),n=Qe(r,a);ye()._OrtAddSessionConfigEntry(e,i,n)!==0&&he(`Can't set a session config entry: ${t} - ${r}.`)},To=async(e,t,r)=>{for(let a of t){let i=typeof a=="string"?a:a.name,n=[];switch(i){case"webnn":if(i="WEBNN",typeof a!="string"){let c=a?.deviceType;c&&or(e,"deviceType",c,r)}break;case"webgpu":if(i="JS",typeof a!="string"){let c=a;if(c?.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);or(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${i}`)}let s=Qe(i,r),u=n.length,l=0,d=0;if(u>0){l=ye()._malloc(u*ye().PTR_SIZE),r.push(l),d=ye()._malloc(u*ye().PTR_SIZE),r.push(d);for(let c=0;c<u;c++)ye().setValue(l+c*ye().PTR_SIZE,n[c][0],"*"),ye().setValue(d+c*ye().PTR_SIZE,n[c][1],"*")}await ye()._OrtAppendExecutionProvider(e,s,l,d,u)!==0&&he(`Can't append execution provider: ${i}.`)}},kp=async e=>{let t=ye(),r=0,a=[],i=e||{};Io(i);try{let n=ko(i.graphOptimizationLevel??"all"),s=So(i.executionMode??"sequential"),u=typeof i.logId=="string"?Qe(i.logId,a):0,l=i.logSeverityLevel??2;if(!Number.isInteger(l)||l<0||l>4)throw new Error(`log serverity level is not valid: ${l}`);let d=i.logVerbosityLevel??0;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log verbosity level is not valid: ${d}`);let c=typeof i.optimizedModelFilePath=="string"?Qe(i.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(n,!!i.enableCpuMemArena,!!i.enableMemPattern,s,!!i.enableProfiling,0,u,l,d,c),r===0&&he("Can't create session options."),i.executionProviders&&await To(r,i.executionProviders,a),i.enableGraphCapture!==void 0){if(typeof i.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${i.enableGraphCapture}`);or(r,"enableGraphCapture",i.enableGraphCapture.toString(),a)}if(i.freeDimensionOverrides)for(let[f,h]of Object.entries(i.freeDimensionOverrides)){if(typeof f!="string")throw new Error(`free dimension override name must be a string: ${f}`);if(typeof h!="number"||!Number.isInteger(h)||h<0)throw new Error(`free dimension override value must be a non-negative integer: ${h}`);let g=Qe(f,a);t._OrtAddFreeDimensionOverride(r,g,h)!==0&&he(`Can't set a free dimension override: ${f} - ${h}.`)}return i.extra!==void 0&&fa(i.extra,"",new WeakSet,(f,h)=>{or(r,f,h,a)}),[r,a]}catch(n){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&he("Can't release session options."),a.forEach(s=>t._free(s)),n}}}),Et,lt,Ct,Ta,ha,En,Cn,rn,ee=P(()=>{Et=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},lt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Ct=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((i,n)=>i*n,1);return r>0?Math.ceil(a*r):void 0},Ta=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ha=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},En=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Cn=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",rn=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),zn,Sp=P(()=>{kn(),zn=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let i=t.body.getReader(),n;try{n=new ArrayBuffer(a)}catch(u){if(u instanceof RangeError){let l=Math.ceil(a/65536);n=new WebAssembly.Memory({initial:l,maximum:l}).buffer}else throw u}let s=0;for(;;){let{done:u,value:l}=await i.read();if(u)break;let d=l.byteLength;new Uint8Array(n,s,d).set(l),s+=d}return new Uint8Array(n,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Eo,Co,zo,Oo,On,Ao,le,dt=P(()=>{ee(),Eo=["V","I","W","E","F"],Co=(e,t)=>{console.log(`[${Eo[e]},${new Date().toISOString()}]${t}`)},On=(e,t)=>{zo=e,Oo=t},Ao=(e,t)=>{let r=ha(e),a=ha(zo);r>=a&&Co(r,typeof t=="function"?t():t)},le=(...e)=>{Oo&&Ao(...e)}}),Bo,Zt,z,ma,Ip,Tp,Ep,ie=P(()=>{Bo=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Zt=class{static calcShape(e,t,r=!1){let a=e.length,i=t.length;if(a===0)return t;if(i===0)return e;let n=Math.max(e.length,t.length),s=new Array(n);if(r){if(a<2||i<2)return;let u=Bo.calcMatMulShape([e[a-2],e[a-1]],[t[i-2],t[i-1]]);if(u===void 0)return;[s[n-2],s[n-1]]=u}for(let u=r?3:1;u<=n;u++){let l=a-u<0?1:e[a-u],d=i-u<0?1:t[i-u];if(l!==d&&l>1&&d>1)return;let c=Math.max(l,d);if(l&&d)s[n-u]=Math.max(l,d);else{if(c>1)return;s[n-u]=0}}return s}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let i=1;i<=r;i++)if(e[r-i]!==1&&e[r-i]!==t[a-i])return!1;return!0}},z=class sa{static size(t){return sa.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let i=new Array(a),n=a-1;for(;n>=0;){if(t[n]%r===0){i[n]=t[n]/r;break}if(r%t[n]!==0)throw new Error("cannot convert shape");i[n]=1,r/=t[n],n--}for(n--;n>=0;n--)i[n]=t[n];return i}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return sa.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return sa.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let i=1;for(let n=r;n<a;n++){if(t[n]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");i*=Number(t[n])}return i}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let i=r-3;i>=0;--i)a[i]=a[i+1]*t[i+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((i,n)=>i+r[n]+r[n+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,i)=>a===r[i])}},ma=class br{static adjustPoolAttributes(t,r,a,i,n,s){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let u=0;u<r.length-2;u++)u>=a.length?a.push(r[u+2]):a[u]=r[u+2];for(let u=0;u<a.length;u++)if(u<i.length){if(i[u]<0)throw new Error("strides should be greater than or equal to 1")}else i.push(1);for(let u=0;u<a.length;u++)if(u<n.length){if(n[u]<0)throw new Error("dilations should be greater than or equal to 1")}else n.push(1);for(let u=0;u<a.length*2;u++)if(u<s.length){if(s[u]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let u=0;u<a.length;u++){if(a[u]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[u]>=a[u]||s[u+a.length]>=a[u])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,i,n,s,u){if(u){if(n.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(i.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let l=0;l<t.length-2;l++)br.adjustPadAndReturnShape(t[l+(s?1:2)],r[l],a[l],i[l],n,l,l+t.length-2,u)}}static computePoolOutputShape(t,r,a,i,n,s,u){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let l=[r[0],r[1]];return br.computeShapeHelper(t,r,l,a,i,n,s,u),l}static computeConvOutputShape(t,r,a,i,n,s,u){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let l=[t[0],r[0]];return br.computeShapeHelper(!1,t,l,a,i,n,s,u),l}static computeShapeHelper(t,r,a,i,n,s,u,l){if(t)for(let d=0;d<r.length-2;d++)a.push(1);else for(let d=0;d<r.length-2;d++)a.push(br.adjustPadAndReturnShape(r[d+2],i[d],n[d],s[d],u,d,d+r.length-2,l))}static adjustPadAndReturnShape(t,r,a,i,n,s,u,l){let d=a*(i-1)+1;if(l&&l!=="NOTSET")switch(l){case"VALID":return n[s]=0,n[u]=0,Math.floor((t-d)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let c=((t+r-1)/r-1)*r+i-t;return n[s]=Math.floor(l==="SAME_LOWER"?(c+1)/2:c/2),n[u]=c-n[s],Math.floor((t+c-i)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+n[s]+n[u]-d)/r+1)}},Ip=class{static getShapeOfGemmResult(e,t,r,a,i){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let n,s,u;t?(n=e[1],s=e[0]):(n=e[0],s=e[1]);let l=-1;if(a?(u=r[0],l=1):(u=r[1],l=0),r[l]!==s)throw new Error("dimension mismatch");if(n<=0||u<=0||s<=0)throw new Error("invalid shape specified");if(i&&!Zt.isValidBroadcast(i,[n,u]))throw new Error("gemm: invalid bias shape for broadcast");return[n,u,s]}},Tp=-34028234663852886e22,Ep=34028234663852886e22}),An,Cp=P(()=>{ee(),An=(e,t)=>new(Ta(t))(e)}),ci,an,fi,Ro,hi,Mo,mi,gi,yi,No,zp,Xg=P(()=>{ee(),dt(),ci=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),an=(e,t)=>{if(t==="int32")return e;let r=ci.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let a=r/8;if(e.byteLength%a!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${a}.`);let i=e.byteLength/a,n=new(Ta(t))(e.buffer,e.byteOffset,i);switch(t){case"int64":case"uint64":{let s=new Int32Array(i);for(let u=0;u<i;u++){let l=n[u];if(l>2147483647n||l<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");s[u]=Number(l)}return new Uint8Array(s.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&n.some(u=>u>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let s=Int32Array.from(n,Number);return new Uint8Array(s.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},fi=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,a=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let i=BigInt64Array.from(a,BigInt);return new Uint8Array(i.buffer)}case"uint64":{if(a.some(n=>n<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let i=BigUint64Array.from(a,BigInt);return new Uint8Array(i.buffer)}case"int8":{if(a.some(n=>n<-128||n>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let i=Int8Array.from(a,Number);return new Uint8Array(i.buffer)}case"uint8":{if(a.some(i=>i<0||i>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(a,Number)}case"uint32":{if(a.some(n=>n<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let i=Uint32Array.from(a,Number);return new Uint8Array(i.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Ro=1,hi=()=>Ro++,Mo=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),mi=(e,t)=>{let r=ci.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((a,i)=>a*i)*r/8):0},gi=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:a,dataType:i,shape:n,fallbackDataType:s}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=a,this.dataType=i,this.tensorShape=n,this.fallbackDataType=s}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return mi(this.dataType,this.tensorShape)}destroy(){le("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=fi(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return r.buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,i)=>a===r[i])}setIsDataConverted(e){this.isDataConverted=e}},yi=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let i=this.tensorManager.getMLContext(e),n;if(!i.opSupportLimits().input.dataTypes.includes(t)){if(n=Mo.get(t),!n||!i.opSupportLimits().input.dataTypes.includes(n))throw new Error(`WebNN backend does not support data type: ${t}`);le("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${n}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(i,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==mi(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let s=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,s,!0,!0,n),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=an(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else le("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){if(this.activeUpload){let t=this.wrapper?.isDataConverted?fi(this.activeUpload,this.wrapper?.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(t):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(t);return}else return t.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},No=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}reserveTensorId(){let e=hi();return this.tensorTrackersById.set(e,new yi(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,i){le("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${i}}`);let n=this.tensorTrackersById.get(t);if(!n)throw new Error("Tensor not found.");return n.ensureTensor(e,r,a,i)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){le("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let i=this.getMLContext(e),n=hi(),s=new gi({sessionId:e,context:i,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(n,new yi(this,s)),this.externalTensors.add(s),n}async getCachedTensor(e,t,r,a,i,n,s){let u=this.getMLContext(e);for(let[d,c]of this.freeTensors.entries())if(c.canReuseTensor(u,t,r)){le("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}`);let f=this.freeTensors.splice(d,1)[0];return f.sessionId=e,f}le("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${s?`fallbackDataType: ${s},`:""} shape: ${r}}`);let l=await u.createTensor({dataType:s??t,shape:r,dimensions:r,usage:a,writable:i,readable:n});return new gi({sessionId:e,context:u,tensor:l,dataType:t,shape:r,fallbackDataType:s})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},zp=(...e)=>new No(...e)}),ur,Do,Op,Qg=P(()=>{ee(),Lt(),Cp(),Xg(),dt(),ur=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Do=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((i,n)=>i===a[n]&&e[i]===t[i])},Op=class{constructor(e){this.tensorManager=zp(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,On(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){le("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){le("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)le("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>Do(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(i=>i.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){le("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,i){let n=ur.get(r);if(!n)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,n,a,i)}async createTemporaryTensor(e,t,r){le("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=ur.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let i=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,i,a,r,!1);let n=this.temporarySessionTensorIds.get(e);return n?n.push(i):this.temporarySessionTensorIds.set(e,[i]),i}uploadTensor(e,t){if(!ye().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");le("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return An(r,t)}}registerMLTensor(e,t,r,a){let i=ur.get(r);if(!i)throw new Error(`Unsupported ONNX data type: ${r}`);let n=this.tensorManager.registerTensor(e,t,i,a);return le("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${i}, dimensions: ${a}} -> {tensorId: ${n}}`),n}registerMLConstant(e,t,r,a,i,n,s=!1){if(!n)throw new Error("External mounted files are not available.");let u=e;e.startsWith("./")&&(u=e.substring(2));let l=n.get(u);if(!l)throw new Error(`File with name ${u} not found in preloaded files.`);if(t+r>l.byteLength)throw new Error("Out of bounds: data offset and length exceed the external file data size.");let d=l.slice(t,t+r).buffer,c;switch(i.dataType){case"float32":c=new Float32Array(d);break;case"float16":c=typeof Float16Array<"u"&&Float16Array.from?new Float16Array(d):new Uint16Array(d);break;case"int32":c=new Int32Array(d);break;case"uint32":c=new Uint32Array(d);break;case"int64":if(s){let f=an(new Uint8Array(d),"int64");c=new Int32Array(f.buffer),i.dataType="int32"}else c=new BigInt64Array(d);break;case"uint64":c=new BigUint64Array(d);break;case"int8":c=new Int8Array(d);break;case"int4":case"uint4":case"uint8":c=new Uint8Array(d);break;default:throw new Error(`Unsupported data type: ${i.dataType} in creating WebNN Constant from external data.`)}return le("verbose",()=>`[WebNN] registerMLConstant {dataType: ${i.dataType}, shape: ${i.shape}}} ${s?"(Note: it was int64 data type and registered to int32 as workaround)":""}`),a.constant(i,c)}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let a=this.mlContextBySessionId.get(e),i=ur.get(Et(t));return typeof i>"u"?!1:r?!!a?.opSupportLimits().input.dataTypes.includes(i):!!a?.opSupportLimits().output.dataTypes.includes(i)}flush(){}}}),Bn=P(()=>{}),_i,Kr,Zr,Po,Uo,bi,nn,Wo,Ap,Yg=P(()=>{dt(),Bn(),_i=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Kr=[],Zr=e=>Math.ceil(Number(e)/16)*16,Po=e=>{for(let t=0;t<Kr.length;t++){let r=Kr[t];if(e<=r)return r}return Math.ceil(e/16)*16},Uo=1,bi=()=>Uo++,nn=async(e,t,r,a)=>{let i=Zr(r),n=e.device.createBuffer({size:i,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,n,0,i),e.flush(),await n.mapAsync(GPUMapMode.READ);let u=n.getMappedRange();if(a){let l=a();return l.set(new Uint8Array(u,0,r)),l}else return new Uint8Array(u.slice(0,r))}finally{n.destroy()}},Wo=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of _i)Kr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,i=t.byteLength,n=Zr(i),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(Number(s.originalSize)!==i)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${i}`);let u=this.backend.device.createBuffer({mappedAtCreation:!0,size:n,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),l=u.getMappedRange();new Uint8Array(l).set(new Uint8Array(r,a,i)),u.unmap();let d=this.backend.device.createCommandEncoder();d.copyBufferToBuffer(u,0,s.gpuData.buffer,0,n),this.backend.device.queue.submit([d.finish()]),u.destroy(),le("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let i=Zr(r.originalSize),n=this.backend.getCommandEncoder();this.backend.endComputePass(),n.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,i)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=bi();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),le("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),le("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Po(e),a,i=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,n=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(i||n){let u=(i?this.freeBuffers:this.freeUniformBuffers).get(r);u?u.length>0?a=u.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let s={id:bi(),type:0,buffer:a};return this.storageCache.set(s.id,{gpuData:s,originalSize:Number(e)}),le("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return le("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await nn(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=_i.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(le("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Ap=(...e)=>new Wo(...e)}),Lo,fe,$e=P(()=>{Lo=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},fe=e=>new Lo(e)}),Xt,Xr,Ie,Ae,X,we,sn,jt,wt,j,lr,R,F,Bp,Rn,qo,Rp,ne=P(()=>{ee(),ie(),Xt=64,Xr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Ie=(e,t=1)=>{let r=Xr(e,t);return typeof r=="string"?r:r[0]},Ae=(e,t=1)=>{let r=Xr(e,t);return typeof r=="string"?r:r[1]},X=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:z.computeStrides(r)})}),t},we=e=>e%4===0?4:e%2===0?2:1,sn=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,jt=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,wt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,j=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,lr=(e,t,r,a,i)=>{let n=typeof r=="number",s=n?r:r.length,u=[...new Array(s).keys()],l=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,d=Xr(t,i),c=typeof d=="string"?d:d[1],f=typeof d=="string"?d:d[0],h={indices:l,value:c,storage:f,tensor:t},g=M=>typeof M=="string"?M:`${M}u`,y={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},b=n?"uniforms.":"",k=`${b}${e}_shape`,$=`${b}${e}_strides`,w="";for(let M=0;M<s-1;M++)w+=`
    let dim${M} = current / ${j($,M,s)};
    let rest${M} = current % ${j($,M,s)};
    indices[${M}] = dim${M};
    current = rest${M};
    `;w+=`indices[${s-1}] = current;`;let S=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${h.indices} {
    var indices: ${h.indices};
    var current = offset;
    ${w}
    return indices;
  }`,x=M=>(y.offsetToIndices=!0,s<2?M:`o2i_${e}(${M})`),I=[];if(s>=2)for(let M=s-1;M>=0;M--)I.push(`${j($,M,s)} * (indices[${M}])`);let C=s<2?"":`
  fn i2o_${e}(indices: ${h.indices}) -> u32 {
    return ${I.join("+")};
  }`,E=M=>(y.indicesToOffset=!0,s<2?M:`i2o_${e}(${M})`),O=(...M)=>s===0?"0u":`${h.indices}(${M.map(g).join(",")})`,N=(M,L)=>s<2?`${M}`:`${j(M,L,s)}`,U=(M,L,te)=>s<2?`${M}=${te};`:`${j(M,L,s)}=${te};`,G={},H=(M,L)=>{y.broadcastedIndicesToOffset=!0;let te=`${L.name}broadcastedIndicesTo${e}Offset`;if(te in G)return`${te}(${M})`;let A=[];for(let ae=s-1;ae>=0;ae--){let Be=L.indicesGet("outputIndices",ae+L.rank-s);A.push(`${N($,ae)} * (${Be} % ${N(k,ae)})`)}return G[te]=`fn ${te}(outputIndices: ${L.type.indices}) -> u32 {
             return ${A.length>0?A.join("+"):"0u"};
           }`,`${te}(${M})`},J=(M,L)=>(()=>{if(h.storage===h.value)return`${e}[${M}]=${L};`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`${e}[${M}]=vec2<u32>(u32(${L}), select(0u, 0xFFFFFFFFu, ${L} < 0));`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`${e}[${M}]=vec2<u32>(u32(${L}), 0u);`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`${e}[${M}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${L}));`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),W=M=>(()=>{if(h.storage===h.value)return`${e}[${M}]`;if(h.storage==="vec2<u32>"&&h.value==="i32")return`i32(${e}[${M}].x)`;if(h.storage==="vec2<u32>"&&h.value==="u32")return`u32(${e}[${M}].x)`;if(h.storage==="u32"&&h.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${M}] & 0xFFu), bool(${e}[${M}] & 0xFF00u), bool(${e}[${M}] & 0xFF0000u), bool(${e}[${M}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${h.storage} and value type ${h.value} yet`)})(),re=s<2?"":`
  fn get_${e}ByIndices(indices: ${h.indices}) -> ${c} {
    return ${W(`i2o_${e}(indices)`)};
  }`,Q=s<2?"":(()=>{let M=u.map(te=>`d${te}: u32`).join(", "),L=u.map(te=>`d${te}`).join(", ");return`
  fn get_${e}(${M}) -> ${c} {
    return get_${e}ByIndices(${O(L)});
  }`})(),V=(...M)=>{if(M.length!==s)throw new Error(`indices length must be ${s}`);let L=M.map(g).join(",");return s===0?W("0u"):s===1?W(L[0]):(y.get=!0,y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}(${L})`)},oe=M=>s<2?W(M):(y.getByIndices=!0,y.indicesToOffset=!0,`get_${e}ByIndices(${M})`),K=s<2?"":`
  fn set_${e}ByIndices(indices: ${h.indices}, value: ${c}) {
    ${J(`i2o_${e}(indices)`,"value")}
  }`,ue=s<2?"":(()=>{let M=u.map(te=>`d${te}: u32`).join(", "),L=u.map(te=>`d${te}`).join(", ");return`
  fn set_${e}(${M}, value: ${c}) {
    set_${e}ByIndices(${O(L)}, value);
  }`})();return{impl:()=>{let M=[],L=!1;return y.offsetToIndices&&(M.push(S),L=!0),y.indicesToOffset&&(M.push(C),L=!0),y.broadcastedIndicesToOffset&&(Object.values(G).forEach(te=>M.push(te)),L=!0),y.set&&(M.push(ue),L=!0),y.setByIndices&&(M.push(K),L=!0),y.get&&(M.push(Q),L=!0),y.getByIndices&&(M.push(re),L=!0),!n&&L&&M.unshift(`const ${k} = ${h.indices}(${r.join(",")});`,`const ${$} = ${h.indices}(${z.computeStrides(r).join(",")});`),M.join(`
`)},type:h,offsetToIndices:x,indicesToOffset:E,broadcastedIndicesToOffset:H,indices:O,indicesGet:N,indicesSet:U,set:(...M)=>{if(M.length!==s+1)throw new Error(`indices length must be ${s}`);let L=M[s];if(typeof L!="string")throw new Error("value must be string");let te=M.slice(0,s).map(g).join(",");return s===0?J("0u",L):s===1?J(te[0],L):(y.set=!0,y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}(${te}, ${L})`)},setByOffset:J,setByIndices:(M,L)=>s<2?J(M,L):(y.setByIndices=!0,y.indicesToOffset=!0,`set_${e}ByIndices(${M}, ${L});`),get:V,getByOffset:W,getByIndices:oe,usage:a,name:e,strides:$,shape:k,rank:s}},R=(e,t,r,a=1)=>lr(e,t,r,"input",a),F=(e,t,r,a=1)=>lr(e,t,r,"output",a),Bp=(e,t,r)=>lr(e,t,r,"atomicOutput",1),Rn=(e,t,r,a=1)=>lr(e,t,r,"internal",a),qo=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Xt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let i=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,n=i?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=i?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${a})
  fn main(${n}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:a}of this.uniforms)if(a&&a>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(a/4)}>`);else{let i=a==null||a===1?r:`vec${a}<${r}>`;e.push(`${t}:${i}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},Rp=(e,t)=>new qo(e,t)}),Vo,wi,Go,Ho,Fo,jo,We,Mp,Np,$t=P(()=>{ee(),ie(),$e(),ne(),Vo=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},wi=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Go=(e,t)=>z.sortBasedOnPerm(e,wi(e.length,t)),Ho=(e,t,r,a)=>{let i=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let n=0;n<t;++n)i+=`a[${e[n]}]=i[${n}];`;return i+="return a;}"},Fo=(e,t)=>{let r=[],a=[];for(let i=0;i<e.length;++i)e[i]!==1&&r.push(e[i]),e[t[i]]!==1&&a.push(t[i]);return{newShape:r,newPerm:a}},jo=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},We=(e,t)=>{let r=e.dataType,a=e.dims.length,i=wi(a,t),n=Go(e.dims,i),s=e.dims,u=n,l=a<2||jo(i,e.dims),d;if(l)return d=y=>{let b=R("input",r,s,4),k=F("output",r,u,4);return`
  ${y.registerUniform("output_size","u32").declareVariables(b,k)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let y=z.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64/4)},programUniforms:[{type:12,data:Math.ceil(y/4)}]}},getShaderSource:d};let{newShape:c,newPerm:f}=Fo(e.dims,i),h=z.areEqual(f,[2,3,1]),g=z.areEqual(f,[3,1,2]);if(c.length===2||h||g){s=h?[c[0],c[1]*c[2]]:g?[c[0]*c[1],c[2]]:c,u=[s[1],s[0]];let y=16;return d=b=>{let k=R("a",r,s.length),$=F("output",r,u.length);return`
  ${b.registerUniform("output_size","u32").declareVariables(k,$)}
  var<workgroup> tile : array<array<${$.type.value}, ${y+1}>, ${y}>;
  ${b.mainStart([y,y,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${y} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${y}u + local_id.x;
    let input_row = workgroup_id_x * ${y}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${k.getByIndices(`${k.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${y}u + local_id.x;
    let output_row = workgroup_id_y * ${y}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${$.setByIndices(`${$.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let b=z.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(u[1]/y),y:Math.ceil(u[0]/y)},programUniforms:[{type:12,data:b},...X(s,u)]}},getShaderSource:d}}return d=y=>{let b=R("a",r,s.length),k=F("output",r,u.length);return`
  ${y.registerUniform("output_size","u32").declareVariables(b,k)}

  ${Ho(i,a,b,k)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${k.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${k.setByOffset("global_idx",b.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let y=z.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...X(s,u)]}},getShaderSource:d}},Mp=(e,t)=>{Vo(e.inputs,t.perm),e.compute(We(e.inputs[0],t.perm))},Np=e=>fe({perm:e.perm})}),Ko,Zo,Xo,Qo,Yo,Jo,eu,tu,ru,au,Fe,Dp,Pp,Up,Wp,Lp,qp,Vp,Gp,Hp,Fp,Jg=P(()=>{ee(),ie(),ne(),Mn(),$t(),Ko={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Zo={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Xo={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Qo={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Yo=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},Jo=(e,t)=>{let r=[],a=e.length;for(let n=0;n<a;n++)t.indexOf(n)===-1&&r.push(e[n]);let i=t.map(n=>e[n]);return[r,i]},eu=(e,t)=>{let r=e.length+t.length,a=[],i=0;for(let n=0;n<r;n++)t.indexOf(n)===-1?a.push(e[i++]):a.push(1);return a},tu=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},ru=(e,t)=>{let r=[];if(!tu(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},au=(e,t,r,a,i,n,s)=>{let u=r[0].dims,l=z.size(n),d=z.size(s),c=R("_A",r[0].dataType,u),f=F("output",i,n),h=64;l===1&&(h=256);let g=`
          var<workgroup> aBestValues : array<f32, ${h}>;
       `,y=b=>`
        ${b.registerUniform("reduceSize","u32").declareVariables(c,f)}
        ${g}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${b.mainStart(h)}

          let outputIndex = global_idx / ${h};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Xo[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${h}) {
           let candidate = f32(${c.getByOffset("offset + k")});
           bestValue = ${Ko[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${h}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Zo[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${f.setByOffset("outputIndex",`${a==="mean"?`${f.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${f.type.storage}(${Qo[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${h}`,inputDependencies:["type"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:l},programUniforms:[{type:12,data:d}]})}},Fe=(e,t,r,a)=>{let i=e.inputs.length===1?r:on(e.inputs,r),n=i.axes;n.length===0&&!i.noopWithEmptyAxes&&(n=e.inputs[0].dims.map((g,y)=>y));let s=z.normalizeAxes(n,e.inputs[0].dims.length),u=s,l=e.inputs[0],d=ru(u,e.inputs[0].dims.length);d.length>0&&(l=e.compute(We(e.inputs[0],d),{inputs:[0],outputs:[-1]})[0],u=Yo(u.length,l.dims.length));let[c,f]=Jo(l.dims,u),h=c;i.keepDims&&(h=eu(c,s)),e.compute(au(t,i.cacheKey,[l],a,e.inputs[0].dataType,h,f),{inputs:[l]})},Dp=(e,t)=>{Fe(e,"ReduceMeanShared",t,"mean")},Pp=(e,t)=>{Fe(e,"ReduceL1Shared",t,"l1")},Up=(e,t)=>{Fe(e,"ReduceL2Shared",t,"l2")},Wp=(e,t)=>{Fe(e,"ReduceLogSumExpShared",t,"logSumExp")},Lp=(e,t)=>{Fe(e,"ReduceMaxShared",t,"max")},qp=(e,t)=>{Fe(e,"ReduceMinShared",t,"min")},Vp=(e,t)=>{Fe(e,"ReduceProdShared",t,"prod")},Gp=(e,t)=>{Fe(e,"ReduceSumShared",t,"sum")},Hp=(e,t)=>{Fe(e,"ReduceSumSquareShared",t,"sumSquare")},Fp=(e,t)=>{Fe(e,"ReduceLogSumShared",t,"logSum")}}),je,iu,ga,on,Ke,nu,su,ou,uu,lu,du,pu,cu,fu,hu,Ze,jp,Kp,Zp,Xp,Qp,Yp,Jp,ec,tc,rc,Mn=P(()=>{ee(),ie(),$e(),ne(),Jg(),je=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},iu=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],ga=(e,t,r,a,i,n,s=!1,u=!1)=>{let l=[],d=r[0].dims,c=d.length,f=z.normalizeAxes(i,c),h=!u&&f.length===0;d.forEach((b,k)=>{h||f.indexOf(k)>=0?s&&l.push(1):l.push(b)});let g=l.length,y=z.size(l);return{name:e,shaderCache:t,getShaderSource:b=>{let k=[],$=R("_A",r[0].dataType,c),w=F("output",n,g),S=a($,w,f),x=S[2];for(let I=0,C=0;I<c;I++)h||f.indexOf(I)>=0?(s&&C++,x=`for(var j${I}: u32 = 0; j${I} < ${d[I]}; j${I}++) {
                  ${S[2].includes("last_index")?`let last_index = j${I};`:""}
                  ${$.indicesSet("input_indices",I,`j${I}`)}
                  ${x}
                }`):(k.push(`${$.indicesSet("input_indices",I,w.indicesGet("output_indices",C))};`),C++);return`

        ${b.registerUniform("output_size","u32").declareVariables($,w)}

        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${$.type.indices};
          let output_indices = ${w.offsetToIndices("global_idx")};

          ${k.join(`
`)}
          ${S[0]}       // init ops for reduce max/min
          ${S[1]}
          ${x}
          ${S[3]}
          ${S.length===4?w.setByOffset("global_idx","value"):S.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:l,dataType:n}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:[{type:12,data:y},...X(d,l)]})}},on=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),fe({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ke=(e,t,r,a)=>{let i=e.inputs,n=i.length===1?r:on(i,r);e.compute(ga(t,{hint:n.cacheKey,inputDependencies:["rank"]},[i[0]],n.noopWithEmptyAxes&&n.axes.length===0?iu:a,n.axes,i[0].dataType,n.keepDims,n.noopWithEmptyAxes),{inputs:[0]})},nu=(e,t)=>{je(e.inputs),Ke(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},su=(e,t)=>{je(e.inputs),Ke(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},ou=(e,t)=>{je(e.inputs),Ke(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},uu=(e,t)=>{je(e.inputs),Ke(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},lu=(e,t)=>{je(e.inputs),Ke(e,"ReduceMax",t,(r,a,i)=>{let n=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&n.push(r.indicesSet("input_indices",s,0));return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},du=(e,t)=>{je(e.inputs),Ke(e,"ReduceMean",t,(r,a,i)=>{let n=1;for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&(n*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${n});`]})},pu=(e,t)=>{je(e.inputs),Ke(e,"ReduceMin",t,(r,a,i)=>{let n=[];for(let s=0;s<r.rank;s++)(i.indexOf(s)>=0||i.length===0)&&n.push(`input_indices[${s}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},cu=(e,t)=>{je(e.inputs),Ke(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},fu=(e,t)=>{je(e.inputs),Ke(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},hu=(e,t)=>{je(e.inputs),Ke(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},Ze=(e,t,r)=>{if(t.length===0)return r;let a=1,i=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?a*=e[n]:i*=e[n];return i<32&&a>1024},jp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?du(e,t):Dp(e,t)},Kp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?su(e,t):Pp(e,t)},Zp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ou(e,t):Up(e,t)},Xp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?uu(e,t):Wp(e,t)},Qp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lu(e,t):Lp(e,t)},Yp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?pu(e,t):qp(e,t)},Jp=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?cu(e,t):Vp(e,t)},ec=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fu(e,t):Gp(e,t)},tc=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?hu(e,t):Hp(e,t)},rc=(e,t)=>{Ze(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?nu(e,t):Fp(e,t)}}),$i,ac,ic,un,ey=P(()=>{ee(),$e(),Mn(),$i=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},ac=(e,t)=>{$i(e.inputs);let r=(a,i,n)=>{let s=[];for(let u=0;u<a.rank;u++)(n.indexOf(u)>=0||n.length===0)&&s.push(`input_indices[${u}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ga("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},ic=(e,t)=>{$i(e.inputs);let r=(a,i,n)=>{let s=[];for(let u=0;u<a.rank;u++)(n.indexOf(u)>=0||n.length===0)&&s.push(`input_indices[${u}] = 0;`);return[`${s.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",i.setByOffset("global_idx","best_index")]};e.compute(ga("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},un=e=>fe(e)}),mu,Qr,gu,yu,_u,Ir,bu,nc,Nn=P(()=>{ee(),ie(),Bn(),ne(),mu=(e,t)=>{let r=e[0],a=e[1],i=e[2],n=e[3],s=e[4],u=e[5];if(s&&u)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let l=r.dims[0],d=r.dims[1],c=r.dims[2];if(i.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==c)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(i.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let f=i.dims[0]/3,h=f,g=h;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");f=t.qkvHiddenSizes[0],h=t.qkvHiddenSizes[1],g=t.qkvHiddenSizes[2]}let y=d;if(f!==h)throw new Error("qkv_hidden_sizes first element should be same as the second");if(i.dims[0]!==f+h+g)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let b=0;if(s){if(h!==g)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==l)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==h/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(b=s.dims[3])}let k=y+b,$=-1,w=0;if(n)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(u){if(u.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(u.dims[0]!==l||u.dims[1]!==t.numHeads||u.dims[2]!==d||u.dims[3]!==k)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:l,sequenceLength:d,pastSequenceLength:b,kvSequenceLength:y,totalSequenceLength:k,maxSequenceLength:$,inputHiddenSize:c,hiddenSize:f,vHiddenSize:g,headSize:Math.floor(f/t.numHeads),vHeadSize:Math.floor(g/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Qr=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e?.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,gu=(e,t,r,a,i,n,s,u)=>{let l=we(s?1:n),d=64,c=n/l;c<d&&(d=32);let f=Math.ceil(n/l/d),h=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:i},{type:12,data:c},{type:12,data:f}],g=Ie(e.dataType,l),y=Ae(1,l),b=["type"];s&&b.push("type"),u&&b.push("type");let k=$=>{let w=F("x",e.dataType,e.dims,l),S=[w],x=s?R("seq_lens",s.dataType,s.dims):void 0;x&&S.push(x);let I=u?R("total_sequence_length_input",u.dataType,u.dims):void 0;I&&S.push(I);let C=Ae(e.dataType),E=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${d}>;
  var<workgroup> thread_sum: array<f32, ${d}>;
  ${$.registerUniforms(E).declareVariables(...S)}
  ${$.mainStart([d,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Qr(x,I,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${d}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${s?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${y}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${y}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(l){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${d}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${y}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${y}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(l){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${l}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${d}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${w.type.value}(${C}(1.0) / ${C}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${y}(x[offset + i]);
        x[offset + i] = ${w.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${s?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${w.type.value}(${C}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${d};${g};${l}`,inputDependencies:b},getShaderSource:k,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:i,z:t*r},programUniforms:h})}},yu=(e,t,r,a,i,n,s,u,l)=>{let d=s+n.kvSequenceLength,c=[n.batchSize,n.numHeads,n.sequenceLength,d],f=e>1&&a,h=n.kvNumHeads?n.kvNumHeads:n.numHeads,g=f?[n.batchSize,h,d,n.headSize]:void 0,y=n.nReps?n.nReps:1,b=n.scale===0?1/Math.sqrt(n.headSize):n.scale,k=we(n.headSize),$=n.headSize/k,w=12,S={x:Math.ceil(d/w),y:Math.ceil(n.sequenceLength/w),z:n.batchSize*n.numHeads},x=[{type:12,data:n.sequenceLength},{type:12,data:$},{type:12,data:d},{type:12,data:n.numHeads},{type:12,data:n.headSize},{type:1,data:b},{type:12,data:s},{type:12,data:n.kvSequenceLength},{type:12,data:y}],I=f&&a&&z.size(a.dims)>0,C=["type","type"];I&&C.push("type"),i&&C.push("type"),u&&C.push("type"),l&&C.push("type");let E=[{dims:c,dataType:t.dataType,gpuDataType:0}];f&&E.push({dims:g,dataType:t.dataType,gpuDataType:0});let O=N=>{let U=R("q",t.dataType,t.dims,k),G=R("key",r.dataType,r.dims,k),H=[U,G];if(I){let K=R("past_key",a.dataType,a.dims,k);H.push(K)}i&&H.push(R("attention_bias",i.dataType,i.dims));let J=u?R("seq_lens",u.dataType,u.dims):void 0;J&&H.push(J);let W=l?R("total_sequence_length_input",l.dataType,l.dims):void 0;W&&H.push(W);let re=F("output",t.dataType,c),Q=[re];f&&Q.push(F("present_key",t.dataType,g,k));let V=Ae(1,k),oe=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${w}u;

  var<workgroup> tileQ: array<${U.type.storage}, ${w*w}>;
  var<workgroup> tileK: array<${U.type.storage}, ${w*w}>;
  ${N.registerUniforms(oe).declareVariables(...H,...Q)}
  ${N.mainStart([w,w,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${y===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${y===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Qr(J,W,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${I&&f?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${f?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${V}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${I&&f?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${f?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${V}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(k){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${k}`)}})()};
        output[outputIdx] = ${re.type.value} (sum * uniforms.alpha) + ${i?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${k};${i!==void 0};${a!==void 0};${e}`,inputDependencies:C},getRunData:()=>({outputs:E,dispatchGroup:S,programUniforms:x}),getShaderSource:O}},_u=(e,t,r,a,i,n,s=void 0,u=void 0)=>{let l=n+i.kvSequenceLength,d=i.nReps?i.nReps:1,c=i.vHiddenSize*d,f=e>1&&a,h=i.kvNumHeads?i.kvNumHeads:i.numHeads,g=f?[i.batchSize,h,l,i.headSize]:void 0,y=[i.batchSize,i.sequenceLength,c],b=12,k={x:Math.ceil(i.vHeadSize/b),y:Math.ceil(i.sequenceLength/b),z:i.batchSize*i.numHeads},$=[{type:12,data:i.sequenceLength},{type:12,data:l},{type:12,data:i.vHeadSize},{type:12,data:i.numHeads},{type:12,data:i.headSize},{type:12,data:c},{type:12,data:n},{type:12,data:i.kvSequenceLength},{type:12,data:d}],w=f&&a&&z.size(a.dims)>0,S=["type","type"];w&&S.push("type"),s&&S.push("type"),u&&S.push("type");let x=[{dims:y,dataType:t.dataType,gpuDataType:0}];f&&x.push({dims:g,dataType:t.dataType,gpuDataType:0});let I=C=>{let E=R("probs",t.dataType,t.dims),O=R("v",r.dataType,r.dims),N=[E,O];w&&N.push(R("past_value",a.dataType,a.dims));let U=s?R("seq_lens",s.dataType,s.dims):void 0;s&&N.push(U);let G=u?R("total_sequence_length_input",u.dataType,u.dims):void 0;u&&N.push(G);let H=[F("output",t.dataType,y)];f&&H.push(F("present_value",t.dataType,g));let J=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${b}u;
  var<workgroup> tileQ: array<${E.type.value}, ${b*b}>;
  var<workgroup> tileV: array<${E.type.value}, ${b*b}>;
  ${C.registerUniforms(J).declareVariables(...N,...H)}
  ${C.mainStart([b,b,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${d===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${d===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Qr(U,G,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${w&&f?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${f?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${w&&f?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${f?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:x,dispatchGroup:k,programUniforms:$}),getShaderSource:I}},Ir=(e,t,r,a,i,n,s,u,l,d,c=void 0,f=void 0)=>{let h=Math.min(e.outputCount,1+(s?1:0)+(u?1:0)),g=h>1?d.pastSequenceLength:0,y=g+d.kvSequenceLength,b=l&&z.size(l.dims)>0?l:void 0,k=[t,r];h>1&&s&&z.size(s.dims)>0&&k.push(s),b&&k.push(b),c&&k.push(c),f&&k.push(f);let $=e.compute(yu(h,t,r,s,b,d,g,c,f),{inputs:k,outputs:h>1?[-1,1]:[-1]})[0];e.compute(gu($,d.batchSize,d.numHeads,g,d.sequenceLength,y,c,f),{inputs:c&&f?[$,c,f]:[$],outputs:[]});let w=[$,a];h>1&&u&&z.size(u.dims)>0&&w.push(u),c&&w.push(c),f&&w.push(f),e.compute(_u(h,$,a,u,d,g,c,f),{inputs:w,outputs:h>1?[0,2]:[0]})},bu=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,i=t.inputHiddenSize,n=t.headSize,s=12,u={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},l=[e.inputs[0],e.inputs[1],e.inputs[2]],d=[{type:12,data:a},{type:12,data:i},{type:12,data:n},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],c=f=>{let h=F("output_q",l[0].dataType,r),g=F("output_k",l[0].dataType,r),y=F("output_v",l[0].dataType,r),b=R("input",l[0].dataType,l[0].dims),k=R("weight",l[1].dataType,l[1].dims),$=R("bias",l[2].dataType,l[2].dims),w=b.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${w}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${w}, ${s*s}>;
  var<workgroup> tileWeightK: array<${w}, ${s*s}>;
  var<workgroup> tileWeightV: array<${w}, ${s*s}>;
  ${f.registerUniforms(S).declareVariables(b,k,$,h,g,y)}
  ${f.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${w}(0);
    var valueK = ${w}(0);
    var valueV = ${w}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:u,programUniforms:d}),getShaderSource:c},{inputs:l,outputs:[-1,-1,-1]})},nc=(e,t)=>{let r=mu(e.inputs,t),[a,i,n]=bu(e,r);return Ir(e,a,i,n,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),wu,$u,vu,sc,ty=P(()=>{Je(),ee(),ie(),$e(),ne(),wu=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,i,n)=>{let s=i.length;if(s!==a.length)throw new Error(`${n}: num dimensions != ${s}`);i.forEach((u,l)=>{if(u!==a[l])throw new Error(`${n}: dim[${l}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},$u=(e,t)=>{let{epsilon:r,spatial:a,format:i}=t,n=e[0].dims,s=a?we(n[n.length-1]):1,u=i==="NHWC"&&n.length>1?s:1,l=z.size(n)/s,d=a,c=d?n.length:n,f=R("x",e[0].dataType,e[0].dims,s),h=R("scale",e[1].dataType,e[1].dims,u),g=R("bias",e[2].dataType,e[2].dims,u),y=R("inputMean",e[3].dataType,e[3].dims,u),b=R("inputVar",e[4].dataType,e[4].dims,u),k=F("y",e[0].dataType,c,s),$=()=>{let S="";if(a)S=`let cOffset = ${n.length===1?"0u":i==="NHWC"?`outputIndices[${n.length-1}] / ${s}`:"outputIndices[1]"};`;else if(i==="NCHW")S=`
            ${k.indicesSet("outputIndices","0","0")}
            let cOffset = ${k.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${h.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length-1}];`;for(let x=1;x<h.rank;x++)S+=`cIndices[${x}] = outputIndices[${x}];`;S+=`let cOffset = ${h.indicesToOffset("cIndices")};`}return S},w=S=>`
  const epsilon = ${r};
  ${S.registerUniform("outputSize","u32").declareVariables(f,h,g,y,b,k)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${k.offsetToIndices(`global_idx * ${s}`)};
    ${$()}
    let scale = ${h.getByOffset("cOffset")};
    let bias = ${g.getByOffset("cOffset")};
    let inputMean = ${y.getByOffset("cOffset")};
    let inputVar = ${b.getByOffset("cOffset")};
    let x = ${f.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${k.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${s}`,inputDependencies:d?["rank","type","type","type","type"]:void 0},getShaderSource:w,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d?[{type:12,data:l},...X(n)]:[{type:12,data:l}]})}},vu=e=>fe(e),sc=(e,t)=>{let{inputs:r,outputCount:a}=e,i=vu({...t,outputCount:a});if(ge.webgpu.validateInputContent&&wu(r,i),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute($u(r,i))}}),xu,ku,oc,ry=P(()=>{ie(),ne(),xu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},ku=e=>{let t=e[0].dims,r=e[0].dims[2],a=z.size(t)/4,i=e[0].dataType,n=R("input",i,t,4),s=R("bias",i,[r],4),u=R("residual",i,t,4),l=F("output",i,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:d=>`
  const channels = ${r}u / 4;
  ${d.declareVariables(n,s,u,l)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${n.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${u.getByOffset("global_idx")};
    ${l.setByOffset("global_idx","value")}
  }`}},oc=e=>{xu(e.inputs),e.compute(ku(e.inputs))}}),Su,ce,uc,lc,dc,pc,cc,fc,hc,mc,gc,Iu,yc,_c,bc,wc,wr,$c,oa,vc,xc,kc,Sc,Ic,Tc,Ec,Cc,zc,Oc,Ac,Bc,Rc,Mc,Nc,Dc,vi,Pc,ln,dn,Uc,Wc,Lc,Tu,Eu,qc,Dn=P(()=>{ee(),ie(),$e(),ne(),Su=(e,t,r,a,i,n,s)=>{let u=Math.ceil(t/4),l="";typeof i=="string"?l=`${i}(a)`:l=i("a");let d=R("inputData",r,[u],4),c=F("outputData",a,[u],4),f=[{name:"vec_size",type:"u32"}];return s&&f.push(...s),`
      ${e.registerUniforms(f).declareVariables(d,c)}

  ${n??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${d.getByOffset("global_idx")};
    ${c.setByOffset("global_idx",l)}
  }`},ce=(e,t,r,a,i,n=e.dataType,s,u)=>{let l=[{type:12,data:Math.ceil(z.size(e.dims)/4)}];return s&&l.push(...s),{name:t,shaderCache:{hint:i,inputDependencies:["type"]},getShaderSource:d=>Su(d,z.size(e.dims),e.dataType,n,r,a,u),getRunData:d=>({outputs:[{dims:e.dims,dataType:n}],dispatchGroup:{x:Math.ceil(z.size(d[0].dims)/64/4)},programUniforms:l})}},uc=e=>{e.compute(ce(e.inputs[0],"Abs","abs"))},lc=e=>{e.compute(ce(e.inputs[0],"Acos","acos"))},dc=e=>{e.compute(ce(e.inputs[0],"Acosh","acosh"))},pc=e=>{e.compute(ce(e.inputs[0],"Asin","asin"))},cc=e=>{e.compute(ce(e.inputs[0],"Asinh","asinh"))},fc=e=>{e.compute(ce(e.inputs[0],"Atan","atan"))},hc=e=>{e.compute(ce(e.inputs[0],"Atanh","atanh"))},mc=e=>fe(e),gc=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ce(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Iu=e=>{let t,r,a=e.length>=2&&e[1].data!==0,i=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=i?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=i?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return fe({min:t,max:r})},yc=(e,t)=>{let r=t||Iu(e.inputs),a=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Clip",i=>`clamp(${i}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},_c=e=>{e.compute(ce(e.inputs[0],"Ceil","ceil"))},bc=e=>{e.compute(ce(e.inputs[0],"Cos","cos"))},wc=e=>{e.compute(ce(e.inputs[0],"Cosh","cosh"))},wr=e=>fe(e),$c=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},oa=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,vc=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,oa(t)))},xc=e=>{e.compute(ce(e.inputs[0],"Exp","exp"))},kc=e=>{e.compute(ce(e.inputs[0],"Floor","floor"))},Sc=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,oa(t)))},Ic=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},Tc=e=>{e.compute(ce(e.inputs[0],"Not",t=>`!${t}`))},Ec=e=>{e.compute(ce(e.inputs[0],"Neg",t=>`-${t}`))},Cc=e=>{e.compute(ce(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},zc=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},Oc=e=>{e.compute(ce(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},Ac=e=>fe(e),Bc=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},Rc=e=>{e.compute(ce(e.inputs[0],"Sin","sin"))},Mc=e=>{e.compute(ce(e.inputs[0],"Sinh","sinh"))},Nc=e=>{e.compute(ce(e.inputs[0],"Sqrt","sqrt"))},Dc=e=>{e.compute(ce(e.inputs[0],"Tan","tan"))},vi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,Pc=e=>{e.compute(ce(e.inputs[0],"Tanh",vi))},ln=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${vi("v")};
}
`,dn=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,Uc=e=>{let t=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"FastGelu",dn,ln(t),void 0,e.inputs[0].dataType))},Wc=(e,t)=>{let r=Ae(e.inputs[0].dataType);return e.compute(ce(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},Lc=e=>{e.compute(ce(e.inputs[0],"Log","log"))},Tu=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Eu=e=>`quick_gelu_impl(${e})`,qc=(e,t)=>{let r=Ae(e.inputs[0].dataType);e.compute(ce(e.inputs[0],"QuickGelu",Eu,Tu(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Cu,zu,Vc,ay=P(()=>{ie(),ne(),Dn(),Cu=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},zu=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=R("input",e[0].dataType,e[0].dims,4),a=R("bias",e[0].dataType,[e[0].dims[2]],4),i=F("output",e[0].dataType,t,4),n=z.size(t)/4,s=Ie(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:u=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${u.declareVariables(r,a,i)}

  ${oa(s)}

  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${i.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Vc=e=>{Cu(e.inputs),e.compute(zu(e.inputs))}}),Ou,Au,Xe,Gc,Hc,Fc,jc,Kc,Zc,Xc,Qc,Yc,Jc,iy=P(()=>{ee(),ie(),ne(),Ou=(e,t,r,a,i,n,s,u,l,d,c,f)=>{let h,g;typeof u=="string"?h=g=(w,S)=>`${u}((${w}),(${S}))`:typeof u=="function"?h=g=u:(h=u.scalar,g=u.vector);let y=F("outputData",c,a.length,4),b=R("aData",l,t.length,4),k=R("bData",d,r.length,4),$;if(i)if(n){let w=z.size(t)===1,S=z.size(r)===1,x=t.length>0&&t[t.length-1]%4===0,I=r.length>0&&r[r.length-1]%4===0;w||S?$=y.setByOffset("global_idx",g(w?`${b.type.value}(${b.getByOffset("0")}.x)`:b.getByOffset("global_idx"),S?`${k.type.value}(${k.getByOffset("0")}.x)`:k.getByOffset("global_idx"))):$=`
            let outputIndices = ${y.offsetToIndices("global_idx * 4u")};
            let offsetA = ${b.broadcastedIndicesToOffset("outputIndices",y)};
            let offsetB = ${k.broadcastedIndicesToOffset("outputIndices",y)};
            ${y.setByOffset("global_idx",g(s||x?b.getByOffset("offsetA / 4u"):`${b.type.value}(${b.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||I?k.getByOffset("offsetB / 4u"):`${k.type.value}(${k.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else $=y.setByOffset("global_idx",g(b.getByOffset("global_idx"),k.getByOffset("global_idx")));else{if(!n)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let w=(S,x,I="")=>{let C=`aData[indexA${x}][componentA${x}]`,E=`bData[indexB${x}][componentB${x}]`;return`
            let outputIndices${x} = ${y.offsetToIndices(`global_idx * 4u + ${x}u`)};
            let offsetA${x} = ${b.broadcastedIndicesToOffset(`outputIndices${x}`,y)};
            let offsetB${x} = ${k.broadcastedIndicesToOffset(`outputIndices${x}`,y)};
            let indexA${x} = offsetA${x} / 4u;
            let indexB${x} = offsetB${x} / 4u;
            let componentA${x} = offsetA${x} % 4u;
            let componentB${x} = offsetB${x} % 4u;
            ${S}[${x}] = ${I}(${h(C,E)});
          `};c===9?$=`
            var data = vec4<u32>(0);
            ${w("data",0,"u32")}
            ${w("data",1,"u32")}
            ${w("data",2,"u32")}
            ${w("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:$=`
            ${w("outputData[global_idx]",0)}
            ${w("outputData[global_idx]",1)}
            ${w("outputData[global_idx]",2)}
            ${w("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(b,k,y)}

        ${f??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${$}
      }`},Au=(e,t,r,a,i,n,s=r.dataType)=>{let u=r.dims.map(b=>Number(b)??1),l=a.dims.map(b=>Number(b)??1),d=!z.areEqual(u,l),c=u,f=z.size(u),h=!1,g=!1,y=[d];if(d){let b=Zt.calcShape(u,l,!1);if(!b)throw new Error("Can't perform binary op on the given tensors");c=b.slice(),f=z.size(c);let k=z.size(u)===1,$=z.size(l)===1,w=u.length>0&&u[u.length-1]%4===0,S=l.length>0&&l[l.length-1]%4===0;y.push(k),y.push($),y.push(w),y.push(S);let x=1;for(let I=1;I<c.length;I++){let C=u[u.length-I],E=l[l.length-I];if(C===E)x*=C;else break}x%4===0?(g=!0,h=!0):(k||$||w||S)&&(h=!0)}else h=!0;return y.push(h),{name:e,shaderCache:{hint:t+y.map(b=>b.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:b=>Ou(b,u,l,c,h,d,g,i,r.dataType,a.dataType,s,n),getRunData:()=>({outputs:[{dims:c,dataType:s}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(z.size(c)/4)},...X(u,l,c)]})}},Xe=(e,t,r,a,i,n)=>{e.compute(Au(t,i??"",e.inputs[0],e.inputs[1],r,a,n))},Gc=e=>{Xe(e,"Add",(t,r)=>`${t}+${r}`)},Hc=e=>{Xe(e,"Div",(t,r)=>`${t}/${r}`)},Fc=e=>{Xe(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},jc=e=>{Xe(e,"Mul",(t,r)=>`${t}*${r}`)},Kc=e=>{let t=R("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Xe(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Zc=e=>{Xe(e,"Sub",(t,r)=>`${t}-${r}`)},Xc=e=>{Xe(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Qc=e=>{Xe(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Yc=e=>{Xe(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Jc=e=>{Xe(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Bu,Ru,Mu,Nu,ef,tf,ny=P(()=>{ee(),ie(),$e(),ne(),Bu=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],i=a.dataType,n=a.dims.length;e.forEach((s,u)=>{if(u!==r){if(s.dataType!==i)throw new Error("input tensors should be one type");if(s.dims.length!==n)throw new Error("input tensors should have the same shape");s.dims.forEach((l,d)=>{if(d!==t&&l!==a.dims[d])throw new Error("non concat dimensions must match")})}})},Ru=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Mu=(e,t)=>{let r=e.length,a=[];for(let i=0;i<r;++i){let n=t.setByOffset("global_idx",e[i].getByIndices("indices"));r===1?a.push(n):i===0?a.push(`if (inputIndex == ${i}u) { ${n} }`):i===r-1?a.push(`else { ${n} }`):a.push(`else if (inputIndex == ${i}) { ${n} }`)}return a.join(`
`)},Nu=(e,t,r,a)=>{let i=z.size(r),n=new Array(e.length),s=new Array(e.length),u=0,l=[],d=[],c=[{type:12,data:i}];for(let b=0;b<e.length;++b)u+=e[b].dims[t],n[b]=u,d.push(e[b].dims.length),s[b]=R(`input${b}`,a,d[b]),l.push("rank"),c.push({type:12,data:n[b]});for(let b=0;b<e.length;++b)c.push(...X(e[b].dims));c.push(...X(r));let f=F("output",a,r.length),h=f.indicesGet("indices",t),g=Array.from(Array(n.length).keys()).map(b=>`uniforms.sizeInConcatAxis${b}`).join(","),y=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let k=0;k<e.length;k++)b.registerUniform(`sizeInConcatAxis${k}`,"u32");return b.declareVariables(...s,f)})()}

  ${Ru(n.length,g)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${f.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${h});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${n.length}u>(${g});
      ${h} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Mu(s,f)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:c}),getShaderSource:y}},ef=(e,t)=>{let r=e.inputs,a=r[0].dims,i=z.normalizeAxis(t.axis,a.length);Bu(r,i);let n=a.slice();n[i]=r.reduce((u,l)=>u+(l.dims.length>i?l.dims[i]:0),0);let s=r.filter(u=>z.size(u.dims)>0);e.compute(Nu(s,i,n,r[0].dataType),{inputs:s})},tf=e=>fe({axis:e.axis})}),Mt,Nt,Dt,Pn,qt=P(()=>{ee(),ie(),Mt=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},Nt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},Dt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Pn=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,a]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=e?.activation_params||[Tp,Ep];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Te,rf,Un=P(()=>{Te=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},rf=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),af,sy=P(()=>{af=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),vr,Wn,Ln=P(()=>{ee(),ie(),ne(),qt(),vr=(e,t,r,a,i)=>{let n=a-r;return`
      ${Array.from({length:r}).map((s,u)=>`
      if (${j(t.shape,u,t.rank)} != 1) {
        ${t.indicesSet(e,u,j(i,u+n,a))}
      } else {
        ${t.indicesSet(e,u,0)}
      }`).join("")}
`},Wn=(e,t,r,a,i=!1,n)=>{let s=e[0].dims,u=e[1].dims,l=s[s.length-2],d=u[u.length-1],c=s[s.length-1],f=we(d),h=we(c),g=we(l),y=z.size(r)/f/g,b=e.length>2,k=a?a.slice(0,-2):r.slice(0,-2),$=[z.size(k),l,d],w=[{type:12,data:y},{type:12,data:l},{type:12,data:d},{type:12,data:c}];Nt(t,w),w.push(...X(k,s,u)),b&&w.push(...X(e[2].dims)),w.push(...X($));let S=x=>{let I=Rn("batch_dims",e[0].dataType,k.length),C=R("a",e[0].dataType,s.length,h),E=R("b",e[1].dataType,u.length,f),O=F("output",e[0].dataType,$.length,f),N=Ie(O.type.tensor),U=Mt(t,O.type.value,N),G=[C,E],H="";if(b){let re=i?f:1;G.push(R("bias",e[2].dataType,e[2].dims.length,re)),H=`${i?`value += bias[col / ${re}];`:`value += ${O.type.value}(bias[row + i]);`}`}let J=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];Dt(t,J);let W=()=>{let re=`var a_data: ${C.type.value};`;for(let Q=0;Q<h;Q++)re+=`
              let b_data${Q} = b[(b_offset + (k + ${Q}) * uniforms.N + col) / ${f}];`;for(let Q=0;Q<g;Q++){re+=`a_data = a[(a_offset + (row + ${Q}) * uniforms.K + k) / ${h}];`;for(let V=0;V<h;V++)re+=`
            values[${Q}] = fma(${E.type.value}(a_data${h===1?"":`[${V}]`}), b_data${V}, values[${Q}]);
`}return re};return`
  ${x.registerUniforms(J).registerInternalVariables(I).declareVariables(...G,O)}
  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${f})) * ${f};
    var index1 = global_idx / (uniforms.N / ${f});
    let stride1 = uniforms.M / ${g};
    let row = (index1 % stride1) * ${g};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${I.offsetToIndices("batch")};`}

    var a_indices: ${C.type.indices};
    ${vr("a_indices",C,C.rank-2,I.rank,"batch_indices")}
    ${C.indicesSet("a_indices",C.rank-2,0)}
    ${C.indicesSet("a_indices",C.rank-1,0)}
    let a_offset = ${C.indicesToOffset("a_indices")};

    var b_indices: ${E.type.indices};
    ${vr("b_indices",E,E.rank-2,I.rank,"batch_indices")}
    ${E.indicesSet("b_indices",E.rank-2,0)}
    ${E.indicesSet("b_indices",E.rank-1,0)}
    let b_offset = ${E.indicesToOffset("b_indices")};
    var values: array<${O.type.value}, ${g}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${h}) {
      ${W()}
    }
    for (var i = 0u; i < ${g}u; i++) {
      var value = values[i];
      ${H}
      ${U}
      let cur_indices = ${O.type.indices}(batch, row + i, col);
      let offset = ${O.indicesToOffset("cur_indices")};
      ${O.setByOffset(`offset / ${f}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${f};${h};${g};${i}`,inputDependencies:b?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(y/64)},programUniforms:w}),getShaderSource:S}}}),Du,Pu,pn,xi,Uu,cn,Wu,ya,qn=P(()=>{ee(),ie(),ne(),qt(),Ln(),Un(),Du=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Pu=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,pn=(e,t,r="f32",a,i=!1,n=32,s=!1,u=32)=>{let l=t[1]*e[1],d=t[0]*e[0],c=i?l:n,f=i?n:l,h=c/t[0],g=n/t[1];if(!((i&&h===4&&e[1]===4||!i&&(h===3||h===4))&&c%t[0]===0&&n%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${i} is true, innerElementSize ${h} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${h} must be 3 or 4.
  tileAWidth ${c} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${h}<${r}>, ${c/h}>, ${f}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${d/e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${h};
const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${l};

  let num_tiles = ${s?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${u}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${g};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Du(i,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${h===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Pu(i,h)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},xi=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Uu=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",cn=(e,t,r="f32",a,i=!1,n=32,s=!1,u=32,l=!1)=>{let d=e[1]*t[1],c=e[0]*t[0],f=i?d:n,h=i?n:d;if(!(h%t[1]===0&&f%t[0]===0&&n%t[1]===0))throw new Error(`tileAHight ${h} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${f} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);let g=h/t[1],y=f/t[0],b=n/t[1],k=l?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${d};
    let globalColStart = i32(workgroupId.x) * ${c};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${h}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${f}; inputCol = inputCol + ${t[0]}) {
          ${xi(i,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${c}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${i?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${d};

let tileRowA = i32(localId.y) * ${g};
let tileColA = i32(localId.x) * ${y};
let tileRowB = i32(localId.y) * ${b};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${y}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${xi(i,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${b}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Uu(i)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${f}>, ${h}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${c}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(u/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${u}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${k}
  }
`},Wu=(e,t,r,a,i=!1)=>{let[n,s,u,l]=a,d=Ie(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Te(e,d)} {
      var value = ${Te(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${s.type.indices};
        ${vr("aIndices",s,s.rank-2,n.rank,"batchIndices")}
        ${s.indicesSet("aIndices",s.rank-2,"u32(row)")}
        ${s.indicesSet("aIndices",s.rank-1,"u32(colIn)")}
        value = ${s.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${n.type.indices}) -> ${Te(e,d)} {
      var value = ${Te(e,d)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${u.type.indices};
        ${vr("bIndices",u,u.rank-2,n.rank,"batchIndices")}
        ${u.indicesSet("bIndices",u.rank-2,"u32(row)")}
        ${u.indicesSet("bIndices",u.rank-1,"u32(colIn)")}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Te(e,d)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${i?"bias[colIn]":`${Te(e,d)}(bias[row])`};`:""}
        ${r}
        ${l.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},ya=(e,t,r,a,i=!1,n)=>{let s=e[0].dims,u=e[1].dims,l=s.slice(0,-2),d=u.slice(0,-2),c=a?a.slice(0,-2):r.slice(0,-2),f=z.size(c),h=s[s.length-2],g=s[s.length-1],y=u[u.length-1],b=g%4===0&&y%4===0,k=h<=8?[4,1,1]:[4,4,1],$=[8,8,1],w=[Math.ceil(y/$[0]/k[0]),Math.ceil(h/$[1]/k[1]),Math.ceil(f/$[2]/k[2])],S=b?4:1,x=[...l,h,g/S],I=x.length,C=[...d,g,y/S],E=C.length,O=[f,h,y/S],N=[{type:6,data:h},{type:6,data:y},{type:6,data:g}];Nt(t,N),N.push(...X(c,x,C));let U=["rank","rank"],G=e.length>2;G&&(N.push(...X(e[2].dims)),U.push("rank")),N.push(...X(O));let H=J=>{let W=c.length,re=Rn("batchDims",e[0].dataType,W,1),Q=Ie(e[0].dataType),V=R("a",e[0].dataType,I,S),oe=R("b",e[1].dataType,E,S),K=F("result",e[0].dataType,O.length,S),ue=[V,oe];if(G){let ae=i?S:1;ue.push(R("bias",e[2].dataType,e[2].dims.length,ae))}let M=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];Dt(t,M);let L=Ie(K.type.tensor),te=Mt(t,K.type.value,L),A=Wu(S,G,te,[re,V,oe,K],i);return`
  ${J.registerUniforms(M).registerInternalVariables(re).declareVariables(...ue,K)}
  ${A}
  ${b?pn(k,$,Q,re):cn(k,$,Q,re)}
                   `};return{name:"MatMul",shaderCache:{hint:`${k};${t.activation};${b};${i}`,inputDependencies:U},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:w[0],y:w[1],z:w[2]},programUniforms:N}),getShaderSource:H}}}),Lu,nf,oy=P(()=>{ee(),dt(),ne(),qt(),Un(),sy(),qn(),Lu=(e,t,r,a,i=!1,n,s=4,u=4,l=4,d="f32")=>{let c=N=>{switch(N){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${d}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${N} is not supported.`)}},f=N=>{switch(N){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${N} is not supported.`)}},h=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,g=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,y=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",b=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",k=e?"row":"col",$=e?"col":"row",w=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${k} / outWidth;
    let outCol = ${k} % outWidth;

    let WRow = ${$} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${$} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${$} % inChannels;
    var resData = ${Te(s,d)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${y} && xCol >= 0 && xCol < ${b}) {
      ${h}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${c(s)}
    }
    return resData;`,S=e?t&&a?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${w}
    }
    return ${Te(s,d)}(0.0);`:a&&r?`
    let col = colIn * ${s};
    ${w}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${w}
    }
    return ${Te(s,d)}(0.0);`,x=e?a&&r?f(u):`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${f(u)}
    }
    return ${Te(u,d)}(0.0);`:`
    let col = colIn * ${u};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${f(u)}
    }
    return ${Te(u,d)}(0.0);`,I=Te(l,d),C=Te(e?s:u,d),E=Te(e?u:s,d),O=Mt(n,I,d);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?S:x}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${E} {
      ${e?x:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${I}) {
      let col = colIn * ${l};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${g}
      ${rf(i)}
      ${O}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},nf=(e,t,r,a,i,n,s,u,l)=>{let d=t.format==="NHWC",c=d?e[0].dims[3]:e[0].dims[1],f=r[0],h=d?r[2]:r[3],g=d?r[1]:r[2],y=d?r[3]:r[1],b=d&&(c%4===0||c%3===0)&&y%4===0,k=d?y:h*g,$=d?h*g:y,w=[8,8,1],S=a<=8?[4,1,1]:[4,4,1],x=[Math.ceil(k/w[0]/S[0]),Math.ceil($/w[1]/S[1]),Math.ceil(f/w[2]/S[2])];le("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${x}`);let I=b?d&&c%4!==0?3:4:1,C=w[1]*S[1],E=w[0]*S[0],O=Math.max(w[0]*I,w[1]),N=a%C===0,U=i%E===0,G=n%O===0,H=b?[I,4,4]:[1,1,1],J=[{type:6,data:a},{type:6,data:i},{type:6,data:n},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];Nt(t,J),J.push(...X(e[0].dims,e[1].dims));let W=["rank","rank"];s&&(J.push(...X(e[2].dims)),W.push("rank")),J.push(...X(r));let re=Q=>{let V=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];Dt(t,V);let oe=b?4:1,K=Ie(e[0].dataType),ue=`
      fn setOutputAtIndex(flatIndex : i32, value : ${b?`vec4<${K}>`:K}) {
        result[flatIndex] = ${b?`vec4<${K}>`:K}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${b?`vec4<${K}>`:K}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${b?"/ 4":""}, value);
      }`,M=R("x",e[0].dataType,e[0].dims.length,I===3?1:I),L=R("w",e[1].dataType,e[1].dims.length,oe),te=[M,L],A=F("result",e[0].dataType,r.length,oe);if(s){let ae=R("bias",e[2].dataType,e[2].dims.length,oe);te.push(ae),ue+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${b?`vec4<${K}>`:K} {
          return bias[coords.${d?"w":"y"}${b?"/ 4":""}];
        }`}return`
        ${af("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${Q.registerUniforms(V).declareVariables(...te,A)}
        ${ue}
        ${Lu(d,N,U,G,s,t,H[0],H[1],H[2],K)}
        ${b?pn(S,w,K,void 0,!d,O):cn(S,w,K,void 0,!d,O,!1,void 0,u)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${I};${b};${N};${U};${G};${C};${E};${O}`,inputDependencies:W},getRunData:()=>({outputs:[{dims:l?l(r):r,dataType:e[0].dataType}],dispatchGroup:{x:x[0],y:x[1],z:x[2]},programUniforms:J}),getShaderSource:re}}}),qu,ki,dr,Vu,Si,Gu,sf,of,uy=P(()=>{ee(),dt(),ie(),ne(),qt(),Un(),qu=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},ki=e=>typeof e=="number"?[e,e,e]:e,dr=(e,t)=>t<=1?e:e+(e-1)*(t-1),Vu=(e,t,r,a=1)=>{let i=dr(t,a);return Math.floor((e[0]*(r-1)-r+i)/2)},Si=(e,t,r,a,i)=>{i==null&&(i=Vu(e,t[0],a[0]));let n=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*i>=t[s]&&(n[s]=Math.trunc((e[s]-t[s]+2*i)/a[s]+1));return n},Gu=(e,t,r,a,i,n,s,u,l,d)=>{let c,f,h,g;if(e==="VALID"&&(e=0),typeof e=="number"){c={top:e,bottom:e,left:e,right:e,front:e,back:e};let y=Si([t,r,a,1],[u,l,d],1,[i,n,s],e);f=y[0],h=y[1],g=y[2]}else if(Array.isArray(e)){if(!e.every((b,k,$)=>b===$[0]))throw Error(`Unsupported padding parameter: ${e}`);c={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let y=Si([t,r,a,1],[u,l,d],1,[i,n,s],e[0]);f=y[0],h=y[1],g=y[2]}else if(e==="SAME_UPPER"){f=Math.ceil(t/i),h=Math.ceil(r/n),g=Math.ceil(a/s);let y=(f-1)*i+u-t,b=(h-1)*n+l-r,k=(g-1)*s+d-a,$=Math.floor(y/2),w=y-$,S=Math.floor(b/2),x=b-S,I=Math.floor(k/2),C=k-I;c={top:S,bottom:x,left:I,right:C,front:$,back:w}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:c,outDepth:f,outHeight:h,outWidth:g}},sf=(e,t,r,a,i,n=!1,s="channelsLast")=>{let u,l,d,c,f;if(s==="channelsLast")[u,l,d,c,f]=e;else if(s==="channelsFirst")[u,f,l,d,c]=e;else throw new Error(`Unknown dataFormat ${s}`);let[h,,g,y,b]=t,[k,$,w]=ki(r),[S,x,I]=ki(a),C=dr(g,S),E=dr(y,x),O=dr(b,I),{padInfo:N,outDepth:U,outHeight:G,outWidth:H}=Gu(i,l,d,c,k,$,w,C,E,O),J=n?h*f:h,W=[0,0,0,0,0];return s==="channelsFirst"?W=[u,J,U,G,H]:s==="channelsLast"&&(W=[u,U,G,H,J]),{batchSize:u,dataFormat:s,inDepth:l,inHeight:d,inWidth:c,inChannels:f,outDepth:U,outHeight:G,outWidth:H,outChannels:J,padInfo:N,strideDepth:k,strideHeight:$,strideWidth:w,filterDepth:g,filterHeight:y,filterWidth:b,effectiveFilterDepth:C,effectiveFilterHeight:E,effectiveFilterWidth:O,dilationDepth:S,dilationHeight:x,dilationWidth:I,inShape:e,outShape:W,filterShape:t}},of=(e,t,r,a,i,n)=>{let s=n==="channelsLast";s?e[0].dims[3]:e[0].dims[1];let u=[64,1,1],l={x:r.map((k,$)=>$)},d=[Math.ceil(qu(l.x.map(k=>r[k]))/u[0]),1,1];le("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${d}`);let c=1,f=z.size(r),h=[{type:12,data:f},{type:12,data:a},{type:12,data:i},{type:12,data:t.strides},{type:12,data:t.dilations}];Nt(t,h),h.push(...X(e[0].dims,e[1].dims));let g=["rank","rank"],y=e.length===3;y&&(h.push(...X(e[2].dims)),g.push("rank")),h.push(...X(r));let b=k=>{let $=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:i.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];Dt(t,$);let w=1,S=Ie(e[0].dataType),x=R("x",e[0].dataType,e[0].dims.length,c),I=R("W",e[1].dataType,e[1].dims.length,w),C=[x,I],E=F("result",e[0].dataType,r.length,w),O="";if(y){let G=R("bias",e[2].dataType,e[2].dims.length,w);C.push(G),O+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${S} {
          return bias[${s?j("coords",4,5):j("coords",1,5)}];
        }`}let N=Te(c,S),U=Mt(t,N,S);return`
            ${O}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${x.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${I.getByIndices("aIndices")};
            }
          ${k.registerUniforms($).declareVariables(...C,E)}
          ${k.mainStart()}
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${E.offsetToIndices("global_idx")};
              let batch = ${j("coords",0,x.rank)};
              let d2 = ${s?j("coords",x.rank-1,x.rank):j("coords",1,x.rank)};
              let xFRCCorner = vec3<u32>(${s?j("coords",1,x.rank):j("coords",2,x.rank)},
              ${s?j("coords",2,x.rank):j("coords",3,x.rank)},
              ${s?j("coords",3,x.rank):j("coords",4,x.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?j("uniforms.x_shape",1,x.rank):j("uniforms.x_shape",2,x.rank)};
              let xShapeZ = ${s?j("uniforms.x_shape",2,x.rank):j("uniforms.x_shape",3,x.rank)};
              let xShapeW = ${s?j("uniforms.x_shape",3,x.rank):j("uniforms.x_shape",4,x.rank)};
              let xShapeU = ${s?j("uniforms.x_shape",4,x.rank):j("uniforms.x_shape",1,x.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${y?"value = value + getBiasByOutputCoords(coords)":""};
              ${U}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${c};${y}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:d[0],y:d[1],z:d[2]},programUniforms:h}),getShaderSource:b}}}),uf,lf,ly=P(()=>{ee(),ie(),ne(),qt(),uf=(e,t,r,a)=>{let i=e.length>2,n=i?"value += b[output_channel];":"",s=e[0].dims,u=e[1].dims,l=t.format==="NHWC",d=l?r[3]:r[1],c=d/t.group,f=l&&c>=4?we(d):1,h=z.size(r)/f,g=[{type:12,data:h},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:c}];Nt(t,g),g.push(...X(s,[u[0],u[1],u[2],u[3]/f]));let y=i?["rank","rank","rank"]:["rank","rank"];g.push(...X([r[0],r[1],r[2],r[3]/f]));let b=k=>{let $=F("output",e[0].dataType,r.length,f),w=Ie($.type.tensor),S=Mt(t,$.type.value,w),x=R("x",e[0].dataType,s.length),I=R("w",e[1].dataType,u.length,f),C=[x,I];i&&C.push(R("b",e[2].dataType,e[2].dims,f));let E=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];Dt(t,E);let O=l?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${x.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${I.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${x.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${I.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${k.registerUniforms(E).declareVariables(...C,$)}

  ${k.mainStart()}
    ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${$.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${l?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${l?1:2}], outputIndices[${l?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${f} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${l?2:1}];

    var value: ${$.type.value} = ${$.type.value}(0);
    ${O}
    ${n}
    ${S}
    ${$.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${f}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:g}),getShaderSource:b}},lf=(e,t,r,a)=>{let i=e.length>2,n=we(r[3]),s=we(r[2]),u=z.size(r)/n/s,l=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/n],d=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/n],c=[r[0],r[1],r[2],r[3]/n],f=[{type:12,data:u},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];Nt(t,f),f.push(...X(l,d,c));let h=(s-1)*t.strides[1]+d[1],g=y=>{let b=F("output",e[0].dataType,c.length,n),k=Ie(b.type.tensor),$=Mt(t,b.type.value,k),w=R("x",e[0].dataType,l.length,n),S=R("w",e[1].dataType,d.length,n),x=[w,S];i&&x.push(R("b",e[2].dataType,e[2].dims,n));let I=i?"value += b[output_channel];":"",C=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return Dt(t,C),`
  ${y.registerUniforms(C).declareVariables(...x,b)}
  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${w.type.value}, ${h}>;
    var values: array<${b.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${d[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${h}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${w.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${w.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${d[1]}; w_width++) {
          let w_val = ${S.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${I}
      ${$}
      ${b.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${n};${s};${h};${d[0]};${d[1]}`,inputDependencies:i?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:f}),getShaderSource:g}}}),Hu,Yr,Fu,Jr,fn,Ii,ju,Ku,hn,dy=P(()=>{ie(),oy(),uy(),qn(),ly(),qt(),Ln(),$t(),Hu=(e,t,r,a,i,n)=>{let s=e[0],u=e.slice(n?1:2,n?3:4),l=u.length,d=t[0],c=t.slice(2).map((h,g)=>h+(h-1)*(r[g]-1)),f=u.map((h,g)=>h+a[g]+a[g+l]).map((h,g)=>Math.floor((h-c[g]+i[g])/i[g]));return f.splice(0,0,s),f.splice(n?3:1,0,d),f},Yr=[2,3,1,0],Fu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let i=e[0].dims.length-2;if(t.dilations.length!==i)throw new Error(`dilations should be ${i}D`);if(t.strides.length!==i)throw new Error(`strides should be ${i}D`);if(t.pads.length!==i*2)throw new Error(`pads should be ${i*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Jr=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let n=2;n<t[1].dims.length;++n)r[n-2]===0&&(r[n-2]=t[1].dims[n]);let a=e.pads.slice();ma.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:a}),i},fn=e=>{let t=Pn(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],i=e.dilations,n=e.group,s=e.kernel_shape,u=e.pads,l=e.strides,d=e.w_is_const();return{autoPad:a,format:r,dilations:i,group:n,kernelShape:s,pads:u,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Ii=(e,t,r,a)=>{let i=r.format==="NHWC",n=Hu(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,i);if(r.group!==1){let C=[t[0]];if(i){let E=e.kernelCustomData.wT??e.compute(We(t[1],Yr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=E),C.push(E)}else C.push(t[1]);t.length===3&&C.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&i&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(lf(C,r,n,a),{inputs:C}):e.compute(uf(C,r,n,a),{inputs:C});return}let s=t.length===3,u=t[0].dims[i?1:2],l=t[0].dims[i?2:3],d=t[0].dims[i?3:1],c=t[1].dims[2],f=t[1].dims[3],h=n[i?1:2],g=n[i?2:3],y=n[i?3:1],b=i&&c===u&&f===l&&r.pads[0]===0&&r.pads[1]===0;if(b||c===1&&f===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let C=n[0],E,O,N,U=[];if(i){let J=e.kernelCustomData.wT??e.compute(We(t[1],Yr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=J),b){let W=u*l*d;E=t[0].reshape([1,C,W]),O=J.reshape([1,W,y]),N=[1,C,y]}else E=t[0].reshape([C,u*l,d]),O=J.reshape([1,d,y]),N=[C,h*g,y];U.push(E),U.push(O)}else E=t[0].reshape([C,d,u*l]),O=t[1].reshape([1,y,d]),N=[C,y,h*g],U.push(O),U.push(E);s&&U.push(t[2]);let G=N[2],H=U[0].dims[U[0].dims.length-1];G<8&&H<8?e.compute(Wn(U,r,n,N,i,a),{inputs:U}):e.compute(ya(U,r,n,N,i,a),{inputs:U});return}let k=!0,$=e.kernelCustomData.wT??e.compute(We(t[1],Yr),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=$);let w=[t[0],$];s&&w.push(t[2]);let S=i?h*g:y,x=i?y:h*g,I=c*f*d;e.compute(nf(w,r,n,S,x,I,s,k,a),{inputs:w})},ju=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let i=[0,t.pads[0],0,t.pads[1]],n=[1].concat(t.strides),s=[1].concat(t.dilations),u=[1].concat(t.kernelShape),l=Jr({...t,pads:i,strides:n,dilations:s,kernelShape:u},a);Ii(e,a,l,d=>r?[d[0],d[2],d[3]]:[d[0],d[1],d[3]])},Ku=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",i=Jr(r,t),n=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=sf(t[0].dims,t[1].dims,r.strides,r.dilations,n,!1,a);e.compute(of(t,i,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],a))},hn=(e,t)=>{if(Fu(e.inputs,t),e.inputs[0].dims.length===3)ju(e,t);else if(e.inputs[0].dims.length===5)Ku(e,e.inputs,t);else{let r=Jr(t,e.inputs);Ii(e,e.inputs,r)}}}),df,py=P(()=>{ee(),dt(),ie(),ne(),df=(e,t,r)=>{let a=e.length>2,i=t.outputShape,n=t.format==="NHWC",s=t.group,u=e[1].dims,l=u[2]/s,d=u[3],c=n?we(l):1,f=n&&d===1&&l>=4,h=f?Math.floor(l/4)*4:Math.floor(l/c)*c,g=l-h,y=n?we(d):1,b=n?d===1?c:y:1,k=z.size(i)/y,$=[Math.ceil(k/64),1,1];le("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${$}`);let w=["rank","rank"],S=[t.strides[0],t.strides[1]],x=[t.kernelShape[n?1:2],t.kernelShape[n?2:3]],I=[t.dilations[0],t.dilations[1]],C=[x[0]+(t.dilations[0]<=1?0:(t.kernelShape[n?1:2]-1)*(t.dilations[0]-1)),x[1]+(t.dilations[1]<=1?0:(t.kernelShape[n?2:3]-1)*(t.dilations[1]-1))],E=[C[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),C[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],O=[{type:12,data:k},{type:12,data:S},{type:12,data:x},{type:12,data:I},{type:12,data:C},{type:6,data:E},{type:12,data:h},{type:12,data:l},{type:12,data:d},...X(e[0].dims,e[1].dims)];a&&(O.push(...X(e[2].dims)),w.push("rank")),O.push(...X(i));let N=U=>{let G=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:S.length},{name:"filter_dims",type:"u32",length:x.length},{name:"dilations",type:"u32",length:x.length},{name:"effective_filter_dims",type:"u32",length:C.length},{name:"pads",type:"i32",length:E.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],H=Ie(e[0].dataType),J=n?1:2,W=n?2:3,re=n?3:1,Q=R("W",e[1].dataType,e[1].dims.length,b),V=R("Dy",e[0].dataType,e[0].dims.length,c),oe=[V,Q];a&&oe.push(R("bias",e[2].dataType,[i[re]].length,y));let K=F("result",e[0].dataType,i.length,y),ue=()=>{let te="";if(f)c===4?te+=`
        let xValue = ${V.getByOffset("x_offset")};
        let wValue = ${Q.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:c===2?te+=`
          dotProd = dotProd + dot(vec4<${H}>(${V.getByOffset("x_offset")}, ${V.getByOffset("x_offset + 1u")}), vec4<${H}>(${Q.getByOffset("w_offset")}, ${Q.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:c===1&&(te+=`
          dotProd = dotProd + dot(vec4<${H}>(${V.getByOffset("x_offset")}, ${V.getByOffset("x_offset + 1u")}, ${V.getByOffset("x_offset + 2u")}, ${V.getByOffset("x_offset + 3u")}), vec4<${H}>(${Q.getByOffset("w_offset")}, ${Q.getByOffset("w_offset + 1u")}, ${Q.getByOffset("w_offset + 2u")}, ${Q.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(te+=`
                  let xValue = ${n?V.getByOffset(`${V.indicesToOffset(`${V.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c}`):V.get("batch","inputChannel","idyR","idyC")};
        `,c===1)te+=`
          let w_offset = ${Q.indicesToOffset(`${Q.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${Q.getByOffset(`w_offset / ${b}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let A=0;A<c;A++)te+=`
            let wValue${A} = ${Q.getByOffset(`${Q.indicesToOffset(`${Q.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${A}, wOutChannel)`)} / ${b}`)};
            dotProd = dotProd + xValue[${A}] * wValue${A};`;return te},M=()=>{if(g===0)return"";if(!f)throw new Error(`packInputAs4 ${f} is not true.`);let te="";if(c===1){te+="dotProd = dotProd";for(let A=0;A<g;A++)te+=`
            + ${V.getByOffset(`x_offset + ${A}`)} * ${Q.getByOffset(`w_offset + ${A}`)}`;te+=";"}else if(c===2){if(g!==2)throw new Error(`Invalid inputChannelsRemainder ${g}.`);te+=`
          let xValue = ${V.getByOffset("x_offset")};
          let wValue = ${Q.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return te},L=`
            let outputIndices = ${K.offsetToIndices(`global_idx * ${y}`)};
            let batch = ${K.indicesGet("outputIndices",0)};
            let d1 = ${K.indicesGet("outputIndices",re)};
            let r = ${K.indicesGet("outputIndices",J)};
            let c = ${K.indicesGet("outputIndices",W)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${K.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${H}(dyRCorner) + ${H}(wR)) / ${H}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${H}(uniforms.Dy_shape[${J}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${H}(dyCCorner) + ${H}(wC)) / ${H}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${H}(uniforms.Dy_shape[${W}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${f?`
                var x_offset = ${V.indicesToOffset(`${V.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${c};
                var w_offset = ${Q.indicesToOffset(`${Q.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${b};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${f?4:c}) {
                  ${ue()}
                  inputChannel = inputChannel + ${f?4:c};
                }
                ${M()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${y}]`:""};
            ${K.setByOffset("global_idx","value")};
          `;return`
    ${U.registerUniforms(G).declareVariables(...oe,K)}
      ${U.mainStart()}
      ${U.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${L}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${c}${b}${y}${f}${g}`,inputDependencies:w},getRunData:()=>({dispatchGroup:{x:$[0],y:$[1],z:$[2]},outputs:[{dims:r?r(i):i,dataType:e[0].dataType}],programUniforms:O}),getShaderSource:N}}}),Zu,Xu,Qu,Ti,pf,Yu,Ei,Ju,cf,cy=P(()=>{py(),qt(),$t(),Zu=(e,t,r,a,i,n)=>(e-1)*t+r+(a-1)*i+1-n,Xu=(e,t,r,a,i)=>{let n=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=n,r[i]=e-n):t==="SAME_LOWER"&&(r[a]=e-n,r[i]=n)},Qu=(e,t,r,a,i,n,s,u,l,d)=>{let c=e.length-2,f=d.length===0;l.length<c&&l.push(...Array(c-l.length).fill(0));let h=e[0],g=t[u?3:1]*i;for(let y=0,b=e.length-c-(u?1:0);y<c;++y,++b){let k=e[b],$=f?k*s[y]:d[y],w=Zu(k,s[y],n[y],t[b],r[y],$);Xu(w,a,n,y,y+c),f&&d.push(s[y]*(k-1)+l[y]+(t[b]-1)*r[y]+1-n[y]-n[y+c])}d.splice(0,0,h),d.splice(u?3:1,0,g)},Ti=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((f,h)=>f*h,1)===0){r.length=0;for(let f=2;f<t[1].dims.length;++f)r.push(t[1].dims[f])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let i=e.pads.slice(),n=e.outputShape.slice(),s=e.outputPadding.slice(),u=t[0].dims,l=e.dilations.slice();if(l.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;l=new Array(f).fill(1)}let d=e.strides.slice();if(d.reduce((f,h)=>f+h,0)===0){let f=t[0].dims.length-2;d=new Array(f).fill(1)}Qu(u,r,l,e.autoPad,e.group,i,d,a,s,n);let c=Object.assign({},e);return Object.assign(c,{kernelShape:r,pads:i,outputPadding:s,outputShape:n,dilations:l,strides:d}),c},pf=e=>{let t=Pn(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],i=e.dilations,n=e.group,s=e.kernelShape,u=e.pads,l=e.strides,d=e.wIsConst(),c=e.outputPadding,f=e.outputShape;return{autoPad:a,format:r,dilations:i,group:n,kernelShape:s,outputPadding:c,outputShape:f,pads:u,strides:l,wIsConst:d,...t,cacheKey:`${e.format};${t.activation};`}},Yu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let i=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==i))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.reduce((s,u)=>s+u,0)>0&&t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.reduce((s,u)=>s+u,0)>0&&t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.reduce((s,u)=>s+u,0)>0&&t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.outputPadding.length!==n&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${n}D`);if(t.kernelShape.reduce((s,u)=>s+u,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ei=(e,t,r,a)=>{let i=e.kernelCustomData.wT??e.compute(We(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=i);let n=[t[0],i];t.length===3&&n.push(t[2]),e.compute(df(n,r,a),{inputs:n})},Ju=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let i=t.kernelShape;(i.length===0||i[0]===0)&&(i=[e.inputs[1].dims[2]]);let n=t.dilations;(n.length===0||n[0]===0)&&(n=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let u=t.pads;u.length===0&&(u=[0,0]),u=[0,u[0],0,u[1]],s=[1].concat(s),n=[1].concat(n),i=[1].concat(i);let l=t.outputPadding;l=[0].concat(l);let d=Ti({...t,pads:u,strides:s,dilations:n,kernelShape:i,outputPadding:l},a);Ei(e,a,d,c=>r?[c[0],c[2],c[3]]:[c[0],c[1],c[3]])},cf=(e,t)=>{if(Yu(e.inputs,t),e.inputs[0].dims.length===3)Ju(e,t);else{let r=Ti(t,e.inputs);Ei(e,e.inputs,r)}}}),el,ff,hf,fy=P(()=>{ee(),ie(),$e(),ne(),el=(e,t,r,a)=>{let i=z.size(t),n=t.length,s=R("input",e,n),u=F("output",e,n),l=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),d=z.normalizeAxis(l,n),c=f=>{let h=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,g=j("uniforms.input_shape","uniforms.axis",n),y=a.reverse?h+(a.exclusive?" + 1":""):"0",b=a.reverse?g:h+(a.exclusive?"":" + 1");return`
                ${f.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,u)}
                ${f.mainStart()}
                  ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${u.offsetToIndices("global_idx")};
                  var sum = ${u.type.value}(0);
                  let first : i32 = ${y};
                  let last : i32 = ${b};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${u.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},{type:12,data:d},...X(t,t)]}),getShaderSource:c}},ff=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,i=e.inputs[1];e.compute(el(a,r,i,t),{inputs:[0]})},hf=e=>{let t=e.exclusive===1,r=e.reverse===1;return fe({exclusive:t,reverse:r})}}),tl,rl,al,mf,gf,hy=P(()=>{ee(),ie(),$e(),ne(),tl=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},rl=(e,t,r,a)=>{let i=[];i.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let n=0;n<t;++n)i.push(r.indicesSet("a",e[n],`i[${n}]`));return i.push("return a;}"),i.join(`
`)},al=(e,t)=>{let r,a,i,n,s,u,l=t.format==="NHWC",d=t.blocksize,c=t.mode==="DCR";l?([r,a,i,n]=e.dims,s=c?[r,a,i,d,d,n/d**2]:[r,a,i,n/d**2,d,d],u=c?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,i,n]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=c?[r,d,d,n/d**2,a,i]:[r,n/d**2,d,d,a,i],u=c?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let f=e.reshape(s),h=f.dims.length,g=e.dataType,y=R("a",g,h),b=F("output",g,h),k=$=>`
  ${$.registerUniform("output_size","u32").declareVariables(y,b)}

  ${rl(u,h,y,b)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${b.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${b.setByOffset("global_idx",y.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:$=>{let w=l?[r,a*d,i*d,n/d**2]:[r,n/d**2,a*d,i*d],S=z.size(w),x=f.dims,I=z.sortBasedOnPerm(x,u);return{outputs:[{dims:w,dataType:$[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...X(x,I)]}},getShaderSource:k}},mf=(e,t)=>{tl(e.inputs),e.compute(al(e.inputs[0],t))},gf=e=>fe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),ea,pr,Ci,il,nl,sl,ol,zi,ul,yf,_f,my=P(()=>{ee(),ie(),$e(),ne(),ea="[a-zA-Z]|\\.\\.\\.",pr="("+ea+")+",Ci="^"+pr+"$",il="("+pr+",)*"+pr,nl="^"+il+"$",sl=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},ol=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(nl)))throw new Error("Invalid LHS term");if(r.split(",").forEach((i,n)=>{let s=e[n].dims.slice();if(!i.match(RegExp(Ci)))throw new Error("Invalid LHS term");let u=this.processTerm(i,!0,s,n);this.lhs.push(u)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([i,n])=>n.count===1||i==="...").map(([i])=>i).join("");else if(!a.match(RegExp(pr)))throw new Error("Invalid RHS");a.match(RegExp(ea,"g"))?.forEach(i=>{if(i==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(i);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let i=r.length,n=!1,s=[],u=0;if(!e.match(RegExp(Ci))&&!t&&e!=="")throw new Error("Invalid LHS term");let l=e.match(RegExp(ea,"g")),d=new sl(a);return l?.forEach((c,f)=>{if(c==="..."){if(n)throw new Error("Only one ellipsis is allowed per input term");n=!0;let h=i-l.length+1;if(h<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(u,u+h),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let g=0;g<s.length;g++){let y=String.fromCharCode(48+g);d.addSymbol(y,f+g),this.addSymbol(y,r[u++],a)}}else d.addSymbol(c,f+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(c,r[u++],a)}),d}},zi=e=>e+"_max",ul=(e,t,r,a)=>{let i=e.map(d=>d.length).map((d,c)=>R(`input${c}`,t,d)),n=z.size(a),s=F("output",t,a.length),u=[...r.symbolToInfo.keys()].filter(d=>!r.rhs.symbolToIndices.has(d)),l=d=>{let c=[],f="var prod = 1.0;",h="var sum = 0.0;",g="sum += prod;",y=[],b=[],k=[],$=[],w=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((x,I)=>{if(r.rhs.symbolToIndices.has(I)){let C=r.rhs.symbolToIndices.get(I)?.[0];C!==void 0&&r.lhs.forEach((E,O)=>{if(x.inputIndices.includes(O)){let N=E.symbolToIndices.get(I);if(N===void 0)throw new Error("Invalid symbol error");N.forEach(U=>{c.push(`${i[O].indicesSet(`input${O}Indices`,U,s.indicesGet("outputIndices",C))}`)})}})}else r.lhs.forEach((C,E)=>{if(x.inputIndices.includes(E)){let O=C.symbolToIndices.get(I);if(O===void 0)throw new Error("Invalid symbol error");O.forEach(N=>{y.push(`${i[E].indicesSet(`input${E}Indices`,N,`${I}`)}`)}),$.push(`prod *= ${i[E].getByIndices(`input${E}Indices`)};`)}}),b.push(`for(var ${I}: u32 = 0; ${I} < uniforms.${zi(I)}; ${I}++) {`),k.push("}")});let S=w?[...c,`let sum = ${i.map((x,I)=>x.getByIndices(`input${I}Indices`)).join(" * ")};`]:[...c,h,...b,...y,f,...$,g,...k];return`
            ${d.registerUniforms(u.map(x=>({name:`${zi(x)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...i,s)}

            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${i.map((x,I)=>`var input${I}Indices: ${i[I].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let d=u.filter(f=>r.symbolToInfo.has(f)).map(f=>({type:12,data:r.symbolToInfo.get(f)?.dimValue||0}));d.push({type:12,data:n});let c=e.map((f,h)=>[...X(f)]).reduce((f,h)=>f.concat(h),d);return c.push(...X(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:c}},getShaderSource:l}},yf=(e,t)=>{let r=new ol(e.inputs,t.equation),a=r.outputDims,i=e.inputs.map((n,s)=>n.dims);e.compute(ul(i,e.inputs[0].dataType,r,a))},_f=e=>{let t=e.equation.replace(/\s+/g,"");return fe({equation:t})}}),ll,Oi,dl,pl,bf,gy=P(()=>{ee(),ie(),ne(),ll=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,i=t.length<r.length?0:t.length-r.length;for(;a<r.length&&i<t.length;++a,++i)if(r[a]!==t[i]&&r[a]!==1&&t[i]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Oi=(e,t)=>{let r=e.length-t.length,a=[];for(let i=0;i<r;++i)a.push(e[i]);for(let i=0;i<t.length;++i)a.push(t[i]===1?e[i+r]:t[i]);return a},dl=(e,t)=>e.length>t.length?Oi(e,t):Oi(t,e),pl=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=dl(t,r),i=e[0].dataType,n=i===9||z.size(t)===1,s=i===9||t.length>0&&t[t.length-1]%4===0?4:1,u=n||a.length>0&&a[a.length-1]%4===0?4:1,l=Math.ceil(z.size(a)/u),d=f=>{let h=R("input",i,t.length,s),g=F("output",i,a.length,u),y;if(i===9){let b=(k,$,w="")=>`
          let outputIndices${$} = ${g.offsetToIndices(`outputOffset + ${$}u`)};
          let offset${$} = ${h.broadcastedIndicesToOffset(`outputIndices${$}`,g)};
          let index${$} = offset${$} / 4u;
          let component${$} = offset${$} % 4u;
          ${k}[${$}] = ${w}(${h.getByOffset(`index${$}`)}[component${$}]);
        `;y=`
        let outputOffset = global_idx * ${u};
        var data = vec4<u32>(0);
        ${b("data",0,"u32")}
        ${b("data",1,"u32")}
        ${b("data",2,"u32")}
        ${b("data",3,"u32")}
        ${g.setByOffset("global_idx","data")}
      }`}else y=`
        let outputIndices = ${g.offsetToIndices(`global_idx * ${u}`)};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",g)};
        let data = ${g.type.value}(${h.getByOffset(`inputOffset / ${s}`)});
        ${g.setByOffset("global_idx","data")}
      }`;return`
    ${f.registerUniform("vec_size","u32").declareVariables(h,g)}
    ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${y}`},c=[{type:12,data:l},...X(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${s}${u}`,inputDependencies:["rank"]},getShaderSource:d,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:c})}},bf=e=>{ll(e.inputs),e.compute(pl(e.inputs),{inputs:[0]})}}),cl,wf,yy=P(()=>{ee(),ie(),ne(),Dn(),cl=e=>{let t=e[0].dataType,r=z.size(e[0].dims),a=z.size(e[1].dims),i=a%4===0,n=s=>{let u=R("x",t,[1],4),l=R("bias",t,[1],4),d=F("y",t,[1],4),c=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],f=g=>`
      let bias${g}_offset: u32 = (global_idx * 4 + ${g}) % uniforms.bias_size;
      let bias${g} = ${l.getByOffset(`bias${g}_offset / 4`)}[bias${g}_offset % 4];`,h=i?`
      let bias = ${l.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${f(0)}${f(1)}${f(2)}${f(3)}
      let bias = ${u.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(c).declareVariables(u,l,d)}

    ${ln(Ae(t))}

    ${s.mainStart(Xt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${u.getByOffset("global_idx")};
      ${h}
      let x_in = x + bias;
      ${d.setByOffset("global_idx",dn("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${i}`,inputDependencies:["type","type"]},getShaderSource:n,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/Xt/4)}})}},wf=e=>{e.inputs.length<2||z.size(e.inputs[1].dims)===0?Uc(e):e.compute(cl(e.inputs))}}),fl,hl,$f,vf,_y=P(()=>{ee(),ie(),$e(),ne(),fl=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},hl=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r.length,n=z.normalizeAxis(t.axis,i),s=r.slice(0);s.splice(n,1,...a);let u=r[n],l=e[0].dataType===9?4:1,d=Math.ceil(z.size(s)/l),c=[{type:12,data:d},{type:6,data:u},{type:12,data:n},...X(e[0].dims,e[1].dims,s)],f=h=>{let g=R("data",e[0].dataType,e[0].dims.length,l),y=R("inputIndices",e[1].dataType,e[1].dims.length),b=F("output",e[0].dataType,s.length,l),k=w=>{let S=a.length,x=`var indicesIndices${w}  = ${y.type.indices}(0);`;for(let I=0;I<S;I++)x+=`${S>1?`indicesIndices${w}[${I}]`:`indicesIndices${w}`} = ${s.length>1?`outputIndices${w}[uniforms.axis + ${I}]`:`outputIndices${w}`};`;x+=`
          var idx${w} = ${y.getByIndices(`indicesIndices${w}`)};
          if (idx${w} < 0) {
            idx${w} = idx${w} + uniforms.axisDimLimit;
          }
          var dataIndices${w} : ${g.type.indices};
        `;for(let I=0,C=0;I<i;I++)I===n?(x+=`${i>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = u32(idx${w});`,C+=S):(x+=`${i>1?`dataIndices${w}[${I}]`:`dataIndices${w}`} = ${s.length>1?`outputIndices${w}[${C}]`:`outputIndices${w}`};`,C++);return x},$;if(e[0].dataType===9){let w=(S,x,I="")=>`
          let outputIndices${x} = ${b.offsetToIndices(`outputOffset + ${x}u`)};
          ${k(x)};
          let offset${x} = ${g.indicesToOffset(`dataIndices${x}`)};
          let index${x} = offset${x} / 4u;
          let component${x} = offset${x} % 4u;
          ${S}[${x}] = ${I}(${g.getByOffset(`index${x}`)}[component${x}]);
        `;$=`
        let outputOffset = global_idx * ${l};
        var value = vec4<u32>(0);
        ${w("value",0,"u32")}
        ${w("value",1,"u32")}
        ${w("value",2,"u32")}
        ${w("value",3,"u32")}
        ${b.setByOffset("global_idx","value")}
      `}else $=`
      let outputIndices = ${b.offsetToIndices("global_idx")};
      ${k("")};
      let value = ${g.getByIndices("dataIndices")};
      ${b.setByOffset("global_idx","value")};
      `;return`
      ${h.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(g,y,b)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${$}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:f}},$f=e=>fe({axis:e.axis}),vf=(e,t)=>{let r=e.inputs;fl(r),e.compute(hl(e.inputs,t))}}),ml,xf,kf,by=P(()=>{ee(),ie(),ne(),ml=(e,t,r,a,i,n,s,u,l)=>{let d=[{type:12,data:n},{type:12,data:a},{type:12,data:i},{type:12,data:r},{type:12,data:s},{type:12,data:u},{type:12,data:l}],c=[n];d.push(...X(t.dims,c));let f=h=>{let g=R("indices_data",t.dataType,t.dims.length),y=F("input_slice_offsets_data",12,1,1),b=[g,y],k=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:i.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${h.registerUniforms(k).declareVariables(...b)}
  ${h.mainStart()}
    ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${i.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${i.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:c,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:d}),getShaderSource:f},{inputs:[t],outputs:[-1]})[0]},xf=(e,t)=>{let r=e.inputs,a=r[0].dims,i=r[0].dataType,n=r[1].dims,s=n[n.length-1],u=z.sizeToDimension(n,n.length-1),l=z.sizeFromDimension(a,t.batchDims+s),d=z.sizeToDimension(a,t.batchDims),c=z.sizeFromDimension(a,t.batchDims),f=u/d,h=new Array(s),g=l;for(let x=0;x<s;++x)h[s-1-x]=g,g*=a[t.batchDims+s-1-x];let y=ml(e,r[1],h,t.batchDims,a,u,f,c,s),b=t.batchDims+s;if(b>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let k=n.slice(0,-1).concat(a.slice(b)),$=z.size(k),w=[{type:12,data:$},{type:12,data:l},...X(r[0].dims,y.dims,k)],S=x=>{let I=R("data",r[0].dataType,r[0].dims.length),C=R("slice_offsets",12,y.dims.length),E=F("output",r[0].dataType,k.length);return`
          ${x.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(I,C,E)}
            ${x.mainStart()}
            ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:k,dataType:i}],dispatchGroup:{x:Math.ceil($/64)},programUniforms:w}),getShaderSource:S},{inputs:[r[0],y]})},kf=e=>({batchDims:e.batch_dims,cacheKey:""})}),gl,yl,Sf,If,wy=P(()=>{ee(),ie(),$e(),ne(),gl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=z.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,i=e[0],n=e[2],s=e.length===4?e[3]:void 0;if(n.dims.length!==i.dims.length||!i.dims.map((u,l)=>l===r?Math.ceil(u/a)===n.dims[l]:u===n.dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==i.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==n.dims.length||!s.dims.map((u,l)=>u===n.dims[l]).reduce((u,l)=>u&&l,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},yl=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r.length,n=z.normalizeAxis(t.gatherAxis,i),s=z.normalizeAxis(t.quantizeAxis,i),u=r.slice(0);u.splice(n,1,...a);let l=z.size(u),d=e[2].dataType,c=e[0].dataType===22,f=[{type:12,data:l},{type:12,data:s},{type:12,data:n},{type:12,data:t.blockSize},...X(...e.map((g,y)=>g.dims),u)],h=g=>{let y=R("data",e[0].dataType,e[0].dims.length),b=R("inputIndices",e[1].dataType,e[1].dims.length),k=R("scales",e[2].dataType,e[2].dims.length),$=e.length>3?R("zeroPoint",e[3].dataType,e[3].dims.length):void 0,w=F("output",d,u.length),S=[y,b,k];$&&S.push($);let x=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${g.registerUniforms(x).declareVariables(...S,w)}
        ${g.mainStart()}
        let output_indices = ${w.offsetToIndices("global_idx")};
        var indices_indices = ${b.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${w.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${b.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${w.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${y.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${w.indicesGet("output_indices","i")};
          ${y.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${b.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
        }
        ${y.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${u.length}; i++) {
          let index = ${w.indicesGet("output_indices",`i + ${a.length} - 1`)};
          ${y.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${y.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${y.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${k.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${k.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${k.getByIndices("scale_indices")};
        ${$?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${$.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${$.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${c?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Ae(d)}(quantized_data - zero_point) * scale;
        ${w.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((g,y)=>y!==1).map(g=>g.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(g,y)=>"rank")},getRunData:()=>({outputs:[{dims:u,dataType:d}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:f}),getShaderSource:h}},Sf=(e,t)=>{let r=e.inputs;gl(r,t),e.compute(yl(e.inputs,t))},If=e=>fe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),_l,bl,Tf,Ef,$y=P(()=>{ee(),ie(),$e(),ne(),_l=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},bl=(e,t)=>{let r=e[0].dims,a=e[0].dataType,i=r.length,n=e[1].dims,s=e[1].dataType,u=z.normalizeAxis(t.axis,i),l=r[u],d=n.slice(0),c=z.size(d),f=R("input",a,i),h=R("indicesInput",s,n.length),g=F("output",a,d.length),y=[{type:12,data:c},{type:6,data:l},{type:12,data:u}];return y.push(...X(r,n,d)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:y}),getShaderSource:b=>`
      ${b.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(f,h,g)}
      ${b.mainStart()}
      ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${g.offsetToIndices("global_idx")};

      var idx = ${h.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${f.type.indices}(outputIndices);
      ${f.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${f.getByIndices("inputIndices")};

      ${g.setByOffset("global_idx","value")};
  }`}},Tf=e=>fe({axis:e.axis}),Ef=(e,t)=>{let r=e.inputs;_l(r),e.compute(bl(e.inputs,t))}}),wl,$l,Cf,zf,vy=P(()=>{ee(),ie(),ne(),wl=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},$l=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[i,n,s]=Ip.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),u=[i,n];if(!u)throw new Error("Can't use gemm on the given tensors");let l=16,d=Math.ceil(n/l),c=Math.ceil(i/l),f=!0,h=z.size(u),g=[{type:12,data:f?d:h},{type:12,data:i},{type:12,data:n},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],y=["type","type"];e.length===3&&(g.push(...X(e[2].dims)),y.push("rank")),g.push(...X(u));let b=$=>{let w="";t.transA&&t.transB?w="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?w="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?w="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(w="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let S=t.alpha===1?"":"value *= uniforms.alpha;",x=R("a",e[0].dataType,e[0].dims),I=R("b",e[1].dataType,e[1].dims),C=x.type.value,E=null,O=[x,I];e.length===3&&(E=R("c",e[2].dataType,e[2].dims.length),O.push(E));let N=F("output",e[0].dataType,u.length);O.push(N);let U=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${$.registerUniforms(U).declareVariables(...O)}

  ${$.mainStart()}
    ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${C}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${w}
    }

    ${S}
    ${E!=null?`let cOffset = ${E.broadcastedIndicesToOffset("vec2(m, n)",N)}; value += ${C}(uniforms.beta) * ${E.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},k=$=>{let w=R("a",e[0].dataType,e[0].dims),S=R("b",e[1].dataType,e[1].dims),x=null,I=[w,S];e.length===3&&(x=R("c",e[2].dataType,e[2].dims.length),I.push(x));let C=F("output",e[0].dataType,u.length);I.push(C);let E=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],O="",N="";t.transA&&t.transB?(N=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,O="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(N=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,O="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(N=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,O="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(N=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${w.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${S.type.value}(0);
      }
      `,O="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let U=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${$.registerUniforms(E).declareVariables(...I)}
  var<workgroup> tile_a: array<array<${w.type.storage}, ${l}>, ${l}>;
  var<workgroup> tile_b: array<array<${S.type.storage}, ${l}>, ${l}>;
  ${$.mainStart([l,l,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${l};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${l};
    let num_tiles = (uniforms.K - 1) / ${l} + 1;
    var k_start = 0u;
    var value = ${C.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${N}
      k_start = k_start + ${l};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${l}; k++) {
        ${O}
      }
      workgroupBarrier();
    }

    ${U}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${x!=null?`let cOffset = ${x.broadcastedIndicesToOffset("vec2(m, n)",C)}; value += ${C.type.value}(uniforms.beta) * ${x.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return f?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:d*c},programUniforms:g}),getShaderSource:k}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:u,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:g}),getShaderSource:b}},Cf=e=>{let t=e.transA,r=e.transB,a=e.alpha,i=e.beta;return{transA:t,transB:r,alpha:a,beta:i,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},zf=(e,t)=>{wl(e.inputs),e.compute($l(e.inputs,t))}}),at,ut,xt,kt,vl,xl,kl,Sl,Il,Tl,El,Cl,Of,Af,xy=P(()=>{ee(),ie(),$e(),ne(),[at,ut,xt,kt]=[0,1,2,3],vl=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},xl=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,kl=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Sl=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Il=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,Tl=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${at}] = batch;
     indices[${ut}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${xt}] = u32(r);
            indices[${kt}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${xt}] = u32(clamp(r, 0, H - 1));
          indices[${kt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${xt}] = gs_reflect(r, border[1], border[3]);
          indices[${kt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,El=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${at}], indices[${ut}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${at}], indices[${ut}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${at}], indices[${ut}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${at}], indices[${ut}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${at}], indices[${ut}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${at}], indices[${ut}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Cl=(e,t)=>{let r=R("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],i=R("grid",e[1].dataType,a.length,2),n=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(n=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[at,ut,xt,kt]=[0,3,1,2]);let s=F("output",e[0].dataType,n.length),u=r.type.value,l=z.size(n),d=[{type:12,data:l},...X(e[0].dims,a,n)],c=f=>`
  ${f.registerUniform("output_size","u32").declareVariables(r,i,s)}
  ${xl}
  ${kl(u)}
  ${Sl(t)}
  ${Il(t)}
  ${Tl(r,u,t)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${xt}]);
      let W_in = i32(uniforms.x_shape[${kt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${s.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${at}], indices[${xt}], indices[${kt}]);
      let nxy = ${i.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${El(s,u,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:f=>{let h=z.size(n);return{outputs:[{dims:n,dataType:f[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:d}},getShaderSource:c}},Of=(e,t)=>{vl(e.inputs),e.compute(Cl(e.inputs,t))},Af=e=>fe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Me,zl,Bf,Ai,Ol,$r,Rf,Mf=P(()=>{ee(),ie(),$e(),Bn(),Nn(),ne(),$t(),Me=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,zl=(e,t)=>{let r=e[0],a=Me(e,1),i=Me(e,2),n=Me(e,3),s=Me(e,4),u=Me(e,5),l=Me(e,6),d=Me(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let c=r.dims[0],f=r.dims[1],h=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],g=f,y=0,b=0,k=Math.floor(h/t.numHeads);if(l&&d&&z.size(l.dims)&&z.size(d.dims)){if(l.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(l.dims[0]!==c||l.dims[1]!==t.numHeads||l.dims[3]!==k)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[0]!==c||d.dims[1]!==t.numHeads||d.dims[3]!==k)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(l.dims[2]!==d.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(d.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');y=l.dims[2],b=l.dims[2]}else if(l&&z.size(l.dims)||d&&z.size(d.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $;if(a&&z.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');$=2,g=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==k)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');$=5,g=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==k)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');$=0,g=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}if(n&&z.size(n.dims)>0){if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let w=y+g,S=0;if(s&&z.size(s.dims)>0){S=8;let E=s.dims;throw E.length===1?E[0]===c?S=1:E[0]===3*c+2&&(S=3):E.length===2&&E[0]===c&&E[1]===w&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let x=!1,I=h;if(i&&z.size(i.dims)>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(g!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');I=i.dims[2]}else{if(g!==i.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');I=i.dims[1]*i.dims[3],x=!0}}let C=!1;if(s&&z.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(u&&z.size(u.dims)>0){if(u.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(u.dims[0]!==c||u.dims[1]!==t.numHeads||u.dims[2]!==f||u.dims[3]!==w)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:c,sequenceLength:f,pastSequenceLength:y,kvSequenceLength:g,totalSequenceLength:w,maxSequenceLength:b,inputHiddenSize:0,hiddenSize:h,vHiddenSize:I,headSize:k,vHeadSize:Math.floor(I/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:C,passPastInKv:x,qkvFormat:$}},Bf=e=>fe({...e}),Ai=fe({perm:[0,2,1,3]}),Ol=(e,t,r,a,i,n,s)=>{let u=[a,i,n],l=z.size(u),d=[{type:12,data:l},{type:12,data:s},{type:12,data:n}],c=f=>{let h=F("qkv_with_bias",t.dataType,u),g=R("qkv",t.dataType,u),y=R("bias",r.dataType,u),b=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${f.registerUniforms(b).declareVariables(g,y,h)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:d}),getShaderSource:c},{inputs:[t,r],outputs:[-1]})[0]},$r=(e,t,r,a,i,n,s,u)=>{let l=n;if(s&&z.size(s.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return l=Ol(e,n,s,t,a,r*i,u),l=l.reshape([t,a,r,i]),r===1||a===1?l:e.compute(We(l,Ai.perm),{inputs:[l],outputs:[-1]})[0]}else return n.dims.length===3&&(l=n.reshape([t,a,r,i])),r===1||a===1?l:e.compute(We(l,Ai.perm),{inputs:[l],outputs:[-1]})[0]},Rf=(e,t)=>{let r=zl(e.inputs,t),a=e.inputs[0],i=Me(e.inputs,1),n=Me(e.inputs,2),s=Me(e.inputs,3),u=Me(e.inputs,4),l=Me(e.inputs,5),d=Me(e.inputs,6),c=Me(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if(i?.dims.length===5)throw new Error("Packed KV is not implemented");let f=i&&n&&i.dims.length===4&&n.dims.length===4,h=$r(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,s,0);if(f)return Ir(e,h,i,n,u,void 0,d,c,l,r);if(!i||!n)throw new Error("key and value must be provided");let g=$r(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,i,s,r.hiddenSize),y=$r(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,n,s,2*r.hiddenSize);Ir(e,h,g,y,u,void 0,d,c,l,r)}}),Al,Bl,Rl,Ml,mn,Nf,Df,Pf=P(()=>{ee(),ie(),$e(),ne(),Al=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Bl=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),a=r.length),fe({numOutputs:a,axis:t.axis,splitSizes:r})},Rl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${j("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Ml=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let i=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(i):a===0?r.push(`if (output_number == ${a}u) { ${i} }`):a===t-1?r.push(`else { ${i} }`):r.push(`else if (output_number == ${a}) { ${i} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},mn=(e,t)=>{let r=e[0].dims,a=z.size(r),i=e[0].dataType,n=z.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),u=R("input",i,r.length),l=new Array(t.numOutputs),d=[],c=[],f=0,h=[{type:12,data:a}];for(let y=0;y<t.numOutputs;y++){f+=t.splitSizes[y],l[y]=f;let b=r.slice();b[n]=t.splitSizes[y],c.push(b),s[y]=F(`output${y}`,i,b.length),d.push({dims:c[y],dataType:e[0].dataType})}h.push({type:12,data:l},...X(r,...c));let g=y=>`
  ${y.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",l.length).declareVariables(u,...s)}
  ${Rl(l.length)}
  ${Ml(s)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${u.offsetToIndices("global_idx")};
    var index = ${u.indicesGet("indices",n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${j("uniforms.size_in_split_axis","output_number - 1u",l.length)};
      ${u.indicesSet("indices",n,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:g,getRunData:()=>({outputs:d,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:h})}},Nf=(e,t)=>{Al(e.inputs);let r=e.inputs.length===1?t:Bl(e.inputs,t);e.compute(mn(e.inputs,r),{inputs:[0]})},Df=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return fe({axis:t,numOutputs:a,splitSizes:r})}}),Nl,_a,Uf,Wf=P(()=>{ee(),ie(),$e(),ne(),Nl=(e,t)=>{let[r,a,i,n]=e,{numHeads:s,rotaryEmbeddingDim:u}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!z.areEqual(a.dims,[])&&!z.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(i.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${i.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(!z.areEqual(i.dims,n.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(u>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let l=r.dims[0],d=r.dims[r.dims.length-2],c=i.dims[0],f=z.sizeFromDimension(r.dims,1)/d,h=u===0?i.dims[1]*2:f/s;if(u>h)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(l!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(d!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(h/2!==i.dims[1]&&u/2!==i.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${i.dims[1]}`);if(d>c)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},_a=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:i,scale:n}=t,s=e[0].dims[0],u=z.sizeFromDimension(e[0].dims,1),l=e[0].dims[e[0].dims.length-2],d=u/l,c=e[2].dims[1],f=i===0?c*2:d/a,h=new Array(s,l,d/f,f-c),g=z.computeStrides(h),y=[{type:1,data:n},{type:12,data:h},{type:12,data:g},...e[0].dims.length===3?new Array({type:12,data:[u,d,f,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[u,f,l*f,1]}):[],...X(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],b=k=>{let $=R("input",e[0].dataType,e[0].dims.length),w=R("position_ids",e[1].dataType,e[1].dims.length),S=R("cos_cache",e[2].dataType,e[2].dims.length),x=R("sin_cache",e[3].dataType,e[3].dims.length),I=F("output",e[0].dataType,e[0].dims.length);return k.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:h.length},{name:"global_strides",type:"u32",length:g.length},{name:"input_output_strides",type:"u32",length:g.length}]),`
        ${k.declareVariables($,w,S,x,I)}

        ${k.mainStart(Xt)}
          let half_rotary_emb_dim = uniforms.${S.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${k.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${w.broadcastedIndicesToOffset("bsnh.xy",F("",w.type.tensor,2))};
            let position_id =
                u32(${w.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${$.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} -
                ${$.getByOffset("j")} * ${x.get("position_id","bsnh[3]")};
            ${I.setByOffset("i","re")}
            let im = ${$.getByOffset("i")} * ${x.get("position_id","bsnh[3]")} +
                ${$.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${I.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${I.setByOffset("k",$.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:fe({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(z.size(h)/Xt)},programUniforms:y})}},Uf=(e,t)=>{Nl(e.inputs,t),e.compute(_a(e.inputs,t))}}),Dl,Pl,Bi,Ul,Lf,ky=P(()=>{$e(),ee(),Nn(),Mf(),Pf(),$t(),Wf(),ne(),Dl=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],i=e[2],n=e[3],s=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let u=!1,l=r.dims[0],d=r.dims[1],c=r.dims.length===3?u?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],f=d,h=0,g=!a||a.dims.length===0,y=Math.floor(g?c/(t.numHeads+2*t.kvNumHeads):c/t.numHeads);g&&(c=y*t.numHeads);let b=n&&n.dims.length!==0,k=s&&s.dims.length!==0;if(b&&n.dims.length===4&&n.dims[0]===l&&n.dims[1]!==t.kvNumHeads&&n.dims[2]===t.kvNumHeads&&n.dims[3]===y)throw new Error("BSNH pastKey/pastValue is not supported");if(b&&k){if(n.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');h=n.dims[2]}else if(b||k)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let $=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');f=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(i)throw new Error('Expect "value" be none when "key" has packed kv format.');f=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');f=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');$=3}let w=0,S=!1,x=t.kvNumHeads?y*t.kvNumHeads:c;if(i&&i.dims.length>0){if(i.dims.length!==3&&i.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(i.dims.length===3){if(f!==i.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');x=i.dims[2]}else{if(f!==i.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');x=i.dims[1]*i.dims[3],S=!0}}let I=e.length>4?e[5]:void 0;if(I&&I.dims.length!==1&&I.dims[0]!==l)throw new Error('Input "seqlens" is expected to have 1 dimension and the same dim 0 as batch_size');return{batchSize:l,sequenceLength:d,pastSequenceLength:h,kvSequenceLength:f,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:c,vHiddenSize:x,headSize:y,vHeadSize:Math.floor(x/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:w,scale:t.scale,broadcastResPosBias:!1,passPastInKv:S,qkvFormat:$}},Pl=fe({perm:[0,2,1,3]}),Bi=(e,t,r)=>{let a=t,i=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,i,r.headSize]),a=e.compute(We(a,Pl.perm),{inputs:[a],outputs:[-1]})[0]),a},Ul=(e,t,r,a)=>{let i=7,n=["type","type"],s=[e*t],u=e*t,l=[{type:12,data:u},{type:12,data:t},{type:12,data:e}],d=c=>{let f=R("seq_lens",r.dataType,r.dims),h=R("total_seq_lens",a.dataType,a.dims),g=F("pos_ids",i,s),y=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${c.registerUniforms(y).declareVariables(f,h,g)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${h.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${f.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${g.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${g.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${g.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:n},getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:l}),getShaderSource:d}},Lf=(e,t)=>{let r=Dl(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],i=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,n=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,s=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,u=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,l=e.inputs.length>4?e.inputs[5]:void 0,d=e.inputs.length>5?e.inputs[6]:void 0,c=r.kvNumHeads?r.kvNumHeads:r.numHeads,f=fe({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,c*r.headSize,c*r.headSize]}),[h,g,y]=!i&&!n?e.compute(mn([a],f),{inputs:[a],outputs:[-1,-1,-1]}):[a,i,n],b,k;if(t.doRotary){let x=e.compute(Ul(r.batchSize,r.sequenceLength,l,d),{inputs:[l,d],outputs:[-1]})[0],I=e.inputs[7],C=e.inputs[8],E=fe({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),O=[h,x,I,C],N=[-1];b=e.compute(_a(O,E),{inputs:O,outputs:N})[0],O.splice(0,1,g);let U=fe({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});k=e.compute(_a(O,U),{inputs:O,outputs:N})[0]}let $=$r(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?b:h,void 0,0),w=Bi(e,t.doRotary?k:g,r),S=Bi(e,y,r);Ir(e,$,w,S,void 0,void 0,s,u,void 0,r,l,d)}}),Ri,Wl,Ll,qf,Sy=P(()=>{ee(),ie(),$t(),ne(),Ri=(e,t,r,a,i,n,s,u)=>{let l=we(n),d=l===1?"f32":`vec${l}f`,c=l===1?"vec2f":`mat2x${l}f`,f=i*s,h=64;f===1&&(h=256);let g=[i,s,n/l],y=[i,s,2],b=["rank","type","type"],k=[];k.push(...X(g,y));let $=w=>{let S=R("x",t.dataType,3,l),x=R("scale",r.dataType,r.dims),I=R("bias",a.dataType,a.dims),C=F("output",1,3,2),E=[S,x,I,C];return`
  var<workgroup> workgroup_shared : array<${c}, ${h}>;
  const workgroup_size = ${h}u;
  ${w.declareVariables(...E)}
  ${w.mainStart(h)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${d}(0);
    var squared_sum = ${d}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${d}(${S.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${c}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${wt("workgroup_shared[0][0]",l)} / f32(hight * ${l});
      let squared_sum_final = ${wt("workgroup_shared[0][1]",l)} / f32(hight * ${l});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${u}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${l};${u};${h}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:y,dataType:1}],dispatchGroup:{x:f},programUniforms:k}),getShaderSource:$},{inputs:[t,r,a],outputs:[-1]})[0]},Wl=(e,t,r)=>{let a=t[0].dims,i=a,n=2,s=a[0],u=a[1],l=z.sizeFromDimension(a,n),d=we(l),c=z.size(i)/d,f=Ri(e,t[0],t[1],t[2],s,l,u,r.epsilon),h=[s,u,l/d],g=[s,u],y=["type","none"],b=k=>{let $=R("x",t[0].dataType,h.length,d),w=R("scale_shift",1,g.length,2),S=F("output",t[0].dataType,h.length,d),x=[$,w,S];return`
  ${k.registerUniform("output_size","u32").declareVariables(...x)}
  ${k.mainStart()}
  ${k.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${w.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${$.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${d}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},...X(h,g,h)]}),getShaderSource:b},{inputs:[t[0],f]})},Ll=(e,t,r)=>{let a=t[0].dims,i=a,n=a[0],s=a[a.length-1],u=z.sizeFromDimension(a,1)/s,l=we(s),d=z.size(i)/l,c=[{type:12,data:u},{type:12,data:Math.floor(s/l)}],f=["type","type"],h=!1,g=[0,a.length-1];for(let $=0;$<a.length-2;$++)h=h||a[$+1]!==1,g.push($+1);h=h&&a[a.length-1]!==1;let y=h?e.compute(We(e.inputs[0],g),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},($,w)=>a[g[w]])),b=Ri(e,y,t[1],t[2],n,u,s,r.epsilon),k=$=>{let w=Ie(t[0].dataType),S=l===1?"vec2f":`mat${l}x2f`,x=E=>{let O=E===0?"x":"y",N=l===1?"f32":`vec${l}f`;switch(l){case 1:return`${w}(${N}(scale.${O}))`;case 2:return`vec2<${w}>(${N}(scale[0].${O}, scale[1].${O}))`;case 4:return`vec4<${w}>(${N}(scale[0].${O}, scale[1].${O}, scale[2].${O}, scale[3].${O}))`;default:throw new Error(`Not supported compoents ${l}`)}},I=R("input",t[0].dataType,t[0].dims,l),C=F("output",t[0].dataType,i,l);return`
  @group(0) @binding(0) var<storage, read> input : array<${I.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${S}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${C.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${$.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${x(0)}, ${x(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${l}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:i,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:c}),getShaderSource:k},{inputs:[t[0],b]})},qf=(e,t)=>{t.format==="NHWC"?Ll(e,e.inputs,t):Wl(e,e.inputs,t)}}),ql,Vl,Vf,Iy=P(()=>{ee(),ie(),ne(),ql=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Vl=(e,t,r)=>{let a=t.simplified,i=e[0].dims,n=e[1],s=!a&&e[2],u=i,l=z.normalizeAxis(t.axis,i.length),d=z.sizeToDimension(i,l),c=z.sizeFromDimension(i,l),f=z.size(n.dims),h=s?z.size(s.dims):0;if(f!==c||s&&h!==c)throw new Error(`Size of X.shape()[axis:] == ${c}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${f} and bias size of ${h}`);let g=[];for(let I=0;I<i.length;++I)I<l?g.push(i[I]):g.push(1);let y=we(c),b=["type","type"],k=[{type:12,data:d},{type:1,data:c},{type:12,data:Math.floor(c/y)},{type:1,data:t.epsilon}];s&&b.push("type");let $=r>1,w=r>2,S=I=>{let C=Ie(e[0].dataType),E=[R("x",e[0].dataType,e[0].dims,y),R("scale",n.dataType,n.dims,y)];s&&E.push(R("bias",s.dataType,s.dims,y)),E.push(F("output",e[0].dataType,u,y)),$&&E.push(F("mean_data_output",1,g)),w&&E.push(F("inv_std_output",1,g));let O=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${I.registerUniforms(O).declareVariables(...E)}
  ${I.mainStart()}
    ${I.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${sn("f32",y)};
    var mean_square_vector = ${sn("f32",y)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${jt(C,y,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${wt("mean_vector",y)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${wt("mean_square_vector",y)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${jt(C,y,"x[j + offset]")};
      let f32scale = ${jt(C,y,"scale[j]")};
      output[j + offset] = ${E[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${jt(C,y,"bias[j]")}`:""}
      );
    }

    ${$?"mean_data_output[global_idx] = mean":""};
    ${w?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},x=[{dims:u,dataType:e[0].dataType}];return $&&x.push({dims:g,dataType:1}),w&&x.push({dims:g,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${y};${r};${a}`,inputDependencies:b},getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(d/64)},programUniforms:k}),getShaderSource:S}},Vf=(e,t)=>{ql(e.inputs),e.compute(Vl(e.inputs,t,e.outputCount))}}),Gl,Gf,Ty=P(()=>{ie(),Ln(),qn(),Gl=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Gf=e=>{Gl(e.inputs);let t=Zt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(Wn(e.inputs,{activation:""},t));else{let i=t[t.length-2],n=z.size(e.inputs[0].dims.slice(0,-2)),s=z.size(e.inputs[1].dims.slice(0,-2));if(n!==1&&i===1&&s===1){let u=e.inputs[0].reshape([1,n,a]),l=e.inputs[1].reshape([1,a,r]),d=[1,n,r],c=[u,l];e.compute(ya(c,{activation:""},t,d),{inputs:c})}else e.compute(ya(e.inputs,{activation:""},t))}}}),Hl,Fl,jl,Hf,Ff,Ey=P(()=>{ee(),ie(),$e(),ne(),Hl=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let i=Math.floor((t.k+t.blockSize-1)/t.blockSize),n=t.blockSize/8*t.bits,s=e[1];if(!z.areEqual(s.dims,[t.n,i,n]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let u=e[2].dims;if(z.size(u)!==t.n*i)throw new Error("scales input size error.");if(e.length===4){let l=e[3].dims,d=t.bits>4?t.n*i:t.n*Math.floor((i+1)/2);if(z.size(l)!==d)throw new Error("zeroPoints input size error.")}},Fl=(e,t)=>{let r=e[0].dims,a=r.length,i=r[a-2],n=t.k,s=t.n,u=r.slice(0,a-2),l=z.size(u),d=e[1].dims[2]/4,c=e[0].dataType,f=we(t.k),h=we(d),g=we(s),y=u.concat([i,s]),b=i>1&&s/g%2===0?2:1,k=z.size(y)/g/b,$=64,w=[],S=[l,i,n/f],x=z.convertShape(e[1].dims).slice();x.splice(-1,1,d/h),w.push(...X(S)),w.push(...X(x)),w.push(...X(e[2].dims)),e.length===4&&w.push(...X(z.convertShape(e[3].dims)));let I=[l,i,s/g];w.push(...X(I));let C=E=>{let O=S.length,N=R("a",e[0].dataType,O,f),U=R("b",12,x.length,h),G=R("scales",e[2].dataType,e[2].dims.length),H=[N,U,G],J=e.length===4?R("zero_points",12,e[3].dims.length):void 0;J&&H.push(J);let W=I.length,re=F("output",e[0].dataType,W,g),Q=Ie(e[0].dataType),V=(()=>{switch(f){case 1:return`array<${Q}, 8>`;case 2:return`mat4x2<${Q}>`;case 4:return`mat2x4<${Q}>`;default:throw new Error(`${f}-component is not supported.`)}})(),oe=()=>{let M=`
          // reuse a data
            var input_offset = ${N.indicesToOffset(`${N.type.indices}(batch, row, word_offset)`)};
            var a_data: ${V};
            for (var j: u32 = 0; j < ${8/f}; j++) {
              a_data[j] = ${N.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let L=0;L<g*b;L++)M+=`
            b_value = ${h===1?`b${L}_data`:`b${L}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${V}(${Array.from({length:4},(te,A)=>`${Q}(b_value_lower[${A}]), ${Q}(b_value_upper[${A}])`).join(", ")});
            b_dequantized_values = ${f===1?`${V}(${Array.from({length:8},(te,A)=>`(b_quantized_values[${A}] - ${J?`zero_point${L}`:"zero_point"}) * scale${L}`).join(", ")});`:`(b_quantized_values - ${V}(${Array(8).fill(`${J?`zero_point${L}`:"zero_point"}`).join(",")})) * scale${L};`};
            workgroup_shared[local_id.x * ${b} + ${Math.floor(L/g)}]${g>1?`[${L%g}]`:""} += ${Array.from({length:8/f},(te,A)=>`${f===1?`a_data[${A}] * b_dequantized_values[${A}]`:`dot(a_data[${A}], b_dequantized_values[${A}])`}`).join(" + ")};
          `;return M},K=()=>{let M=`
            var col_index = col * ${g};
            ${J?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${Q}(8);`}
            `;for(let L=0;L<g*b;L++)M+=`
            let scale${L} = ${G.getByOffset("col_index * nBlocksPerCol + block")};
            ${J?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${J.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${L} = ${Q}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return M},ue=()=>{let M=`col_index = col * ${g};`;for(let L=0;L<g*b;L++)M+=`
            let b${L}_data = ${U.getByIndices(`${U.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return M+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${V};
            var b_dequantized_values: ${V};`,M};return`
        var<workgroup> workgroup_shared: array<${re.type.value}, ${b*$}>;
        ${E.declareVariables(...H,re)}
        ${E.mainStart([$,1,1])}
          let output_indices = ${re.offsetToIndices(`(global_idx / ${$}) * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${$}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/f};
            ${K()}
            for (var word: u32 = 0; word < ${d}; word += ${h}) {
              ${ue()}
              for (var i: u32 = 0; i < ${h}; i++) {
                ${oe()}
                word_offset += ${8/f};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${b}) {
            var output_value: ${re.type.value} = ${re.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${$}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${b};
            }
            ${re.setByIndices(`${re.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${f};${h};${g};${b};${$}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:y,dataType:c}],dispatchGroup:{x:k},programUniforms:w}),getShaderSource:C}},jl=(e,t)=>{let r=e[0].dims,a=r.length,i=r[a-2],n=t.k,s=t.n,u=r.slice(0,a-2),l=z.size(u),d=e[1].dims[2]/4,c=e[0].dataType,f=we(t.k),h=we(d),g=u.concat([i,s]),y=128,b=s%8===0?8:s%4===0?4:1,k=y/b,$=k*h*8,w=$/f,S=$/t.blockSize,x=z.size(g)/b,I=[],C=[l,i,n/f],E=z.convertShape(e[1].dims).slice();E.splice(-1,1,d/h),I.push(...X(C)),I.push(...X(E)),I.push(...X(e[2].dims)),e.length===4&&I.push(...X(z.convertShape(e[3].dims)));let O=[l,i,s];I.push(...X(O));let N=U=>{let G=C.length,H=R("a",e[0].dataType,G,f),J=R("b",12,E.length,h),W=R("scales",e[2].dataType,e[2].dims.length),re=[H,J,W],Q=e.length===4?R("zero_points",12,e[3].dims.length):void 0;Q&&re.push(Q);let V=O.length,oe=F("output",e[0].dataType,V),K=Ie(e[0].dataType),ue=()=>{switch(f){case 1:return`
          let a_data0 = vec4<${K}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${K}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${K}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${K}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${f}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${H.type.value}, ${w}>;
        var<workgroup> inter_results: array<array<${oe.type.value}, ${k}>, ${b}>;
        ${U.declareVariables(...re,oe)}
        ${U.mainStart([k,b,1])}
          let output_indices = ${oe.offsetToIndices(`workgroup_index * ${b}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${S} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${w};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${w}; a_offset += ${y})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${H.getByIndices(`${H.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${H.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${S} + local_id.x;
            ${Q?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${Q.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${K}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${K}(8);`}
            let scale = ${W.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${J.getByIndices(`${J.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/f};
            for (var i: u32 = 0; i < ${h}; i++) {
              ${ue()}
              let b_value = ${h===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${K}>(${Array.from({length:4},(M,L)=>`${K}(b_value_lower[${L}]), ${K}(b_value_upper[${L}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${K}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(M,L)=>`${`dot(a_data${L}, b_dequantized_values[${L}])`}`).join(" + ")};
              word_offset += ${8/f};
            }
            workgroupBarrier();
          }

          if (local_idx < ${b}) {
            var output_value: ${oe.type.value} = ${oe.type.value}(0);
            for (var b = 0u; b < ${k}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${oe.setByIndices(`${oe.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${f};${h};${k};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:g,dataType:c}],dispatchGroup:{x},programUniforms:I}),getShaderSource:N}},Hf=(e,t)=>{Hl(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(jl(e.inputs,t)):e.compute(Fl(e.inputs,t))},Ff=e=>fe(e)}),Kl,Zl,Xl,Ql,Yl,Jl,ed,td,jf,Cy=P(()=>{ee(),ie(),ne(),Kl=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Zl=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
            k = i32(${e.indicesGet("indices",i)}) - ${j("uniforms.pads",i,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${j("uniforms.x_shape",i,t)})) {
              break;
            }
            offset += k * i32(${j("uniforms.x_strides",i,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},Xl=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${j("uniforms.pads",i,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${j("uniforms.x_shape",i,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${j("uniforms.x_shape",i,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${j("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Ql=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${j("uniforms.pads",i,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${j("uniforms.x_shape",i,t)})) {
                  k = i32(${j("uniforms.x_shape",i,t)}) - 1;
                }
                offset += k * i32(${j("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Yl=(e,t,r)=>{let a="";for(let i=t-1;i>=0;--i)a+=`
                k = i32(${e.indicesGet("indices",i)}) - ${j("uniforms.pads",i,r)};
                if (k < 0)  {
                  k += i32(${j("uniforms.x_shape",i,t)}]);
                }
                if (k >= i32(${j("uniforms.x_shape",i,t)})) {
                  k -= i32(${j("uniforms.x_shape",i,t)});
                }
                offset += k * i32(${j("uniforms.x_strides",i,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},Jl=(e,t,r)=>{switch(r.mode){case 0:return Zl(e,t,r.pads.length);case 1:return Xl(e,t,r.pads.length);case 2:return Ql(e,t,r.pads.length);case 3:return Yl(e,t,r.pads.length);default:throw new Error("Invalid mode")}},ed=(e,t)=>{let r=z.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,i=z.size(r),n=[{type:12,data:i},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&n.push({type:s?e[2].dataType:1,data:t.value}),n.push(...X(e[0].dims,r));let u=["rank"],l=d=>{let c=F("output",e[0].dataType,r.length),f=R("x",e[0].dataType,a.length),h=f.type.value,g=Jl(c,a.length,t),y=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&y.push({name:"constant_value",type:s?h:"f32"}),`
            ${d.registerUniforms(y).declareVariables(f,c)}
            ${d.mainStart()}
            ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${c.offsetToIndices("global_idx")};

            var value = ${h}(0);
            ${g}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(z.size(r)/64)},programUniforms:n}),getShaderSource:l}},td=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,i=e[0].dims.length,n=new Int32Array(2*i).fill(0);if(e.length>=4){let u=e[3].getBigInt64Array();for(let l=0;l<u.length;l++)n[Number(u[l])]=Number(r[l]),n[Number(u[l])+i]=Number(r[l+u.length])}else r.forEach((u,l)=>n[Number(l)]=Number(u));let s=[];return n.forEach(u=>s.push(u)),{mode:t.mode,value:a,pads:s}}else return t},jf=(e,t)=>{Kl(e.inputs);let r=td(e.inputs,t);e.compute(ed(e.inputs,r),{inputs:[0]})}}),cr,Mi,Ni,Di,Pi,rd,ad,Ui,Wi,Kf,Zf,Li,Xf,Qf,qi,Yf,Jf,eh,th,zy=P(()=>{Je(),ee(),ie(),ne(),cr=e=>{if(ge.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Mi=(e,t,r)=>{let a=t.format==="NHWC",i=e.dims.slice();a&&i.splice(1,0,i.pop());let n=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),u=t.strides.slice(),l=n?t.dilations.slice():[],d=t.pads.slice();ma.adjustPoolAttributes(r,i,s,u,l,d);let c=ma.computePoolOutputShape(r,i,u,l,s,d,t.autoPad),f=Object.assign({},t);n?Object.assign(f,{kernelShape:s,strides:u,pads:d,dilations:l,cacheKey:t.cacheKey}):Object.assign(f,{kernelShape:s,strides:u,pads:d,cacheKey:t.cacheKey});let h=c.slice();return h.push(h.splice(1,1)[0]),[f,a?h:c]},Ni=(e,t)=>{let r=t.format==="NHWC",a=z.size(e),i=z.size(t.kernelShape),n=[{type:12,data:a},{type:12,data:i}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let u=t.kernelShape[t.kernelShape.length-1],l=t.strides[t.strides.length-1],d=t.pads[t.pads.length/2-1],c=t.pads[t.pads.length-1],f=!!(d+c);n.push({type:12,data:u},{type:12,data:l},{type:12,data:d},{type:12,data:c}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let h=!1;if(t.kernelShape.length===2){let g=t.kernelShape[t.kernelShape.length-2],y=t.strides[t.strides.length-2],b=t.pads[t.pads.length/2-2],k=t.pads[t.pads.length-2];h=!!(b+k),n.push({type:12,data:g},{type:12,data:y},{type:12,data:b},{type:12,data:k}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[n,s,!0,f,h]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let u=z.computeStrides(t.kernelShape);n.push({type:12,data:u},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:u.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let l=t.pads.reduce((d,c)=>d+c);return[n,s,!!l,!1,!1]}},Di=(e,t,r,a,i,n,s,u,l,d,c,f)=>{let h=i.format==="NHWC",g=t.type.value,y=F("output",t.type.tensor,a);if(i.kernelShape.length<=2){let b="",k="",$="",w=r-(h?2:1);if(c?b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${w}] < 0 || xIndices[${w}]
                      >= uniforms.x_shape[${w}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`:b=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${w}] = indices[${w}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`,i.kernelShape.length===2){let S=r-(h?3:2);f?k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${S}] < 0 || xIndices[${S}] >= uniforms.x_shape[${S}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:k=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                `,$=`
              }
            `}return`
            ${e.registerUniforms(l).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var value = ${g}(${u});
              var pad = 0;
              ${k}
              ${b}
              ${$}
              ${s}

              output[global_idx] = value;
            }`}else{if(h)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let b=i.kernelShape.length,k=i.pads.length,$="";return d?$=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }`:$=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `,`
            ${e.registerUniforms(l).declareVariables(t,y)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${y.offsetToIndices("global_idx")};
              var xIndices = ${y.offsetToIndices("global_idx")};

              var offsets: array<u32, ${b}>;

              var value = ${g}(${u});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${b-1}u; j++) {
                  offsets[j] = offset / ${j("uniforms.kernelStrides","j",b)};
                  offset -= offsets[j] * ${j("uniforms.kernelStrides","j",b)};
                }
                offsets[${b-1}] = offset;

                isPad = false;
                for (var j = ${r-b}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${j("uniforms.strides",`j - ${r-b}u`,b)}
                    + offsets[j - ${r-b}u] - ${j("uniforms.pads","j - 2u",k)};
                  ${$}
              }
              ${s}

              output[global_idx] = value;
            }`}},Pi=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,rd=e=>`${Pi(e)};${e.countIncludePad}`,ad=e=>`${Pi(e)};${e.storageOrder};${e.dilations}`,Ui=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Wi=(e,t,r,a)=>{let[i,n]=Mi(t,a,r),s=R("x",t.dataType,t.dims.length),u=s.type.value,l="value += x_val;",d="";i.countIncludePad?d+=`value /= ${u}(uniforms.kernelSize);`:d+=`value /= ${u}(i32(uniforms.kernelSize) - pad);`;let[c,f,h,g,y]=Ni(n,i);c.push(...X(t.dims,n));let b=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${h};${g};${y}`,inputDependencies:b},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(z.size(n)/64)},programUniforms:c}),getShaderSource:k=>Di(k,s,t.dims.length,n.length,i,l,d,0,f,h,g,y)}},Kf=e=>{let t=e.count_include_pad!==0,r=Ui(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:rd(a)}},Zf=(e,t)=>{cr(e.inputs),e.compute(Wi("AveragePool",e.inputs[0],!1,t))},Li={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Xf=e=>{let t=e.format;return{format:t,...Li,cacheKey:t}},Qf=(e,t)=>{cr(e.inputs),e.compute(Wi("GlobalAveragePool",e.inputs[0],!0,t))},qi=(e,t,r,a)=>{let[i,n]=Mi(t,a,r),s=`
      value = max(x_val, value);
    `,u="",l=R("x",t.dataType,t.dims.length),d=["rank"],[c,f,h,g,y]=Ni(n,i);return c.push(...X(t.dims,n)),{name:e,shaderCache:{hint:`${a.cacheKey};${h};${g};${y}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(z.size(n)/64)},programUniforms:c}),getShaderSource:b=>Di(b,l,t.dims.length,n.length,i,s,u,t.dataType===10?-65504:-1e5,f,h,g,y)}},Yf=(e,t)=>{cr(e.inputs),e.compute(qi("MaxPool",e.inputs[0],!1,t))},Jf=e=>{let t=e.storage_order,r=e.dilations,a=Ui(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let i={storageOrder:t,dilations:r,...a,cacheKey:""};return{...i,cacheKey:ad(i)}},eh=e=>{let t=e.format;return{format:t,...Li,cacheKey:t}},th=(e,t)=>{cr(e.inputs),e.compute(qi("GlobalMaxPool",e.inputs[0],!0,t))}}),id,nd,rh,ah,Oy=P(()=>{ee(),ie(),$e(),ne(),id=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((i,n)=>n===t.axis||i===e[0].dims[n]).reduce((i,n)=>i&&n,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},nd=(e,t)=>{let r=z.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,i=a===3,n=e[0].dims,s=e[1].dataType,u=z.size(n),l=a===3||a===2,d=l?[Math.ceil(z.size(e[0].dims)/4)]:e[0].dims,c=e[1].dims,f=e.length>2?e[2]:void 0,h=f?l?[Math.ceil(z.size(f.dims)/4)]:f.dims:void 0,g=c.length===0||c.length===1&&c[0]===1,y=g===!1&&c.length===1,b=we(u),k=g&&(!l||b===4),$=k?b:1,w=k&&!l?b:1,S=R("input",l?12:a,d.length,w),x=R("scale",s,c.length),I=f?R("zero_point",l?12:a,h.length):void 0,C=F("output",s,n.length,$),E=[S,x];I&&E.push(I);let O=[d,c];f&&O.push(h);let N=[{type:12,data:u/$},{type:12,data:r},{type:12,data:t.blockSize},...X(...O,n)],U=G=>{let H=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${G.registerUniforms(H).declareVariables(...E,C)}
      ${G.mainStart()}
          ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${C.offsetToIndices("global_idx")};

          // Set input x
          ${l?`
            let input = ${S.getByOffset("global_idx / 4")};
            let x_vec = ${i?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${$===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${S.getByOffset("global_idx")};`};

          // Set scale input
          ${g?`let scale_value= ${x.getByOffset("0")}`:y?`
            let scale_index = ${C.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${x.getByOffset("scale_index")};`:`
            var scale_indices: ${x.type.indices} = output_indices;
            let index = ${x.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${x.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${x.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${I?g?l?`
                let zero_point_input = ${I.getByOffset("0")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${I.getByOffset("0")}`:y?l?`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${I.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${C.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${I.getByOffset("zero_point_index")};`:l?`
                let zero_point_offset = ${x.indicesToOffset("scale_indices")};
                let zero_point_input = ${I.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${i?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${I.getByIndices("scale_indices")};`:`let zero_point_value = ${l?i?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${C.setByOffset("global_idx",`${C.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:I?["rank","rank","rank"]:["rank","rank"]},getShaderSource:U,getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(u/$/64),y:1,z:1},programUniforms:N})}},rh=(e,t)=>{id(e.inputs,t),e.compute(nd(e.inputs,t))},ah=e=>fe({axis:e.axis,blockSize:e.blockSize})}),sd,od,ih,Ay=P(()=>{Je(),ee(),ne(),sd=(e,t,r)=>{let a=e===t,i=e<t&&r<0,n=e>t&&r>0;if(a||i||n)throw new Error("Range these inputs' contents are invalid.")},od=(e,t,r,a)=>{let i=Math.abs(Math.ceil((t-e)/r)),n=[i],s=i,u=[{type:12,data:s},{type:a,data:e},{type:a,data:r},...X(n)],l=d=>{let c=F("output",a,n.length),f=c.type.value,h=[{name:"outputSize",type:"u32"},{name:"start",type:f},{name:"delta",type:f}];return`
        ${d.registerUniforms(h).declareVariables(c)}
        ${d.mainStart()}
        ${d.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${f}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:l,getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:u})}},ih=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),ge.webgpu.validateInputContent&&sd(t,r,a),e.compute(od(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),ud,Vi,Gi,ld,nh,sh,By=P(()=>{ee(),ie(),$e(),ne(),ud=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let i=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,n=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${r}));`:`
              ${i}bitcast<${a}>(oldValue) + (${r})${n}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${r}));`:`
                ${i}max(bitcast<f32>(oldValue), (${r}))${n}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${i}min(bitcast<${a}>(oldValue), (${r}))${n}`;case"mul":return`${i}(bitcast<${a}>(oldValue) * (${r}))${n}`;default:throw new Error(`Reduction ${e} is not supported.`)}},Vi=(e,t)=>`${e===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[${t?"i - indices_start":"i"}];
    let dim_value = uniforms.output_shape[${t?"i - indices_start":"i"} + uniforms.last_index_dimension];`}
    
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));`,Gi=(e,t,r)=>`for (var i = 0u; i < uniforms.num_updates_elements; i++) {
        let value = updates[uniforms.num_updates_elements * ${r?"global_idx":"idx"} + i];
        ${ud(e.reduction,"output[data_offset + i]","value",t)}
      }`,ld=(e,t)=>{let r=e[0].dims,a=e[1].dims,i=r,n=1,s=Math.ceil(z.size(a)/n),u=a[a.length-1],l=z.sizeFromDimension(r,u),d=z.sizeFromDimension(a,0)/u,c=[{type:12,data:s},{type:12,data:u},{type:12,data:l},...X(e[1].dims,e[2].dims,i)],f=h=>{let g=R("indices",e[1].dataType,e[1].dims.length),y=R("updates",e[2].dataType,e[2].dims.length,n),b=t.reduction!=="none"&&t.reduction!==""?Bp("output",e[0].dataType,i.length):F("output",e[0].dataType,i.length,n);return`
      ${h.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(g,y,b)}
      ${h.mainStart()}
        ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var hasDuplicates = false;
  if (${t.reduction==="none"}) {
    for (var i = 0; i < ${d}; i = i + 1) {
      for (var j = i + 1; j < ${d}; j = j + 1) {
        var index_i = i32(indices[i].x);
        var index_j = i32(indices[j].x);
        if (index_i == index_j) {
          hasDuplicates = true;
          break;
        }
      }
      if (hasDuplicates) {
        break;
      }
    }
  }

  if (${t.reduction==="none"} && hasDuplicates) {
    if (global_idx != 0u) {
      return;
    }
    // Process each index-update pair individually when duplicates exist
    for (var idx = 0u; idx < ${d}u; idx++) {
      var data_offset = 0u;
      for (var i = 0u; i < uniforms.last_index_dimension; i++) {
        var index = i32(indices[idx * uniforms.last_index_dimension + i].x);
        ${Vi(r.length,!1)}
      }
      ${Gi(t,b.type.value,!1)}
    }
    return;
  }

  var data_offset = 0u;
  var indices_start = uniforms.last_index_dimension * global_idx;
  var indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${Vi(r.length,!0)}
  }
  ${Gi(t,b.type.value,!0)}
  }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:c}),getShaderSource:f}},nh=e=>fe({reduction:e.reduction}),sh=(e,t)=>{e.compute(ld(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),dd,pd,cd,Hi,fd,hd,md,gd,yd,_d,bd,wd,Fi,$d,vd,xd,kd,Sd,oh,uh,Ry=P(()=>{ee(),ie(),$e(),ne(),dd=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},pd=(e,t,r)=>{t.every(i=>i>=0&&i<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((i,n)=>a[i]=e[n]),a},cd=(e,t,r,a,i,n)=>{let[s,u,l]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],d=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(c=>n.push(c));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(u>0&&e.length>u&&e[u].dims.length===1&&e[u].dims[0]>0){if(e[u].getFloat32Array().forEach(c=>a.push(c)),a.length!==0&&a.length!==d&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");dd(a,t),t.axes.length>0&&pd(a,t.axes,d).forEach((c,f)=>a[f]=c)}if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0&&(e[l].getBigInt64Array().forEach(c=>i.push(Number(c))),i.length!==0&&i.length!==d&&r>=18&&i.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof i<"u"&&a.length>0&&i.length>d)throw new Error("Resize requires only of scales or sizes to be specified")},Hi=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,fd=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Hi("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Hi("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",hd=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",md=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),i=e.length===0?a:e.slice();return t.length>0?(t.forEach((n,s)=>{a[n]=i[s],a[s+r]=i[t.length+s]}),a):i},gd=(e,t,r,a)=>{let i=[];if(r.length>0)if(a.length>0){if(e.forEach(n=>i.push(n)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((n,s)=>i[n]=r[s])}else r.forEach(n=>i.push(n));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");i=e.map((n,s)=>Math.round(n*t[s]))}return i},yd=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(n=>t[n]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(n=>t[n]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let i=e.slice();return r.axes.length>0?(r.axes.forEach(n=>t[n]=a),r.axes.forEach(n=>i[n]=Math.round(e[n]*t[n]))):(t.fill(a,0,t.length),i.forEach((n,s)=>i[s]=Math.round(n*t[s]))),i},_d=(e,t,r,a,i)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${j("uniforms.scales","i",a)};
        var roi_low = ${j("uniforms.roi","i",i)};
        var roi_hi = ${j("uniforms.roi",`i + ${t.length}`,i)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${j("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${j("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,bd=(e,t,r,a,i,n,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${j("uniforms.scales","i",i)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${j("uniforms.roi","i",n)};
          var roi_hi = ${j("uniforms.roi",`i + ${r.length}`,n)};
          var input_shape_i = ${j("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${j("uniforms.output_shape","i",a.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,wd=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${j("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Fi=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",$d=(e,t,r,a,i)=>{let[n,s,u,l]=r.length===2?[-1,0,1,-1]:[0,2,3,1],d=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${d} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(col, ${r[u]} - 1))`)};
      ${Fi(e,l,n,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${d} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${d} = originalIndices[${s}];
      var col:${d} = originalIndices[${u}];
      ${a?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[u]} - 1)) {
        return ${i};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[u]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${l}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${n}])`:"0"};
      var x11: ${d} = getInputValue(batch, channel, row1, col1);
      var x12: ${d} = getInputValue(batch, channel, row1, col2);
      var x21: ${d} = getInputValue(batch, channel, row2, col1);
      var x22: ${d} = getInputValue(batch, channel, row2, col2);
      var dx1: ${d} = abs(row - ${d}(row1));
      var dx2: ${d} = abs(${d}(row2) - row);
      var dy1: ${d} = abs(col - ${d}(col1));
      var dy2: ${d} = abs(${d}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},vd=(e,t,r,a,i,n,s,u,l,d)=>{let c=r.length===2,[f,h]=c?[0,1]:[2,3],g=e.type.value,y=b=>{let k=b===f?"row":"col";return`
      fn ${k}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${g} {
        var output_index = ${t.indicesGet("output_indices",b)};
        var originalIdx: ${g} = getOriginalCoordinateFromResizedCoordinate(output_index, ${i[b]},
        ${a[b]}, ${r[b]}, ${n[b]}, ${n[b]} + ${r.length});
        var fractOriginalIdx: ${g} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${u} && (originalIdx < 0 || originalIdx > (${r[b]} - 1))) {
          return ${l};
        }
        var data: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${k}: ${g} = originalIdx + ${g}(i);
          if (${k} < 0 || ${k} >= ${r[b]}) {
            ${d?`coefs[i + 1] = 0.0;
                        continue;`:u?`return ${l};`:`${k} = max(0, min(${k}, ${r[b]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",b,`u32(${k})`)};
          data[i + 1] = ${b===f?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${y(f)};
    ${y(h)};
  fn getCubicInterpolationCoefs(s: ${g}) -> array<${g}, 4> {
    var absS = abs(s);
    var coeffs: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${g} = 1.0 - absS;
    var twoMinusAbsS: ${g} = 2.0 - absS;
    var onePlusAbsS: ${g} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${g}, 4>, coefs: array<${g}, 4>) -> ${g} {
    var coefsSum: ${g} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${g} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},xd=(e,t,r,a,i)=>{let[n,s,u,l,d]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],c=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${c} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",u,`max(0, min(height, ${r[u]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(width, ${r[l]} - 1))`)};
      ${Fi(e,d,n,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${c} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${c} = originalIndices[${s}];
      var height:${c} = originalIndices[${u}];
      var width:${c} = originalIndices[${l}];
      ${a?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[u]} - 1) || width < 0 || (width > ${r[l]} - 1)) {
      return ${i};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[u]} - 1));
      width = max(0, min(width, ${r[l]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${n}])`:"0"};

      var x111: ${c} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${c} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${c} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${c} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${c} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${c} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${c} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${c} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${c} = abs(depth - ${c}(depth1));
      var dx2: ${c} = abs(${c}(depth2) - depth);
      var dy1: ${c} = abs(height - ${c}(height1));
      var dy2: ${c} = abs(${c}(height2) - height);
      var dz1: ${c} = abs(width - ${c}(width1));
      var dz2: ${c} = abs(${c}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},kd=(e,t,r,a,i,n)=>{let s=e.dims,u=md(n,t.axes,s.length),l=gd(s,a,i,t.axes),d=a.slice();a.length===0&&(d=s.map((w,S)=>w===0?1:l[S]/w),t.keepAspectRatioPolicy!=="stretch"&&(l=yd(s,d,t)));let c=F("output",e.dataType,l.length),f=R("input",e.dataType,s.length),h=z.size(l),g=s.length===l.length&&s.every((w,S)=>w===l[S]),y=t.coordinateTransformMode==="tf_crop_and_resize",b=t.extrapolationValue,k=f.type.value,$=w=>`
      ${g?"":`
      ${fd(t.coordinateTransformMode,k)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${wd(f,s)};
              ${hd(t.nearestMode,r,k)};
              ${bd(f,c,s,l,d.length,u.length,y)};
              `;case"linear":return`
              ${_d(c,s,l,d.length,u.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${$d(f,c,s,y,b)}`;if(s.length===3||s.length===5)return`${xd(f,c,s,y,b)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${vd(f,c,s,l,d,u,t.cubicCoeffA,y,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${w.registerUniform("output_size","u32").registerUniform("scales","f32",d.length).registerUniform("roi","f32",u.length).declareVariables(f,c)}
      ${w.mainStart()}
        ${w.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${g?"output[global_idx] = input[global_idx];":`
        let output_indices = ${c.offsetToIndices("global_idx")};
        var input_indices: ${f.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${f.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${d.length>0?t.mode==="cubic"?d:d.length:""}|${i.length>0?i:""}|${u.length>0?u:""}|${g}|${t.mode==="nearest"?s.length:s}`,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:[{dims:l,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},{type:1,data:d},{type:1,data:u},...X(s,l)]})}},Sd=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},oh=(e,t)=>{let r=[],a=[],i=[],n=Sd(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");cd(e.inputs,t,n,r,a,i),e.compute(kd(e.inputs[0],t,n,r,a,i),{inputs:[0]})},uh=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,i=e.cubicCoeffA,n=e.excludeOutside!==0,s=e.extrapolationValue,u=e.keepAspectRatioPolicy,l=e.mode,d=e.nearestMode===""?"simple":e.nearestMode;return fe({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:i,excludeOutside:n,extrapolationValue:s,keepAspectRatioPolicy:u,mode:l,nearestMode:d})}}),Id,Td,lh,My=P(()=>{ee(),ie(),ne(),Id=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let i=t.dims[t.dims.length-1],n=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==i)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==n)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==i)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==i)throw new Error("Bias must have the same hidden size as input")}},Td=(e,t,r,a)=>{let i=t.simplified,n=e[0].dims,s=z.size(n),u=n,l=s,d=n.slice(-1)[0],c=a?n.slice(0,-1).concat(1):[],f=!i&&e.length>3,h=e.length>4,g=a&&r>1,y=a&&r>2,b=r>3,k=64,$=we(d),w=[{type:12,data:l},{type:12,data:$},{type:12,data:d},{type:1,data:t.epsilon}],S=I=>{let C=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],E=[R("x",e[0].dataType,e[0].dims,$),R("skip",e[1].dataType,e[1].dims,$),R("gamma",e[2].dataType,e[2].dims,$)];f&&E.push(R("beta",e[3].dataType,e[3].dims,$)),h&&E.push(R("bias",e[4].dataType,e[4].dims,$)),E.push(F("output",e[0].dataType,u,$)),g&&E.push(F("mean_output",1,c)),y&&E.push(F("inv_std_output",1,c)),b&&E.push(F("input_skip_bias_sum",e[0].dataType,u,$));let O=Ie(e[0].dataType),N=Ie(1,$);return`

      ${I.registerUniforms(C).declareVariables(...E)}
      var<workgroup> sum_shared : array<${N}, ${k}>;
      var<workgroup> sum_squared_shared : array<${N}, ${k}>;

      ${I.mainStart([k,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${k};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${k};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${k-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${h?"bias[offset1d + i]":O+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${b?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${jt(O,$,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${k};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${wt("sum",$)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${wt("square_sum",$)} / f32(uniforms.hidden_size) ${i?"":"- mean * mean"} + uniforms.epsilon);
        ${g?"mean_output[global_idx] = mean;":""}
        ${y?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${i?"":`- ${O}(mean)`}) *
            ${O}(inv_std_dev) * gamma[offset1d + i]
            ${f?"+ beta[offset1d + i]":""};
        }
      }`},x=[{dims:u,dataType:e[0].dataType}];return r>1&&x.push({dims:c,dataType:1}),r>2&&x.push({dims:c,dataType:1}),r>3&&x.push({dims:n,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${$};${g};${y};${b}`,inputDependencies:e.map((I,C)=>"type")},getShaderSource:S,getRunData:()=>({outputs:x,dispatchGroup:{x:Math.ceil(l/d)},programUniforms:w})}},lh=(e,t)=>{Id(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(Td(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Ed,fr,Cd,ji,zd,Od,dh,ph,Ny=P(()=>{ee(),ie(),$e(),ne(),Ed=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},fr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Cd=(e,t)=>{if(e.length>1){let r=fr(e,1),a=fr(e,2),i=fr(e,3);return i.length===0&&(i=[...Array(e[0].dims.length).keys()]),fe({starts:r,ends:a,axes:i})}else return t},ji=(e,t,r,a,i)=>{let n=e;return e<0&&(n+=r[a[t]]),i[t]<0?Math.max(0,Math.min(n,r[a[t]]-1)):Math.max(0,Math.min(n,r[a[t]]))},zd=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${j("uniforms.input_shape","i",r.length)};
            let steps_i = ${j("uniforms.steps","i",r.length)};
            let signs_i = ${j("uniforms.signs","i",r.length)};
            let starts_i = ${j("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,Od=(e,t)=>{let r=e[0].dims,a=z.size(r),i=t.axes.length>0?z.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],n=fr(e,4);n.forEach($=>$!==0||(()=>{throw new Error("step cannot be 0")})),n.length===0&&(n=Array(i.length).fill(1));let s=t.starts.map(($,w)=>ji($,w,r,i,n)),u=t.ends.map(($,w)=>ji($,w,r,i,n));if(i.length!==s.length||i.length!==u.length)throw new Error("start, ends and axes should have the same number of elements");if(i.length!==r.length)for(let $=0;$<r.length;++$)i.includes($)||(s.splice($,0,0),u.splice($,0,r[$]),n.splice($,0,1));let l=n.map($=>Math.sign($));n.forEach(($,w,S)=>{if($<0){let x=(u[w]-s[w])/$,I=s[w],C=I+x*n[w];s[w]=C,u[w]=I,S[w]=-$}});let d=r.slice(0);i.forEach(($,w)=>{d[$]=Math.ceil((u[$]-s[$])/n[$])});let c={dims:d,dataType:e[0].dataType},f=F("output",e[0].dataType,d.length),h=R("input",e[0].dataType,e[0].dims.length),g=z.size(d),y=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:l.length},{name:"steps",type:"u32",length:n.length}],b=[{type:12,data:g},{type:12,data:s},{type:6,data:l},{type:12,data:n},...X(e[0].dims,d)],k=$=>`
      ${$.registerUniforms(y).declareVariables(h,f)}
        ${zd(h,f,r)}
        ${$.mainStart()}
          ${$.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${f.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${f.setByOffset("global_idx",h.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${l.length}_${s.length}_${n.length}`,inputDependencies:["rank"]},getShaderSource:k,getRunData:()=>({outputs:[c],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:b})}},dh=(e,t)=>{Ed(e.inputs,t);let r=Cd(e.inputs,t);e.compute(Od(e.inputs,r),{inputs:[0]})},ph=e=>{let t=e.starts,r=e.ends,a=e.axes;return fe({starts:t,ends:r,axes:a})}}),Ad,Bd,ch,fh,Dy=P(()=>{ee(),ie(),$e(),$t(),ne(),Ad=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Bd=(e,t)=>{let r=e.inputs[0],a=r.dims,i=z.size(a),n=a.length,s=z.normalizeAxis(t.axis,n),u=s<a.length-1,l,d=[];u?(d=Array.from({length:n},(E,O)=>O),d[s]=n-1,d[n-1]=s,l=e.compute(We(r,d),{inputs:[r],outputs:[-1]})[0]):l=r;let c=l.dims,f=c[n-1],h=i/f,g=we(f),y=f/g,b=64;h===1&&(b=256);let k=(E,O)=>O===4?`max(max(${E}.x, ${E}.y), max(${E}.z, ${E}.w))`:O===2?`max(${E}.x, ${E}.y)`:O===3?`max(max(${E}.x, ${E}.y), ${E}.z)`:E,$=R("x",l.dataType,l.dims,g),w=F("result",l.dataType,l.dims,g),S=$.type.value,x=Ie(l.dataType)==="f32"?`var threadMax = ${S}(-3.402823e+38f);`:`var threadMax = ${S}(-65504.0h);`,I=E=>`
      var<workgroup> rowMaxShared : ${S};
      var<workgroup> rowSumShared : ${S};
      var<workgroup> threadShared : array<${S}, ${b}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${S} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${S}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${E.registerUniform("packedCols","i32").declareVariables($,w)}
      ${E.mainStart(b)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${b};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${x}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${S}(${k("threadShared[0]",g)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${S}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${S}(${wt("threadShared[0]",g)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,C=e.compute({name:"Softmax",shaderCache:{hint:`${g};${b}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:c,dataType:l.dataType}],dispatchGroup:{x:h},programUniforms:[{type:6,data:y}]}),getShaderSource:I},{inputs:[l],outputs:[u?-1:0]})[0];u&&e.compute(We(C,d),{inputs:[C]})},ch=(e,t)=>{Ad(e.inputs),Bd(e,t)},fh=e=>fe({axis:e.axis})}),Ki,Rd,Md,Nd,hh,Py=P(()=>{ee(),ie(),ne(),Ki=e=>Array.from(e.getBigInt64Array(),Number),Rd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Ki(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Md=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},Nd=(e,t)=>{let r=e[0].dims,a=t??Ki(e[1]),i=Md(r,a),n=z.size(i),s=e[0].dataType,u=R("input",s,r.length),l=F("output",s,i.length),d=c=>`
      const inputShape = ${u.indices(...r)};
      ${c.registerUniform("output_size","u32").declareVariables(u,l)}
      ${c.mainStart()}
      ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${l.offsetToIndices("global_idx")};
      var input_indices: ${u.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${u.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${l.indicesGet("output_indices","i")}  % input_dim_i;

        ${u.indicesSet("input_indices","i","input_dim_value")}
      }
      ${l.setByOffset("global_idx",u.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},...X(e[0].dims,i)]}),getShaderSource:d}},hh=e=>{Rd(e.inputs),e.compute(Nd(e.inputs),{inputs:[0]})}}),Dd,Pd,mh,Uy=P(()=>{ee(),ie(),ne(),Dd=(e,t,r,a,i)=>{let n=F("output_data",i,r.length,4),s=R("a_data",t[1].dataType,t[1].dims.length,4),u=R("b_data",t[2].dataType,t[2].dims.length,4),l=R("c_data",t[0].dataType,t[0].dims.length,4),d,c=(f,h,g)=>`select(${h}, ${f}, ${g})`;if(!a)d=n.setByOffset("global_idx",c(s.getByOffset("global_idx"),u.getByOffset("global_idx"),l.getByOffset("global_idx")));else{let f=(h,g,y="")=>{let b=`a_data[index_a${g}][component_a${g}]`,k=`b_data[index_b${g}][component_b${g}]`,$=`bool(c_data[index_c${g}] & (0xffu << (component_c${g} * 8)))`;return`
            let output_indices${g} = ${n.offsetToIndices(`global_idx * 4u + ${g}u`)};
            let offset_a${g} = ${s.broadcastedIndicesToOffset(`output_indices${g}`,n)};
            let offset_b${g} = ${u.broadcastedIndicesToOffset(`output_indices${g}`,n)};
            let offset_c${g} = ${l.broadcastedIndicesToOffset(`output_indices${g}`,n)};
            let index_a${g} = offset_a${g} / 4u;
            let index_b${g} = offset_b${g} / 4u;
            let index_c${g} = offset_c${g} / 4u;
            let component_a${g} = offset_a${g} % 4u;
            let component_b${g} = offset_b${g} % 4u;
            let component_c${g} = offset_c${g} % 4u;
            ${h}[${g}] = ${y}(${c(b,k,$)});
          `};i===9?d=`
            var data = vec4<u32>(0);
            ${f("data",0,"u32")}
            ${f("data",1,"u32")}
            ${f("data",2,"u32")}
            ${f("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:d=`
            ${f("output_data[global_idx]",0)}
            ${f("output_data[global_idx]",1)}
            ${f("output_data[global_idx]",2)}
            ${f("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(l,s,u,n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${d}
      }`},Pd=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,i=e[1].dataType,n=!(z.areEqual(t,r)&&z.areEqual(r,a)),s=t,u=z.size(t);if(n){let d=Zt.calcShape(Zt.calcShape(t,r,!1),a,!1);if(!d)throw new Error("Can't perform where op on the given tensors");s=d,u=z.size(s)}let l=Math.ceil(u/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:d=>Dd(d,e,s,n,i),getRunData:()=>({outputs:[{dims:s,dataType:i}],dispatchGroup:{x:Math.ceil(u/64/4)},programUniforms:[{type:12,data:l},...X(a,t,r,s)]})}},mh=e=>{e.compute(Pd(e.inputs))}}),gh,Wy=P(()=>{ey(),Nn(),ty(),ry(),ay(),iy(),ny(),dy(),cy(),fy(),hy(),my(),gy(),yy(),_y(),by(),wy(),$y(),vy(),xy(),ky(),Sy(),Iy(),Ty(),Ey(),Mf(),Cy(),zy(),Oy(),Ay(),By(),Mn(),Ry(),Wf(),My(),Ny(),Dy(),Pf(),Py(),$t(),Dn(),Uy(),gh=new Map([["Abs",[uc]],["Acos",[lc]],["Acosh",[dc]],["Add",[Gc]],["ArgMax",[ic,un]],["ArgMin",[ac,un]],["Asin",[pc]],["Asinh",[cc]],["Atan",[fc]],["Atanh",[hc]],["Attention",[nc]],["AveragePool",[Zf,Kf]],["BatchNormalization",[sc]],["BiasAdd",[oc]],["BiasSplitGelu",[Vc]],["Cast",[gc,mc]],["Ceil",[_c]],["Clip",[yc]],["Concat",[ef,tf]],["Conv",[hn,fn]],["ConvTranspose",[cf,pf]],["Cos",[bc]],["Cosh",[wc]],["CumSum",[ff,hf]],["DepthToSpace",[mf,gf]],["DequantizeLinear",[rh,ah]],["Div",[Hc]],["Einsum",[yf,_f]],["Elu",[$c,wr]],["Equal",[Fc]],["Erf",[vc]],["Exp",[xc]],["Expand",[bf]],["FastGelu",[wf]],["Floor",[kc]],["FusedConv",[hn,fn]],["Gather",[vf,$f]],["GatherElements",[Ef,Tf]],["GatherBlockQuantized",[Sf,If]],["GatherND",[xf,kf]],["Gelu",[Sc]],["Gemm",[zf,Cf]],["GlobalAveragePool",[Qf,Xf]],["GlobalMaxPool",[th,eh]],["Greater",[Xc]],["GreaterOrEqual",[Yc]],["GridSample",[Of,Af]],["GroupQueryAttention",[Lf]],["HardSigmoid",[Bc,Ac]],["InstanceNormalization",[qf]],["LayerNormalization",[Vf]],["LeakyRelu",[Ic,wr]],["Less",[Qc]],["LessOrEqual",[Jc]],["Log",[Lc]],["MatMul",[Gf]],["MatMulNBits",[Hf,Ff]],["MaxPool",[Yf,Jf]],["Mul",[jc]],["MultiHeadAttention",[Rf,Bf]],["Neg",[Ec]],["Not",[Tc]],["Pad",[jf]],["Pow",[Kc]],["QuickGelu",[qc,wr]],["Range",[ih]],["Reciprocal",[Cc]],["ReduceMin",[Yp]],["ReduceMean",[jp]],["ReduceMax",[Qp]],["ReduceSum",[ec]],["ReduceProd",[Jp]],["ReduceL1",[Kp]],["ReduceL2",[Zp]],["ReduceLogSum",[rc]],["ReduceLogSumExp",[Xp]],["ReduceSumSquare",[tc]],["Relu",[zc]],["Resize",[oh,uh]],["RotaryEmbedding",[Uf]],["ScatterND",[sh,nh]],["Sigmoid",[Oc]],["Sin",[Rc]],["Sinh",[Mc]],["Slice",[dh,ph]],["SkipLayerNormalization",[lh]],["Split",[Nf,Df]],["Sqrt",[Nc]],["Softmax",[ch,fh]],["Sub",[Zc]],["Tan",[Dc]],["Tanh",[Pc]],["ThresholdedRelu",[Wc,wr]],["Tile",[hh]],["Transpose",[Mp,Np]],["Where",[mh]]])}),yh,Ly=P(()=>{Je(),dt(),ne(),yh=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,i){nt(e.programInfo.name);let n=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let u=[];for(let d of t)u.push({binding:u.length,resource:{buffer:d.buffer}});for(let d of r)u.push({binding:u.length,resource:{buffer:d.buffer}});i&&u.push({binding:u.length,resource:i});let l=n.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:u,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let d={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:l,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(d)}s.setPipeline(e.computePipeline),s.setBindGroup(0,l),s.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ye(e.programInfo.name)}dispose(){}build(e,t){nt(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(d=>{r.features.has(d.feature)&&a.push(`enable ${d.extension};`)});let i=Rp(t,this.backend.device.limits),n=e.getShaderSource(i),s=`${a.join(`
`)}
${i.additionalImplementations}
${n}`,u=r.createShaderModule({code:s,label:e.name});le("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let l=r.createComputePipeline({compute:{module:u,entryPoint:"main"},layout:"auto",label:e.name});return Ye(e.name),{programInfo:e,computePipeline:l,uniformVariablesInfo:i.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,i=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=i&&r<=i&&a<=i)return[t,r,a];let n=t*r*a,s=Math.ceil(Math.sqrt(n));if(s>i){if(s=Math.ceil(Math.cbrt(n)),s>i)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),_h={};Yt(_h,{WebGpuBackend:()=>bh});var Ud,Wd,Ld,bh,qy=P(()=>{Je(),ee(),dt(),Cp(),Yg(),Wy(),Ly(),Ud=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let i=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${i}`);break}case"rank":{let n=e[a].dims.length;r.push(`${i};${n}`);break}case"dims":{let n=e[a].dims.join(",");r.push(`${i};${n}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},Wd=(e,t,r)=>{let a=e.name;return e.shaderCache?.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${Ud(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,a},Ld=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},bh=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},i=n=>t.features.has(n)&&r.push(n)&&!0;i("chromium-experimental-timestamp-query-inside-passes")||i("timestamp-query"),i("shader-f16"),i("subgroups"),this.device=await t.requestDevice(a),this.adapterInfo=new Ld(t.info||await t.requestAdapterInfo()),this.gpuDataManager=Ap(this),this.programManager=new yh(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,On(e.logLevel,!!e.debug),this.device.onuncapturederror=n=>{n.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${n.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;nt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let a=0;a<t.length/2;a++){let i=r[a],n=i.kernelId,s=this.kernels.get(n),u=s.kernelType,l=s.kernelName,d=i.programName,c=i.inputTensorViews,f=i.outputTensorViews,h=t[a*2],g=t[a*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=h);let y=Number(h-this.queryTimeBase),b=Number(g-this.queryTimeBase);if(!Number.isSafeInteger(y)||!Number.isSafeInteger(b))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:c.map(k=>({dims:k.dims,dataType:lt(k.dataType)})),outputsMetadata:f.map(k=>({dims:k.dims,dataType:lt(k.dataType)})),kernelId:n,kernelType:u,kernelName:l,programName:d,startTime:y,endTime:b});else{let k="";c.forEach((w,S)=>{k+=`input[${S}]: [${w.dims}] | ${lt(w.dataType)}, `});let $="";f.forEach((w,S)=>{$+=`output[${S}]: [${w.dims}] | ${lt(w.dataType)}, `}),console.log(`[profiling] kernel "${n}|${u}|${l}|${d}" ${k}${$}execution time: ${b-y} ns`)}ca("GPU",`${d}::${h}::${g}`)}e.unmap(),this.pendingQueries.delete(e)}),Ye()}run(e,t,r,a,i,n){nt(e.name);let s=[];for(let w=0;w<t.length;++w){let S=t[w].data;if(S===0)continue;let x=this.gpuDataManager.get(S);if(!x)throw new Error(`no GPU data for input: ${S}`);s.push(x)}let{outputs:u,dispatchGroup:l,programUniforms:d}=e.getRunData(t),c=r.length===0?u.map((w,S)=>S):r;if(c.length!==u.length)throw new Error(`Output size ${c.length} must be equal to ${u.length}.`);let f=[],h=[];for(let w=0;w<u.length;++w){if(!Number.isInteger(c[w])||c[w]<-3||c[w]>=n)throw new Error(`Invalid output index: ${c[w]}`);if(c[w]===-3)continue;let S=c[w]===-1,x=c[w]===-2,I=S||x?i(u[w].dataType,u[w].dims):a(c[w],u[w].dataType,u[w].dims);if(f.push(I),I.data===0)continue;let C=this.gpuDataManager.get(I.data);if(!C)throw new Error(`no GPU data for output: ${I.data}`);if(S&&this.temporaryData.push(C),x){let E=this.kernelPersistentData.get(this.currentKernelId);E||(E=[],this.kernelPersistentData.set(this.currentKernelId,E)),E.push(C)}h.push(C)}if(s.length!==t.length||h.length!==f.length){if(h.length===0)return Ye(e.name),f;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let g;if(d){let w=0,S=[];d.forEach(E=>{let O=typeof E.data=="number"?[E.data]:E.data;if(O.length===0)return;let N=E.type===10?2:4,U,G;E.type===10?(G=O.length>4?16:O.length>2?8:O.length*N,U=O.length>4?16:N*O.length):(G=O.length<=2?O.length*N:16,U=16),w=Math.ceil(w/G)*G,S.push(w);let H=E.type===10?8:4;w+=O.length>4?Math.ceil(O.length/H)*U:O.length*N});let x=16;w=Math.ceil(w/x)*x;let I=new ArrayBuffer(w);d.forEach((E,O)=>{let N=S[O],U=typeof E.data=="number"?[E.data]:E.data;if(E.type===6)new Int32Array(I,N,U.length).set(U);else if(E.type===12)new Uint32Array(I,N,U.length).set(U);else if(E.type===10)new Uint16Array(I,N,U.length).set(U);else if(E.type===1)new Float32Array(I,N,U.length).set(U);else throw new Error(`Unsupported uniform type: ${lt(E.type)}`)});let C=this.gpuDataManager.create(w,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(C.buffer,0,I,0,w),this.gpuDataManager.release(C.id),g={offset:0,size:w,buffer:C.buffer}}let y=this.programManager.normalizeDispatchGroupSize(l),b=y[1]===1&&y[2]===1,k=Wd(e,t,b),$=this.programManager.getArtifact(k);if($||($=this.programManager.build(e,y),this.programManager.setArtifact(k,$),le("info",()=>`[artifact] key: ${k}, programName: ${e.name}`)),d&&$.uniformVariablesInfo){if(d.length!==$.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${$.uniformVariablesInfo.length}, got ${d.length} in program "${$.programInfo.name}".`);for(let w=0;w<d.length;w++){let S=d[w],x=S.type,I=typeof S.data=="number"?1:S.data.length,[C,E]=$.uniformVariablesInfo[w];if(x!==C||I!==E)throw new Error(`Uniform variable ${w} mismatch: expect type ${C} with size ${E}, got type ${x} with size ${I} in program "${$.programInfo.name}".`)}}if(le("info",()=>`[ProgramManager] run "${e.name}" (key=${k}) with ${y[0]}x${y[1]}x${y[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let w={kernelId:this.currentKernelId,programName:$.programInfo.name,inputTensorViews:t,outputTensorViews:f};this.pendingKernels.push(w),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(w)}return this.programManager.run($,s,h,y,g),Ye(e.name),f}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let i=gh.get(e);if(!i)throw new Error(`kernel not implemented: ${e}`);let n={kernelType:e,kernelName:a,kernelEntry:i[0],attributes:[i[1],r]};this.kernels.set(t,n)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let i=a.kernelType,n=a.kernelName,s=a.kernelEntry,u=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${i}] ${n}" is not allowed to be called recursively`);this.currentKernelId=e,u[0]&&(u[1]=u[0](u[1]),u[0]=void 0),le("info",()=>`[WebGPU] Start to run kernel "[${i}] ${n}"...`);let l=this.env.debug;this.temporaryData=[];try{return l&&this.device.pushErrorScope("validation"),s(t,u[1]),0}catch(d){return r.push(Promise.resolve(`[WebGPU] Kernel "[${i}] ${n}" failed. ${d}`)),1}finally{l&&r.push(this.device.popErrorScope().then(d=>d?`GPU validation error for kernel "[${i}] ${n}": ${d.message}`:null));for(let d of this.temporaryData)this.gpuDataManager.release(d.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let i=this.sessionExternalDataMapping.get(e);i||(i=new Map,this.sessionExternalDataMapping.set(e,i));let n=i.get(t),s=this.gpuDataManager.registerExternalBuffer(r,a,n);return i.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await nn(this,e,t);return An(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){le("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){le("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){le("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let i=this.getComputePassEncoder(),n=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),i.setPipeline(n.computePipeline),i.setBindGroup(0,n.bindGroup),i.dispatchWorkgroups(...n.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),wh={};Yt(wh,{init:()=>$h});var ta,qd,$h,Vy=P(()=>{ee(),dt(),ie(),Qg(),ta=class vh{constructor(t,r,a,i){this.module=t,this.dataType=r,this.data=a,this.dims=i}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=z.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(z.size(t)!==z.size(this.dims))throw new Error("Invalid new shape");return new vh(this.module,this.dataType,this.data,t)}},qd=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let a=e.PTR_SIZE,i=r/e.PTR_SIZE,n=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*i++,n));let s=Number(e.getValue(a*i++,n));this.outputCount=Number(e.getValue(a*i++,n)),this.customDataOffset=Number(e.getValue(a*i++,"*")),this.customDataSize=Number(e.getValue(a*i++,n));let u=[];for(let l=0;l<s;l++){let d=Number(e.getValue(a*i++,n)),c=Number(e.getValue(a*i++,"*")),f=Number(e.getValue(a*i++,n)),h=[];for(let g=0;g<f;g++)h.push(Number(e.getValue(a*i++,n)));u.push(new ta(e,d,c,h))}this.inputs=u}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,a=t?.outputs??[],i=(s,u,l)=>new ta(this.module,u,this.output(s,l),l),n=(s,u)=>{let l=Ct(s,u);if(!l)throw new Error(`Unsupported data type: ${s}`);let d=l>0?this.backend.gpuDataManager.create(l).id:0;return new ta(this.module,s,d,u)};return this.backend.run(e,r,a,i,n,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,i=a===4?"i32":"i64",n=this.module.stackAlloc((1+t.length)*a);this.module.setValue(n,t.length,i);for(let s=0;s<t.length;s++)this.module.setValue(n+a*(s+1),t[s],i);return this.module._JsepOutput(this.opKernelContext,e,n)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},$h=async(e,t,r,a)=>{let i=t.jsepInit;if(!i)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let n=(qy(),Sr(_h)).WebGpuBackend,s=new n;await s.initialize(r,a),i("webgpu",[s,u=>s.alloc(Number(u)),u=>s.free(u),(u,l,d,c=!1)=>{if(c)le("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(u)}, dst=${Number(l)}, size=${Number(d)}`),s.memcpy(Number(u),Number(l));else{le("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(u)}, gpuDataId=${Number(l)}, size=${Number(d)}`);let f=t.HEAPU8.subarray(Number(u>>>0),Number(u>>>0)+Number(d));s.upload(Number(l),f)}},async(u,l,d)=>{le("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${u}, dataOffset=${l}, size=${d}`),await s.download(Number(u),()=>t.HEAPU8.subarray(Number(l)>>>0,Number(l+d)>>>0))},(u,l,d)=>s.createKernel(u,Number(l),d,t.UTF8ToString(t._JsepGetNodeName(Number(l)))),u=>s.releaseKernel(u),(u,l,d,c)=>{le("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${u}, contextDataOffset=${l}`);let f=new qd(t,s,Number(l));return s.computeKernel(Number(u),f,c)},()=>s.captureBegin(),()=>s.captureEnd(),()=>s.replay()])}else{let n=new Op(r);i("webnn",[n,()=>n.reserveTensorId(),s=>n.releaseTensorId(s),async(s,u,l,d,c)=>n.ensureTensor(s,u,l,d,c),(s,u)=>{n.uploadTensor(s,u)},async(s,u)=>n.downloadTensor(s,u)])}}}),Vd,Vn,Gn,_t,Gd,Zi,ba,Hn,Fn,Xi,jn,Kn,Zn,xh=P(()=>{Kg(),Zg(),ee(),Lt(),Tn(),Sp(),Vd=(e,t)=>{ye()._OrtInit(e,t)!==0&&he("Can't initialize onnxruntime.")},Vn=async e=>{Vd(e.wasm.numThreads,ha(e.logLevel))},Gn=async(e,t)=>{ye().asyncInit?.();{let r=(Vy(),Sr(wh)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let a=e.webgpu.adapter;if(a){if(typeof a.limits!="object"||typeof a.features!="object"||typeof a.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let i=e.webgpu.powerPreference;if(i!==void 0&&i!=="low-power"&&i!=="high-performance")throw new Error(`Invalid powerPreference setting: "${i}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(a=await navigator.gpu.requestAdapter({powerPreference:i,forceFallbackAdapter:n}),!a)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",ye(),e,a)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",ye(),e)}}},_t=new Map,Gd=e=>{let t=ye(),r=t.stackSave();try{let a=t.PTR_SIZE,i=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,i,i+a)!==0&&he("Can't get session input/output count.");let n=a===4?"i32":"i64";return[Number(t.getValue(i,n)),Number(t.getValue(i+a,n))]}finally{t.stackRestore(r)}},Zi=(e,t)=>{let r=ye(),a=r.stackSave(),i=0;try{let n=r.PTR_SIZE,s=r.stackAlloc(2*n);r._OrtGetInputOutputMetadata(e,t,s,s+n)!==0&&he("Can't get session input/output metadata.");let u=Number(r.getValue(s,"*"));i=Number(r.getValue(s+n,"*"));let l=r.HEAP32[i/4];if(l===0)return[u,0];let d=r.HEAPU32[i/4+1],c=[];for(let f=0;f<d;f++){let h=Number(r.getValue(i+8+f*n,"*"));c.push(h!==0?r.UTF8ToString(h):Number(r.getValue(i+8+(f+d)*n,"*")))}return[u,l,c]}finally{r.stackRestore(a),i!==0&&r._OrtFree(i)}},ba=e=>{let t=ye(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Hn=async(e,t)=>{let r,a,i=ye();Array.isArray(e)?[r,a]=e:e.buffer===i.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=ba(e);let n=0,s=0,u=0,l=[],d=[],c=[];try{if([s,l]=await kp(t),t?.externalData&&i.mountExternalData){let x=[];for(let I of t.externalData){let C=typeof I=="string"?I:I.path;x.push(zn(typeof I=="string"?I:I.data).then(E=>{i.mountExternalData(C,E)}))}await Promise.all(x)}for(let x of t?.executionProviders??[])if((typeof x=="string"?x:x.name)==="webnn"){if(i.shouldTransferToMLTensor=!1,typeof x!="string"){let I=x,C=I?.context,E=I?.gpuDevice,O=I?.deviceType,N=I?.powerPreference;C?i.currentContext=C:E?i.currentContext=await i.webnnCreateMLContext(E):i.currentContext=await i.webnnCreateMLContext({deviceType:O,powerPreference:N})}else i.currentContext=await i.webnnCreateMLContext();break}n=await i._OrtCreateSession(r,a,s),i.webgpuOnCreateSession?.(n),n===0&&he("Can't create a session."),i.jsepOnCreateSession?.(),i.currentContext&&(i.webnnRegisterMLContext(n,i.currentContext),i.currentContext=void 0,i.shouldTransferToMLTensor=!0);let[f,h]=Gd(n),g=!!t?.enableGraphCapture,y=[],b=[],k=[],$=[],w=[];for(let x=0;x<f;x++){let[I,C,E]=Zi(n,x);I===0&&he("Can't get an input name."),d.push(I);let O=i.UTF8ToString(I);y.push(O),k.push(C===0?{name:O,isTensor:!1}:{name:O,isTensor:!0,type:lt(C),shape:E})}for(let x=0;x<h;x++){let[I,C,E]=Zi(n,x+f);I===0&&he("Can't get an output name."),c.push(I);let O=i.UTF8ToString(I);b.push(O),$.push(C===0?{name:O,isTensor:!1}:{name:O,isTensor:!0,type:lt(C),shape:E});{if(g&&t?.preferredOutputLocation===void 0){w.push("gpu-buffer");continue}let N=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[O]??"cpu",U=i.webnnIsGraphOutput;if(N==="cpu"&&U&&U(n,O)){w.push("ml-tensor-cpu-output");continue}if(N!=="cpu"&&N!=="cpu-pinned"&&N!=="gpu-buffer"&&N!=="ml-tensor")throw new Error(`Not supported preferred output location: ${N}.`);if(g&&N!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${N}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);w.push(N)}}let S=null;return w.some(x=>x==="gpu-buffer"||x==="ml-tensor"||x==="ml-tensor-cpu-output")&&(u=i._OrtCreateBinding(n),u===0&&he("Can't create IO binding."),S={handle:u,outputPreferredLocations:w,outputPreferredLocationsEncoded:w.map(x=>x==="ml-tensor-cpu-output"?"ml-tensor":x).map(x=>rn(x))}),_t.set(n,[n,d,c,S,g,!1]),[n,y,b,k,$]}catch(f){throw d.forEach(h=>i._OrtFree(h)),c.forEach(h=>i._OrtFree(h)),u!==0&&i._OrtReleaseBinding(u)!==0&&he("Can't release IO binding."),n!==0&&i._OrtReleaseSession(n)!==0&&he("Can't release session."),f}finally{i._free(r),s!==0&&i._OrtReleaseSessionOptions(s)!==0&&he("Can't release session options."),l.forEach(f=>i._free(f)),i.unmountExternalData?.()}},Fn=e=>{let t=ye(),r=_t.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,i,n,s,u]=r;s&&(u&&t._OrtClearBoundOutputs(s.handle)!==0&&he("Can't clear bound outputs."),t._OrtReleaseBinding(s.handle)!==0&&he("Can't release IO binding.")),t.jsepOnReleaseSession?.(e),t.webnnOnReleaseSession?.(e),t.webgpuOnReleaseSession?.(e),i.forEach(l=>t._OrtFree(l)),n.forEach(l=>t._OrtFree(l)),t._OrtReleaseSession(a)!==0&&he("Can't release session."),_t.delete(e)},Xi=async(e,t,r,a,i,n,s=!1)=>{if(!e){t.push(0);return}let u=ye(),l=u.PTR_SIZE,d=e[0],c=e[1],f=e[3],h=f,g,y;if(d==="string"&&(f==="gpu-buffer"||f==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(s&&f!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${n} when enableGraphCapture is true.`);if(f==="gpu-buffer"){let $=e[2].gpuBuffer;y=Ct(Et(d),c);{let w=u.jsepRegisterBuffer;if(!w)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');g=w(a,n,$,y)}}else if(f==="ml-tensor"){let $=e[2].mlTensor;y=Ct(Et(d),c);let w=u.webnnRegisterMLTensor;if(!w)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');g=w(a,$,Et(d),c)}else{let $=e[2];if(Array.isArray($)){y=l*$.length,g=u._malloc(y),r.push(g);for(let w=0;w<$.length;w++){if(typeof $[w]!="string")throw new TypeError(`tensor data at index ${w} is not a string`);u.setValue(g+w*l,Qe($[w],r),"*")}}else{let w=u.webnnIsGraphInput,S=u.webnnIsGraphOutput;if(d!=="string"&&w&&S){let x=u.UTF8ToString(i);if(w(a,x)||S(a,x)){let I=Et(d);y=Ct(I,c),h="ml-tensor";let C=u.webnnCreateTemporaryTensor,E=u.webnnUploadTensor;if(!C||!E)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let O=await C(a,I,c);E(O,new Uint8Array($.buffer,$.byteOffset,$.byteLength)),g=O}else y=$.byteLength,g=u._malloc(y),r.push(g),u.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,y),g)}else y=$.byteLength,g=u._malloc(y),r.push(g),u.HEAPU8.set(new Uint8Array($.buffer,$.byteOffset,y),g)}}let b=u.stackSave(),k=u.stackAlloc(4*c.length);try{c.forEach((w,S)=>u.setValue(k+S*l,w,l===4?"i32":"i64"));let $=u._OrtCreateTensor(Et(d),g,y,k,c.length,rn(h));$===0&&he(`Can't create tensor for input/output. session=${a}, index=${n}.`),t.push($)}finally{u.stackRestore(b)}},jn=async(e,t,r,a,i,n)=>{let s=ye(),u=s.PTR_SIZE,l=_t.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],c=l[1],f=l[2],h=l[3],g=l[4],y=l[5],b=t.length,k=a.length,$=0,w=[],S=[],x=[],I=[],C=s.stackSave(),E=s.stackAlloc(b*u),O=s.stackAlloc(b*u),N=s.stackAlloc(k*u),U=s.stackAlloc(k*u);try{[$,w]=xp(n);for(let W=0;W<b;W++)await Xi(r[W],S,I,e,c[t[W]],t[W],g);for(let W=0;W<k;W++)await Xi(i[W],x,I,e,f[a[W]],b+a[W],g);for(let W=0;W<b;W++)s.setValue(E+W*u,S[W],"*"),s.setValue(O+W*u,c[t[W]],"*");for(let W=0;W<k;W++)s.setValue(N+W*u,x[W],"*"),s.setValue(U+W*u,f[a[W]],"*");if(h&&!y){let{handle:W,outputPreferredLocations:re,outputPreferredLocationsEncoded:Q}=h;if(c.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${c.length}).`);for(let V=0;V<b;V++){let oe=t[V];await s._OrtBindInput(W,c[oe],S[V])!==0&&he(`Can't bind input[${V}] for session=${e}.`)}for(let V=0;V<k;V++){let oe=a[V];i[V]?.[3]?s._OrtBindOutput(W,f[oe],x[V],0)!==0&&he(`Can't bind pre-allocated output[${V}] for session=${e}.`):s._OrtBindOutput(W,f[oe],0,Q[oe])!==0&&he(`Can't bind output[${V}] to ${re[V]} for session=${e}.`)}_t.set(e,[d,c,f,h,g,!0])}s.jsepOnRunStart?.(d),s.webnnOnRunStart?.(d);let G;h?G=await s._OrtRunWithBinding(d,h.handle,k,N,$):G=await s._OrtRun(d,O,E,b,U,k,N,$),G!==0&&he("failed to call OrtRun().");let H=[],J=[];for(let W=0;W<k;W++){let re=Number(s.getValue(N+W*u,"*"));if(re===x[W]){H.push(i[W]);continue}let Q=s.stackSave(),V=s.stackAlloc(4*u),oe=!1,K,ue=0;try{s._OrtGetTensorData(re,V,V+u,V+2*u,V+3*u)!==0&&he(`Can't access output tensor data on index ${W}.`);let M=u===4?"i32":"i64",L=Number(s.getValue(V,M));ue=s.getValue(V+u,"*");let te=s.getValue(V+u*2,"*"),A=Number(s.getValue(V+u*3,M)),ae=[];for(let ke=0;ke<A;ke++)ae.push(Number(s.getValue(te+ke*u,M)));s._OrtFree(te)!==0&&he("Can't free memory for tensor dims.");let Be=ae.reduce((ke,_e)=>ke*_e,1);K=lt(L);let Le=h?.outputPreferredLocations[a[W]];if(K==="string"){if(Le==="gpu-buffer"||Le==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let ke=[];for(let _e=0;_e<Be;_e++){let ve=s.getValue(ue+_e*u,"*"),Br=s.getValue(ue+(_e+1)*u,"*"),Jt=_e===Be-1?void 0:Br-ve;ke.push(s.UTF8ToString(ve,Jt))}H.push([K,ae,ke,"cpu"])}else if(Le==="gpu-buffer"&&Be>0){let ke=s.jsepGetBuffer;if(!ke)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let _e=ke(ue),ve=Ct(L,Be);if(ve===void 0||!En(K))throw new Error(`Unsupported data type: ${K}`);oe=!0,H.push([K,ae,{gpuBuffer:_e,download:s.jsepCreateDownloader(_e,ve,K),dispose:()=>{s._OrtReleaseTensor(re)!==0&&he("Can't release tensor.")}},"gpu-buffer"])}else if(Le==="ml-tensor"&&Be>0){let ke=s.webnnEnsureTensor,_e=s.webnnIsGraphInputOutputTypeSupported;if(!ke||!_e)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Ct(L,Be)===void 0||!Cn(K))throw new Error(`Unsupported data type: ${K}`);if(!_e(e,K,!1))throw new Error(`preferredLocation "ml-tensor" for ${K} output is not supported by current WebNN Context.`);let ve=await ke(e,ue,L,ae,!1);oe=!0,H.push([K,ae,{mlTensor:ve,download:s.webnnCreateMLTensorDownloader(ue,K),dispose:()=>{s.webnnReleaseTensorId(ue),s._OrtReleaseTensor(re)}},"ml-tensor"])}else if(Le==="ml-tensor-cpu-output"&&Be>0){let ke=s.webnnCreateMLTensorDownloader(ue,K)(),_e=H.length;oe=!0,J.push((async()=>{let ve=[_e,await ke];return s.webnnReleaseTensorId(ue),s._OrtReleaseTensor(re),ve})()),H.push([K,ae,[],"cpu"])}else{let ke=Ta(K),_e=new ke(Be);new Uint8Array(_e.buffer,_e.byteOffset,_e.byteLength).set(s.HEAPU8.subarray(ue,ue+_e.byteLength)),H.push([K,ae,_e,"cpu"])}}finally{s.stackRestore(Q),K==="string"&&ue&&s._free(ue),oe||s._OrtReleaseTensor(re)}}h&&!g&&(s._OrtClearBoundOutputs(h.handle)!==0&&he("Can't clear bound outputs."),_t.set(e,[d,c,f,h,g,!1]));for(let[W,re]of await Promise.all(J))H[W][2]=re;return H}finally{s.webnnOnRunEnd?.(d),s.stackRestore(C),S.forEach(G=>s._OrtReleaseTensor(G)),x.forEach(G=>s._OrtReleaseTensor(G)),I.forEach(G=>s._free(G)),$!==0&&s._OrtReleaseRunOptions($),w.forEach(G=>s._free(G))}},Kn=e=>{let t=ye(),r=_t.get(e);if(!r)throw new Error("invalid session id");let a=r[0],i=t._OrtEndProfiling(a);i===0&&he("Can't get an profile file name."),t._OrtFree(i)},Zn=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),bt,Ve,Ht,hr,mr,ra,Qi,aa,St,It,Hd,kh,Sh,Ih,Th,Eh,Ch,zh,Oh=P(()=>{Je(),xh(),Lt(),Sn(),bt=()=>!!ge.wasm.proxy&&typeof document<"u",Ht=!1,hr=!1,mr=!1,aa=new Map,St=(e,t)=>{let r=aa.get(e);r?r.push(t):aa.set(e,[t])},It=()=>{if(Ht||!hr||mr||!Ve)throw new Error("worker not ready")},Hd=e=>{switch(e.data.type){case"init-wasm":Ht=!1,e.data.err?(mr=!0,Qi[1](e.data.err)):(hr=!0,Qi[0]()),ra&&(URL.revokeObjectURL(ra),ra=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=aa.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}}},kh=async()=>{if(!hr){if(Ht)throw new Error("multiple calls to 'initWasm()' detected.");if(mr)throw new Error("previous call to 'initWasm()' failed.");if(Ht=!0,bt())return new Promise((e,t)=>{Ve?.terminate(),$p().then(([r,a])=>{try{Ve=a,Ve.onerror=n=>t(n),Ve.onmessage=Hd,Qi=[e,t];let i={type:"init-wasm",in:ge};!i.in.wasm.wasmPaths&&(r||tn)&&(i.in.wasm.wasmPaths={wasm:new URL(""+new URL("ort-wasm-simd-threaded.jsep-CLPRrI3A.wasm",import.meta.url).href,import.meta.url).href}),Ve.postMessage(i),ra=r}catch(i){t(i)}},t)});try{await In(ge.wasm),await Vn(ge),hr=!0}catch(e){throw mr=!0,e}finally{Ht=!1}}},Sh=async e=>{if(bt())return It(),new Promise((t,r)=>{St("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:ge}};Ve.postMessage(a)});await Gn(ge,e)},Ih=async e=>bt()?(It(),new Promise((t,r)=>{St("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};Ve.postMessage(a,[e.buffer])})):ba(e),Th=async(e,t)=>{if(bt()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return It(),new Promise((r,a)=>{St("create",[r,a]);let i={type:"create",in:{model:e,options:{...t}}},n=[];e instanceof Uint8Array&&n.push(e.buffer),Ve.postMessage(i,n)})}else return Hn(e,t)},Eh=async e=>{if(bt())return It(),new Promise((t,r)=>{St("release",[t,r]);let a={type:"release",in:e};Ve.postMessage(a)});Fn(e)},Ch=async(e,t,r,a,i,n)=>{if(bt()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(i.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return It(),new Promise((s,u)=>{St("run",[s,u]);let l=r,d={type:"run",in:{sessionId:e,inputIndices:t,inputs:l,outputIndices:a,options:n}};Ve.postMessage(d,Zn(l))})}else return jn(e,t,r,a,i,n)},zh=async e=>{if(bt())return It(),new Promise((t,r)=>{St("end-profiling",[t,r]);let a={type:"end-profiling",in:e};Ve.postMessage(a)});Kn(e)}}),Yi,Fd,Ah,Gy=P(()=>{Je(),Oh(),ee(),kn(),Sp(),Yi=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Fd=e=>{switch(e[3]){case"cpu":return new He(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!En(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:i}=e[2];return He.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:i})}case"ml-tensor":{let t=e[0];if(!Cn(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:i}=e[2];return He.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:i})}default:throw new Error(`invalid data location: ${e[3]}`)}},Ah=class{async fetchModelAndCopyToWasmMemory(e){return Ih(await zn(e))}async loadModel(e,t){nt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Th(r,t),Ye()}async dispose(){return Eh(this.sessionId)}async run(e,t,r){nt();let a=[],i=[];Object.entries(e).forEach(f=>{let h=f[0],g=f[1],y=this.inputNames.indexOf(h);if(y===-1)throw new Error(`invalid input '${h}'`);a.push(g),i.push(y)});let n=[],s=[];Object.entries(t).forEach(f=>{let h=f[0],g=f[1],y=this.outputNames.indexOf(h);if(y===-1)throw new Error(`invalid output '${h}'`);n.push(g),s.push(y)});let u=a.map((f,h)=>Yi(f,()=>`input "${this.inputNames[i[h]]}"`)),l=n.map((f,h)=>f?Yi(f,()=>`output "${this.outputNames[s[h]]}"`):null),d=await Ch(this.sessionId,i,u,s,l,r),c={};for(let f=0;f<d.length;f++)c[this.outputNames[s[f]]]=n[f]??Fd(d[f]);return Ye(),c}startProfiling(){}endProfiling(){zh(this.sessionId)}}}),Bh={};Yt(Bh,{OnnxruntimeWebAssemblyBackend:()=>yn,initializeFlags:()=>gn,wasmBackend:()=>Rh});var gn,yn,Rh,Hy=P(()=>{Je(),Oh(),Gy(),gn=()=>{(typeof ge.wasm.initTimeout!="number"||ge.wasm.initTimeout<0)&&(ge.wasm.initTimeout=0);let e=ge.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),ge.wasm.simd=!1),typeof ge.wasm.proxy!="boolean"&&(ge.wasm.proxy=!1),typeof ge.wasm.trace!="boolean"&&(ge.wasm.trace=!1),typeof ge.wasm.numThreads!="number"||!Number.isInteger(ge.wasm.numThreads)||ge.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)ge.wasm.numThreads=1;else{let t=typeof navigator>"u"?zg("node:os").cpus().length:navigator.hardwareConcurrency;ge.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},yn=class{async init(e){gn(),await kh(),await Sh(e)}async createInferenceSessionHandler(e,t){let r=new Ah;return await r.loadModel(e,t),r}},Rh=new yn});Je();Je();Je();var Fy="1.22.0";{let e=(Hy(),Sr(Bh)).wasmBackend;Ft("webgpu",e,5),Ft("webnn",e,5),Ft("cpu",e,10),Ft("wasm",e,10)}Object.defineProperty(ge.versions,"web",{value:Fy,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */let Ee=192,Ne=192;function jy(e,t){Ee=e,Ne=t||e,Tr.width=Ee,Tr.height=Ne}function wa(){return{w:Ee,h:Ne}}let zt=null,_n={sx:0,sy:0,sw:192,sh:192,srcW:192,srcH:192,inW:192},Mh="crop";function Ky(e){Mh=e}async function Nh(){if(!zt)return null;const e=new He("float32",new Float32Array(3*Ne*Ee).fill(.45),[1,3,Ne,Ee]),r=(await zt.run({[zt.inputNames[0]]:e}))[zt.outputNames[0]],a=r.dims[1],i=r.dims[2],n=zt.outputNames.length>1;let s;if(n)s="segmentation";else{const d=a-4-51;s=d>=1&&d<=5?"pose":"detection"}let u=!0;if(s==="detection"){let d=0;const c=Math.min(i,200);for(let f=0;f<c;f++)d=Math.max(d,r.data[f]);u=d<1.5}const l=s==="detection"?a-4:null;return{type:s,normalizedCoords:u,numClasses:l}}function Dh(){return _n}let Ph={name:"wasm",threads:1};function Zy(){return Ph}async function Uh(e){ge.wasm.wasmPaths=new URL("./",document.baseURI).href,ge.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;const t=e||"models/calcadas.onnx",r=new Uint8Array(await(await fetch(t)).arrayBuffer()),a=[];navigator.gpu&&a.push("webgpu"),a.push("wasm");let i;for(const n of a)try{return zt=await xn.create(r,{executionProviders:[n],graphOptimizationLevel:"all"}),Ph={name:n,threads:n==="wasm"?ge.wasm.numThreads:0},zt}catch(s){console.warn("Falha ao criar sessão com",n,s),i=s}throw i}const Tr=document.createElement("canvas");Tr.width=Ee;Tr.height=Ne;const gr=Tr.getContext("2d",{willReadFrequently:!0});function Xy(e){const t=e.videoWidth||e.naturalWidth||e.width||Ee,r=e.videoHeight||e.naturalHeight||e.height||Ne;if(Mh==="letterbox"){const s=Math.min(Ee/t,Ne/r),u=Math.round(t*s),l=Math.round(r*s),d=Math.floor((Ee-u)/2),c=Math.floor((Ne-l)/2);_n={srcW:t,srcH:r,scale:s,padX:d,padY:c,inW:Ee},gr.fillStyle="#000",gr.fillRect(0,0,Ee,Ne),gr.drawImage(e,d,c,u,l)}else{const s=Math.min(t,r),u=Math.round((t-s)/2),l=Math.round((r-s)/2);_n={sx:u,sy:l,sw:s,sh:s,srcW:t,srcH:r,inW:Ee},gr.drawImage(e,u,l,s,s,0,0,Ee,Ne)}const a=gr.getImageData(0,0,Ee,Ne).data,i=Ee*Ne,n=new Float32Array(3*i);for(let s=0;s<i;s++){const u=s*4;n[s]=a[u]/255,n[s+i]=a[u+1]/255,n[s+i*2]=a[u+2]/255}return new He("float32",n,[1,3,Ne,Ee])}let Wh=.35,Lh=.45;function Qy(){return Wh}function Yy(){return Lh}function qh(e){Wh=e}function Vh(e){Lh=e}function Xn(e,t){const r=[...e].sort((n,s)=>s.conf-n.conf),a=[],i=new Set;for(let n=0;n<r.length;n++)if(!i.has(n)){a.push(r[n]);for(let s=n+1;s<r.length;s++)i.has(s)||Jy(r[n],r[s])<t||i.add(s)}return a}function Jy(e,t){const r=Math.max(e.x1,t.x1),a=Math.max(e.y1,t.y1),i=Math.min(e.x2,t.x2),n=Math.min(e.y2,t.y2),s=Math.max(0,i-r)*Math.max(0,n-a),u=(e.x2-e.x1)*(e.y2-e.y1),l=(t.x2-t.x1)*(t.y2-t.y1);return s/Math.max(u+l-s,1e-4)}function e0(e,t,r,a,i=Ee){const n=e.data,s=e.dims[1]-4,u=[];for(let l=0;l<t;l++){const d=n[0*t+l]*i,c=n[1*t+l]*i,f=n[2*t+l]*i,h=n[3*t+l]*i;let g=0,y=0;for(let k=0;k<s;k++){const $=(4+k)*t+l;n[$]>g&&(g=n[$],y=k)}const b=Math.max(0,g);b<r||u.push({x1:d-f/2,y1:c-h/2,x2:d+f/2,y2:c+h/2,classId:y,conf:b,type:"bbox"})}return Xn(u,a)}function t0(e,t,r,a){const i=e.data,n=17,s=e.dims[1]-4-n*3,u=[];for(let l=0;l<t;l++){const d=i[0*t+l],c=i[1*t+l],f=i[2*t+l],h=i[3*t+l];let g=0,y=0;for(let $=0;$<s;$++){const w=(4+$)*t+l;i[w]>g&&(g=i[w],y=$)}const b=Math.max(0,g);if(b<r)continue;const k=[];for(let $=0;$<n;$++){const w=(4+s+$*3)*t+l,S=(4+s+$*3+1)*t+l,x=(4+s+$*3+2)*t+l;k.push({x:i[w],y:i[S],conf:i[x]})}u.push({x1:d-f/2,y1:c-h/2,x2:d+f/2,y2:c+h/2,classId:y,conf:b,kpts:k,type:"keypoints"})}return Xn(u,a)}function r0(e,t,r,a,i){const n=e.data,s=32,u=48,l=48,d=e.dims[1]-4-s,c=[];for(let f=0;f<r;f++){const h=n[0*r+f],g=n[1*r+f],y=n[2*r+f],b=n[3*r+f];let k=0,$=0;for(let U=0;U<d;U++){const G=(4+U)*r+f;n[G]>k&&(k=n[G],$=U)}const w=Math.max(0,k);if(w<a)continue;const S=new Float32Array(s);for(let U=0;U<s;U++)S[U]=n[(4+d+U)*r+f];const x=u/Ee,I=Math.max(0,Math.floor((h-y/2)*x)),C=Math.max(0,Math.floor((g-b/2)*x)),E=Math.min(l-1,Math.ceil((h+y/2)*x)),O=Math.min(u-1,Math.ceil((g+b/2)*x)),N=new Float32Array(u*l);for(let U=0;U<u;U++)for(let G=0;G<l;G++){if(U<C||U>O||G<I||G>E)continue;let H=0;for(let J=0;J<s;J++)H+=S[J]*t[J*u*l+U*l+G];N[U*l+G]=1/(1+Math.exp(-H))}c.push({x1:h-y/2,y1:g-b/2,x2:h+y/2,y2:g+b/2,classId:$,conf:w,mask:N,type:"mask"})}return Xn(c,i)}const Ji=(()=>{try{return localStorage.getItem("calcadas-lang")}catch{return null}})(),a0=(navigator.languages?.[0]||navigator.language||"pt").toLowerCase(),Ot=Ji==="pt"||Ji==="en"?Ji:a0.startsWith("pt")?"pt":"en";function xe(e){return Ot==="en"&&jd[e]!==void 0?jd[e]:e}function i0(e){try{localStorage.setItem("calcadas-lang",e)}catch{}location.reload()}function n0(){document.documentElement.lang=Ot==="en"?"en":"pt-BR";const e=document.getElementById("btn-idioma");e.textContent=Ot==="en"?"PT":"EN",e.setAttribute("aria-label",Ot==="en"?"Ver em português":"View in English"),Ot==="en"&&(document.title="Sidewalk Audit · YOLOv8n in the browser",document.querySelectorAll("[data-t]").forEach(t=>{t.textContent=xe(t.dataset.t)}),document.querySelectorAll("[data-t-alt]").forEach(t=>{t.alt=xe(t.dataset.tAlt)}),document.querySelectorAll(".fato dd, td").forEach(t=>{t.textContent=t.textContent.replace(/(\d),(\d)/g,"$1.$2")}))}document.querySelectorAll("[data-t-alt]").forEach(e=>{Ot!=="en"&&(e.alt=e.dataset.tAlt)});const jd={"Auditoria de Calçadas":"Sidewalk Audit","Auditoria de calçadas pela câmera do celular":"Sidewalk audits with your phone camera","Um YOLOv8n treinado com fotos reais do Brás, em São Paulo, aponta problemas na calçada em tempo real. Tudo roda no navegador: nenhuma imagem sai do aparelho.":"A YOLOv8n model trained on real photos from São Paulo flags sidewalk problems in real time. Everything runs in the browser: no image leaves your device.",Buraco:"Pothole",Lixo:"Trash","Piso tátil":"Tactile paving",Poste:"Pole",classe:"class","Carregando modelo":"Loading model",Carregando:"Loading","Modelo pronto":"Model ready","Câmera ao vivo":"Camera live","Erro ao carregar":"Failed to load","Aponte para uma calçada":"Point at a sidewalk","Abra a câmera traseira ou envie uma foto. O modelo marca o que encontrar.":"Open the rear camera or upload a photo. The model marks what it finds.","Tente outro modelo ou recarregue a página.":"Try another model or reload the page.","Tentar de novo":"Try again","Neste quadro":"In this frame","Nada encontrado ainda.":"Nothing found yet.","Abrir câmera":"Open camera","Parar câmera":"Stop camera","Enviar foto":"Upload photo",Ajustes:"Settings","Confiança mínima":"Minimum confidence","Sobreposição (IoU)":"Overlap (IoU)","Mostrar caixas":"Show boxes",Modelo:"Model","Calçadas (YOLOv8n treinado)":"Sidewalks (trained YOLOv8n)","COCO (yolov8n original, 80 classes)":"COCO (original yolov8n, 80 classes)","Modelo carregado do aparelho":"Model loaded from device","Carregar .onnx":"Load .onnx",Reprocessar:"Run again","Não foi possível carregar o modelo":"Could not load the model","Nenhum modelo carregado. Escolha um modelo na lista.":"No model loaded. Pick a model from the list.","Não foi possível abrir a câmera. Ela exige HTTPS e a sua permissão: abra o app pelo link https e permita o acesso.":"Couldn't open the camera. It needs HTTPS and your permission: open the app from its https link and allow access.","Não foi possível carregar o modelo. Use um ONNX YOLOv8 exportado pela Ultralytics.":"Could not load the model. Use a YOLOv8 ONNX exported with Ultralytics.","Da coleta ao celular":"From field photos to the phone","As fotos vêm da Auditoria Cidadã de Calçadas do Brás. Cada imagem foi pré-anotada com Grounding DINO e revisada à mão antes de entrar no treino. O modelo foi exportado para ONNX e roda com WebGPU ou WebAssembly.":"The photos come from a citizen sidewalk audit in São Paulo's Brás district. Each image was pre-labeled with Grounding DINO and reviewed by hand before training. The model was exported to ONNX and runs on WebGPU or WebAssembly.","fotos rotuladas e revisadas":"labeled and reviewed photos","mAP50 nos postes (teste)":"mAP50 on poles (test set)","minutos de treino":"minutes of training","pixels de entrada":"input pixels","Grade com 16 fotos de calçadas de validação e as caixas que o modelo previu":"Grid of 16 validation sidewalk photos with the boxes the model predicted","Predições do modelo em fotos de validação, que não foram usadas no treino.":"Model predictions on validation photos, which were not used for training.","Por que YOLOv8n com 448 px":"Why YOLOv8n at 448 px","Quatro configurações treinadas com os mesmos dados. A escolhida teve o melhor mAP50 na validação e o treino mais curto entre as que empataram no mAP50-95.":"Four configurations trained on the same data. The chosen one had the best validation mAP50 and the shortest training among those tied on mAP50-95.",Entrada:"Input",Precisão:"Precision",Revocação:"Recall",Treino:"Training","Com 116 fotos de treino, o modelo é uma prova de conceito: vai melhor nos postes e ainda erra buracos, que quase não aparecem no dataset.":"With 116 training photos, the model is a proof of concept: it does best on poles and still misses potholes, which barely appear in the dataset.","Projeto de Visão Computacional · FIAP 2026":"Computer Vision project · FIAP 2026","App baseado no yoloinferApp, de Marcelo Rovai":"App based on Marcelo Rovai's yoloinferApp"};n0();const De=document.getElementById("video"),it=document.getElementById("static-img"),Oe=document.getElementById("overlay"),de=Oe.getContext("2d"),ua=document.getElementById("placeholder"),Er=document.getElementById("loader"),Gh=document.getElementById("loader-msg"),Pt=document.getElementById("error-screen"),$a=document.getElementById("error-msg"),Qt=document.getElementById("fps-badge"),va=document.getElementById("model-badge"),Cr=document.getElementById("btn-camera"),s0=document.getElementById("btn-upload"),Hh=document.getElementById("btn-model"),Ea=document.getElementById("btn-capture"),Kd=document.getElementById("file-input"),Qn=document.getElementById("model-input"),xr=document.getElementById("model-select"),xa=document.getElementById("conf-slider"),o0=document.getElementById("conf-val"),ka=document.getElementById("iou-slider"),u0=document.getElementById("iou-val"),l0=document.getElementById("bbox-toggle-row"),bn=document.getElementById("bbox-toggle"),Bt=document.getElementById("viewport"),d0=document.getElementById("estado"),p0=document.getElementById("estado-texto");let ze=null,Ut=!1,la=!1,Kt=null,da=0,ia=0,pa=0,kr="detection";function c0(){const e=Dh();e.srcW,e.srcH,Oe.width,Oe.height}function Rt(e,t){const r=Dh(),a=r.srcW,i=r.srcH,n=Oe.width,s=Oe.height,u=a/i,l=n/s;let d,c,f,h;u>l?(d=n,c=n/u):(c=s,d=s*u),f=(n-d)/2,h=(s-c)/2;let g,y;return r.scale!==void 0?(g=(e-r.padX)/r.scale,y=(t-r.padY)/r.scale):(g=r.sx+e*(r.sw/r.inW),y=r.sy+t*(r.sh/r.inW)),{x:f+g*(d/a),y:h+y*(c/i)}}const f0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="12.5" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',h0='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';function Yn(e){Cr.innerHTML=(e?h0:f0)+"<span>"+xe(e?"Parar câmera":"Abrir câmera")+"</span>"}function Wt(e,t){d0.className="estado "+e,p0.textContent=t}document.getElementById("btn-idioma").addEventListener("click",()=>i0(Ot==="en"?"pt":"en"));document.getElementById("btn-recarregar").addEventListener("click",()=>location.reload());const m0=document.querySelector(".topo");addEventListener("scroll",()=>m0.classList.toggle("rolou",scrollY>8),{passive:!0});document.addEventListener("pointermove",e=>{const t=e.target.closest?.(".spot");if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty("--mx",e.clientX-r.left+"px"),t.style.setProperty("--my",e.clientY-r.top+"px")},{passive:!0});qh(.3);Vh(.45);Xh();Qh();const zr=["#e5484d","#f76b15","#d69e0b","#0090ff","#8e4ec6","#12a594","#e93d82","#5b5bd6"],Fh={buraco:xe("Buraco"),lixo:xe("Lixo"),piso_tatil:xe("Piso tátil"),poste:xe("Poste")},Sa=["buraco","lixo","piso_tatil","poste"],g0=["person"],jh=["person","bicycle","car","motorcycle","airplane","bus","train","truck","boat","traffic light","fire hydrant","stop sign","parking meter","bench","bird","cat","dog","horse","sheep","cow","elephant","bear","zebra","giraffe","backpack","umbrella","handbag","tie","suitcase","frisbee","skis","snowboard","sports ball","kite","baseball bat","baseball glove","skateboard","surfboard","tennis racket","bottle","wine glass","cup","fork","knife","spoon","bowl","banana","apple","sandwich","orange","broccoli","carrot","hot dog","pizza","donut","cake","chair","couch","potted plant","bed","dining table","toilet","tv","laptop","mouse","remote","keyboard","cell phone","microwave","oven","toaster","sink","refrigerator","book","clock","vase","scissors","teddy bear","hair drier","toothbrush"],Ia={calcadas:{path:"models/calcadas.onnx",meta:"models/calcadas.json"},coco:{path:"models/yolov8n.onnx",imgsz:192,names:null}};let Or="detection";const na=document.getElementById("stats");let Jn=!0,Kh=!0,At=Sa;function y0(e){return[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]}function Zh(e){if(Or==="pose")return g0[e]??"c"+e;if(Or==="segmentation")return jh[e]??"c"+e;const t=At[e]??"c"+e;return Fh[t]??t}document.getElementById("legenda-classes").innerHTML=Sa.map((e,t)=>`<li style="--cor:${zr[t]}"><i></i>${Fh[e]}</li>`).join("");const _0=[[0,1],[0,2],[1,3],[2,4],[5,6],[5,7],[6,8],[7,9],[8,10],[5,11],[6,12],[11,12],[11,13],[12,14],[13,15],[14,16]];function Xh(){qh(parseFloat(xa.value)/100),o0.textContent=(parseFloat(xa.value)/100).toFixed(2)}function Qh(){Vh(parseFloat(ka.value)/100),u0.textContent=(parseFloat(ka.value)/100).toFixed(2)}xa.addEventListener("input",Xh);ka.addEventListener("input",Qh);xa.addEventListener("change",()=>{it.hidden||Ar()});ka.addEventListener("change",()=>{it.hidden||Ar()});function Ca(){const e=Oe.getBoundingClientRect();Oe.width=Math.max(1,Math.round(e.width)),Oe.height=Math.max(1,Math.round(e.height)),c0()}function b0(e){let t;Ia[kr]?t=Ia[kr].path.split("/").pop():t=kr+".onnx";const{w:r,h:a}=wa(),i=Zy(),n=i.name==="webgpu"?"WebGPU":"WebAssembly"+(i.threads>1?" ×"+i.threads:"");va.textContent=t+"  ·  "+r+"×"+a+"  ·  "+n,va.hidden=!1}async function w0(){const e=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}},audio:!1});De.srcObject=e,await new Promise(t=>{De.onloadedmetadata=t}),await De.play(),De.videoWidth&&De.videoHeight&&(Bt.style.aspectRatio=`${De.videoWidth} / ${De.videoHeight}`),Bt.classList.add("camera-live")}function za(){Ut=!1,la=!1,Kt&&(cancelAnimationFrame(Kt),Kt=null),De.srcObject&&(De.srcObject.getTracks().forEach(e=>e.stop()),De.srcObject=null),De.hidden=!0,Qt.hidden=!0,Yn(!1),Cr.classList.remove("running"),ze&&Wt("pronto",xe("Modelo pronto")),Ea.classList.remove("active"),de.clearRect(0,0,Oe.width,Oe.height),Bt.style.aspectRatio="",Bt.classList.remove("camera-live")}async function wn(){if(!Ut)return;if(la){Kt=requestAnimationFrame(wn);return}la=!0;const e=performance.now();try{const t=await im(De);Yh(t);const r=performance.now()-e;if(ia=ia?ia*.85+r*.15:r,pa>0){const a=e-pa;da=da*.85+1e3/a*.15,Qt.textContent=Math.round(da)+" FPS · "+Math.round(ia)+" ms"}pa=e}catch(t){console.error(t)}la=!1,Ut&&(Kt=requestAnimationFrame(wn))}const Zd=matchMedia("(prefers-reduced-motion: reduce)").matches;let yr=null;async function Ar(){if(!(!it.complete||it.naturalWidth===0)){de.clearRect(0,0,Oe.width,Oe.height),Bt.classList.add("analisando");try{const[e]=await Promise.all([im(it),new Promise(t=>setTimeout(t,Zd?0:650))]);Bt.classList.remove("analisando"),Yh(e,!Zd)}catch(e){Bt.classList.remove("analisando"),console.error(e)}}}function Yh(e,t=!1){yr&&(cancelAnimationFrame(yr),yr=null),Jh(e);const r=s=>{de.clearRect(0,0,Oe.width,Oe.height),e&&e.forEach((u,l)=>{const d=zr[u.classId%zr.length],c=Math.min(1,Math.max(0,s*(1+e.length*.25)-l*.25));if(c<=0)return;(u.type==="bbox"||Jn&&(u.type==="keypoints"||u.type==="mask"))&&$0(u,d,1-Math.pow(1-c,3)),u.type==="keypoints"&&v0(u,d),u.type==="mask"&&x0(u,d)})};if(!t||!e||e.length===0){r(1);return}const a=performance.now(),i=500+e.length*90,n=s=>{const u=Math.min(1,(s-a)/i);r(u),yr=u<1?requestAnimationFrame(n):null};yr=requestAnimationFrame(n)}function Xd(e,t,r,a,i){const n=Math.max(0,Math.min(i,r/2,a/2));de.beginPath(),de.roundRect?de.roundRect(e,t,r,a,n):de.rect(e,t,r,a)}function $0(e,t,r=1){const a=Rt(e.x1,e.y1),i=Rt(e.x2,e.y2),n=(a.x+i.x)/2,s=(a.y+i.y)/2,u=.85+.15*r,l=(i.x-a.x)*u,d=(i.y-a.y)*u,c=n-l/2,f=s-d/2;de.save(),de.globalAlpha=r,de.setLineDash([]),Xd(c,f,l,d,6),de.fillStyle=t+"1f",de.fill(),de.strokeStyle=t,de.lineWidth=2,de.stroke();const h=Zh(e.classId)+"  "+(e.conf*100).toFixed(0)+"%";de.font="600 12px Geist, system-ui, sans-serif";const g=de.measureText(h).width+14,y=20,b=Math.min(Math.max(0,c),Oe.width-g),k=f-y-4>=0?f-y-4:f+4;Xd(b,k,g,y,5),de.fillStyle=t,de.fill(),de.fillStyle="#fff",de.textBaseline="middle",de.fillText(h,b+7,k+y/2+.5),de.restore()}function v0(e,t){de.strokeStyle=t,de.lineWidth=1.5,de.setLineDash([]),_0.forEach(([r,a])=>{const i=e.kpts[r],n=e.kpts[a];if(i.conf>.2&&n.conf>.2){const s=Rt(i.x,i.y),u=Rt(n.x,n.y);de.beginPath(),de.moveTo(s.x,s.y),de.lineTo(u.x,u.y),de.stroke()}}),de.fillStyle=t,e.kpts.forEach(r=>{if(r.conf>.2){const a=Rt(r.x,r.y);de.beginPath(),de.arc(a.x,a.y,3,0,Math.PI*2),de.fill()}})}const Oa=document.createElement("canvas");Oa.width=48;Oa.height=48;const Qd=Oa.getContext("2d");function x0(e,t){if(!e.mask)return;const r=Qd.createImageData(48,48),[a,i,n]=y0(t);for(let l=0;l<48*48;l++){const d=l*4;r.data[d]=a,r.data[d+1]=i,r.data[d+2]=n,r.data[d+3]=e.mask[l]>.5?110:0}Qd.putImageData(r,0,0);const s=Rt(0,0),u=Rt(wa().w,wa().h);de.drawImage(Oa,s.x,s.y,u.x-s.x,u.y-s.y)}let en={};function Jh(e){if(!na)return;if(Or!=="detection"||!e){na.innerHTML="";return}const t={};e.forEach(a=>{t[a.classId]=(t[a.classId]||0)+1});const r=At.length<=10?At.map((a,i)=>i):Object.keys(t).map(Number);if(r.length===0){na.innerHTML=`<p class="stat-vazio">${xe("Nada encontrado ainda.")}</p>`,en={};return}na.innerHTML=r.map(a=>`<div class="stat${t[a]?"":" zero"}${(t[a]||0)!==(en[a]||0)?" mudou":""}" style="--cor:${zr[a%zr.length]}"><i></i><span>${Zh(a)}</span><b>${t[a]||0}</b></div>`).join(""),en=t}async function k0(e){const t=[...new Set([e,640,320,416,256,192,480,512].filter(Boolean))];for(const r of t){jy(r,r);try{return await Nh(),r}catch{}}throw new Error("não foi possível descobrir o tamanho de entrada do modelo")}async function em(e={}){await k0(e.imgsz);const t=await Nh();if(!t)return;const{type:r,normalizedCoords:a,numClasses:i}=t;Or=r,Kh=a,r==="detection"&&(e.names&&e.names.length===i?At=e.names:i===80?At=jh:i===Sa.length?At=Sa:At=Array.from({length:i},(n,s)=>xe("classe")+" "+s)),Ky(r==="detection"&&a?"crop":"letterbox"),l0.hidden=r==="detection",r!=="detection"&&(Jn=!1,bn.checked=!1),b0(),Jh([])}async function S0(e){try{const t=await fetch(e,{cache:"no-cache"});if(t.ok)return await t.json()}catch{}return{}}function tm(){de.clearRect(0,0,Oe.width,Oe.height),Er.hidden=!0,Cr.disabled=!1,Yn(!1),Wt("pronto",xe("Modelo pronto")),s0.classList.remove("disabled"),Hh.classList.remove("disabled"),Ea.classList.remove("active"),Qt.hidden=!0}async function rm(e){const t=Ia[e];Ut&&za(),Pt.hidden=!0,Er.hidden=!1,Gh.textContent=xe("Carregando modelo"),Wt("",xe("Carregando modelo")),kr=e;try{ze&&(ze.endSession?.(),ze=null);const r=t.meta?await S0(t.meta):{imgsz:t.imgsz,names:t.names};ze=await Uh(t.path+(r.versao?"?v="+r.versao:"")),await em(r),tm()}catch(r){Er.hidden=!0,Pt.hidden=!1,$a.textContent=xe("Não foi possível carregar o modelo")+" "+t.path+": "+r.message,Wt("",xe("Erro ao carregar")),va.hidden=!1}}Cr.addEventListener("click",async()=>{if(Ut){za(),ua.hidden=!1;return}if(!ze){$a.textContent=xe("Nenhum modelo carregado. Escolha um modelo na lista."),Pt.hidden=!1;return}it.hidden=!0,ua.hidden=!0,De.hidden=!1,Qt.hidden=!1;try{await w0()}catch{De.hidden=!0,ua.hidden=!0,Qt.hidden=!0,$a.textContent=xe("Não foi possível abrir a câmera. Ela exige HTTPS e a sua permissão: abra o app pelo link https e permita o acesso."),Pt.hidden=!1;return}Ut=!0,Yn(!0),Cr.classList.add("running"),Wt("ao-vivo",xe("Câmera ao vivo")),da=0,pa=0,Ca(),Kt=requestAnimationFrame(wn)});Kd.addEventListener("change",async e=>{const t=e.target.files[0];if(!t||!ze)return;za(),ua.hidden=!0;const r=URL.createObjectURL(t);it.src=r,await new Promise(a=>{it.onload=a}),it.hidden=!1,Ca(),Ea.classList.add("active"),await Ar(),URL.revokeObjectURL(r),Kd.value=""});async function am(e){if(!e)return;Ut&&za();const t=URL.createObjectURL(e);kr=e.name.replace(/\.[^/.]+$/,""),Pt.hidden=!0,Er.hidden=!1,Gh.textContent=xe("Carregando modelo"),Wt("",xe("Carregando modelo"));try{ze&&(ze.endSession?.(),ze=null),ze=await Uh(t),await em({}),xr.value="custom",tm()}catch(r){Er.hidden=!0,Pt.hidden=!1,$a.textContent=xe("Não foi possível carregar o modelo. Use um ONNX YOLOv8 exportado pela Ultralytics.")+" "+r.message,Wt("",xe("Erro ao carregar"))}URL.revokeObjectURL(t),Qn.value=""}Hh.addEventListener("click",async()=>{if(window.showOpenFilePicker)try{const[e]=await window.showOpenFilePicker({types:[{description:"ONNX Model",accept:{"application/octet-stream":[".onnx"]}}],multiple:!1});await am(await e.getFile())}catch(e){e.name!=="AbortError"&&console.error(e)}else Qn.click()});Qn.addEventListener("change",async e=>{await am(e.target.files[0])});xr.addEventListener("change",async()=>{Ia[xr.value]&&await rm(xr.value)});bn.addEventListener("change",()=>{Jn=bn.checked,it.hidden||Ar()});Ea.addEventListener("click",()=>{ze&&Ar()});window.addEventListener("resize",Ca);async function im(e){if(!ze)return[];const t=Xy(e),r={[ze.inputNames[0]]:t},a=await ze.run(r),i=a[ze.outputNames[0]],n=i.dims[2],s=Qy(),u=Yy(),l=Or;if(l==="segmentation"){const d=a[ze.outputNames[1]];return r0(i,d.data,n,s,u)}return l==="pose"?t0(i,n,s,u):e0(i,n,s,u,Kh?wa().w:1)}async function I0(){Ca(),Pt.hidden=!0,Qt.hidden=!0,va.hidden=!0,xr.value="calcadas",await rm("calcadas")}I0();"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").then(()=>{if(!self.crossOriginIsolated&&!sessionStorage.getItem("coi-reload")){const e=()=>{sessionStorage.setItem("coi-reload","1"),location.reload()};navigator.serviceWorker.controller?e():navigator.serviceWorker.addEventListener("controllerchange",e)}}).catch(console.error);
