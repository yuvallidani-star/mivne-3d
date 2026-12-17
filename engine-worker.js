async function yc(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:o}=await import("node:module");var l=o(import.meta.url)}var c=[],d="./this.program",u=(o,a)=>{throw a},f=import.meta.url,_="";function m(o){return e.locateFile?e.locateFile(o,_):_+o}var g,x;if(s){var E=l("node:fs");f.startsWith("file:")&&(_=l("node:path").dirname(l("node:url").fileURLToPath(f))+"/"),x=o=>{o=C(o)?new URL(o):o;var a=E.readFileSync(o);return a},g=async(o,a=!0)=>{o=C(o)?new URL(o):o;var h=E.readFileSync(o,a?void 0:"utf8");return h},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(o,a)=>{throw process.exitCode=o,a}}else if(n||r){try{_=new URL(".",f).href}catch{}r&&(x=o=>{var a=new XMLHttpRequest;return a.open("GET",o,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),g=async o=>{if(C(o))return new Promise((h,p)=>{var v=new XMLHttpRequest;v.open("GET",o,!0),v.responseType="arraybuffer",v.onload=()=>{if(v.status==200||v.status==0&&v.response){h(v.response);return}p(v.status)},v.onerror=p,v.send(null)});var a=await fetch(o,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}var M=console.log.bind(console),T=console.error.bind(console),b,S=!1,C=o=>o.startsWith("file://");class R{}class N extends R{}var F,L,Y=!1;function tt(){var o=wi.buffer;pt=new Int8Array(o),ht=new Int16Array(o),Dt=new Uint8Array(o),Gt=new Uint16Array(o),q=new Int32Array(o),et=new Uint32Array(o),qt=new Float32Array(o),Ft=new Float64Array(o),xt=new BigInt64Array(o),Kt=new BigUint64Array(o)}function W(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)K(e.preRun.shift());Mt(z)}function $(){Y=!0,!e.noFSInit&&!y.initialized&&y.init(),kt.init(),pn.__wasm_call_ctors(),y.ignorePermissions=!1}function X(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)U(e.postRun.shift());Mt(I)}function O(o){e.onAbort?.(o),o=`Aborted(${o})`,T(o),S=!0,o+=". Build with -sASSERTIONS for more info.";var a=new WebAssembly.RuntimeError(o);throw L?.(a),a}var j;function st(){return e.locateFile?m("libredwg-web.wasm"):new URL("libredwg-web.wasm",import.meta.url).href}function nt(o){if(o==j&&b)return new Uint8Array(b);if(x)return x(o);throw"both async and sync fetching of the wasm failed"}async function ft(o){if(!b)try{var a=await g(o);return new Uint8Array(a)}catch{}return nt(o)}async function it(o,a){try{var h=await ft(o),p=await WebAssembly.instantiate(h,a);return p}catch(v){T(`failed to asynchronously prepare wasm: ${v}`),O(v)}}async function ct(o,a,h){if(!o&&!C(a)&&!s)try{var p=fetch(a,{credentials:"same-origin"}),v=await WebAssembly.instantiateStreaming(p,h);return v}catch(A){T(`wasm streaming compile failed: ${A}`),T("falling back to ArrayBuffer instantiation")}return it(a,h)}function G(){var o={env:$s,wasi_snapshot_preview1:$s};return o}async function dt(){function o(A,w){return pn=A.exports,pn=gc(pn),mc(pn),tt(),pn}function a(A){return o(A.instance)}var h=G();if(e.instantiateWasm)return new Promise((A,w)=>{e.instantiateWasm(h,(P,D)=>{A(o(P,D))})});j??=st();var p=await ct(b,j,h),v=a(p);return v}class _t{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var ht,q,xt,pt,qt,Ft,Gt,et,Kt,Dt,Mt=o=>{for(;o.length>0;)o.shift()(e)},I=[],U=o=>I.push(o),z=[],K=o=>z.push(o),at=!0;function At(o,a,h="i8"){switch(h.endsWith("*")&&(h="*"),h){case"i1":pt[o>>>0]=a;break;case"i8":pt[o>>>0]=a;break;case"i16":ht[o>>>1>>>0]=a;break;case"i32":q[o>>>2>>>0]=a;break;case"i64":xt[o>>>3>>>0]=BigInt(a);break;case"float":qt[o>>>2>>>0]=a;break;case"double":Ft[o>>>3>>>0]=a;break;case"*":et[o>>>2>>>0]=a;break;default:O(`invalid type for setValue: ${h}`)}}var ut=o=>Ys(o),Ct=()=>Hs();class ue{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){et[this.ptr+4>>>2>>>0]=a}get_type(){return et[this.ptr+4>>>2>>>0]}set_destructor(a){et[this.ptr+8>>>2>>>0]=a}get_destructor(){return et[this.ptr+8>>>2>>>0]}set_caught(a){a=a?1:0,pt[this.ptr+12>>>0]=a}get_caught(){return pt[this.ptr+12>>>0]!=0}set_rethrown(a){a=a?1:0,pt[this.ptr+13>>>0]=a}get_rethrown(){return pt[this.ptr+13>>>0]!=0}init(a,h){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(h)}set_adjusted_ptr(a){et[this.ptr+16>>>2>>>0]=a}get_adjusted_ptr(){return et[this.ptr+16>>>2>>>0]}}var Qt=0,Ht=9007199254740992,Xt=-9007199254740992,fe=o=>o<Xt||o>Ht?NaN:Number(o);function Ee(o,a,h){o>>>=0,a>>>=0,h>>>=0;var p=new ue(o);p.init(a,h),Qt++,O()}var ae=()=>{var o=q[+St.varargs>>>2>>>0];return St.varargs+=4,o},le=ae,mt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(o).slice(1)},normalizeArray:(o,a)=>{for(var h=0,p=o.length-1;p>=0;p--){var v=o[p];v==="."?o.splice(p,1):v===".."?(o.splice(p,1),h++):h&&(o.splice(p,1),h--)}if(a)for(;h;h--)o.unshift("..");return o},normalize:o=>{var a=mt.isAbs(o),h=o.slice(-1)==="/";return o=mt.normalizeArray(o.split("/").filter(p=>!!p),!a).join("/"),!o&&!a&&(o="."),o&&h&&(o+="/"),(a?"/":"")+o},dirname:o=>{var a=mt.splitPath(o),h=a[0],p=a[1];return!h&&!p?".":(p&&(p=p.slice(0,-1)),h+p)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>mt.normalize(o.join("/")),join2:(o,a)=>mt.normalize(o+"/"+a)},pe=()=>{if(s){var o=l("node:crypto");return a=>o.randomFillSync(a)}return a=>(crypto.getRandomValues(a),0)},Zt=o=>(Zt=pe())(o),Me={resolve:(...o)=>{for(var a="",h=!1,p=o.length-1;p>=-1&&!h;p--){var v=p>=0?o[p]:y.cwd();if(typeof v!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!v)return"";a=v+"/"+a,h=mt.isAbs(v)}return a=mt.normalizeArray(a.split("/").filter(A=>!!A),!h).join("/"),(h?"/":"")+a||"."},relative:(o,a)=>{o=Me.resolve(o).slice(1),a=Me.resolve(a).slice(1);function h(B){for(var H=0;H<B.length&&B[H]==="";H++);for(var ot=B.length-1;ot>=0&&B[ot]==="";ot--);return H>ot?[]:B.slice(H,ot-H+1)}for(var p=h(o.split("/")),v=h(a.split("/")),A=Math.min(p.length,v.length),w=A,P=0;P<A;P++)if(p[P]!==v[P]){w=P;break}for(var D=[],P=w;P<p.length;P++)D.push("..");return D=D.concat(v.slice(w)),D.join("/")}},Ce=globalThis.TextDecoder&&new TextDecoder,Ve=(o,a,h,p)=>{var v=a+h;if(p)return v;for(;o[a]&&!(a>=v);)++a;return a},_e=(o,a=0,h,p)=>{a>>>=0;var v=Ve(o,a,h,p);if(v-a>16&&o.buffer&&Ce)return Ce.decode(o.subarray(a,v));for(var A="";a<v;){var w=o[a++];if(!(w&128)){A+=String.fromCharCode(w);continue}var P=o[a++]&63;if((w&224)==192){A+=String.fromCharCode((w&31)<<6|P);continue}var D=o[a++]&63;if((w&240)==224?w=(w&15)<<12|P<<6|D:w=(w&7)<<18|P<<12|D<<6|o[a++]&63,w<65536)A+=String.fromCharCode(w);else{var B=w-65536;A+=String.fromCharCode(55296|B>>10,56320|B&1023)}}return A},Ue=[],Ae=o=>{for(var a=0,h=0;h<o.length;++h){var p=o.charCodeAt(h);p<=127?a++:p<=2047?a+=2:p>=55296&&p<=57343?(a+=4,++h):a+=3}return a},gt=(o,a,h,p)=>{if(h>>>=0,!(p>0))return 0;for(var v=h,A=h+p-1,w=0;w<o.length;++w){var P=o.codePointAt(w);if(P<=127){if(h>=A)break;a[h++>>>0]=P}else if(P<=2047){if(h+1>=A)break;a[h++>>>0]=192|P>>6,a[h++>>>0]=128|P&63}else if(P<=65535){if(h+2>=A)break;a[h++>>>0]=224|P>>12,a[h++>>>0]=128|P>>6&63,a[h++>>>0]=128|P&63}else{if(h+3>=A)break;a[h++>>>0]=240|P>>18,a[h++>>>0]=128|P>>12&63,a[h++>>>0]=128|P>>6&63,a[h++>>>0]=128|P&63,w++}}return a[h>>>0]=0,h-v},bt=(o,a,h)=>{var p=h>0?h:Ae(o)+1,v=new Array(p),A=gt(o,v,0,v.length);return a&&(v.length=A),v},ce=()=>{if(!Ue.length){var o=null;if(s){var a=256,h=Buffer.alloc(a),p=0,v=process.stdin.fd;try{p=E.readSync(v,h,0,a)}catch(A){if(A.toString().includes("EOF"))p=0;else throw A}p>0&&(o=h.slice(0,p).toString("utf-8"))}else globalThis.window?.prompt&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;Ue=bt(o,!0)}return Ue.shift()},kt={ttys:[],init(){},shutdown(){},register(o,a){kt.ttys[o]={input:[],output:[],ops:a},y.registerDevice(o,kt.stream_ops)},stream_ops:{open(o){var a=kt.ttys[o.node.rdev];if(!a)throw new y.ErrnoError(43);o.tty=a,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,a,h,p,v){if(!o.tty||!o.tty.ops.get_char)throw new y.ErrnoError(60);for(var A=0,w=0;w<p;w++){var P;try{P=o.tty.ops.get_char(o.tty)}catch{throw new y.ErrnoError(29)}if(P===void 0&&A===0)throw new y.ErrnoError(6);if(P==null)break;A++,a[h+w]=P}return A&&(o.node.atime=Date.now()),A},write(o,a,h,p,v){if(!o.tty||!o.tty.ops.put_char)throw new y.ErrnoError(60);try{for(var A=0;A<p;A++)o.tty.ops.put_char(o.tty,a[h+A])}catch{throw new y.ErrnoError(29)}return p&&(o.node.mtime=o.node.ctime=Date.now()),A}},default_tty_ops:{get_char(o){return ce()},put_char(o,a){a===null||a===10?(M(_e(o.output)),o.output=[]):a!=0&&o.output.push(a)},fsync(o){o.output?.length>0&&(M(_e(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,a,h){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,a){a===null||a===10?(T(_e(o.output)),o.output=[]):a!=0&&o.output.push(a)},fsync(o){o.output?.length>0&&(T(_e(o.output)),o.output=[])}}},Se=o=>{O()},rt={ops_table:null,mount(o){return rt.createNode(null,"/",16895,0)},createNode(o,a,h,p){if(y.isBlkdev(h)||y.isFIFO(h))throw new y.ErrnoError(63);rt.ops_table||={dir:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr,lookup:rt.node_ops.lookup,mknod:rt.node_ops.mknod,rename:rt.node_ops.rename,unlink:rt.node_ops.unlink,rmdir:rt.node_ops.rmdir,readdir:rt.node_ops.readdir,symlink:rt.node_ops.symlink},stream:{llseek:rt.stream_ops.llseek}},file:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr},stream:{llseek:rt.stream_ops.llseek,read:rt.stream_ops.read,write:rt.stream_ops.write,mmap:rt.stream_ops.mmap,msync:rt.stream_ops.msync}},link:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr,readlink:rt.node_ops.readlink},stream:{}},chrdev:{node:{getattr:rt.node_ops.getattr,setattr:rt.node_ops.setattr},stream:y.chrdev_stream_ops}};var v=y.createNode(o,a,h,p);return y.isDir(v.mode)?(v.node_ops=rt.ops_table.dir.node,v.stream_ops=rt.ops_table.dir.stream,v.contents={}):y.isFile(v.mode)?(v.node_ops=rt.ops_table.file.node,v.stream_ops=rt.ops_table.file.stream,v.usedBytes=0,v.contents=rt.emptyFileContents??=new Uint8Array(0)):y.isLink(v.mode)?(v.node_ops=rt.ops_table.link.node,v.stream_ops=rt.ops_table.link.stream):y.isChrdev(v.mode)&&(v.node_ops=rt.ops_table.chrdev.node,v.stream_ops=rt.ops_table.chrdev.stream),v.atime=v.mtime=v.ctime=Date.now(),o&&(o.contents[a]=v,o.atime=o.mtime=o.ctime=v.atime),v},getFileDataAsTypedArray(o){return o.contents.subarray(0,o.usedBytes)},expandFileStorage(o,a){var h=o.contents.length;if(!(h>=a)){var p=1024*1024;a=Math.max(a,h*(h<p?2:1.125)>>>0),h&&(a=Math.max(a,256));var v=rt.getFileDataAsTypedArray(o);o.contents=new Uint8Array(a),o.contents.set(v)}},resizeFileStorage(o,a){if(o.usedBytes!=a){var h=o.contents;o.contents=new Uint8Array(a),o.contents.set(h.subarray(0,Math.min(a,o.usedBytes))),o.usedBytes=a}},node_ops:{getattr(o){var a={};return a.dev=y.isChrdev(o.mode)?o.id:1,a.ino=o.id,a.mode=o.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=o.rdev,y.isDir(o.mode)?a.size=4096:y.isFile(o.mode)?a.size=o.usedBytes:y.isLink(o.mode)?a.size=o.link.length:a.size=0,a.atime=new Date(o.atime),a.mtime=new Date(o.mtime),a.ctime=new Date(o.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(o,a){for(let h of["mode","atime","mtime","ctime"])a[h]!=null&&(o[h]=a[h]);a.size!==void 0&&rt.resizeFileStorage(o,a.size)},lookup(o,a){throw rt.doesNotExistError||(rt.doesNotExistError=new y.ErrnoError(44),rt.doesNotExistError.stack="<generic error, no stack>"),rt.doesNotExistError},mknod(o,a,h,p){return rt.createNode(o,a,h,p)},rename(o,a,h){var p;try{p=y.lookupNode(a,h)}catch{}if(p){if(y.isDir(o.mode))for(var v in p.contents)throw new y.ErrnoError(55);y.hashRemoveNode(p)}delete o.parent.contents[o.name],a.contents[h]=o,o.name=h,a.ctime=a.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,a){delete o.contents[a],o.ctime=o.mtime=Date.now()},rmdir(o,a){var h=y.lookupNode(o,a);for(var p in h.contents)throw new y.ErrnoError(55);delete o.contents[a],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,a,h){var p=rt.createNode(o,a,41471,0);return p.link=h,p},readlink(o){if(!y.isLink(o.mode))throw new y.ErrnoError(28);return o.link}},stream_ops:{read(o,a,h,p,v){var A=o.node.contents;if(v>=o.node.usedBytes)return 0;var w=Math.min(o.node.usedBytes-v,p);return a.set(A.subarray(v,v+w),h),w},write(o,a,h,p,v,A){if(a.buffer===pt.buffer&&(A=!1),!p)return 0;var w=o.node;return w.mtime=w.ctime=Date.now(),A?(w.contents=a.subarray(h,h+p),w.usedBytes=p):w.usedBytes===0&&v===0?(w.contents=a.slice(h,h+p),w.usedBytes=p):(rt.expandFileStorage(w,v+p),w.contents.set(a.subarray(h,h+p),v),w.usedBytes=Math.max(w.usedBytes,v+p)),p},llseek(o,a,h){var p=a;if(h===1?p+=o.position:h===2&&y.isFile(o.node.mode)&&(p+=o.node.usedBytes),p<0)throw new y.ErrnoError(28);return p},mmap(o,a,h,p,v){if(!y.isFile(o.node.mode))throw new y.ErrnoError(43);var A,w,P=o.node.contents;if(!(v&2)&&P.buffer===pt.buffer)w=!1,A=P.byteOffset;else{if(w=!0,A=Se(a),!A)throw new y.ErrnoError(48);P&&((h>0||h+a<P.length)&&(P.subarray?P=P.subarray(h,h+a):P=Array.prototype.slice.call(P,h,h+a)),pt.set(P,A>>>0))}return{ptr:A,allocated:w}},msync(o,a,h,p,v){return rt.stream_ops.write(o,a,0,p,h,!1),0}}},Rt=o=>{if(typeof o!="string")return o;var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},h=a[o];if(typeof h>"u")throw new Error(`Unknown file open mode: ${o}`);return h},It=o=>(typeof o=="string"&&(o=bt(o,!0)),o.subarray||(o=new Uint8Array(o)),o),Wt=(o,a)=>{var h=0;return o&&(h|=365),a&&(h|=146),h},jt=async o=>{var a=await g(o);return new Uint8Array(a)},te=(...o)=>y.createDataFile(...o),ee=o=>o,ne=0,Nt=null,Oe=o=>{if(ne--,e.monitorRunDependencies?.(ne),ne==0&&Nt){var a=Nt;Nt=null,a()}},Fe=o=>{ne++,e.monitorRunDependencies?.(ne)},ui=[],sr=async(o,a)=>{typeof Browser<"u"&&Browser.init();for(var h of ui)if(h.canHandle(a))return h.handle(o,a);return o},zn=async(o,a,h,p,v,A,w,P)=>{var D=a?Me.resolve(mt.join2(o,a)):o,B=ee(`cp ${D}`);Fe(B);try{var H=h;typeof h=="string"&&(H=await jt(h)),H=await sr(H,D),P?.(),A||te(o,a,H,p,v,w)}finally{Oe(B)}},Yn=(o,a,h,p,v,A,w,P,D,B)=>{zn(o,a,h,p,v,P,D,B).then(A).catch(w)},y={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(o){this.errno=o}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,a,h,p){o||(o=this),this.parent=o,this.mount=o.mount,this.id=y.nextInode++,this.name=a,this.mode=h,this.rdev=p,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return y.isDir(this.mode)}get isDevice(){return y.isChrdev(this.mode)}},lookupPath(o,a={}){if(!o)throw new y.ErrnoError(44);a.follow_mount??=!0,mt.isAbs(o)||(o=y.cwd()+"/"+o);t:for(var h=0;h<40;h++){for(var p=o.split("/").filter(B=>!!B),v=y.root,A="/",w=0;w<p.length;w++){var P=w===p.length-1;if(P&&a.parent)break;if(p[w]!=="."){if(p[w]===".."){if(A=mt.dirname(A),y.isRoot(v)){o=A+"/"+p.slice(w+1).join("/"),h--;continue t}else v=v.parent;continue}A=mt.join2(A,p[w]);try{v=y.lookupNode(v,p[w])}catch(B){if(B?.errno===44&&P&&a.noent_okay)return{path:A};throw B}if(y.isMountpoint(v)&&(!P||a.follow_mount)&&(v=v.mounted.root),y.isLink(v.mode)&&(!P||a.follow)){if(!v.node_ops.readlink)throw new y.ErrnoError(52);var D=v.node_ops.readlink(v);mt.isAbs(D)||(D=mt.dirname(A)+"/"+D),o=D+"/"+p.slice(w+1).join("/");continue t}}}return{path:A,node:v}}throw new y.ErrnoError(32)},getPath(o){for(var a;;){if(y.isRoot(o)){var h=o.mount.mountpoint;return a?h[h.length-1]!=="/"?`${h}/${a}`:h+a:h}a=a?`${o.name}/${a}`:o.name,o=o.parent}},hashName(o,a){for(var h=0,p=0;p<a.length;p++)h=(h<<5)-h+a.charCodeAt(p)|0;return(o+h>>>0)%y.nameTable.length},hashAddNode(o){var a=y.hashName(o.parent.id,o.name);o.name_next=y.nameTable[a],y.nameTable[a]=o},hashRemoveNode(o){var a=y.hashName(o.parent.id,o.name);if(y.nameTable[a]===o)y.nameTable[a]=o.name_next;else for(var h=y.nameTable[a];h;){if(h.name_next===o){h.name_next=o.name_next;break}h=h.name_next}},lookupNode(o,a){var h=y.mayLookup(o);if(h)throw new y.ErrnoError(h);for(var p=y.hashName(o.id,a),v=y.nameTable[p];v;v=v.name_next){var A=v.name;if(v.parent.id===o.id&&A===a)return v}return y.lookup(o,a)},createNode(o,a,h,p){var v=new y.FSNode(o,a,h,p);return y.hashAddNode(v),v},destroyNode(o){y.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var a=["r","w","rw"][o&3];return o&512&&(a+="w"),a},nodePermissions(o,a){return y.ignorePermissions?0:a.includes("r")&&!(o.mode&292)||a.includes("w")&&!(o.mode&146)||a.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!y.isDir(o.mode))return 54;var a=y.nodePermissions(o,"x");return a||(o.node_ops.lookup?0:2)},mayCreate(o,a){if(!y.isDir(o.mode))return 54;try{var h=y.lookupNode(o,a);return 20}catch{}return y.nodePermissions(o,"wx")},mayDelete(o,a,h){var p;try{p=y.lookupNode(o,a)}catch(A){return A.errno}var v=y.nodePermissions(o,"wx");if(v)return v;if(h){if(!y.isDir(p.mode))return 54;if(y.isRoot(p)||y.getPath(p)===y.cwd())return 10}else if(y.isDir(p.mode))return 31;return 0},mayOpen(o,a){if(!o)return 44;if(y.isLink(o.mode))return 32;var h=y.flagsToPermissionString(a);return y.isDir(o.mode)&&(h!=="r"||a&576)?31:y.nodePermissions(o,h)},checkOpExists(o,a){if(!o)throw new y.ErrnoError(a);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=y.MAX_OPEN_FDS;o++)if(!y.streams[o])return o;throw new y.ErrnoError(33)},getStreamChecked(o){var a=y.getStream(o);if(!a)throw new y.ErrnoError(8);return a},getStream:o=>y.streams[o],createStream(o,a=-1){return o=Object.assign(new y.FSStream,o),a==-1&&(a=y.nextfd()),o.fd=a,y.streams[a]=o,o},closeStream(o){y.streams[o]=null},dupStream(o,a=-1){var h=y.createStream(o,a);return h.stream_ops?.dup?.(h),h},doSetAttr(o,a,h){var p=o?.stream_ops.setattr,v=p?o:a;p??=a.node_ops.setattr,y.checkOpExists(p,63);try{p(v,h)}catch(A){throw A instanceof RangeError?new y.ErrnoError(22):A}},chrdev_stream_ops:{open(o){var a=y.getDevice(o.node.rdev);o.stream_ops=a.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new y.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,a)=>o<<8|a,registerDevice(o,a){y.devices[o]={stream_ops:a}},getDevice:o=>y.devices[o],getMounts(o){for(var a=[],h=[o];h.length;){var p=h.pop();a.push(p),h.push(...p.mounts)}return a},syncfs(o,a){typeof o=="function"&&(a=o,o=!1),y.syncFSRequests++,y.syncFSRequests>1&&T(`warning: ${y.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var h=y.getMounts(y.root.mount),p=0;function v(P){return y.syncFSRequests--,a(P)}function A(P){if(P)return A.errored?void 0:(A.errored=!0,v(P));++p>=h.length&&v(null)}for(var w of h)w.type.syncfs?w.type.syncfs(w,o,A):A(null)},mount(o,a,h){var p=h==="/",v=!h,A;if(p&&y.root)throw new y.ErrnoError(10);if(!p&&!v){var w=y.lookupPath(h,{follow_mount:!1});if(h=w.path,A=w.node,y.isMountpoint(A))throw new y.ErrnoError(10);if(!y.isDir(A.mode))throw new y.ErrnoError(54)}var P={type:o,opts:a,mountpoint:h,mounts:[]},D=o.mount(P);return D.mount=P,P.root=D,p?y.root=D:A&&(A.mounted=P,A.mount&&A.mount.mounts.push(P)),D},unmount(o){var a=y.lookupPath(o,{follow_mount:!1});if(!y.isMountpoint(a.node))throw new y.ErrnoError(28);var h=a.node,p=h.mounted,v=y.getMounts(p);for(var[A,w]of Object.entries(y.nameTable))for(;w;){var P=w.name_next;v.includes(w.mount)&&y.destroyNode(w),w=P}h.mounted=null;var D=h.mount.mounts.indexOf(p);h.mount.mounts.splice(D,1)},lookup(o,a){return o.node_ops.lookup(o,a)},mknod(o,a,h){var p=y.lookupPath(o,{parent:!0}),v=p.node,A=mt.basename(o);if(!A)throw new y.ErrnoError(28);if(A==="."||A==="..")throw new y.ErrnoError(20);var w=y.mayCreate(v,A);if(w)throw new y.ErrnoError(w);if(!v.node_ops.mknod)throw new y.ErrnoError(63);return v.node_ops.mknod(v,A,a,h)},statfs(o){return y.statfsNode(y.lookupPath(o,{follow:!0}).node)},statfsStream(o){return y.statfsNode(o.node)},statfsNode(o){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:y.nextInode,ffree:y.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(a,o.node_ops.statfs(o.mount.opts.root)),a},create(o,a=438){return a&=4095,a|=32768,y.mknod(o,a,0)},mkdir(o,a=511){return a&=1023,a|=16384,y.mknod(o,a,0)},mkdirTree(o,a){var h=o.split("/"),p="";for(var v of h)if(v){(p||mt.isAbs(o))&&(p+="/"),p+=v;try{y.mkdir(p,a)}catch(A){if(A.errno!=20)throw A}}},mkdev(o,a,h){return typeof h>"u"&&(h=a,a=438),a|=8192,y.mknod(o,a,h)},symlink(o,a){if(!Me.resolve(o))throw new y.ErrnoError(44);var h=y.lookupPath(a,{parent:!0}),p=h.node;if(!p)throw new y.ErrnoError(44);var v=mt.basename(a),A=y.mayCreate(p,v);if(A)throw new y.ErrnoError(A);if(!p.node_ops.symlink)throw new y.ErrnoError(63);return p.node_ops.symlink(p,v,o)},rename(o,a){var h=mt.dirname(o),p=mt.dirname(a),v=mt.basename(o),A=mt.basename(a),w,P,D;if(w=y.lookupPath(o,{parent:!0}),P=w.node,w=y.lookupPath(a,{parent:!0}),D=w.node,!P||!D)throw new y.ErrnoError(44);if(P.mount!==D.mount)throw new y.ErrnoError(75);var B=y.lookupNode(P,v),H=Me.relative(o,p);if(H.charAt(0)!==".")throw new y.ErrnoError(28);if(H=Me.relative(a,h),H.charAt(0)!==".")throw new y.ErrnoError(55);var ot;try{ot=y.lookupNode(D,A)}catch{}if(B!==ot){var Q=y.isDir(B.mode),Z=y.mayDelete(P,v,Q);if(Z)throw new y.ErrnoError(Z);if(Z=ot?y.mayDelete(D,A,Q):y.mayCreate(D,A),Z)throw new y.ErrnoError(Z);if(!P.node_ops.rename)throw new y.ErrnoError(63);if(y.isMountpoint(B)||ot&&y.isMountpoint(ot))throw new y.ErrnoError(10);if(D!==P&&(Z=y.nodePermissions(P,"w"),Z))throw new y.ErrnoError(Z);y.hashRemoveNode(B);try{P.node_ops.rename(B,D,A),B.parent=D}catch(lt){throw lt}finally{y.hashAddNode(B)}}},rmdir(o){var a=y.lookupPath(o,{parent:!0}),h=a.node,p=mt.basename(o),v=y.lookupNode(h,p),A=y.mayDelete(h,p,!0);if(A)throw new y.ErrnoError(A);if(!h.node_ops.rmdir)throw new y.ErrnoError(63);if(y.isMountpoint(v))throw new y.ErrnoError(10);h.node_ops.rmdir(h,p),y.destroyNode(v)},readdir(o){var a=y.lookupPath(o,{follow:!0}),h=a.node,p=y.checkOpExists(h.node_ops.readdir,54);return p(h)},unlink(o){var a=y.lookupPath(o,{parent:!0}),h=a.node;if(!h)throw new y.ErrnoError(44);var p=mt.basename(o),v=y.lookupNode(h,p),A=y.mayDelete(h,p,!1);if(A)throw new y.ErrnoError(A);if(!h.node_ops.unlink)throw new y.ErrnoError(63);if(y.isMountpoint(v))throw new y.ErrnoError(10);h.node_ops.unlink(h,p),y.destroyNode(v)},readlink(o){var a=y.lookupPath(o),h=a.node;if(!h)throw new y.ErrnoError(44);if(!h.node_ops.readlink)throw new y.ErrnoError(28);return h.node_ops.readlink(h)},stat(o,a){var h=y.lookupPath(o,{follow:!a}),p=h.node,v=y.checkOpExists(p.node_ops.getattr,63);return v(p)},fstat(o){var a=y.getStreamChecked(o),h=a.node,p=a.stream_ops.getattr,v=p?a:h;return p??=h.node_ops.getattr,y.checkOpExists(p,63),p(v)},lstat(o){return y.stat(o,!0)},doChmod(o,a,h,p){y.doSetAttr(o,a,{mode:h&4095|a.mode&-4096,ctime:Date.now(),dontFollow:p})},chmod(o,a,h){var p;if(typeof o=="string"){var v=y.lookupPath(o,{follow:!h});p=v.node}else p=o;y.doChmod(null,p,a,h)},lchmod(o,a){y.chmod(o,a,!0)},fchmod(o,a){var h=y.getStreamChecked(o);y.doChmod(h,h.node,a,!1)},doChown(o,a,h){y.doSetAttr(o,a,{timestamp:Date.now(),dontFollow:h})},chown(o,a,h,p){var v;if(typeof o=="string"){var A=y.lookupPath(o,{follow:!p});v=A.node}else v=o;y.doChown(null,v,p)},lchown(o,a,h){y.chown(o,a,h,!0)},fchown(o,a,h){var p=y.getStreamChecked(o);y.doChown(p,p.node,!1)},doTruncate(o,a,h){if(y.isDir(a.mode))throw new y.ErrnoError(31);if(!y.isFile(a.mode))throw new y.ErrnoError(28);var p=y.nodePermissions(a,"w");if(p)throw new y.ErrnoError(p);y.doSetAttr(o,a,{size:h,timestamp:Date.now()})},truncate(o,a){if(a<0)throw new y.ErrnoError(28);var h;if(typeof o=="string"){var p=y.lookupPath(o,{follow:!0});h=p.node}else h=o;y.doTruncate(null,h,a)},ftruncate(o,a){var h=y.getStreamChecked(o);if(a<0||(h.flags&2097155)===0)throw new y.ErrnoError(28);y.doTruncate(h,h.node,a)},utime(o,a,h){var p=y.lookupPath(o,{follow:!0}),v=p.node,A=y.checkOpExists(v.node_ops.setattr,63);A(v,{atime:a,mtime:h})},open(o,a,h=438){if(o==="")throw new y.ErrnoError(44);a=Rt(a),a&64?h=h&4095|32768:h=0;var p,v;if(typeof o=="object")p=o;else{v=o.endsWith("/");var A=y.lookupPath(o,{follow:!(a&131072),noent_okay:!0});p=A.node,o=A.path}var w=!1;if(a&64)if(p){if(a&128)throw new y.ErrnoError(20)}else{if(v)throw new y.ErrnoError(31);p=y.mknod(o,h|511,0),w=!0}if(!p)throw new y.ErrnoError(44);if(y.isChrdev(p.mode)&&(a&=-513),a&65536&&!y.isDir(p.mode))throw new y.ErrnoError(54);if(!w){var P=y.mayOpen(p,a);if(P)throw new y.ErrnoError(P)}a&512&&!w&&y.truncate(p,0),a&=-131713;var D=y.createStream({node:p,path:y.getPath(p),flags:a,seekable:!0,position:0,stream_ops:p.stream_ops,ungotten:[],error:!1});return D.stream_ops.open&&D.stream_ops.open(D),w&&y.chmod(p,h&511),D},close(o){if(y.isClosed(o))throw new y.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(a){throw a}finally{y.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,a,h){if(y.isClosed(o))throw new y.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new y.ErrnoError(70);if(h!=0&&h!=1&&h!=2)throw new y.ErrnoError(28);return o.position=o.stream_ops.llseek(o,a,h),o.ungotten=[],o.position},read(o,a,h,p,v){if(p<0||v<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===1)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.read)throw new y.ErrnoError(28);var A=typeof v<"u";if(!A)v=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var w=o.stream_ops.read(o,a,h,p,v);return A||(o.position+=w),w},write(o,a,h,p,v,A){if(p<0||v<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===0)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.write)throw new y.ErrnoError(28);o.seekable&&o.flags&1024&&y.llseek(o,0,2);var w=typeof v<"u";if(!w)v=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var P=o.stream_ops.write(o,a,h,p,v,A);return w||(o.position+=P),P},mmap(o,a,h,p,v){if((p&2)!==0&&(v&2)===0&&(o.flags&2097155)!==2)throw new y.ErrnoError(2);if((o.flags&2097155)===1)throw new y.ErrnoError(2);if(!o.stream_ops.mmap)throw new y.ErrnoError(43);if(!a)throw new y.ErrnoError(28);return o.stream_ops.mmap(o,a,h,p,v)},msync(o,a,h,p,v){return o.stream_ops.msync?o.stream_ops.msync(o,a,h,p,v):0},ioctl(o,a,h){if(!o.stream_ops.ioctl)throw new y.ErrnoError(59);return o.stream_ops.ioctl(o,a,h)},readFile(o,a={}){a.flags=a.flags??0,a.encoding=a.encoding??"binary",a.encoding!=="utf8"&&a.encoding!=="binary"&&O(`Invalid encoding type "${a.encoding}"`);var h=y.open(o,a.flags),p=y.stat(o),v=p.size,A=new Uint8Array(v);return y.read(h,A,0,v,0),a.encoding==="utf8"&&(A=_e(A)),y.close(h),A},writeFile(o,a,h={}){h.flags=h.flags??577;var p=y.open(o,h.flags,h.mode);a=It(a),y.write(p,a,0,a.byteLength,void 0,h.canOwn),y.close(p)},cwd:()=>y.currentPath,chdir(o){var a=y.lookupPath(o,{follow:!0});if(a.node===null)throw new y.ErrnoError(44);if(!y.isDir(a.node.mode))throw new y.ErrnoError(54);var h=y.nodePermissions(a.node,"x");if(h)throw new y.ErrnoError(h);y.currentPath=a.path},createDefaultDirectories(){y.mkdir("/tmp"),y.mkdir("/home"),y.mkdir("/home/web_user")},createDefaultDevices(){y.mkdir("/dev"),y.registerDevice(y.makedev(1,3),{read:()=>0,write:(p,v,A,w,P)=>w,llseek:()=>0}),y.mkdev("/dev/null",y.makedev(1,3)),kt.register(y.makedev(5,0),kt.default_tty_ops),kt.register(y.makedev(6,0),kt.default_tty1_ops),y.mkdev("/dev/tty",y.makedev(5,0)),y.mkdev("/dev/tty1",y.makedev(6,0));var o=new Uint8Array(1024),a=0,h=()=>(a===0&&(Zt(o),a=o.byteLength),o[--a]);y.createDevice("/dev","random",h),y.createDevice("/dev","urandom",h),y.mkdir("/dev/shm"),y.mkdir("/dev/shm/tmp")},createSpecialDirectories(){y.mkdir("/proc");var o=y.mkdir("/proc/self");y.mkdir("/proc/self/fd"),y.mount({mount(){var a=y.createNode(o,"fd",16895,73);return a.stream_ops={llseek:rt.stream_ops.llseek},a.node_ops={lookup(h,p){var v=+p,A=y.getStreamChecked(v),w={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>A.path},id:v+1};return w.parent=w,w},readdir(){return Array.from(y.streams.entries()).filter(([h,p])=>p).map(([h,p])=>h.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(o,a,h){o?y.createDevice("/dev","stdin",o):y.symlink("/dev/tty","/dev/stdin"),a?y.createDevice("/dev","stdout",null,a):y.symlink("/dev/tty","/dev/stdout"),h?y.createDevice("/dev","stderr",null,h):y.symlink("/dev/tty1","/dev/stderr");var p=y.open("/dev/stdin",0),v=y.open("/dev/stdout",1),A=y.open("/dev/stderr",1)},staticInit(){y.nameTable=new Array(4096),y.mount(rt,{},"/"),y.createDefaultDirectories(),y.createDefaultDevices(),y.createSpecialDirectories(),y.filesystems={MEMFS:rt}},init(o,a,h){y.initialized=!0,o??=e.stdin,a??=e.stdout,h??=e.stderr,y.createStandardStreams(o,a,h)},quit(){y.initialized=!1;for(var o of y.streams)o&&y.close(o)},findObject(o,a){var h=y.analyzePath(o,a);return h.exists?h.object:null},analyzePath(o,a){try{var h=y.lookupPath(o,{follow:!a});o=h.path}catch{}var p={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var h=y.lookupPath(o,{parent:!0});p.parentExists=!0,p.parentPath=h.path,p.parentObject=h.node,p.name=mt.basename(o),h=y.lookupPath(o,{follow:!a}),p.exists=!0,p.path=h.path,p.object=h.node,p.name=h.node.name,p.isRoot=h.path==="/"}catch(v){p.error=v.errno}return p},createPath(o,a,h,p){o=typeof o=="string"?o:y.getPath(o);for(var v=a.split("/").reverse();v.length;){var A=v.pop();if(A){var w=mt.join2(o,A);try{y.mkdir(w)}catch(P){if(P.errno!=20)throw P}o=w}}return w},createFile(o,a,h,p,v){var A=mt.join2(typeof o=="string"?o:y.getPath(o),a),w=Wt(p,v);return y.create(A,w)},createDataFile(o,a,h,p,v,A){var w=a;o&&(o=typeof o=="string"?o:y.getPath(o),w=a?mt.join2(o,a):o);var P=Wt(p,v),D=y.create(w,P);if(h){h=It(h),y.chmod(D,P|146);var B=y.open(D,577);y.write(B,h,0,h.length,0,A),y.close(B),y.chmod(D,P)}},createDevice(o,a,h,p){var v=mt.join2(typeof o=="string"?o:y.getPath(o),a),A=Wt(!!h,!!p);y.createDevice.major??=64;var w=y.makedev(y.createDevice.major++,0);return y.registerDevice(w,{open(P){P.seekable=!1},close(P){p?.buffer?.length&&p(10)},read(P,D,B,H,ot){for(var Q=0,Z=0;Z<H;Z++){var lt;try{lt=h()}catch{throw new y.ErrnoError(29)}if(lt===void 0&&Q===0)throw new y.ErrnoError(6);if(lt==null)break;Q++,D[B+Z]=lt}return Q&&(P.node.atime=Date.now()),Q},write(P,D,B,H,ot){for(var Q=0;Q<H;Q++)try{p(D[B+Q])}catch{throw new y.ErrnoError(29)}return H&&(P.node.mtime=P.node.ctime=Date.now()),Q}}),y.mkdev(v,A,w)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(globalThis.XMLHttpRequest)O("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{o.contents=x(o.url)}catch{throw new y.ErrnoError(29)}},createLazyFile(o,a,h,p,v){class A{lengthKnown=!1;chunks=[];get(Q){if(!(Q>this.length-1||Q<0)){var Z=Q%this.chunkSize,lt=Q/this.chunkSize|0;return this.getter(lt)[Z]}}setDataGetter(Q){this.getter=Q}cacheLength(){var Q=new XMLHttpRequest;Q.open("HEAD",h,!1),Q.send(null),Q.status>=200&&Q.status<300||Q.status===304||O("Couldn't load "+h+". Status: "+Q.status);var Z=Number(Q.getResponseHeader("Content-length")),lt,Tt=(lt=Q.getResponseHeader("Accept-Ranges"))&&lt==="bytes",zt=(lt=Q.getResponseHeader("Content-Encoding"))&&lt==="gzip",Bt=1024*1024;Tt||(Bt=Z);var re=(Ie,Ke)=>{Ie>Ke&&O(`invalid range (${Ie}, ${Ke}) or no bytes requested!`),Ke>Z-1&&O(`only ${Z} bytes available! programmer error!`);var Yt=new XMLHttpRequest;return Yt.open("GET",h,!1),Z!==Bt&&Yt.setRequestHeader("Range","bytes="+Ie+"-"+Ke),Yt.responseType="arraybuffer",Yt.overrideMimeType&&Yt.overrideMimeType("text/plain; charset=x-user-defined"),Yt.send(null),Yt.status>=200&&Yt.status<300||Yt.status===304||O("Couldn't load "+h+". Status: "+Yt.status),Yt.response!==void 0?new Uint8Array(Yt.response||[]):bt(Yt.responseText??"",!0)},$t=this;$t.setDataGetter(Ie=>{var Ke=Ie*Bt,Yt=(Ie+1)*Bt-1;return Yt=Math.min(Yt,Z-1),typeof $t.chunks[Ie]>"u"&&($t.chunks[Ie]=re(Ke,Yt)),typeof $t.chunks[Ie]>"u"&&O("doXHR failed!"),$t.chunks[Ie]}),(zt||!Z)&&(Bt=Z=1,Z=this.getter(0).length,Bt=Z,M("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Z,this._chunkSize=Bt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){r||O("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var w=new A,P={isDevice:!1,contents:w}}else var P={isDevice:!1,url:h};var D=y.createFile(o,a,P,p,v);P.contents?D.contents=P.contents:P.url&&(D.contents=null,D.url=P.url),Object.defineProperties(D,{usedBytes:{get:function(){return this.contents.length}}});var B={};for(let[ot,Q]of Object.entries(D.stream_ops))B[ot]=(...Z)=>(y.forceLoadFile(D),Q(...Z));function H(ot,Q,Z,lt,Tt){var zt=ot.node.contents;if(Tt>=zt.length)return 0;var Bt=Math.min(zt.length-Tt,lt);if(zt.slice)for(var re=0;re<Bt;re++)Q[Z+re]=zt[Tt+re];else for(var re=0;re<Bt;re++)Q[Z+re]=zt.get(Tt+re);return Bt}return B.read=(ot,Q,Z,lt,Tt)=>(y.forceLoadFile(D),H(ot,Q,Z,lt,Tt)),B.mmap=(ot,Q,Z,lt,Tt)=>{y.forceLoadFile(D);var zt=Se(Q);if(!zt)throw new y.ErrnoError(48);return H(ot,pt,zt,Q,Z),{ptr:zt,allocated:!0}},D.stream_ops=B,D}},wt=(o,a,h)=>(o>>>=0,o?_e(Dt,o,a,h):""),St={currentUmask:18,calculateAt(o,a,h){if(mt.isAbs(a))return a;var p;if(o===-100)p=y.cwd();else{var v=St.getStreamFromFD(o);p=v.path}if(a.length==0){if(!h)throw new y.ErrnoError(44);return p}return p+"/"+a},writeStat(o,a){et[o>>>2>>>0]=a.dev,et[o+4>>>2>>>0]=a.mode,et[o+8>>>2>>>0]=a.nlink,et[o+12>>>2>>>0]=a.uid,et[o+16>>>2>>>0]=a.gid,et[o+20>>>2>>>0]=a.rdev,xt[o+24>>>3>>>0]=BigInt(a.size),q[o+32>>>2>>>0]=4096,q[o+36>>>2>>>0]=a.blocks;var h=a.atime.getTime(),p=a.mtime.getTime(),v=a.ctime.getTime();return xt[o+40>>>3>>>0]=BigInt(Math.floor(h/1e3)),et[o+48>>>2>>>0]=h%1e3*1e3*1e3,xt[o+56>>>3>>>0]=BigInt(Math.floor(p/1e3)),et[o+64>>>2>>>0]=p%1e3*1e3*1e3,xt[o+72>>>3>>>0]=BigInt(Math.floor(v/1e3)),et[o+80>>>2>>>0]=v%1e3*1e3*1e3,xt[o+88>>>3>>>0]=BigInt(a.ino),0},writeStatFs(o,a){et[o+4>>>2>>>0]=a.bsize,et[o+60>>>2>>>0]=a.bsize,xt[o+8>>>3>>>0]=BigInt(a.blocks),xt[o+16>>>3>>>0]=BigInt(a.bfree),xt[o+24>>>3>>>0]=BigInt(a.bavail),xt[o+32>>>3>>>0]=BigInt(a.files),xt[o+40>>>3>>>0]=BigInt(a.ffree),et[o+48>>>2>>>0]=a.fsid,et[o+64>>>2>>>0]=a.flags,et[o+56>>>2>>>0]=a.namelen},doMsync(o,a,h,p,v){if(!y.isFile(a.node.mode))throw new y.ErrnoError(43);if(p&2)return 0;var A=Dt.slice(o,o+h);y.msync(a,A,v,h,p)},getStreamFromFD(o){var a=y.getStreamChecked(o);return a},varargs:void 0,getStr(o){var a=wt(o);return a}};function fi(o,a,h){h>>>=0,St.varargs=h;try{var p=St.getStreamFromFD(o);switch(a){case 0:{var v=ae();if(v<0)return-28;for(;y.streams[v];)v++;var A;return A=y.dupStream(p,v),A.fd}case 1:case 2:return 0;case 3:return p.flags;case 4:{var v=ae(),w=289792;return p.flags=p.flags&~w|v&w,0}case 12:{var v=le(),P=0;return ht[v+P>>>1>>>0]=2,0}case 13:case 14:return 0}return-28}catch(D){if(typeof y>"u"||D.name!=="ErrnoError")throw D;return-D.errno}}function or(o,a){a>>>=0;try{return St.writeStat(a,y.fstat(o))}catch(h){if(typeof y>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function ar(o,a,h){h>>>=0,St.varargs=h;try{var p=St.getStreamFromFD(o);switch(a){case 21509:return p.tty?0:-59;case 21505:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcgets){var v=p.tty.ops.ioctl_tcgets(p),A=le();q[A>>>2>>>0]=v.c_iflag||0,q[A+4>>>2>>>0]=v.c_oflag||0,q[A+8>>>2>>>0]=v.c_cflag||0,q[A+12>>>2>>>0]=v.c_lflag||0;for(var w=0;w<32;w++)pt[A+w+17>>>0]=v.c_cc[w]||0;return 0}return 0}case 21510:case 21511:case 21512:return p.tty?0:-59;case 21506:case 21507:case 21508:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tcsets){for(var A=le(),P=q[A>>>2>>>0],D=q[A+4>>>2>>>0],B=q[A+8>>>2>>>0],H=q[A+12>>>2>>>0],ot=[],w=0;w<32;w++)ot.push(pt[A+w+17>>>0]);return p.tty.ops.ioctl_tcsets(p.tty,a,{c_iflag:P,c_oflag:D,c_cflag:B,c_lflag:H,c_cc:ot})}return 0}case 21519:{if(!p.tty)return-59;var A=le();return q[A>>>2>>>0]=0,0}case 21520:return p.tty?-28:-59;case 21537:case 21531:{var A=le();return y.ioctl(p,a,A)}case 21523:{if(!p.tty)return-59;if(p.tty.ops.ioctl_tiocgwinsz){var Q=p.tty.ops.ioctl_tiocgwinsz(p.tty),A=le();ht[A>>>1>>>0]=Q[0],ht[A+2>>>1>>>0]=Q[1]}return 0}case 21524:return p.tty?0:-59;case 21515:return p.tty?0:-59;default:return-28}}catch(Z){if(typeof y>"u"||Z.name!=="ErrnoError")throw Z;return-Z.errno}}function Vn(o,a){o>>>=0,a>>>=0;try{return o=St.getStr(o),St.writeStat(a,y.lstat(o))}catch(h){if(typeof y>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}function lr(o,a,h,p){a>>>=0,h>>>=0;try{a=St.getStr(a);var v=p&256,A=p&4096;return p=p&-6401,a=St.calculateAt(o,a,A),St.writeStat(h,v?y.lstat(a):y.stat(a))}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function cr(o,a,h,p){a>>>=0,p>>>=0,St.varargs=p;try{a=St.getStr(a),a=St.calculateAt(o,a);var v=p?ae():0;return h&64&&(v&=~St.currentUmask),y.open(a,h,v).fd}catch(A){if(typeof y>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function pi(o,a){o>>>=0,a>>>=0;try{return o=St.getStr(o),St.writeStat(a,y.stat(o))}catch(h){if(typeof y>"u"||h.name!=="ErrnoError")throw h;return-h.errno}}var He=()=>O(""),Lt=o=>{o>>>=0;for(var a="";;){var h=Dt[o++>>>0];if(!h)return a;a+=String.fromCharCode(h)}},Xe={},$e={},An={},Sn=class extends Error{constructor(a){super(a),this.name="BindingError"}},yt=o=>{throw new Sn(o)};function Hn(o,a,h={}){var p=a.name;if(o||yt(`type "${p}" must have a positive integer typeid pointer`),$e.hasOwnProperty(o)){if(h.ignoreDuplicateRegistrations)return;yt(`Cannot register type '${p}' twice`)}if($e[o]=a,delete An[o],Xe.hasOwnProperty(o)){var v=Xe[o];delete Xe[o],v.forEach(A=>A())}}function ie(o,a,h={}){return Hn(o,a,h)}var Xn=(o,a,h)=>{switch(a){case 1:return h?p=>pt[p>>>0]:p=>Dt[p>>>0];case 2:return h?p=>ht[p>>>1>>>0]:p=>Gt[p>>>1>>>0];case 4:return h?p=>q[p>>>2>>>0]:p=>et[p>>>2>>>0];case 8:return h?p=>xt[p>>>3>>>0]:p=>Kt[p>>>3>>>0];default:throw new TypeError(`invalid integer width (${a}): ${o}`)}},ha=function(o,a,h,p,v){o>>>=0,a>>>=0,h>>>=0,a=Lt(a);let A=p===0n,w=P=>P;if(A){let P=h*8;w=D=>BigInt.asUintN(P,D),v=w(v)}ie(o,{name:a,fromWireType:w,toWireType:(P,D)=>(typeof D=="number"&&(D=BigInt(D)),D),readValueFromPointer:Xn(a,h,!A),destructorFunction:null})};function ua(o,a,h,p){o>>>=0,a>>>=0,a=Lt(a),ie(o,{name:a,fromWireType:function(v){return!!v},toWireType:function(v,A){return A?h:p},readValueFromPointer:function(v){return this.fromWireType(Dt[v>>>0])},destructorFunction:null})}var fa=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),dr=o=>{function a(h){return h.$$.ptrType.registeredClass.name}yt(a(o)+" instance already deleted")},hr=!1,Ts=o=>{},pa=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},bs=o=>{o.count.value-=1;var a=o.count.value===0;a&&pa(o)},$n=o=>globalThis.FinalizationRegistry?(hr=new FinalizationRegistry(a=>{bs(a.$$)}),$n=a=>{var h=a.$$,p=!!h.smartPtr;if(p){var v={$$:h};hr.register(a,v,a)}return a},Ts=a=>hr.unregister(a),$n(o)):($n=a=>a,o),_i=[],_a=()=>{for(;_i.length;){var o=_i.pop();o.$$.deleteScheduled=!1,o.delete()}},ws,ma=()=>{let o=mi.prototype;Object.assign(o,{isAliasOf(h){if(!(this instanceof mi)||!(h instanceof mi))return!1;var p=this.$$.ptrType.registeredClass,v=this.$$.ptr;h.$$=h.$$;for(var A=h.$$.ptrType.registeredClass,w=h.$$.ptr;p.baseClass;)v=p.upcast(v),p=p.baseClass;for(;A.baseClass;)w=A.upcast(w),A=A.baseClass;return p===A&&v===w},clone(){if(this.$$.ptr||dr(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var h=$n(Object.create(Object.getPrototypeOf(this),{$$:{value:fa(this.$$)}}));return h.$$.count.value+=1,h.$$.deleteScheduled=!1,h},delete(){this.$$.ptr||dr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&yt("Object already scheduled for deletion"),Ts(this),bs(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||dr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&yt("Object already scheduled for deletion"),_i.push(this),_i.length===1&&ws&&ws(_a),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(o[a]=o.delete)};function mi(){}var gi=(o,a)=>Object.defineProperty(a,"name",{value:o}),Cs={},ga=(o,a,h)=>{if(o[a].overloadTable===void 0){var p=o[a];o[a]=function(...v){return o[a].overloadTable.hasOwnProperty(v.length)||yt(`Function '${h}' called with an invalid number of arguments (${v.length}) - expects one of (${o[a].overloadTable})!`),o[a].overloadTable[v.length].apply(this,v)},o[a].overloadTable=[],o[a].overloadTable[p.argCount]=p}},qn=(o,a,h)=>{e.hasOwnProperty(o)?((h===void 0||e[o].overloadTable!==void 0&&e[o].overloadTable[h]!==void 0)&&yt(`Cannot register public name '${o}' twice`),ga(e,o,o),e[o].overloadTable.hasOwnProperty(h)&&yt(`Cannot register multiple overloads of a function with the same number of arguments (${h})!`),e[o].overloadTable[h]=a):(e[o]=a,e[o].argCount=h)},ya=48,va=57,xa=o=>{o=o.replace(/[^a-zA-Z0-9_]/g,"$");var a=o.charCodeAt(0);return a>=ya&&a<=va?`_${o}`:o};function Ea(o,a,h,p,v,A,w,P){this.name=o,this.constructor=a,this.instancePrototype=h,this.rawDestructor=p,this.baseClass=v,this.getActualType=A,this.upcast=w,this.downcast=P,this.pureVirtualFunctions=[]}var yi=(o,a,h)=>{for(;a!==h;)a.upcast||yt(`Expected null or instance of ${h.name}, got an instance of ${a.name}`),o=a.upcast(o),a=a.baseClass;return o},ur=o=>{if(o===null)return"null";var a=typeof o;return a==="object"||a==="array"||a==="function"?o.toString():""+o};function Ma(o,a){if(a===null)return this.isReference&&yt(`null is not a valid ${this.name}`),0;a.$$||yt(`Cannot pass "${ur(a)}" as a ${this.name}`),a.$$.ptr||yt(`Cannot pass deleted object as a pointer of type ${this.name}`);var h=a.$$.ptrType.registeredClass,p=yi(a.$$.ptr,h,this.registeredClass);return p}function Aa(o,a){var h;if(a===null)return this.isReference&&yt(`null is not a valid ${this.name}`),this.isSmartPointer?(h=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,h),h):0;(!a||!a.$$)&&yt(`Cannot pass "${ur(a)}" as a ${this.name}`),a.$$.ptr||yt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&yt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var p=a.$$.ptrType.registeredClass;if(h=yi(a.$$.ptr,p,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&yt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?h=a.$$.smartPtr:yt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:h=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)h=a.$$.smartPtr;else{var v=a.clone();h=this.rawShare(h,me.toHandle(()=>v.delete())),o!==null&&o.push(this.rawDestructor,h)}break;default:yt("Unsupported sharing policy")}return h}function Sa(o,a){if(a===null)return this.isReference&&yt(`null is not a valid ${this.name}`),0;a.$$||yt(`Cannot pass "${ur(a)}" as a ${this.name}`),a.$$.ptr||yt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&yt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var h=a.$$.ptrType.registeredClass,p=yi(a.$$.ptr,h,this.registeredClass);return p}function vi(o){return this.fromWireType(et[o>>>2>>>0])}var Is=(o,a,h)=>{if(a===h)return o;if(h.baseClass===void 0)return null;var p=Is(o,a,h.baseClass);return p===null?null:h.downcast(p)},Ta={},ba=(o,a)=>{for(a===void 0&&yt("ptr should not be undefined");o.baseClass;)a=o.upcast(a),o=o.baseClass;return a},wa=(o,a)=>(a=ba(o,a),Ta[a]),Ca=class extends Error{constructor(a){super(a),this.name="InternalError"}},xi=o=>{throw new Ca(o)},Ei=(o,a)=>{(!a.ptrType||!a.ptr)&&xi("makeClassHandle requires ptr and ptrType");var h=!!a.smartPtrType,p=!!a.smartPtr;return h!==p&&xi("Both smartPtrType and smartPtr must be specified"),a.count={value:1},$n(Object.create(o,{$$:{value:a,writable:!0}}))};function Ia(o){var a=this.getPointee(o);if(!a)return this.destructor(o),null;var h=wa(this.registeredClass,a);if(h!==void 0){if(h.$$.count.value===0)return h.$$.ptr=a,h.$$.smartPtr=o,h.clone();var p=h.clone();return this.destructor(o),p}function v(){return this.isSmartPointer?Ei(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:o}):Ei(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var A=this.registeredClass.getActualType(a),w=Cs[A];if(!w)return v.call(this);var P;this.isConst?P=w.constPointerType:P=w.pointerType;var D=Is(a,this.registeredClass,P.registeredClass);return D===null?v.call(this):this.isSmartPointer?Ei(P.registeredClass.instancePrototype,{ptrType:P,ptr:D,smartPtrType:this,smartPtr:o}):Ei(P.registeredClass.instancePrototype,{ptrType:P,ptr:D})}var Pa=()=>{Object.assign(Mi.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},readValueFromPointer:vi,fromWireType:Ia})};function Mi(o,a,h,p,v,A,w,P,D,B,H){this.name=o,this.registeredClass=a,this.isReference=h,this.isConst=p,this.isSmartPointer=v,this.pointeeType=A,this.sharingPolicy=w,this.rawGetPointee=P,this.rawConstructor=D,this.rawShare=B,this.rawDestructor=H,!v&&a.baseClass===void 0?p?(this.toWireType=Ma,this.destructorFunction=null):(this.toWireType=Sa,this.destructorFunction=null):this.toWireType=Aa}var Ps=(o,a,h)=>{e.hasOwnProperty(o)||xi("Replacing nonexistent public symbol"),e[o].overloadTable!==void 0&&h!==void 0?e[o].overloadTable[h]=a:(e[o]=a,e[o].argCount=h)},Rs=[],Ls=o=>{var a=Rs[o];return a||(Rs[o]=a=Xs.get(o)),a},Ra=(o,a,h=[],p=!1)=>{var v=Ls(a),A=v(...h);function w(P){return o[0]=="p"?P>>>0:P}return w(A)},La=(o,a,h=!1)=>(...p)=>Ra(o,a,p,h),fn=(o,a,h=!1)=>{o=Lt(o);function p(){if(o.includes("p"))return La(o,a,h);var A=Ls(a);return A}var v=p();return typeof v!="function"&&yt(`unknown function pointer with signature ${o}: ${a}`),v};class Da extends Error{}var Ds=o=>{var a=zs(o),h=Lt(a);return qe(a),h},Ai=(o,a)=>{var h=[],p={};function v(A){if(!p[A]&&!$e[A]){if(An[A]){An[A].forEach(v);return}h.push(A),p[A]=!0}}throw a.forEach(v),new Da(`${o}: `+h.map(Ds).join([", "]))},Si=(o,a,h)=>{o.forEach(P=>An[P]=a);function p(P){var D=h(P);D.length!==o.length&&xi("Mismatched type converter count");for(var B=0;B<o.length;++B)ie(o[B],D[B])}var v=new Array(a.length),A=[],w=0;for(let[P,D]of a.entries())$e.hasOwnProperty(D)?v[P]=$e[D]:(A.push(D),Xe.hasOwnProperty(D)||(Xe[D]=[]),Xe[D].push(()=>{v[P]=$e[D],++w,w===A.length&&p(v)}));A.length===0&&p(v)};function Na(o,a,h,p,v,A,w,P,D,B,H,ot,Q){o>>>=0,a>>>=0,h>>>=0,p>>>=0,v>>>=0,A>>>=0,w>>>=0,P>>>=0,D>>>=0,B>>>=0,H>>>=0,ot>>>=0,Q>>>=0,H=Lt(H),A=fn(v,A),P&&=fn(w,P),B&&=fn(D,B),Q=fn(ot,Q);var Z=xa(H);qn(Z,function(){Ai(`Cannot construct ${H} due to unbound types`,[p])}),Si([o,a,h],p?[p]:[],lt=>{lt=lt[0];var Tt,zt;p?(Tt=lt.registeredClass,zt=Tt.instancePrototype):zt=mi.prototype;var Bt=gi(H,function(...vr){if(Object.getPrototypeOf(this)!==re)throw new Sn(`Use 'new' to construct ${H}`);if($t.constructor_body===void 0)throw new Sn(`${H} has no accessible constructor`);var qs=$t.constructor_body[vr.length];if(qs===void 0)throw new Sn(`Tried to invoke ctor of ${H} with invalid number of parameters (${vr.length}) - expected (${Object.keys($t.constructor_body).toString()}) parameters instead!`);return qs.apply(this,vr)}),re=Object.create(zt,{constructor:{value:Bt}});Bt.prototype=re;var $t=new Ea(H,Bt,re,Q,Tt,A,P,B);$t.baseClass&&($t.baseClass.__derivedClasses??=[],$t.baseClass.__derivedClasses.push($t));var Ie=new Mi(H,$t,!0,!1,!1),Ke=new Mi(H+"*",$t,!1,!1,!1),Yt=new Mi(H+" const*",$t,!1,!0,!1);return Cs[o]={pointerType:Ke,constPointerType:Yt},Ps(Z,Bt),[Ie,Ke,Yt]})}var fr=o=>{for(;o.length;){var a=o.pop(),h=o.pop();h(a)}},Ns=(o,a,h)=>(o instanceof Object||yt(`${h} with invalid "this": ${o}`),o instanceof a.registeredClass.constructor||yt(`${h} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||yt(`cannot call emscripten binding method ${h} on deleted object`),yi(o.$$.ptr,o.$$.ptrType.registeredClass,a.registeredClass)),Ua=function(o,a,h,p,v,A,w,P,D,B){o>>>=0,a>>>=0,h>>>=0,p>>>=0,v>>>=0,A>>>=0,w>>>=0,P>>>=0,D>>>=0,B>>>=0,a=Lt(a),v=fn(p,v),Si([],[o],H=>{H=H[0];var ot=`${H.name}.${a}`,Q={get(){Ai(`Cannot access ${ot} due to unbound types`,[h,w])},enumerable:!0,configurable:!0};return D?Q.set=()=>Ai(`Cannot access ${ot} due to unbound types`,[h,w]):Q.set=Z=>yt(ot+" is a read-only property"),Object.defineProperty(H.registeredClass.instancePrototype,a,Q),Si([],D?[h,w]:[h],Z=>{var lt=Z[0],Tt={get(){var Bt=Ns(this,H,ot+" getter");return lt.fromWireType(v(A,Bt))},enumerable:!0};if(D){D=fn(P,D);var zt=Z[1];Tt.set=function(Bt){var re=Ns(this,H,ot+" setter"),$t=[];D(B,re,zt.toWireType($t,Bt)),fr($t)}}return Object.defineProperty(H.registeredClass.instancePrototype,a,Tt),[]}),[]})},Us=[],nn=[0,1,,1,null,1,!0,1,!1,1];function pr(o){if(o>>>=0,o>9&&--nn[o+1]===0){var a=nn[o];nn[o]=void 0,Us.push(o)}}var me={toValue:o=>(o||yt(`Cannot use deleted val. handle = ${o}`),nn[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Us.pop()||nn.length;return nn[a]=o,nn[a+1]=1,a}}}},Oa={name:"emscripten::val",fromWireType:o=>{var a=me.toValue(o);return pr(o),a},toWireType:(o,a)=>me.toHandle(a),readValueFromPointer:vi,destructorFunction:null};function Fa(o){return o>>>=0,ie(o,Oa)}var _r=(o,a,h)=>{switch(a){case 1:return h?function(p){return this.fromWireType(pt[p>>>0])}:function(p){return this.fromWireType(Dt[p>>>0])};case 2:return h?function(p){return this.fromWireType(ht[p>>>1>>>0])}:function(p){return this.fromWireType(Gt[p>>>1>>>0])};case 4:return h?function(p){return this.fromWireType(q[p>>>2>>>0])}:function(p){return this.fromWireType(et[p>>>2>>>0])};default:throw new TypeError(`invalid integer width (${a}): ${o}`)}};function Ba(o){return o===0?"object":o===1?"number":"string"}function Ga(o,a,h,p,v){o>>>=0,a>>>=0,h>>>=0,a=Lt(a);let A=Ba(v);switch(A){case"object":{let B=function(){};B.values={},ie(o,{name:a,constructor:B,valueType:A,fromWireType:function(H){return this.constructor.values[H]},toWireType:(H,ot)=>ot.value,readValueFromPointer:_r(a,h,p),destructorFunction:null}),qn(a,B);break}case"number":{var w={};ie(o,{name:a,keysMap:w,valueType:A,fromWireType:B=>B,toWireType:(B,H)=>H,readValueFromPointer:_r(a,h,p),destructorFunction:null}),qn(a,w),delete e[a].argCount;break}case"string":{var P={},D={},w={};ie(o,{name:a,valuesMap:P,reverseMap:D,keysMap:w,valueType:A,fromWireType:function(H){return this.reverseMap[H]},toWireType:function(H,ot){return this.valuesMap[ot]},readValueFromPointer:_r(a,h,p),destructorFunction:null}),qn(a,w),delete e[a].argCount;break}}}var Os=(o,a)=>{var h=$e[o];return h===void 0&&yt(`${a} has unknown type ${Ds(o)}`),h};function ka(o,a,h){o>>>=0,a>>>=0;var p=Os(o,"enum");switch(a=Lt(a),p.valueType){case"object":{var v=p.constructor,A=Object.create(p.constructor.prototype,{value:{value:h},constructor:{value:gi(`${p.name}_${a}`,function(){})}});v.values[h]=A,v[a]=A;break}case"number":{p.keysMap[a]=h;break}case"string":{p.valuesMap[a]=h,p.reverseMap[h]=a,p.keysMap[a]=a;break}}}var Wa=(o,a)=>{switch(a){case 4:return function(h){return this.fromWireType(qt[h>>>2>>>0])};case 8:return function(h){return this.fromWireType(Ft[h>>>3>>>0])};default:throw new TypeError(`invalid float width (${a}): ${o}`)}},za=function(o,a,h){o>>>=0,a>>>=0,h>>>=0,a=Lt(a),ie(o,{name:a,fromWireType:p=>p,toWireType:(p,v)=>v,readValueFromPointer:Wa(a,h),destructorFunction:null})};function Fs(o){for(var a=1;a<o.length;++a)if(o[a]!==null&&o[a].destructorFunction===void 0)return!0;return!1}function Ya(o,a,h,p){var v=Fs(o),A=o.length-2,w=[],P=["fn"];a&&P.push("thisWired");for(var D=0;D<A;++D)w.push(`arg${D}`),P.push(`arg${D}Wired`);w=w.join(","),P=P.join(",");var B=`return function (${w}) {
`;v&&(B+=`var destructors = [];
`);var H=v?"destructors":"null",ot=["humanName","throwBindingError","invoker","fn","runDestructors","fromRetWire","toClassParamWire"];a&&(B+=`var thisWired = toClassParamWire(${H}, this);
`);for(var D=0;D<A;++D){var Q=`toArg${D}Wire`;B+=`var arg${D}Wired = ${Q}(${H}, arg${D});
`,ot.push(Q)}if(B+=(h||p?"var rv = ":"")+`invoker(${P});
`,v)B+=`runDestructors(destructors);
`;else for(var D=a?1:2;D<o.length;++D){var Z=D===1?"thisWired":"arg"+(D-2)+"Wired";o[D].destructorFunction!==null&&(B+=`${Z}_dtor(${Z});
`,ot.push(`${Z}_dtor`))}return h&&(B+=`var ret = fromRetWire(rv);
return ret;
`),B+=`}
`,new Function(ot,B)}function Va(o,a,h,p,v,A){var w=a.length;w<2&&yt("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var P=a[1]!==null&&h!==null,D=Fs(a),B=!a[0].isVoid,H=a[0],ot=a[1],Q=[o,yt,p,v,fr,H.fromWireType.bind(H),ot?.toWireType.bind(ot)],Z=2;Z<w;++Z){var lt=a[Z];Q.push(lt.toWireType.bind(lt))}if(!D)for(var Z=P?1:2;Z<a.length;++Z)a[Z].destructorFunction!==null&&Q.push(a[Z].destructorFunction);var zt=Ya(a,P,B,A)(...Q);return gi(o,zt)}var Ha=(o,a)=>{for(var h=[],p=0;p<o;p++)h.push(et[a+p*4>>>2>>>0]);return h},Xa=o=>{o=o.trim();let a=o.indexOf("(");return a===-1?o:o.slice(0,a)};function $a(o,a,h,p,v,A,w,P){o>>>=0,h>>>=0,p>>>=0,v>>>=0,A>>>=0;var D=Ha(a,h);o=Lt(o),o=Xa(o),v=fn(p,v,w),qn(o,function(){Ai(`Cannot call ${o} due to unbound types`,D)},a-1),Si([],D,B=>{var H=[B[0],null].concat(B.slice(1));return Ps(o,Va(o,H,null,v,A,w),a-1),[]})}var qa=function(o,a,h,p,v){o>>>=0,a>>>=0,h>>>=0,a=Lt(a);let A=p===0,w=D=>D;if(A){var P=32-8*h;w=D=>D<<P>>>P,v=w(v)}ie(o,{name:a,fromWireType:w,toWireType:(D,B)=>B,readValueFromPointer:Xn(a,h,p!==0),destructorFunction:null})};function Ka(o,a,h){o>>>=0,h>>>=0;var p=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],v=p[a];function A(w){var P=et[w>>>2>>>0],D=et[w+4>>>2>>>0];return new v(pt.buffer,D,P)}h=Lt(h),ie(o,{name:h,fromWireType:A,readValueFromPointer:A},{ignoreDuplicateRegistrations:!0})}var rn=(o,a,h)=>gt(o,Dt,a,h);function Za(o,a){o>>>=0,a>>>=0,a=Lt(a);var h=!0;ie(o,{name:a,fromWireType(p){var v=et[p>>>2>>>0],A=p+4,w;if(h)w=wt(A,v,!0);else{w="";for(var P=0;P<v;++P)w+=String.fromCharCode(Dt[A+P>>>0])}return qe(p),w},toWireType(p,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var A,w=typeof v=="string";w||ArrayBuffer.isView(v)&&v.BYTES_PER_ELEMENT==1||yt("Cannot pass non-string to std::string"),h&&w?A=Ae(v):A=v.length;var P=bi(4+A+1),D=P+4;if(et[P>>>2>>>0]=A,w)if(h)rn(v,D,A+1);else for(var B=0;B<A;++B){var H=v.charCodeAt(B);H>255&&(qe(P),yt("String has UTF-16 code units that do not fit in 8 bits")),Dt[D+B>>>0]=H}else Dt.set(v,D>>>0);return p!==null&&p.push(qe,P),P},readValueFromPointer:vi,destructorFunction(p){qe(p)}})}var Bs=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Ja=(o,a,h)=>{var p=o>>>1,v=Ve(Gt,p,a/2,h);if(v-p>16&&Bs)return Bs.decode(Gt.subarray(p>>>0,v>>>0));for(var A="",w=p;w<v;++w){var P=Gt[w>>>0];A+=String.fromCharCode(P)}return A},Qa=(o,a,h)=>{if(h??=2147483647,h<2)return 0;h-=2;for(var p=a,v=h<o.length*2?h/2:o.length,A=0;A<v;++A){var w=o.charCodeAt(A);ht[a>>>1>>>0]=w,a+=2}return ht[a>>>1>>>0]=0,a-p},ja=o=>o.length*2,tl=(o,a,h)=>{for(var p="",v=o>>>2,A=0;!(A>=a/4);A++){var w=et[v+A>>>0];if(!w&&!h)break;p+=String.fromCodePoint(w)}return p},el=(o,a,h)=>{if(a>>>=0,h??=2147483647,h<4)return 0;for(var p=a,v=p+h-4,A=0;A<o.length;++A){var w=o.codePointAt(A);if(w>65535&&A++,q[a>>>2>>>0]=w,a+=4,a+4>v)break}return q[a>>>2>>>0]=0,a-p},nl=o=>{for(var a=0,h=0;h<o.length;++h){var p=o.codePointAt(h);p>65535&&h++,a+=4}return a};function il(o,a,h){o>>>=0,a>>>=0,h>>>=0,h=Lt(h);var p,v,A;a===2?(p=Ja,v=Qa,A=ja):(p=tl,v=el,A=nl),ie(o,{name:h,fromWireType:w=>{var P=et[w>>>2>>>0],D=p(w+4,P*a,!0);return qe(w),D},toWireType:(w,P)=>{typeof P!="string"&&yt(`Cannot pass non-string to C++ string type ${h}`);var D=A(P),B=bi(4+D+a);return et[B>>>2>>>0]=D/a,v(P,B+4,D+a),w!==null&&w.push(qe,B),B},readValueFromPointer:vi,destructorFunction(w){qe(w)}})}var rl=function(o,a){o>>>=0,a>>>=0,a=Lt(a),ie(o,{isVoid:!0,name:a,fromWireType:()=>{},toWireType:(h,p)=>{}})},mr=[],sl=o=>{var a=mr.length;return mr.push(o),a},ol=(o,a)=>{for(var h=new Array(o),p=0;p<o;++p)h[p]=Os(et[a+p*4>>>2>>>0],`parameter ${p}`);return h},al=(o,a,h)=>{var p=[],v=o(p,h);return p.length&&(et[a>>>2>>>0]=me.toHandle(p)),v},ll={},gr=o=>{var a=ll[o];return a===void 0?Lt(o):a},cl=function(o,a,h){a>>>=0;var p=8,[v,...A]=ol(o,a),w=v.toWireType.bind(v),P=A.map(Z=>Z.readValueFromPointer.bind(Z));o--;var D={toValue:me.toValue},B=P.map((Z,lt)=>{var Tt=`argFromPtr${lt}`;return D[Tt]=Z,`${Tt}(args${lt?"+"+lt*p:""})`}),H;switch(h){case 0:H="toValue(handle)";break;case 2:H="new (toValue(handle))";break;case 3:H="";break;case 1:D.getStringOrSymbol=gr,H="toValue(handle)[getStringOrSymbol(methodName)]";break}H+=`(${B})`,v.isVoid||(D.toReturnWire=w,D.emval_returnValue=al,H=`return emval_returnValue(toReturnWire, destructorsRef, ${H})`),H=`return function (handle, methodName, destructorsRef, args) {
${H}
}`;var ot=new Function(Object.keys(D),H)(...Object.values(D)),Q=`methodCaller<(${A.map(Z=>Z.name)}) => ${v.name}>`;return sl(gi(Q,ot))};function dl(o){return o>>>=0,o?(o=gr(o),me.toHandle(globalThis[o])):me.toHandle(globalThis)}function hl(o){o>>>=0,o>9&&(nn[o+1]+=1)}function ul(o,a,h,p,v){return o>>>=0,a>>>=0,h>>>=0,p>>>=0,v>>>=0,mr[o](a,h,p,v)}function fl(){return me.toHandle([])}function pl(o){return o>>>=0,me.toHandle(gr(o))}function _l(){return me.toHandle({})}function ml(o){o>>>=0;var a=me.toValue(o);fr(a),pr(o)}function gl(o,a,h){o>>>=0,a>>>=0,h>>>=0,o=me.toValue(o),a=me.toValue(a),h=me.toValue(h),o[a]=h}function yl(o,a){o=fe(o),a>>>=0;var h=new Date(o*1e3);q[a>>>2>>>0]=h.getUTCSeconds(),q[a+4>>>2>>>0]=h.getUTCMinutes(),q[a+8>>>2>>>0]=h.getUTCHours(),q[a+12>>>2>>>0]=h.getUTCDate(),q[a+16>>>2>>>0]=h.getUTCMonth(),q[a+20>>>2>>>0]=h.getUTCFullYear()-1900,q[a+24>>>2>>>0]=h.getUTCDay();var p=Date.UTC(h.getUTCFullYear(),0,1,0,0,0,0),v=(h.getTime()-p)/(1e3*60*60*24)|0;q[a+28>>>2>>>0]=v}var vl=o=>o%4===0&&(o%100!==0||o%400===0),xl=[0,31,60,91,121,152,182,213,244,274,305,335],El=[0,31,59,90,120,151,181,212,243,273,304,334],Ml=o=>{var a=vl(o.getFullYear()),h=a?xl:El,p=h[o.getMonth()]+o.getDate()-1;return p},Al=function(o){o>>>=0;var a=(()=>{var h=new Date(q[o+20>>>2>>>0]+1900,q[o+16>>>2>>>0],q[o+12>>>2>>>0],q[o+8>>>2>>>0],q[o+4>>>2>>>0],q[o>>>2>>>0],0);if(isNaN(h.getTime()))return-1;var p=q[o+32>>>2>>>0],v=h.getTimezoneOffset(),A=new Date(h.getFullYear(),0,1),w=new Date(h.getFullYear(),6,1).getTimezoneOffset(),P=A.getTimezoneOffset(),D=Math.min(P,w);if(p<0)q[o+32>>>2>>>0]=+(w!=P&&D==v);else if(p>0!=(D==v)){var B=Math.max(P,w),H=p>0?D:B;h.setTime(h.getTime()+(H-v)*6e4)}q[o+24>>>2>>>0]=h.getDay();var ot=Ml(h)|0;return q[o+28>>>2>>>0]=ot,q[o>>>2>>>0]=h.getSeconds(),q[o+4>>>2>>>0]=h.getMinutes(),q[o+8>>>2>>>0]=h.getHours(),q[o+12>>>2>>>0]=h.getDate(),q[o+16>>>2>>>0]=h.getMonth(),q[o+20>>>2>>>0]=h.getYear(),h.getTime()/1e3})();return BigInt(a)},Sl=function(o,a,h,p){o>>>=0,a>>>=0,h>>>=0,p>>>=0;var v=new Date().getFullYear(),A=new Date(v,0,1),w=new Date(v,6,1),P=A.getTimezoneOffset(),D=w.getTimezoneOffset(),B=Math.max(P,D);et[o>>>2>>>0]=B*60,q[a>>>2>>>0]=+(P!=D);var H=Z=>{var lt=Z>=0?"-":"+",Tt=Math.abs(Z),zt=String(Math.floor(Tt/60)).padStart(2,"0"),Bt=String(Tt%60).padStart(2,"0");return`UTC${lt}${zt}${Bt}`},ot=H(P),Q=H(D);D<P?(rn(ot,h,17),rn(Q,p,17)):(rn(ot,p,17),rn(Q,h,17))},Tl=()=>Date.now();function bl(o){return o>>>=0,T(wt(o))}var wl=()=>performance.now(),Cl=()=>4294901760,Il=(o,a)=>Math.ceil(o/a)*a,Pl=o=>{var a=wi.buffer.byteLength,h=(o-a+65535)/65536|0;try{return wi.grow(h),tt(),1}catch{}};function Rl(o){o>>>=0;var a=Dt.length,h=Cl();if(o>h)return!1;for(var p=1;p<=4;p*=2){var v=a*(1+.2/p);v=Math.min(v,o+100663296);var A=Math.min(h,Il(Math.max(o,v),65536)),w=Pl(A);if(w)return!0}return!1}var Ti={},Ll=()=>d,Kn=()=>{if(!Kn.strings){var o=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:Ll()};for(var h in Ti)Ti[h]===void 0?delete a[h]:a[h]=Ti[h];var p=[];for(var h in a)p.push(`${h}=${a[h]}`);Kn.strings=p}return Kn.strings};function Dl(o,a){o>>>=0,a>>>=0;var h=0,p=0;for(var v of Kn()){var A=a+h;et[o+p>>>2>>>0]=A,h+=rn(v,A,1/0)+1,p+=4}return 0}function Nl(o,a){o>>>=0,a>>>=0;var h=Kn();et[o>>>2>>>0]=h.length;var p=0;for(var v of h)p+=Ae(v)+1;return et[a>>>2>>>0]=p,0}function Ul(o){try{var a=St.getStreamFromFD(o);return y.close(a),0}catch(h){if(typeof y>"u"||h.name!=="ErrnoError")throw h;return h.errno}}var Ol=(o,a,h,p)=>{for(var v=0,A=0;A<h;A++){var w=et[a>>>2>>>0],P=et[a+4>>>2>>>0];a+=8;var D=y.read(o,pt,w,P,p);if(D<0)return-1;if(v+=D,D<P)break;typeof p<"u"&&(p+=D)}return v};function Fl(o,a,h,p){a>>>=0,h>>>=0,p>>>=0;try{var v=St.getStreamFromFD(o),A=Ol(v,a,h);return et[p>>>2>>>0]=A,0}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return w.errno}}function Bl(o,a,h,p){a=fe(a),p>>>=0;try{if(isNaN(a))return 22;var v=St.getStreamFromFD(o);return y.llseek(v,a,h),xt[p>>>3>>>0]=BigInt(v.position),v.getdents&&a===0&&h===0&&(v.getdents=null),0}catch(A){if(typeof y>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Gl=(o,a,h,p)=>{for(var v=0,A=0;A<h;A++){var w=et[a>>>2>>>0],P=et[a+4>>>2>>>0];a+=8;var D=y.write(o,pt,w,P,p);if(D<0)return-1;if(v+=D,D<P)break;typeof p<"u"&&(p+=D)}return v};function kl(o,a,h,p){a>>>=0,h>>>=0,p>>>=0;try{var v=St.getStreamFromFD(o),A=Gl(v,a,h);return et[p>>>2>>>0]=A,0}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return w.errno}}function Wl(o,a){return o>>>=0,a>>>=0,Zt(Dt.subarray(o>>>0,o+a>>>0))}var Gs=o=>{var a=e["_"+o];return a},zl=(o,a)=>{pt.set(o,a>>>0)},ks=o=>Vs(o),Yl=o=>{var a=Ae(o)+1,h=ks(a);return rn(o,h,a),h},Ws=(o,a,h,p,v)=>{var A={string:lt=>{var Tt=0;return lt!=null&&lt!==0&&(Tt=Yl(lt)),Tt},array:lt=>{var Tt=ks(lt.length);return zl(lt,Tt),Tt}};function w(lt){return a==="string"?wt(lt):a==="pointer"?lt>>>0:a==="boolean"?!!lt:lt}var P=Gs(o),D=[],B=0;if(p)for(var H=0;H<p.length;H++){var ot=A[h[H]];ot?(B===0&&(B=Ct()),D[H]=ot(p[H])):D[H]=p[H]}var Q=P(...D);function Z(lt){return B!==0&&ut(B),w(lt)}return Q=Z(Q),Q},Vl=(o,a,h,p)=>{var v=!h||h.every(w=>w==="number"||w==="boolean"),A=a!=="string";return A&&v&&!p?Gs(o):(...w)=>Ws(o,a,h,w,p)},Hl=o=>{var a=Ae(o)+1,h=bi(a);return h&&rn(o,h,a),h};if(y.createPreloadedFile=Yn,y.preloadFile=zn,y.staticInit(),ma(),Pa(),e.noExitRuntime&&(at=e.noExitRuntime),e.preloadPlugins&&(ui=e.preloadPlugins),e.print&&(M=e.print),e.printErr&&(T=e.printErr),e.wasmBinary&&(b=e.wasmBinary),e.arguments&&(c=e.arguments),e.thisProgram&&(d=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.ENV=Ti,e.ccall=Ws,e.cwrap=Vl,e.setValue=At,e.UTF8ToString=wt,e.stringToNewUTF8=Hl,e.FS=y;var Xl,$l,qe,bi,ql,Kl,zs,Zl,Jl,Ql,jl,tc,ec,nc,ic,rc,sc,oc,ac,lc,cc,dc,hc,uc,fc,Ys,Vs,Hs,pc,_c,wi,Xs;function mc(o){Xl=e.__Znwm=o._Znwm,$l=e.__ZdlPvm=o._ZdlPvm,qe=o.free,bi=o.malloc,ql=o.realloc,Kl=o.calloc,zs=o.__getTypeName,Zl=e._strndup=o.strndup,Jl=e.__ZdaPv=o._ZdaPv,Ql=e.__ZdaPvm=o._ZdaPvm,jl=e.__ZdlPv=o._ZdlPv,tc=e._emscripten_builtin_malloc=o.emscripten_builtin_malloc,ec=e.__Znam=o._Znam,nc=e.__ZnamSt11align_val_t=o._ZnamSt11align_val_t,ic=e.__ZnwmSt11align_val_t=o._ZnwmSt11align_val_t,rc=e.___libc_calloc=o.__libc_calloc,sc=e.___libc_free=o.__libc_free,oc=e.___libc_malloc=o.__libc_malloc,ac=e.___libc_realloc=o.__libc_realloc,lc=e._emscripten_builtin_calloc=o.emscripten_builtin_calloc,cc=e._emscripten_builtin_free=o.emscripten_builtin_free,dc=e._emscripten_builtin_realloc=o.emscripten_builtin_realloc,hc=e._malloc_size=o.malloc_size,uc=e._malloc_usable_size=o.malloc_usable_size,fc=e._reallocf=o.reallocf,Ys=o._emscripten_stack_restore,Vs=o._emscripten_stack_alloc,Hs=o.emscripten_stack_get_current,pc=wi=o.memory,_c=Xs=o.__indirect_function_table}var $s={__cxa_throw:Ee,__syscall_fcntl64:fi,__syscall_fstat64:or,__syscall_ioctl:ar,__syscall_lstat64:Vn,__syscall_newfstatat:lr,__syscall_openat:cr,__syscall_stat64:pi,_abort_js:He,_embind_register_bigint:ha,_embind_register_bool:ua,_embind_register_class:Na,_embind_register_class_property:Ua,_embind_register_emval:Fa,_embind_register_enum:Ga,_embind_register_enum_value:ka,_embind_register_float:za,_embind_register_function:$a,_embind_register_integer:qa,_embind_register_memory_view:Ka,_embind_register_std_string:Za,_embind_register_std_wstring:il,_embind_register_void:rl,_emval_create_invoker:cl,_emval_decref:pr,_emval_get_global:dl,_emval_incref:hl,_emval_invoke:ul,_emval_new_array:fl,_emval_new_cstring:pl,_emval_new_object:_l,_emval_run_destructors:ml,_emval_set_property:gl,_gmtime_js:yl,_mktime_js:Al,_tzset_js:Sl,emscripten_date_now:Tl,emscripten_err:bl,emscripten_get_now:wl,emscripten_resize_heap:Rl,environ_get:Dl,environ_sizes_get:Nl,fd_close:Ul,fd_read:Fl,fd_seek:Bl,fd_write:kl,random_get:Wl};function gc(o){o=Object.assign({},o);var a=v=>A=>v(A)>>>0,h=v=>(A,w)=>v(A,w)>>>0,p=v=>()=>v()>>>0;return o.malloc=a(o.malloc),o.realloc=h(o.realloc),o.calloc=h(o.calloc),o.__getTypeName=a(o.__getTypeName),o.emscripten_builtin_malloc=a(o.emscripten_builtin_malloc),o.emscripten_builtin_calloc=h(o.emscripten_builtin_calloc),o._emscripten_stack_alloc=a(o._emscripten_stack_alloc),o.emscripten_stack_get_current=p(o.emscripten_stack_get_current),o}function yr(){if(ne>0){Nt=yr;return}if(W(),ne>0){Nt=yr;return}function o(){e.calledRun=!0,!S&&($(),F?.(e),e.onRuntimeInitialized?.(),X())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),o()},1)):o()}var pn;return pn=await dt(),yr(),Y?t=e:t=new Promise((o,a)=>{F=o,L=a}),t}var Ci=yc;var vc=Object.defineProperty,xc=(i,t,e)=>t in i?vc(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,Pt=(i,t,e)=>xc(i,typeof t!="symbol"?t+"":t,e);var Ec=["utf-8","utf-8","iso-8859-1","iso-8859-2","iso-8859-3","iso-8859-4","iso-8859-5","iso-8859-6","iso-8859-7","iso-8859-8","iso-8859-9","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","shift-jis","macintosh","big5","euc-kr","utf-8","ibm866","windows-1250","windows-1251","windows-1252","gbk","windows-1253","windows-1254","windows-1255","windows-1256","windows-1257","windows-874","shift-jis","gbk","euc-kr","big5","utf-8","utf-16le","windows-1258"],Mc=i=>Ec[i];var _n=(i=>(i[i.TopLeft=1]="TopLeft",i[i.TopCenter=2]="TopCenter",i[i.TopRight=3]="TopRight",i[i.MiddleLeft=4]="MiddleLeft",i[i.MiddleCenter=5]="MiddleCenter",i[i.MiddleRight=6]="MiddleRight",i[i.BottomLeft=7]="BottomLeft",i[i.BottomCenter=8]="BottomCenter",i[i.BottomRight=9]="BottomRight",i))(_n||{});var Mr=(i=>(i[i.PatternFill=0]="PatternFill",i[i.SolidFill=1]="SolidFill",i))(Mr||{}),Ar=(i=>(i[i.NonAssociative=0]="NonAssociative",i[i.Associative=1]="Associative",i))(Ar||{});var to=(i=>(i[i.Solid=0]="Solid",i[i.Gradient=1]="Gradient",i))(to||{}),Sr=(i=>(i[i.TwoColor=0]="TwoColor",i[i.OneColor=1]="OneColor",i))(Sr||{});var Jn=(i=>(i[i.Line=1]="Line",i[i.Circular=2]="Circular",i[i.Elliptic=3]="Elliptic",i[i.Spline=4]="Spline",i))(Jn||{});var Tr=(i=>(i[i.LEFT=0]="LEFT",i[i.CENTER=1]="CENTER",i[i.RIGHT=2]="RIGHT",i[i.ALIGNED=3]="ALIGNED",i[i.MIDDLE=4]="MIDDLE",i[i.FIT=5]="FIT",i))(Tr||{});var Ac=Object.freeze(["ACADMAINTVER","ACADVER","ANGBASE","ANGDIR","ATTMODE","AUNITS","AUPREC","CECOLOR","CELTSCALE","CELTYPE","CELWEIGHT","CEPSNID","CEPSNTYPE","CHAMFERA","CHAMFERB","CHAMFERC","CHAMFERD","CLAYER","CMLJUST","CMLSCALE","CMLSTYLE","CSHADOW","DIMADEC","DIMALT","DIMALTD","DIMALTF","DIMALTRND","DIMALTTD","DIMALTTZ","DIMALTU","DIMALTZ","DIMAPOST","DIMASO","DIMASSOC","DIMASZ","DIMATFIT","DIMAUNIT","DIMAZIN","DIMBLK","DIMBLK1","DIMBLK2","DIMCEN","DIMCLRD","DIMCLRE","DIMCLRT","DIMDEC","DIMDLE","DIMDLI","DIMDSEP","DIMEXE","DIMEXO","DIMFAC","DIMGAP","DIMJUST","DIMLDRBLK","DIMLFAC","DIMLIM","DIMLUNIT","DIMLWD","DIMLWE","DIMPOST","DIMRND","DIMSAH","DIMSCALE","DIMSD1","DIMSD2","DIMSE1","DIMSE2","DIMSHO","DIMSOXD","DIMSTYLE","DIMTAD","DIMTDEC","DIMTFAC","DIMTIH","DIMTIX","DIMTM","DIMTMOVE","DIMTOFL","DIMTOH","DIMTOL","DIMTOLJ","DIMTP","DIMTSZ","DIMTVP","DIMTXSTY","DIMTXT","DIMTZIN","DIMUPT","DIMZIN","DISPSILH","DRAGVS","DWGCODEPAGE","ELEVATION","ENDCAPS","EXTMAX","EXTMIN","EXTNAMES","FILLETRAD","FILLMODE","FINGERPRINTGUID","HALOGAP","HANDSEED","HIDETEXT","HYPERLINKBASE","INDEXCTL","INSBASE","INSUNITS","INTERFERECOLOR","INTERFEREOBJVS","INTERFEREVPVS","INTERSECTIONCOLOR","INTERSECTIONDISPLAY","JOINSTYLE","LIMCHECK","LIMMAX","LIMMIN","LTSCALE","LUNITS","LUPREC","LWDISPLAY","MAXACTVP","MEASUREMENT","MENU","MIRRTEXT","OBSCOLOR","OBSLTYPE","ORTHOMODE","PDMODE","PDSIZE","PELEVATION","PEXTMAX","PEXTMIN","PINSBASE","PLIMCHECK","PLIMMAX","PLIMMIN","PLINEGEN","PLINEWID","PROJECTNAME","PROXYGRAPHICS","PSLTSCALE","PSTYLEMODE","PSVPSCALE","PUCSBASE","PUCSNAME","PUCSORG","PUCSORGBACK","PUCSORGBOTTOM","PUCSORGFRONT","PUCSORGLEFT","PUCSORGRIGHT","PUCSORGTOP","PUCSORTHOREF","PUCSORTHOVIEW","PUCSXDIR","PUCSYDIR","QTEXTMODE","REGENMODE","SHADEDGE","SHADEDIF","SHADOWPLANELOCATION","SKETCHINC","SKPOLY","SORTENTS","SPLINESEGS","SPLINETYPE","SURFTAB1","SURFTAB2","SURFTYPE","SURFU","SURFV","TDCREATE","TDINDWG","TDUCREATE","TDUPDATE","TDUSRTIMER","TDUUPDATE","TEXTSIZE","TEXTSTYLE","THICKNESS","TILEMODE","TRACEWID","TREEDEPTH","UCSBASE","UCSNAME","UCSORG","UCSORGBACK","UCSORGBOTTOM","UCSORGFRONT","UCSORGLEFT","UCSORGRIGHT","UCSORGTOP","UCSORTHOREF","UCSORTHOVIEW","UCSXDIR","UCSYDIR","UNITMODE","USERI1","USERI2","USERI3","USERI4","USERI5","USERR1","USERR2","USERR3","USERR4","USERR5","USRTIMER","VERSIONGUID","VISRETAIN","WORLDVIEW","XCLIPFRAME","XEDIT"]);var Sc=/\\U\+([0-9A-Fa-f]{4})/g;function Ks(i){return!i||!i.includes("\\U+")?i:i.replace(Sc,(t,e)=>String.fromCharCode(parseInt(e,16)))}var eo=[{type:"invalid",hdr:"INVALI",description:"No DWG",version:0},{type:"r1.1",hdr:"MC0.0",description:"MicroCAD Release 1.1",version:0},{type:"r1.2",hdr:"AC1.2",description:"AutoCAD Release 1.2",version:0},{type:"r1.3",hdr:"AC1.3",description:"AutoCAD Release 1.3",version:1},{type:"r1.4",hdr:"AC1.40",description:"AutoCAD Release 1.4",version:2},{type:"r2.0b",hdr:"AC1.50",description:"AutoCAD 2.0 beta",version:3},{type:"r2.0",hdr:"AC1.50",description:"AutoCAD Release 2.0",version:4},{type:"r2.10",hdr:"AC2.10",description:"AutoCAD Release 2.10",version:5},{type:"r2.21",hdr:"AC2.21",description:"AutoCAD Release 2.21",version:6},{type:"r2.22",hdr:"AC2.22",description:"AutoCAD Release 2.22",version:7},{type:"r2.4",hdr:"AC1001",description:"AutoCAD Release 2.4",version:8},{type:"r2.5",hdr:"AC1002",description:"AutoCAD Release 2.5",version:9},{type:"r2.6",hdr:"AC1003",description:"AutoCAD Release 2.6",version:10},{type:"r9",hdr:"AC1004",description:"AutoCAD Release 9",version:11},{type:"r9c1",hdr:"AC1005",description:"AutoCAD Release 9c1",version:12},{type:"r10",hdr:"AC1006",description:"AutoCAD Release 10",version:13},{type:"r11b1",hdr:"AC1007",description:"AutoCAD 11 beta 1",version:14},{type:"r11b2",hdr:"AC1008",description:"AutoCAD 11 beta 2",version:15},{type:"r11",hdr:"AC1009",description:"AutoCAD Release 11/12 (LT R1/R2)",version:16},{type:"r13b1",hdr:"AC1010",description:"AutoCAD pre-R13 a",version:17},{type:"r13b2",hdr:"AC1011",description:"AutoCAD pre-R13 b",version:18},{type:"r13",hdr:"AC1012",description:"AutoCAD Release 13",version:19},{type:"r13c3",hdr:"AC1013",description:"AutoCAD Release 13c3",version:20},{type:"r14",hdr:"AC1014",description:"AutoCAD Release 14",version:21},{type:"r2000b",hdr:"AC1500",description:"AutoCAD 2000 beta",version:22},{type:"r2000",hdr:"AC1015",description:"AutoCAD Release 2000",version:23},{type:"r2000i",hdr:"AC1016",description:"AutoCAD Release 2000i",version:23},{type:"r2002",hdr:"AC1017",description:"AutoCAD Release 2002",version:23},{type:"r2004a",hdr:"AC402a",description:"AutoCAD 2004 alpha a",version:24},{type:"r2004b",hdr:"AC402b",description:"AutoCAD 2004 alpha b",version:24},{type:"r2004c",hdr:"AC1018",description:"AutoCAD 2004 beta",version:24},{type:"r2004",hdr:"AC1018",description:"AutoCAD Release 2004",version:25},{type:"r2007a",hdr:"AC701a",description:"AutoCAD 2007 alpha",version:26},{type:"r2007b",hdr:"AC1021",description:"AutoCAD 2007 beta",version:26},{type:"r2007",hdr:"AC1021",description:"AutoCAD Release 2007",version:27},{type:"r2010b",hdr:"AC1024",description:"AutoCAD 2010 beta",version:28},{type:"r2010",hdr:"AC1024",description:"AutoCAD Release 2010",version:29},{type:"r2013b",hdr:"AC1027",description:"AutoCAD 2013 beta",version:30},{type:"r2013",hdr:"AC1027",description:"AutoCAD Release 2013",version:31},{type:"r2018b",hdr:"AC1032",description:"AutoCAD 2018 beta",version:32},{type:"r2018",hdr:"AC1032",description:"AutoCAD Release 2018",version:33},{type:"r2022b",hdr:"AC103-4",description:"AutoCAD 2022 beta",version:36},{type:"r>2022",hdr:"",description:"AutoCAD Release >2022",version:0}],br=(i=>(i[i.DWG_SUPERTYPE_ENTITY=0]="DWG_SUPERTYPE_ENTITY",i[i.DWG_SUPERTYPE_OBJECT=1]="DWG_SUPERTYPE_OBJECT",i))(br||{}),wr=(i=>(i[i.WRONGCRC=1]="WRONGCRC",i[i.NOTYETSUPPORTED=2]="NOTYETSUPPORTED",i[i.UNHANDLEDCLASS=4]="UNHANDLEDCLASS",i[i.INVALIDTYPE=8]="INVALIDTYPE",i[i.INVALIDHANDLE=16]="INVALIDHANDLE",i[i.INVALIDEED=32]="INVALIDEED",i[i.VALUEOUTOFBOUNDS=64]="VALUEOUTOFBOUNDS",i[i.CLASSESNOTFOUND=128]="CLASSESNOTFOUND",i[i.SECTIONNOTFOUND=256]="SECTIONNOTFOUND",i[i.PAGENOTFOUND=512]="PAGENOTFOUND",i[i.INTERNALERROR=1024]="INTERNALERROR",i[i.INVALIDDWG=2048]="INVALIDDWG",i[i.IOERROR=4096]="IOERROR",i[i.OUTOFMEM=8192]="OUTOFMEM",i))(wr||{}),V=(i=>(i[i.DWG_TYPE_UNUSED=0]="DWG_TYPE_UNUSED",i[i.DWG_TYPE_TEXT=1]="DWG_TYPE_TEXT",i[i.DWG_TYPE_ATTRIB=2]="DWG_TYPE_ATTRIB",i[i.DWG_TYPE_ATTDEF=3]="DWG_TYPE_ATTDEF",i[i.DWG_TYPE_BLOCK=4]="DWG_TYPE_BLOCK",i[i.DWG_TYPE_ENDBLK=5]="DWG_TYPE_ENDBLK",i[i.DWG_TYPE_SEQEND=6]="DWG_TYPE_SEQEND",i[i.DWG_TYPE_INSERT=7]="DWG_TYPE_INSERT",i[i.DWG_TYPE_MINSERT=8]="DWG_TYPE_MINSERT",i[i.DWG_TYPE_VERTEX_2D=10]="DWG_TYPE_VERTEX_2D",i[i.DWG_TYPE_VERTEX_3D=11]="DWG_TYPE_VERTEX_3D",i[i.DWG_TYPE_VERTEX_MESH=12]="DWG_TYPE_VERTEX_MESH",i[i.DWG_TYPE_VERTEX_PFACE=13]="DWG_TYPE_VERTEX_PFACE",i[i.DWG_TYPE_VERTEX_PFACE_FACE=14]="DWG_TYPE_VERTEX_PFACE_FACE",i[i.DWG_TYPE_POLYLINE_2D=15]="DWG_TYPE_POLYLINE_2D",i[i.DWG_TYPE_POLYLINE_3D=16]="DWG_TYPE_POLYLINE_3D",i[i.DWG_TYPE_ARC=17]="DWG_TYPE_ARC",i[i.DWG_TYPE_CIRCLE=18]="DWG_TYPE_CIRCLE",i[i.DWG_TYPE_LINE=19]="DWG_TYPE_LINE",i[i.DWG_TYPE_DIMENSION_ORDINATE=20]="DWG_TYPE_DIMENSION_ORDINATE",i[i.DWG_TYPE_DIMENSION_LINEAR=21]="DWG_TYPE_DIMENSION_LINEAR",i[i.DWG_TYPE_DIMENSION_ALIGNED=22]="DWG_TYPE_DIMENSION_ALIGNED",i[i.DWG_TYPE_DIMENSION_ANG3PT=23]="DWG_TYPE_DIMENSION_ANG3PT",i[i.DWG_TYPE_DIMENSION_ANG2LN=24]="DWG_TYPE_DIMENSION_ANG2LN",i[i.DWG_TYPE_DIMENSION_RADIUS=25]="DWG_TYPE_DIMENSION_RADIUS",i[i.DWG_TYPE_DIMENSION_DIAMETER=26]="DWG_TYPE_DIMENSION_DIAMETER",i[i.DWG_TYPE_POINT=27]="DWG_TYPE_POINT",i[i.DWG_TYPE_3DFACE=28]="DWG_TYPE_3DFACE",i[i.DWG_TYPE_POLYLINE_PFACE=29]="DWG_TYPE_POLYLINE_PFACE",i[i.DWG_TYPE_POLYLINE_MESH=30]="DWG_TYPE_POLYLINE_MESH",i[i.DWG_TYPE_SOLID=31]="DWG_TYPE_SOLID",i[i.DWG_TYPE_TRACE=32]="DWG_TYPE_TRACE",i[i.DWG_TYPE_SHAPE=33]="DWG_TYPE_SHAPE",i[i.DWG_TYPE_VIEWPORT=34]="DWG_TYPE_VIEWPORT",i[i.DWG_TYPE_ELLIPSE=35]="DWG_TYPE_ELLIPSE",i[i.DWG_TYPE_SPLINE=36]="DWG_TYPE_SPLINE",i[i.DWG_TYPE_REGION=37]="DWG_TYPE_REGION",i[i.DWG_TYPE_3DSOLID=38]="DWG_TYPE_3DSOLID",i[i.DWG_TYPE_BODY=39]="DWG_TYPE_BODY",i[i.DWG_TYPE_RAY=40]="DWG_TYPE_RAY",i[i.DWG_TYPE_XLINE=41]="DWG_TYPE_XLINE",i[i.DWG_TYPE_DICTIONARY=42]="DWG_TYPE_DICTIONARY",i[i.DWG_TYPE_OLEFRAME=43]="DWG_TYPE_OLEFRAME",i[i.DWG_TYPE_MTEXT=44]="DWG_TYPE_MTEXT",i[i.DWG_TYPE_LEADER=45]="DWG_TYPE_LEADER",i[i.DWG_TYPE_TOLERANCE=46]="DWG_TYPE_TOLERANCE",i[i.DWG_TYPE_MLINE=47]="DWG_TYPE_MLINE",i[i.DWG_TYPE_BLOCK_CONTROL=48]="DWG_TYPE_BLOCK_CONTROL",i[i.DWG_TYPE_BLOCK_HEADER=49]="DWG_TYPE_BLOCK_HEADER",i[i.DWG_TYPE_LAYER_CONTROL=50]="DWG_TYPE_LAYER_CONTROL",i[i.DWG_TYPE_LAYER=51]="DWG_TYPE_LAYER",i[i.DWG_TYPE_STYLE_CONTROL=52]="DWG_TYPE_STYLE_CONTROL",i[i.DWG_TYPE_STYLE=53]="DWG_TYPE_STYLE",i[i.DWG_TYPE_LTYPE_CONTROL=56]="DWG_TYPE_LTYPE_CONTROL",i[i.DWG_TYPE_LTYPE=57]="DWG_TYPE_LTYPE",i[i.DWG_TYPE_VIEW_CONTROL=60]="DWG_TYPE_VIEW_CONTROL",i[i.DWG_TYPE_VIEW=61]="DWG_TYPE_VIEW",i[i.DWG_TYPE_UCS_CONTROL=62]="DWG_TYPE_UCS_CONTROL",i[i.DWG_TYPE_UCS=63]="DWG_TYPE_UCS",i[i.DWG_TYPE_VPORT_CONTROL=64]="DWG_TYPE_VPORT_CONTROL",i[i.DWG_TYPE_VPORT=65]="DWG_TYPE_VPORT",i[i.DWG_TYPE_APPID_CONTROL=66]="DWG_TYPE_APPID_CONTROL",i[i.DWG_TYPE_APPID=67]="DWG_TYPE_APPID",i[i.DWG_TYPE_DIMSTYLE_CONTROL=68]="DWG_TYPE_DIMSTYLE_CONTROL",i[i.DWG_TYPE_DIMSTYLE=69]="DWG_TYPE_DIMSTYLE",i[i.DWG_TYPE_VX_CONTROL=70]="DWG_TYPE_VX_CONTROL",i[i.DWG_TYPE_VX_TABLE_RECORD=71]="DWG_TYPE_VX_TABLE_RECORD",i[i.DWG_TYPE_GROUP=72]="DWG_TYPE_GROUP",i[i.DWG_TYPE_MLINESTYLE=73]="DWG_TYPE_MLINESTYLE",i[i.DWG_TYPE_OLE2FRAME=74]="DWG_TYPE_OLE2FRAME",i[i.DWG_TYPE_DUMMY=75]="DWG_TYPE_DUMMY",i[i.DWG_TYPE_LONG_TRANSACTION=76]="DWG_TYPE_LONG_TRANSACTION",i[i.DWG_TYPE_LWPOLYLINE=77]="DWG_TYPE_LWPOLYLINE",i[i.DWG_TYPE_HATCH=78]="DWG_TYPE_HATCH",i[i.DWG_TYPE_XRECORD=79]="DWG_TYPE_XRECORD",i[i.DWG_TYPE_PLACEHOLDER=80]="DWG_TYPE_PLACEHOLDER",i[i.DWG_TYPE_VBA_PROJECT=81]="DWG_TYPE_VBA_PROJECT",i[i.DWG_TYPE_LAYOUT=82]="DWG_TYPE_LAYOUT",i[i.DWG_TYPE_PROXY_ENTITY=498]="DWG_TYPE_PROXY_ENTITY",i[i.DWG_TYPE_PROXY_OBJECT=499]="DWG_TYPE_PROXY_OBJECT",i[i.DWG_TYPE_ACDSRECORD=500]="DWG_TYPE_ACDSRECORD",i[i.DWG_TYPE_ACDSSCHEMA=501]="DWG_TYPE_ACDSSCHEMA",i[i.DWG_TYPE_ACIDBLOCKREFERENCE=502]="DWG_TYPE_ACIDBLOCKREFERENCE",i[i.DWG_TYPE_ACMECOMMANDHISTORY=503]="DWG_TYPE_ACMECOMMANDHISTORY",i[i.DWG_TYPE_ACMESCOPE=504]="DWG_TYPE_ACMESCOPE",i[i.DWG_TYPE_ACMESTATEMGR=505]="DWG_TYPE_ACMESTATEMGR",i[i.DWG_TYPE_ACSH_BOOLEAN_CLASS=506]="DWG_TYPE_ACSH_BOOLEAN_CLASS",i[i.DWG_TYPE_ACSH_BOX_CLASS=507]="DWG_TYPE_ACSH_BOX_CLASS",i[i.DWG_TYPE_ACSH_BREP_CLASS=508]="DWG_TYPE_ACSH_BREP_CLASS",i[i.DWG_TYPE_ACSH_CHAMFER_CLASS=509]="DWG_TYPE_ACSH_CHAMFER_CLASS",i[i.DWG_TYPE_ACSH_CONE_CLASS=510]="DWG_TYPE_ACSH_CONE_CLASS",i[i.DWG_TYPE_ACSH_CYLINDER_CLASS=511]="DWG_TYPE_ACSH_CYLINDER_CLASS",i[i.DWG_TYPE_ACSH_EXTRUSION_CLASS=512]="DWG_TYPE_ACSH_EXTRUSION_CLASS",i[i.DWG_TYPE_ACSH_FILLET_CLASS=513]="DWG_TYPE_ACSH_FILLET_CLASS",i[i.DWG_TYPE_ACSH_HISTORY_CLASS=514]="DWG_TYPE_ACSH_HISTORY_CLASS",i[i.DWG_TYPE_ACSH_LOFT_CLASS=515]="DWG_TYPE_ACSH_LOFT_CLASS",i[i.DWG_TYPE_ACSH_PYRAMID_CLASS=516]="DWG_TYPE_ACSH_PYRAMID_CLASS",i[i.DWG_TYPE_ACSH_REVOLVE_CLASS=517]="DWG_TYPE_ACSH_REVOLVE_CLASS",i[i.DWG_TYPE_ACSH_SPHERE_CLASS=518]="DWG_TYPE_ACSH_SPHERE_CLASS",i[i.DWG_TYPE_ACSH_SWEEP_CLASS=519]="DWG_TYPE_ACSH_SWEEP_CLASS",i[i.DWG_TYPE_ACSH_TORUS_CLASS=520]="DWG_TYPE_ACSH_TORUS_CLASS",i[i.DWG_TYPE_ACSH_WEDGE_CLASS=521]="DWG_TYPE_ACSH_WEDGE_CLASS",i[i.DWG_TYPE_ALDIMOBJECTCONTEXTDATA=522]="DWG_TYPE_ALDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ALIGNMENTPARAMETERENTITY=523]="DWG_TYPE_ALIGNMENTPARAMETERENTITY",i[i.DWG_TYPE_ANGDIMOBJECTCONTEXTDATA=524]="DWG_TYPE_ANGDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA=525]="DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA",i[i.DWG_TYPE_ARCALIGNEDTEXT=526]="DWG_TYPE_ARCALIGNEDTEXT",i[i.DWG_TYPE_ARC_DIMENSION=527]="DWG_TYPE_ARC_DIMENSION",i[i.DWG_TYPE_ASSOC2DCONSTRAINTGROUP=528]="DWG_TYPE_ASSOC2DCONSTRAINTGROUP",i[i.DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY=529]="DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY",i[i.DWG_TYPE_ASSOCACTION=530]="DWG_TYPE_ASSOCACTION",i[i.DWG_TYPE_ASSOCACTIONPARAM=531]="DWG_TYPE_ASSOCACTIONPARAM",i[i.DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY=532]="DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYACTIONBODY=533]="DWG_TYPE_ASSOCARRAYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY=534]="DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS=535]="DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPATHPARAMETERS=536]="DWG_TYPE_ASSOCARRAYPATHPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPOLARPARAMETERS=537]="DWG_TYPE_ASSOCARRAYPOLARPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS=538]="DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS",i[i.DWG_TYPE_ASSOCASMBODYACTIONPARAM=539]="DWG_TYPE_ASSOCASMBODYACTIONPARAM",i[i.DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY=540]="DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM=541]="DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM",i[i.DWG_TYPE_ASSOCDEPENDENCY=542]="DWG_TYPE_ASSOCDEPENDENCY",i[i.DWG_TYPE_ASSOCDIMDEPENDENCYBODY=543]="DWG_TYPE_ASSOCDIMDEPENDENCYBODY",i[i.DWG_TYPE_ASSOCEDGEACTIONPARAM=544]="DWG_TYPE_ASSOCEDGEACTIONPARAM",i[i.DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY=545]="DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY",i[i.DWG_TYPE_ASSOCEDGEFILLETACTIONBODY=546]="DWG_TYPE_ASSOCEDGEFILLETACTIONBODY",i[i.DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY=547]="DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY=548]="DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCFACEACTIONPARAM=549]="DWG_TYPE_ASSOCFACEACTIONPARAM",i[i.DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY=550]="DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCGEOMDEPENDENCY=551]="DWG_TYPE_ASSOCGEOMDEPENDENCY",i[i.DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY=552]="DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCMLEADERACTIONBODY=553]="DWG_TYPE_ASSOCMLEADERACTIONBODY",i[i.DWG_TYPE_ASSOCNETWORK=554]="DWG_TYPE_ASSOCNETWORK",i[i.DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY=555]="DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCOBJECTACTIONPARAM=556]="DWG_TYPE_ASSOCOBJECTACTIONPARAM",i[i.DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY=557]="DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCORDINATEDIMACTIONBODY=558]="DWG_TYPE_ASSOCORDINATEDIMACTIONBODY",i[i.DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM=559]="DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY=560]="DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPATHACTIONPARAM=561]="DWG_TYPE_ASSOCPATHACTIONPARAM",i[i.DWG_TYPE_ASSOCPERSSUBENTMANAGER=562]="DWG_TYPE_ASSOCPERSSUBENTMANAGER",i[i.DWG_TYPE_ASSOCPLANESURFACEACTIONBODY=563]="DWG_TYPE_ASSOCPLANESURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPOINTREFACTIONPARAM=564]="DWG_TYPE_ASSOCPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY=565]="DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY",i[i.DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY=566]="DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCROTATEDDIMACTIONBODY=567]="DWG_TYPE_ASSOCROTATEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY=568]="DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY=569]="DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCVALUEDEPENDENCY=570]="DWG_TYPE_ASSOCVALUEDEPENDENCY",i[i.DWG_TYPE_ASSOCVARIABLE=571]="DWG_TYPE_ASSOCVARIABLE",i[i.DWG_TYPE_ASSOCVERTEXACTIONPARAM=572]="DWG_TYPE_ASSOCVERTEXACTIONPARAM",i[i.DWG_TYPE_BASEPOINTPARAMETERENTITY=573]="DWG_TYPE_BASEPOINTPARAMETERENTITY",i[i.DWG_TYPE_BLKREFOBJECTCONTEXTDATA=574]="DWG_TYPE_BLKREFOBJECTCONTEXTDATA",i[i.DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER=575]="DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKALIGNMENTGRIP=576]="DWG_TYPE_BLOCKALIGNMENTGRIP",i[i.DWG_TYPE_BLOCKALIGNMENTPARAMETER=577]="DWG_TYPE_BLOCKALIGNMENTPARAMETER",i[i.DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER=578]="DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKARRAYACTION=579]="DWG_TYPE_BLOCKARRAYACTION",i[i.DWG_TYPE_BLOCKBASEPOINTPARAMETER=580]="DWG_TYPE_BLOCKBASEPOINTPARAMETER",i[i.DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER=581]="DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKFLIPACTION=582]="DWG_TYPE_BLOCKFLIPACTION",i[i.DWG_TYPE_BLOCKFLIPGRIP=583]="DWG_TYPE_BLOCKFLIPGRIP",i[i.DWG_TYPE_BLOCKFLIPPARAMETER=584]="DWG_TYPE_BLOCKFLIPPARAMETER",i[i.DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT=585]="DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT",i[i.DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER=586]="DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER=587]="DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARGRIP=588]="DWG_TYPE_BLOCKLINEARGRIP",i[i.DWG_TYPE_BLOCKLINEARPARAMETER=589]="DWG_TYPE_BLOCKLINEARPARAMETER",i[i.DWG_TYPE_BLOCKLOOKUPACTION=590]="DWG_TYPE_BLOCKLOOKUPACTION",i[i.DWG_TYPE_BLOCKLOOKUPGRIP=591]="DWG_TYPE_BLOCKLOOKUPGRIP",i[i.DWG_TYPE_BLOCKLOOKUPPARAMETER=592]="DWG_TYPE_BLOCKLOOKUPPARAMETER",i[i.DWG_TYPE_BLOCKMOVEACTION=593]="DWG_TYPE_BLOCKMOVEACTION",i[i.DWG_TYPE_BLOCKPARAMDEPENDENCYBODY=594]="DWG_TYPE_BLOCKPARAMDEPENDENCYBODY",i[i.DWG_TYPE_BLOCKPOINTPARAMETER=595]="DWG_TYPE_BLOCKPOINTPARAMETER",i[i.DWG_TYPE_BLOCKPOLARGRIP=596]="DWG_TYPE_BLOCKPOLARGRIP",i[i.DWG_TYPE_BLOCKPOLARPARAMETER=597]="DWG_TYPE_BLOCKPOLARPARAMETER",i[i.DWG_TYPE_BLOCKPOLARSTRETCHACTION=598]="DWG_TYPE_BLOCKPOLARSTRETCHACTION",i[i.DWG_TYPE_BLOCKPROPERTIESTABLE=599]="DWG_TYPE_BLOCKPROPERTIESTABLE",i[i.DWG_TYPE_BLOCKPROPERTIESTABLEGRIP=600]="DWG_TYPE_BLOCKPROPERTIESTABLEGRIP",i[i.DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER=601]="DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKREPRESENTATION=602]="DWG_TYPE_BLOCKREPRESENTATION",i[i.DWG_TYPE_BLOCKROTATEACTION=603]="DWG_TYPE_BLOCKROTATEACTION",i[i.DWG_TYPE_BLOCKROTATIONGRIP=604]="DWG_TYPE_BLOCKROTATIONGRIP",i[i.DWG_TYPE_BLOCKROTATIONPARAMETER=605]="DWG_TYPE_BLOCKROTATIONPARAMETER",i[i.DWG_TYPE_BLOCKSCALEACTION=606]="DWG_TYPE_BLOCKSCALEACTION",i[i.DWG_TYPE_BLOCKSTRETCHACTION=607]="DWG_TYPE_BLOCKSTRETCHACTION",i[i.DWG_TYPE_BLOCKUSERPARAMETER=608]="DWG_TYPE_BLOCKUSERPARAMETER",i[i.DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER=609]="DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKVISIBILITYGRIP=610]="DWG_TYPE_BLOCKVISIBILITYGRIP",i[i.DWG_TYPE_BLOCKVISIBILITYPARAMETER=611]="DWG_TYPE_BLOCKVISIBILITYPARAMETER",i[i.DWG_TYPE_BLOCKXYGRIP=612]="DWG_TYPE_BLOCKXYGRIP",i[i.DWG_TYPE_BLOCKXYPARAMETER=613]="DWG_TYPE_BLOCKXYPARAMETER",i[i.DWG_TYPE_CAMERA=614]="DWG_TYPE_CAMERA",i[i.DWG_TYPE_CELLSTYLEMAP=615]="DWG_TYPE_CELLSTYLEMAP",i[i.DWG_TYPE_CONTEXTDATAMANAGER=616]="DWG_TYPE_CONTEXTDATAMANAGER",i[i.DWG_TYPE_CSACDOCUMENTOPTIONS=617]="DWG_TYPE_CSACDOCUMENTOPTIONS",i[i.DWG_TYPE_CURVEPATH=618]="DWG_TYPE_CURVEPATH",i[i.DWG_TYPE_DATALINK=619]="DWG_TYPE_DATALINK",i[i.DWG_TYPE_DATATABLE=620]="DWG_TYPE_DATATABLE",i[i.DWG_TYPE_DBCOLOR=621]="DWG_TYPE_DBCOLOR",i[i.DWG_TYPE_DETAILVIEWSTYLE=622]="DWG_TYPE_DETAILVIEWSTYLE",i[i.DWG_TYPE_DGNDEFINITION=623]="DWG_TYPE_DGNDEFINITION",i[i.DWG_TYPE_DGNUNDERLAY=624]="DWG_TYPE_DGNUNDERLAY",i[i.DWG_TYPE_DICTIONARYVAR=625]="DWG_TYPE_DICTIONARYVAR",i[i.DWG_TYPE_DICTIONARYWDFLT=626]="DWG_TYPE_DICTIONARYWDFLT",i[i.DWG_TYPE_DIMASSOC=627]="DWG_TYPE_DIMASSOC",i[i.DWG_TYPE_DMDIMOBJECTCONTEXTDATA=628]="DWG_TYPE_DMDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_DWFDEFINITION=629]="DWG_TYPE_DWFDEFINITION",i[i.DWG_TYPE_DWFUNDERLAY=630]="DWG_TYPE_DWFUNDERLAY",i[i.DWG_TYPE_DYNAMICBLOCKPROXYNODE=631]="DWG_TYPE_DYNAMICBLOCKPROXYNODE",i[i.DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER=632]="DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER",i[i.DWG_TYPE_EVALUATION_GRAPH=633]="DWG_TYPE_EVALUATION_GRAPH",i[i.DWG_TYPE_EXTRUDEDSURFACE=634]="DWG_TYPE_EXTRUDEDSURFACE",i[i.DWG_TYPE_FCFOBJECTCONTEXTDATA=635]="DWG_TYPE_FCFOBJECTCONTEXTDATA",i[i.DWG_TYPE_FIELD=636]="DWG_TYPE_FIELD",i[i.DWG_TYPE_FIELDLIST=637]="DWG_TYPE_FIELDLIST",i[i.DWG_TYPE_FLIPPARAMETERENTITY=638]="DWG_TYPE_FLIPPARAMETERENTITY",i[i.DWG_TYPE_FLIPACTIONENTITY=639]="DWG_TYPE_FLIPACTIONENTITY",i[i.DWG_TYPE_GEODATA=640]="DWG_TYPE_GEODATA",i[i.DWG_TYPE_GEOMAPIMAGE=641]="DWG_TYPE_GEOMAPIMAGE",i[i.DWG_TYPE_GEOPOSITIONMARKER=642]="DWG_TYPE_GEOPOSITIONMARKER",i[i.DWG_TYPE_GRADIENT_BACKGROUND=643]="DWG_TYPE_GRADIENT_BACKGROUND",i[i.DWG_TYPE_GROUND_PLANE_BACKGROUND=644]="DWG_TYPE_GROUND_PLANE_BACKGROUND",i[i.DWG_TYPE_HELIX=645]="DWG_TYPE_HELIX",i[i.DWG_TYPE_IBL_BACKGROUND=646]="DWG_TYPE_IBL_BACKGROUND",i[i.DWG_TYPE_IDBUFFER=647]="DWG_TYPE_IDBUFFER",i[i.DWG_TYPE_IMAGE=648]="DWG_TYPE_IMAGE",i[i.DWG_TYPE_IMAGEDEF=649]="DWG_TYPE_IMAGEDEF",i[i.DWG_TYPE_IMAGEDEF_REACTOR=650]="DWG_TYPE_IMAGEDEF_REACTOR",i[i.DWG_TYPE_IMAGE_BACKGROUND=651]="DWG_TYPE_IMAGE_BACKGROUND",i[i.DWG_TYPE_INDEX=652]="DWG_TYPE_INDEX",i[i.DWG_TYPE_LARGE_RADIAL_DIMENSION=653]="DWG_TYPE_LARGE_RADIAL_DIMENSION",i[i.DWG_TYPE_LAYERFILTER=654]="DWG_TYPE_LAYERFILTER",i[i.DWG_TYPE_LAYER_INDEX=655]="DWG_TYPE_LAYER_INDEX",i[i.DWG_TYPE_LAYOUTPRINTCONFIG=656]="DWG_TYPE_LAYOUTPRINTCONFIG",i[i.DWG_TYPE_LEADEROBJECTCONTEXTDATA=657]="DWG_TYPE_LEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_LIGHT=658]="DWG_TYPE_LIGHT",i[i.DWG_TYPE_LIGHTLIST=659]="DWG_TYPE_LIGHTLIST",i[i.DWG_TYPE_LINEARPARAMETERENTITY=660]="DWG_TYPE_LINEARPARAMETERENTITY",i[i.DWG_TYPE_LOFTEDSURFACE=661]="DWG_TYPE_LOFTEDSURFACE",i[i.DWG_TYPE_MATERIAL=662]="DWG_TYPE_MATERIAL",i[i.DWG_TYPE_MENTALRAYRENDERSETTINGS=663]="DWG_TYPE_MENTALRAYRENDERSETTINGS",i[i.DWG_TYPE_MESH=664]="DWG_TYPE_MESH",i[i.DWG_TYPE_MLEADEROBJECTCONTEXTDATA=665]="DWG_TYPE_MLEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_MLEADERSTYLE=666]="DWG_TYPE_MLEADERSTYLE",i[i.DWG_TYPE_MOVEACTIONENTITY=667]="DWG_TYPE_MOVEACTIONENTITY",i[i.DWG_TYPE_MOTIONPATH=668]="DWG_TYPE_MOTIONPATH",i[i.DWG_TYPE_MPOLYGON=669]="DWG_TYPE_MPOLYGON",i[i.DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA=670]="DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA",i[i.DWG_TYPE_MTEXTOBJECTCONTEXTDATA=671]="DWG_TYPE_MTEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_MULTILEADER=672]="DWG_TYPE_MULTILEADER",i[i.DWG_TYPE_NAVISWORKSMODEL=673]="DWG_TYPE_NAVISWORKSMODEL",i[i.DWG_TYPE_NAVISWORKSMODELDEF=674]="DWG_TYPE_NAVISWORKSMODELDEF",i[i.DWG_TYPE_NPOCOLLECTION=675]="DWG_TYPE_NPOCOLLECTION",i[i.DWG_TYPE_NURBSURFACE=676]="DWG_TYPE_NURBSURFACE",i[i.DWG_TYPE_OBJECT_PTR=677]="DWG_TYPE_OBJECT_PTR",i[i.DWG_TYPE_ORDDIMOBJECTCONTEXTDATA=678]="DWG_TYPE_ORDDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_PARTIAL_VIEWING_INDEX=679]="DWG_TYPE_PARTIAL_VIEWING_INDEX",i[i.DWG_TYPE_PDFDEFINITION=680]="DWG_TYPE_PDFDEFINITION",i[i.DWG_TYPE_PDFUNDERLAY=681]="DWG_TYPE_PDFUNDERLAY",i[i.DWG_TYPE_PERSUBENTMGR=682]="DWG_TYPE_PERSUBENTMGR",i[i.DWG_TYPE_PLANESURFACE=683]="DWG_TYPE_PLANESURFACE",i[i.DWG_TYPE_PLOTSETTINGS=684]="DWG_TYPE_PLOTSETTINGS",i[i.DWG_TYPE_POINTCLOUD=685]="DWG_TYPE_POINTCLOUD",i[i.DWG_TYPE_POINTCLOUDCOLORMAP=686]="DWG_TYPE_POINTCLOUDCOLORMAP",i[i.DWG_TYPE_POINTCLOUDDEF=687]="DWG_TYPE_POINTCLOUDDEF",i[i.DWG_TYPE_POINTCLOUDDEFEX=688]="DWG_TYPE_POINTCLOUDDEFEX",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR=689]="DWG_TYPE_POINTCLOUDDEF_REACTOR",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR_EX=690]="DWG_TYPE_POINTCLOUDDEF_REACTOR_EX",i[i.DWG_TYPE_POINTCLOUDEX=691]="DWG_TYPE_POINTCLOUDEX",i[i.DWG_TYPE_POINTPARAMETERENTITY=692]="DWG_TYPE_POINTPARAMETERENTITY",i[i.DWG_TYPE_POINTPATH=693]="DWG_TYPE_POINTPATH",i[i.DWG_TYPE_POLARGRIPENTITY=694]="DWG_TYPE_POLARGRIPENTITY",i[i.DWG_TYPE_RADIMLGOBJECTCONTEXTDATA=695]="DWG_TYPE_RADIMLGOBJECTCONTEXTDATA",i[i.DWG_TYPE_RADIMOBJECTCONTEXTDATA=696]="DWG_TYPE_RADIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_RAPIDRTRENDERSETTINGS=697]="DWG_TYPE_RAPIDRTRENDERSETTINGS",i[i.DWG_TYPE_RASTERVARIABLES=698]="DWG_TYPE_RASTERVARIABLES",i[i.DWG_TYPE_RENDERENTRY=699]="DWG_TYPE_RENDERENTRY",i[i.DWG_TYPE_RENDERENVIRONMENT=700]="DWG_TYPE_RENDERENVIRONMENT",i[i.DWG_TYPE_RENDERGLOBAL=701]="DWG_TYPE_RENDERGLOBAL",i[i.DWG_TYPE_RENDERSETTINGS=702]="DWG_TYPE_RENDERSETTINGS",i[i.DWG_TYPE_REVOLVEDSURFACE=703]="DWG_TYPE_REVOLVEDSURFACE",i[i.DWG_TYPE_ROTATIONPARAMETERENTITY=704]="DWG_TYPE_ROTATIONPARAMETERENTITY",i[i.DWG_TYPE_ROTATEACTIONENTITY=705]="DWG_TYPE_ROTATEACTIONENTITY",i[i.DWG_TYPE_RTEXT=706]="DWG_TYPE_RTEXT",i[i.DWG_TYPE_SCALE=707]="DWG_TYPE_SCALE",i[i.DWG_TYPE_SCALEACTIONENTITY=708]="DWG_TYPE_SCALEACTIONENTITY",i[i.DWG_TYPE_SECTIONOBJECT=709]="DWG_TYPE_SECTIONOBJECT",i[i.DWG_TYPE_SECTIONVIEWSTYLE=710]="DWG_TYPE_SECTIONVIEWSTYLE",i[i.DWG_TYPE_SECTION_MANAGER=711]="DWG_TYPE_SECTION_MANAGER",i[i.DWG_TYPE_SECTION_SETTINGS=712]="DWG_TYPE_SECTION_SETTINGS",i[i.DWG_TYPE_SKYLIGHT_BACKGROUND=713]="DWG_TYPE_SKYLIGHT_BACKGROUND",i[i.DWG_TYPE_SOLID_BACKGROUND=714]="DWG_TYPE_SOLID_BACKGROUND",i[i.DWG_TYPE_SORTENTSTABLE=715]="DWG_TYPE_SORTENTSTABLE",i[i.DWG_TYPE_SPATIAL_FILTER=716]="DWG_TYPE_SPATIAL_FILTER",i[i.DWG_TYPE_SPATIAL_INDEX=717]="DWG_TYPE_SPATIAL_INDEX",i[i.DWG_TYPE_STRETCHACTIONENTITY=718]="DWG_TYPE_STRETCHACTIONENTITY",i[i.DWG_TYPE_SUN=719]="DWG_TYPE_SUN",i[i.DWG_TYPE_SUNSTUDY=720]="DWG_TYPE_SUNSTUDY",i[i.DWG_TYPE_SWEPTSURFACE=721]="DWG_TYPE_SWEPTSURFACE",i[i.DWG_TYPE_TABLE=722]="DWG_TYPE_TABLE",i[i.DWG_TYPE_TABLECONTENT=723]="DWG_TYPE_TABLECONTENT",i[i.DWG_TYPE_TABLEGEOMETRY=724]="DWG_TYPE_TABLEGEOMETRY",i[i.DWG_TYPE_TABLESTYLE=725]="DWG_TYPE_TABLESTYLE",i[i.DWG_TYPE_TEXTOBJECTCONTEXTDATA=726]="DWG_TYPE_TEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_TVDEVICEPROPERTIES=727]="DWG_TYPE_TVDEVICEPROPERTIES",i[i.DWG_TYPE_VISIBILITYGRIPENTITY=728]="DWG_TYPE_VISIBILITYGRIPENTITY",i[i.DWG_TYPE_VISIBILITYPARAMETERENTITY=729]="DWG_TYPE_VISIBILITYPARAMETERENTITY",i[i.DWG_TYPE_VISUALSTYLE=730]="DWG_TYPE_VISUALSTYLE",i[i.DWG_TYPE_WIPEOUT=731]="DWG_TYPE_WIPEOUT",i[i.DWG_TYPE_WIPEOUTVARIABLES=732]="DWG_TYPE_WIPEOUTVARIABLES",i[i.DWG_TYPE_XREFPANELOBJECT=733]="DWG_TYPE_XREFPANELOBJECT",i[i.DWG_TYPE_XYPARAMETERENTITY=734]="DWG_TYPE_XYPARAMETERENTITY",i[i.DWG_TYPE_BREAKDATA=735]="DWG_TYPE_BREAKDATA",i[i.DWG_TYPE_BREAKPOINTREF=736]="DWG_TYPE_BREAKPOINTREF",i[i.DWG_TYPE_FLIPGRIPENTITY=737]="DWG_TYPE_FLIPGRIPENTITY",i[i.DWG_TYPE_LINEARGRIPENTITY=738]="DWG_TYPE_LINEARGRIPENTITY",i[i.DWG_TYPE_ROTATIONGRIPENTITY=739]="DWG_TYPE_ROTATIONGRIPENTITY",i[i.DWG_TYPE_XYGRIPENTITY=740]="DWG_TYPE_XYGRIPENTITY",i[i.DWG_TYPE__3DLINE=741]="DWG_TYPE__3DLINE",i[i.DWG_TYPE_REPEAT=742]="DWG_TYPE_REPEAT",i[i.DWG_TYPE_ENDREP=743]="DWG_TYPE_ENDREP",i[i.DWG_TYPE_JUMP=744]="DWG_TYPE_JUMP",i[i.DWG_TYPE_LOAD=745]="DWG_TYPE_LOAD",i[i.DWG_TYPE_FREED=65533]="DWG_TYPE_FREED",i[i.DWG_TYPE_UNKNOWN_ENT=65534]="DWG_TYPE_UNKNOWN_ENT",i[i.DWG_TYPE_UNKNOWN_OBJ=65535]="DWG_TYPE_UNKNOWN_OBJ",i))(V||{}),zf=Object.fromEntries(Object.entries(V).map(([i,t])=>[t,i])),Tn=(i=>(i[i.DWG=0]="DWG",i[i.DXF=1]="DXF",i))(Tn||{}),Qn=(i=>(i[i.Line=1]="Line",i[i.CircularArc=2]="CircularArc",i[i.EllipticArc=3]="EllipticArc",i[i.Spline=4]="Spline",i))(Qn||{}),Re=(i=>(i[i.ByLayer=192]="ByLayer",i[i.ByBlock=193]="ByBlock",i[i.Entities=194]="Entities",i[i.TrueColor=195]="TrueColor",i[i.ForegroundColor=197]="ForegroundColor",i[i.None=200]="None",i))(Re||{}),Zs=192,Js=193,Tc=194,xr=195,Qs=200;function no(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(i.rgb!=null&&e>=Zs&&e<=Qs&&(i.rgb>>>24&255)===e)return i.rgb>>0;if(e===Re.ByLayer||n===256)return Zs<<24>>0;if(e===Re.ByBlock||n===0)return Js<<24>>0;if(e===Re.None)return Qs<<24>>0;if(e===Re.TrueColor){let r=i.rgb!=null?i.rgb&16777215:void 0;if(r!=null)return(Tc<<24|r)>>0}return e===Re.ForegroundColor?(xr<<24|7)>>0:e===Re.Entities&&n>0&&n<256||n>0&&n<256?(xr<<24|n&255)>>0:Js<<24>>0}function bc(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(!(e===Re.ByLayer||e===Re.ByBlock||e===Re.None||n===256)){if(e===Re.ForegroundColor)return 7;if(e===Re.TrueColor)return i.rgb==null?void 0:i.rgb&16777215;if(n>=1&&n<=255)return n;if(n!==0&&i.rgb!=null){let r=i.rgb&16777215;if(r!==0)return r}}}var wc="*MODEL_SPACE",Cc="*PAPER_SPACE",Cr=i=>i&&i.toUpperCase()==wc,Ic=i=>i&&i.toUpperCase().startsWith(Cc),ge=i=>i.toString(16).toUpperCase(),jn=i=>{let t=new Array(i.length);for(let e=0;e<i.length;e++)t[e]=i[e].toString(16).toUpperCase().padStart(2,"0");return t.join("")},Pc=i=>{if(!i||i.length<98)return null;let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=s=>({x:t.getFloat64(s,!0),y:t.getFloat64(s+8,!0),z:t.getFloat64(s+16,!0)}),n=e(2),r=e(50);return[n.x,n.y,n.z,r.x,r.y,r.z].every(Number.isFinite)?{upperLeft:n,lowerRight:r}:null};function Rc(i,t){let e=0;for(;e<i.length;){let n=i[e];if(n<3||e+1+n>i.length)return!1;for(let r=e+1;r<=e+n;r++)if(i[r]>=t)return!1;e+=n+1}return!0}function Lc(i,t){if(i.length%4!==0)return!1;for(let e=0;e<i.length;e++)if(Math.abs(i[e])>t)return!1;return!0}var io=class ro{constructor(t){Pt(this,"libredwg"),Pt(this,"layers",new Map),Pt(this,"ltypes",new Map),Pt(this,"classes",[]),Pt(this,"unknownEntityCount"),Pt(this,"invalidMeshCount"),this.libredwg=t,this.unknownEntityCount=0,this.invalidMeshCount=0}prepare(t,e=!1){(e||this.layers.size==0)&&(this.layers.clear(),t.tables.LAYER.entries.forEach(n=>{this.layers.set(n.handle,n.name)})),(e||this.ltypes.size==0)&&(this.ltypes.clear(),t.tables.LTYPE.entries.forEach(n=>{this.ltypes.set(n.handle,n.name)})),this.classes=t.classes,this.unknownEntityCount=0,this.invalidMeshCount=0}setClasses(t){this.classes=t}clear(){this.layers.clear(),this.ltypes.clear(),this.classes=[],this.unknownEntityCount=0,this.invalidMeshCount=0}convert(t){let e=this.libredwg,n=e.dwg_object_to_entity(t),r=e.dwg_object_to_entity_tio(t);if(n&&r){let s=this.getCommonAttrs(n),l=e.dwg_object_get_fixedtype(t);if(l==V.DWG_TYPE_3DFACE)return this.convert3dFace(r,s);if(l==V.DWG_TYPE_3DSOLID)return this.convertModelerGeometry(r,s,"3DSOLID");if(l==V.DWG_TYPE_REGION)return this.convertModelerGeometry(r,s,"REGION");if(l==V.DWG_TYPE_PLANESURFACE||l==V.DWG_TYPE_EXTRUDEDSURFACE||l==V.DWG_TYPE_LOFTEDSURFACE||l==V.DWG_TYPE_REVOLVEDSURFACE||l==V.DWG_TYPE_SWEPTSURFACE||l==V.DWG_TYPE_NURBSURFACE)return this.convertSurface(r,s,t);if(l==V.DWG_TYPE_ARC)return this.convertArc(r,s);if(l==V.DWG_TYPE_ARCALIGNEDTEXT)return this.convertArcAlignedText(r,s);if(l==V.DWG_TYPE_ATTDEF)return this.convertAttdef(r,s);if(l==V.DWG_TYPE_CIRCLE)return this.convertCircle(r,s);if(l==V.DWG_TYPE_DIMENSION_ALIGNED)return this.convertAlignedDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_LINEAR)return this.convertRotatedDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_ANG3PT)return this.convert3PointAngularDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_ANG2LN)return this.convert2LineAngularDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_DIAMETER)return this.convertDiameterDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_ORDINATE)return this.convertOrdinateDimension(r,s);if(l==V.DWG_TYPE_DIMENSION_RADIUS)return this.convertRadiusDimension(r,s);if(l==V.DWG_TYPE_ELLIPSE)return this.convertEllise(r,s);if(l==V.DWG_TYPE_HATCH)return this.convertHatch(r,s);if(l==V.DWG_TYPE_IMAGE)return this.convertImage(r,s);if(l==V.DWG_TYPE_INSERT||l==V.DWG_TYPE_MINSERT)return this.convertInsert(r,s);if(l==V.DWG_TYPE_LEADER)return this.convertLeader(r,s);if(l==V.DWG_TYPE_LINE)return this.convertLine(r,s);if(l==V.DWG_TYPE_LWPOLYLINE)return this.convertLWPolyline(r,s);if(l==V.DWG_TYPE_MESH)return this.convertMesh(s,t);if(l==V.DWG_TYPE_MLINE)return this.convertMLine(r,s);if(l==V.DWG_TYPE_MULTILEADER)return this.convertMultiLeader(r,s);if(l==V.DWG_TYPE_MTEXT)return this.convertMText(r,s);if(l==V.DWG_TYPE_OLE2FRAME)return this.convertOle2Frame(r,s);if(l==V.DWG_TYPE_OLEFRAME)return this.convertOleFrame(r,s);if(l==V.DWG_TYPE_POINT)return this.convertPoint(r,s);if(l==V.DWG_TYPE_POLYLINE_2D)return this.convertPolyline2d(r,s,t);if(l==V.DWG_TYPE_POLYLINE_3D)return this.convertPolyline3d(r,s,t);if(l==V.DWG_TYPE_POLYLINE_PFACE)return this.convertPolylinePface(s,t);if(l==V.DWG_TYPE_PROXY_ENTITY)return this.convertProxyEntity(r,s,t);if(l==V.DWG_TYPE_RAY)return this.convertRay(r,s);if(l==V.DWG_TYPE_SECTIONOBJECT)return this.convertSection(r,s);if(l==V.DWG_TYPE_SHAPE)return this.convertShape(r,s);if(l==V.DWG_TYPE_SOLID)return this.convertSolid(r,s);if(l==V.DWG_TYPE_TRACE)return this.convertTrace(r,s);if(l==V.DWG_TYPE_SPLINE)return this.convertSpline(r,s);if(l==V.DWG_TYPE_TABLE)return this.convertTable(r,s);if(l==V.DWG_TYPE_TEXT)return this.convertText(r,s);if(l==V.DWG_TYPE_TOLERANCE)return this.convertTolerance(r,s);if(l==V.DWG_TYPE_VIEWPORT)return this.convertViewport(r,s);if(l==V.DWG_TYPE_WIPEOUT)return this.convertWipeout(r,s);if(l==V.DWG_TYPE_XLINE)return this.convertXline(r,s);if(l===V.DWG_TYPE_UNKNOWN_ENT){let c=e.dwg_object_get_dxfname(t),d=this.getOriginalDxfName(e.dwg_object_get_type(t));if(this.isAcisSurfaceDxfName(c)||this.isAcisSurfaceDxfName(d))return this.convertSurface(r,s,t);this.unknownEntityCount++}}}convert3dFace(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),l=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"invis_flags");return{type:"3DFACE",...e,corner1:r,corner2:s,corner3:l,corner4:c,flag:d}}isAcisSurfaceDxfName(t){return!!t&&ro.ACIS_SURFACE_DXF_NAMES.has(t)}readIsolineDensity(t,e){let n=this.libredwg.dwg_dynapi_entity_data(t,e);if(typeof n!="number"||!Number.isFinite(n))return;let r=Math.round(n);if(!(r<0||r>64))return r}convertSurface(t,e,n){let r=this.convertModelerGeometry(t,e,"SURFACE");if(!r.sabBytes&&!r.data){let s=this.libredwg.dwg_object_get_acds_sab(n);s?(r.sabBytes=s,r.version||(r.version=2)):console.warn("Missing SURFACE AcDs payload, handle:",e.handle)}return r.uIsolineDensity=this.readIsolineDensity(t,"u_isolines")??6,r.vIsolineDensity=this.readIsolineDensity(t,"v_isolines")??6,r}convertModelerGeometry(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"version"),l=r.dwg_dynapi_entity_data(t,"acis_empty"),c=r.dwg_dynapi_entity_data(t,"acis_data"),d=r.dwg_dynapi_entity_data(t,"sab_size"),u=r.dwg_dynapi_entity_data(t,"has_revision_guid"),f=r.dwg_dynapi_entity_data(t,"history_id"),_=r.dwg_ref_get_id(f),m=n==="3DSOLID"?{...e,type:n,subclassMarker:"AcDb3dSolid"}:n==="SURFACE"?{...e,type:n,subclassMarker:"AcDbSurface"}:{...e,type:n,subclassMarker:"AcDbModelerGeometry"};s&&(m.version=s),m.satCache=l;let g=Number.isSafeInteger(d)&&d>0;if((g||(s??0)>=2)&&(c||g))try{if(!c||!g)throw new RangeError(`Invalid ${n} SAB pointer or size`);m.sabBytes=r.dwg_copy_bytes_from_heap(c,d)}catch(E){console.warn(`Malformed ${n} SAB data, handle:`,e.handle,E)}else c&&(m.data=r.UTF8ToString(c));if(u){let E=r.dwg_dynapi_entity_field_offset(t,"revision_guid");if(E>=0){let M=r.UTF8ToString(t+E,38);M&&(m.guid=M)}}return _&&(m.historyObjectSoftId=_),m}convertArc(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),l=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ARC",...e,thickness:l,center:r,radius:s,startAngle:d,endAngle:u,extrusionDirection:c}}convertArcAlignedText(t,e){let n=this.libredwg,r=(u,f=0)=>{let _=n.dwg_dynapi_entity_data(t,u);if(typeof _=="number"&&Number.isFinite(_))return _;if(typeof _=="string"&&_.trim()!==""){let m=Number(_);if(Number.isFinite(m))return m}return f},s=n.dwg_dynapi_entity_data(t,"center"),l=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"arc_handle"),d=r("xscale",1);return{type:"ARCALIGNEDTEXT",...e,text:n.dwg_dynapi_entity_data(t,"text_value")??"",textSize:r("text_size"),xScale:d>0?d:1,characterSpacing:r("char_spacing"),styleName:n.dwg_dynapi_entity_data(t,"style")??"",fontName:n.dwg_dynapi_entity_data(t,"font_name")??"",bigFontName:n.dwg_dynapi_entity_data(t,"bigfont_name")??"",offsetFromArc:r("offset_from_arc"),rightOffset:r("right_offset"),leftOffset:r("left_offset"),center:s??{x:0,y:0,z:0},radius:n.dwg_dynapi_entity_data(t,"radius")??0,startAngle:n.dwg_dynapi_entity_data(t,"start_angle")??0,endAngle:n.dwg_dynapi_entity_data(t,"end_angle")??0,extrusionDirection:l??{x:0,y:0,z:1},rawTextColor:n.dwg_dynapi_entity_data(t,"color")??256,characterSet:n.dwg_dynapi_entity_data(t,"character_set")??0,pitchAndFamily:n.dwg_dynapi_entity_data(t,"pitch_and_family")??0,isShx:(n.dwg_dynapi_entity_data(t,"is_shx")??0)!==0,isBold:(n.dwg_dynapi_entity_data(t,"is_bold")??0)!==0,isItalic:(n.dwg_dynapi_entity_data(t,"is_italic")??0)!==0,isUnderlined:(n.dwg_dynapi_entity_data(t,"is_underlined")??0)!==0,alignment:n.dwg_dynapi_entity_data(t,"alignment")??0,isReverse:(n.dwg_dynapi_entity_data(t,"is_reverse")??0)!==0,wizardFlag:n.dwg_dynapi_entity_data(t,"wizard_flag")??0,textPosition:n.dwg_dynapi_entity_data(t,"text_position")??1,textDirection:n.dwg_dynapi_entity_data(t,"text_direction")??1,arcHandle:c?n.dwg_ref_get_id(c)??"":""}}convertEmbeddedMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,e,"attachment"),s=n.dwg_dynapi_subclass_data(t,e,"ins_pt"),l=n.dwg_dynapi_subclass_data(t,e,"x_axis_dir"),c=n.dwg_dynapi_subclass_data(t,e,"rect_height"),d=n.dwg_dynapi_subclass_data(t,e,"rect_width"),u=n.dwg_dynapi_subclass_data(t,e,"extents_height"),f=n.dwg_dynapi_subclass_data(t,e,"extents_width");return{insertionPoint:s,rectHeight:c,rectWidth:d,extentsHeight:u,extentsWidth:f,attachmentPoint:r,direction:l}}convertAttdef(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"default_value"),s=this.convertTextBase(t);s.text=r;let l=n.dwg_dynapi_entity_data(t,"prompt"),c=n.dwg_dynapi_entity_data(t,"tag"),d=n.dwg_dynapi_entity_data(t,"flags"),u=n.dwg_dynapi_entity_data(t,"field_length"),f=n.dwg_dynapi_entity_data(t,"lock_position_flag"),_=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),m=n.dwg_dynapi_entity_data(t,"is_really_locked"),g=n.dwg_dynapi_entity_data(t,"mtext_type"),x=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTDEF",...e,text:this.convertTextBase(t),prompt:l,tag:c,flags:d,fieldLength:u,lockPositionFlag:f>0,duplicateRecordCloningFlag:_>0,mtextFlag:g,isReallyLocked:m>0,alignmentPoint:x,annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertAttrib(t,e){let n=this.libredwg,r=this.convertTextBase(t),s=n.dwg_dynapi_entity_data(t,"tag"),l=n.dwg_dynapi_entity_data(t,"flags"),c=n.dwg_dynapi_entity_data(t,"field_length"),d=n.dwg_dynapi_entity_data(t,"lock_position_flag"),u=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),f=n.dwg_dynapi_entity_data(t,"mtext_type"),_=n.dwg_dynapi_entity_data(t,"is_really_locked"),m=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTRIB",...e,text:r,tag:s,flags:l,fieldLength:c,lockPositionFlag:!!d,duplicateRecordCloningFlag:!!u,mtextFlag:f,isReallyLocked:!!_,numberOfSecondaryAttrs:0,secondaryAttrsHardId:"0",alignmentPoint:{...m,z:0},annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertCircle(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),l=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"CIRCLE",...e,thickness:l,center:r,radius:s,extrusionDirection:c}}convertAlignedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbAlignedDimension")}convertRotatedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbRotatedDimension")}convertLinearOrAlignedDimension(t,e,n){let r=this.libredwg,s=this.getDimensionCommonAttrs(t),l=r.dwg_dynapi_entity_data(t,"clone_ins_pt"),c=r.dwg_dynapi_entity_data(t,"xline1_pt"),d=r.dwg_dynapi_entity_data(t,"xline2_pt"),u=n==="AcDbRotatedDimension"?r.dwg_dynapi_entity_data(t,"dim_rotation"):0,f=r.dwg_dynapi_entity_data(t,"oblique_angle");return{subclassMarker:n,...e,...s,insertionPoint:l,subDefinitionPoint1:c,subDefinitionPoint2:d,rotationAngle:u??0,obliqueAngle:f}}convert3PointAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1_pt"),l=n.dwg_dynapi_entity_data(t,"xline2_pt"),c=n.dwg_dynapi_entity_data(t,"center_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt");return{subclassMarker:"AcDb3PointAngularDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:l,centerPoint:c,arcPoint:d}}convert2LineAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1start_pt"),l=n.dwg_dynapi_entity_data(t,"xline1end_pt"),c=n.dwg_dynapi_entity_data(t,"xline2start_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt"),u=n.dwg_dynapi_entity_data(t,"def_pt");return d&&(r.definitionPoint=d),{subclassMarker:"AcDb2LineAngularDimension",...e,...r,subDefinitionPoint1:s??l??u??d,subDefinitionPoint2:c??d??u??l,centerPoint:u??c??l??d,arcPoint:d??r.definitionPoint}}convertDiameterDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),l=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbDiametricDimension",...e,...r,centerPoint:s,leaderLength:l}}convertOrdinateDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"feature_location_pt"),l=n.dwg_dynapi_entity_data(t,"leader_endpt");return{subclassMarker:"AcDbOrdinateDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:l}}convertRadiusDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),l=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbRadialDimension",...e,...r,centerPoint:s,leaderLength:l}}convertEllise(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"sm_axis"),l=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"axis_ratio"),d=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ELLIPSE",...e,center:r,majorAxisEndPoint:s,extrusionDirection:l,axisRatio:c,startAngle:d,endAngle:u}}convertHatch(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"extrusion"),s=n.dwg_dynapi_entity_data(t,"name"),l=n.dwg_dynapi_entity_data(t,"is_solid_fill"),c=n.dwg_dynapi_entity_data(t,"is_associative"),d=n.dwg_dynapi_entity_data(t,"num_paths"),u=n.dwg_dynapi_entity_data(t,"paths"),f=n.dwg_ptr_to_hatch_path_array(u,d),_=n.dwg_dynapi_entity_data(t,"style"),m=n.dwg_dynapi_entity_data(t,"pattern_type"),g=n.dwg_dynapi_entity_data(t,"angle"),x=n.dwg_dynapi_entity_data(t,"scale_spacing"),E=n.dwg_dynapi_entity_data(t,"num_deflines"),M=n.dwg_dynapi_entity_data(t,"deflines"),T=n.dwg_ptr_to_hatch_defline_array(M,E),b=n.dwg_dynapi_entity_data(t,"pixel_size"),S=n.dwg_dynapi_entity_data(t,"num_seeds"),C=n.dwg_dynapi_entity_data(t,"seeds"),R=n.dwg_ptr_to_point2d_array(C,S),N={...e,extrusionDirection:r,patternName:s,solidFill:l?Mr.SolidFill:Mr.PatternFill,associativity:c?Ar.Associative:Ar.NonAssociative,numberOfBoundaryPaths:d,boundaryPaths:this.convertHatchBoundaryPaths(f),hatchStyle:_,patternType:m,patternAngle:g,patternScale:x,numberOfDefinitionLines:E,definitionLines:T.map(L=>({angle:L.angle,base:L.pt0,offset:L.offset,numberOfDashLengths:L.dashes.length,dashLengths:L.dashes})),pixelSize:b,numberOfSeedPoints:S,seedPoints:R};if(n.dwg_dynapi_entity_data(t,"is_gradient_fill")>0){let L=n.dwg_dynapi_entity_data(t,"gradient_name"),Y=n.dwg_dynapi_entity_data(t,"gradient_angle"),tt=n.dwg_dynapi_entity_data(t,"gradient_shift"),W=n.dwg_dynapi_entity_data(t,"gradient_tint"),$=n.dwg_dynapi_entity_data(t,"single_color_gradient"),X=n.dwg_dynapi_entity_data(t,"colors"),O=n.dwg_ptr_to_hatch_gradient_color_array(X,$==1?1:2);return{type:"HATCH",...N,gradientFlag:to.Gradient,gradientColorFlag:$==1?Sr.OneColor:Sr.TwoColor,gradientName:L,gradientRotation:Y,gradientDefinition:tt,colorTint:W,gradientColors:O}}else return{type:"HATCH",...N}}convertHatchBoundaryPaths(t){return t.filter(n=>n.num_segs_or_paths>0).map(n=>{let r={boundaryPathTypeFlag:n.flag};if(n.flag&2)return{...r,hasBulge:n.bulges_present,isClosed:n.closed,numberOfVertices:n.num_segs_or_paths,vertices:n.polyline_paths.map(s=>({x:s.point.x,y:s.point.y,bulge:s.bulge}))};{let s=n.segs.map(l=>{if(l.curve_type==Qn.Line)return{type:Jn.Line,start:l.first_endpoint,end:l.second_endpoint};if(l.curve_type==Qn.CircularArc)return{type:Jn.Circular,center:l.center,radius:l.radius,startAngle:l.start_angle,endAngle:l.end_angle,isCCW:l.is_ccw};if(l.curve_type==Qn.EllipticArc)return{type:Jn.Elliptic,center:l.center,end:l.endpoint,lengthOfMinorAxis:l.minor_major_ratio,startAngle:l.start_angle,endAngle:l.end_angle,isCCW:l.is_ccw};if(l.curve_type==Qn.Spline)return{type:Jn.Spline,degree:l.degree,isRational:l.is_rational,isPeriodic:l.is_periodic,numberOfKnots:l.num_knots,numberOfControlPoints:l.num_control_points,knots:l.knots,controlPoints:l.control_points,numberOfFitData:l.num_fitpts,fitDatum:l.fitpts,startTangent:l.start_tangent,endTangent:l.end_tangent}}).filter(l=>l!=null);return{...r,numberOfEdges:s.length,edges:s}}})}convertImage(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),l=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),f=n.dwg_dynapi_entity_data(t,"clipping"),_=n.dwg_dynapi_entity_data(t,"brightness"),m=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),E=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),T=n.dwg_dynapi_entity_data(t,"clip_verts"),b=n.dwg_ptr_to_point3d_array(T,M),S=n.dwg_dynapi_entity_data(t,"imagedef"),C=n.dwg_ref_get_id(S)??"",R=n.dwg_dynapi_entity_data(t,"imagedefreactor"),N=n.dwg_ref_get_id(R)??"";return{type:"IMAGE",...e,version:r,position:s,uPixel:l,vPixel:c,imageSize:d,imageDefHandle:C,flags:u,clipping:f,brightness:_,contrast:m,fade:g,imageDefReactorHandle:N,clippingBoundaryType:E,countBoundaryPoints:M,clippingBoundaryPath:b,clipMode:x}}convertInsert(t,e){let n=this.libredwg,r="",s=n.dwg_dynapi_entity_data(t,"block_header");if(s){let M=n.dwg_ref_get_object(s);if(M){let T=n.dwg_object_to_object_tio(M);T&&(r=n.dwg_entity_block_header_get_block(T).name)}}r||(r=n.dwg_dynapi_entity_data(t,"block_name"));let l=n.dwg_dynapi_entity_data(t,"ins_pt"),c=n.dwg_dynapi_entity_data(t,"scale"),d=n.dwg_dynapi_entity_data(t,"rotation"),u=n.dwg_dynapi_entity_data(t,"num_cols"),f=n.dwg_dynapi_entity_data(t,"num_rows"),_=n.dwg_dynapi_entity_data(t,"col_spacing"),m=n.dwg_dynapi_entity_data(t,"row_spacing"),g=n.dwg_dynapi_entity_data(t,"extrusion"),x=n.dwg_entity_insert_get_attribs(t),E=[];return x.forEach(M=>{let T=n.dwg_object_to_entity(M),b=n.dwg_object_to_entity_tio(M);if(T&&b){let S=this.getCommonAttrs(T);n.dwg_object_get_fixedtype(M)==V.DWG_TYPE_ATTRIB&&E.push(this.convertAttrib(b,S))}}),{type:"INSERT",...e,name:r,insertionPoint:l,xScale:c?c.x:1,yScale:c?c.y:1,zScale:c?c.z:1,rotation:d,columnCount:u||1,rowCount:f||1,columnSpacing:_||0,rowSpacing:m||0,extrusionDirection:g,attribs:E}}convertLeader(t,e){let n=this.libredwg,r="";try{r=n.dwg_entity_get_dimstyle_name(t)||""}catch{r=""}let l=n.dwg_dynapi_entity_data(t,"arrowhead_on")>0,c=n.dwg_dynapi_entity_data(t,"path_type"),d=n.dwg_dynapi_entity_data(t,"annot_type"),u=n.dwg_dynapi_entity_data(t,"hookline_dir"),f=n.dwg_dynapi_entity_data(t,"hookline_on"),_=n.dwg_dynapi_entity_data(t,"box_height"),m=n.dwg_dynapi_entity_data(t,"box_width"),g=n.dwg_dynapi_entity_data(t,"num_points"),x=n.dwg_dynapi_entity_data(t,"points"),E=g>0?n.dwg_ptr_to_point3d_array(x,g):[],M=n.dwg_dynapi_entity_data(t,"byblock_color"),T=n.dwg_dynapi_entity_data(t,"extrusion"),b=n.dwg_dynapi_entity_data(t,"x_direction"),S=n.dwg_dynapi_entity_data(t,"inspt_offset"),C=n.dwg_dynapi_entity_data(t,"endptproj");return{type:"LEADER",...e,styleName:r,isArrowheadEnabled:l,isSpline:c>0,leaderCreationFlag:d,isHooklineSameDirection:u>0,isHooklineExists:f>0,textHeight:_,textWidth:m,numberOfVertices:g,vertices:E,byBlockColor:M,normal:T,horizontalDirection:b,offsetFromBlock:S,offsetFromAnnotation:C}}convertLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"start"),s=n.dwg_dynapi_entity_data(t,"end"),l=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"LINE",...e,thickness:l,startPoint:r,endPoint:s,extrusionDirection:c}}convertLWPolyline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"num_points"),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"const_width"),c=n.dwg_dynapi_entity_data(t,"elevation"),d=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion"),f=[],_=n.dwg_dynapi_entity_data(t,"num_points"),m=n.dwg_dynapi_entity_data(t,"points"),g=n.dwg_ptr_to_point2d_array(m,_),x=n.dwg_dynapi_entity_data(t,"num_bulges"),E=n.dwg_dynapi_entity_data(t,"bulges"),M=n.dwg_ptr_to_double_array(E,x),T=n.dwg_dynapi_entity_data(t,"num_widths")??0,b=n.dwg_dynapi_entity_data(t,"widths"),S=T>0&&b?n.dwg_ptr_to_double_array(b,T*2):[];return g.forEach((C,R)=>{let N={id:R,x:C.x,y:C.y,bulge:M.length>R?M[R]:0};R<T&&S.length>=(R+1)*2&&(N.startWidth=S[R*2],N.endWidth=S[R*2+1]),f.push(N)}),{type:"LWPOLYLINE",...e,numberOfVertices:r,flag:s,constantWidth:l,elevation:c,thickness:d,extrusionDirection:u,vertices:f}}convertMLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"scale"),s=n.dwg_dynapi_entity_data(t,"flags"),l=n.dwg_dynapi_entity_data(t,"justification"),c=n.dwg_dynapi_entity_data(t,"base_point"),d=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"num_lines"),f=n.dwg_dynapi_entity_data(t,"num_verts"),_=n.dwg_dynapi_entity_data(t,"verts"),m=n.dwg_ptr_to_mline_vertex_array(_,f),g=[];return m.forEach(x=>{g.push({vertex:x.vertex,vertexDirection:x.vertex_direction,miterDirection:x.miter_direction,numberOfLines:x.num_lines,lines:x.lines.map(E=>({numberOfSegmentParams:E.num_segparms,segmentParams:E.segparms,numberOfAreaFillParams:E.num_areafillparms,areaFillParams:E.areafillparms}))})}),{type:"MLINE",...e,scale:r,flags:s,justification:l,startPoint:c,extrusionDirection:d,numberOfLines:u,numberOfVertices:f,vertices:g,mlineStyle:""}}convertMultiLeader(t,e){let n=this.libredwg,r=y=>n.dwg_dynapi_entity_data(t,y),s=(y,wt,St)=>n.dwg_dynapi_subclass_data(y,wt,St),l=y=>n.dwg_ref_get_id(y),c=y=>y>0,d=y=>y!=null?no(y):void 0,u=r("class_version"),f=l(r("mleaderstyle")),_=r("flags"),m=r("type"),g=d(r("line_color")),x=l(r("line_ltype")),E=r("line_linewt"),M=c(r("has_landing")),T=c(r("has_dogleg")),b=r("landing_dist"),S=l(r("arrow_handle")),C=r("arrow_size"),R=r("style_content"),N=l(r("text_style")),F=r("text_left"),L=r("text_right"),Y=r("text_angletype"),tt=r("text_alignment"),W=d(r("text_color")),$=c(r("has_text_frame")),X=l(r("block_style")),O=d(r("block_color")),j=r("block_scale"),st=r("block_rotation"),nt=r("style_attachment"),ft=c(r("is_annotative")),it=c(r("is_neg_textdir")),ct=r("ipe_alignment"),G=r("justification"),dt=r("attach_dir"),_t=r("attach_bottom"),ht=r("attach_top"),q=r("scale_factor"),xt=r("num_arrowheads"),pt=r("arrowheads"),qt=n.dwg_dynapi_subclass_size("LEADER_ArrowHead"),Ft=[];for(let y=0;y<xt;y++){let wt=pt+y*qt;Ft.push({index:s(wt,"LEADER_ArrowHead","is_default"),handle:l(s(wt,"LEADER_ArrowHead","arrowhead"))??""})}let Gt=r("num_blocklabels"),et=r("blocklabels"),Kt=n.dwg_dynapi_subclass_size("LEADER_BlockLabel"),Dt=[];for(let y=0;y<Gt;y++){let wt=et+y*Kt;Dt.push({id:l(s(wt,"LEADER_BlockLabel","attdef")),index:s(wt,"LEADER_BlockLabel","ui_index"),width:s(wt,"LEADER_BlockLabel","width"),text:s(wt,"LEADER_BlockLabel","label_text")})}let Mt=t+n.dwg_dynapi_entity_field_offset(t,"ctx"),I=Mt+n.dwg_dynapi_subclass_field_offset("MLEADER_AnnotContext","content"),U=s(Mt,"MLEADER_AnnotContext","scale_factor"),z=s(Mt,"MLEADER_AnnotContext","content_base"),K=s(Mt,"MLEADER_AnnotContext","landing_gap"),at=s(Mt,"MLEADER_AnnotContext","attach_dir"),At=s(Mt,"MLEADER_AnnotContext","text_height"),ut=s(Mt,"MLEADER_AnnotContext","arrow_size"),Ct=s(Mt,"MLEADER_AnnotContext","text_left"),ue=s(Mt,"MLEADER_AnnotContext","text_right"),Qt=s(Mt,"MLEADER_AnnotContext","text_angletype"),Ht=s(Mt,"MLEADER_AnnotContext","text_alignment"),Xt=c(s(Mt,"MLEADER_AnnotContext","has_content_txt")),fe=c(s(Mt,"MLEADER_AnnotContext","has_content_blk")),Ee=s(Mt,"MLEADER_AnnotContext","base"),ae=s(Mt,"MLEADER_AnnotContext","base_dir"),le=s(Mt,"MLEADER_AnnotContext","base_vert"),mt=c(s(Mt,"MLEADER_AnnotContext","is_normal_reversed")),pe,Zt,Me,Ce,Ve,_e,Ue,Ae,gt,bt,ce,kt,Se,rt,Rt,It,Wt,jt,te,ee,ne;if(Xt){let y=s(I,"MLEADER_Content_MText","alignment");y!=null&&y!==0&&(G=y),Zt=s(I,"MLEADER_Content_MText","normal"),Ue=s(I,"MLEADER_Content_MText","location"),Me=s(I,"MLEADER_Content_MText","rotation"),Ae=s(I,"MLEADER_Content_MText","direction"),Ce=s(I,"MLEADER_Content_MText","width"),Ve=s(I,"MLEADER_Content_MText","line_spacing_factor"),_e=s(I,"MLEADER_Content_MText","line_spacing_style"),pe=s(I,"MLEADER_Content_MText","flow"),gt=d(s(I,"MLEADER_Content_MText","bg_color")),bt=s(I,"MLEADER_Content_MText","bg_scale"),ce=s(I,"MLEADER_Content_MText","bg_transparency"),Se=c(s(I,"MLEADER_Content_MText","is_bg_fill")),kt=c(s(I,"MLEADER_Content_MText","is_bg_mask_fill")),rt=s(I,"MLEADER_Content_MText","col_type"),Rt=c(s(I,"MLEADER_Content_MText","is_height_auto")),It=s(I,"MLEADER_Content_MText","col_width"),Wt=s(I,"MLEADER_Content_MText","col_gutter"),jt=c(s(I,"MLEADER_Content_MText","is_col_flow_reversed"));let wt=s(I,"MLEADER_Content_MText","num_col_sizes"),St=s(I,"MLEADER_Content_MText","col_sizes");wt>0&&(te=n.dwg_ptr_to_double_array(St,wt)[0]),ee=c(s(I,"MLEADER_Content_MText","word_break")),ne=s(I,"MLEADER_Content_MText","default_text")}let Nt;if(fe){let y=s(I,"MLEADER_Content_Block","transform");Nt={blockContentId:l(s(I,"MLEADER_Content_Block","block_table")),normal:s(I,"MLEADER_Content_Block","normal"),position:s(I,"MLEADER_Content_Block","location"),scale:s(I,"MLEADER_Content_Block","scale"),rotation:s(I,"MLEADER_Content_Block","rotation"),color:d(s(I,"MLEADER_Content_Block","color")),transformationMatrix:y?n.dwg_ptr_to_double_array(y,16):void 0}}let Oe=s(Mt,"MLEADER_AnnotContext","num_leaders"),Fe=s(Mt,"MLEADER_AnnotContext","leaders"),ui=n.dwg_dynapi_subclass_size("LEADER_Node"),sr=n.dwg_dynapi_subclass_size("LEADER_Line"),zn=n.dwg_dynapi_subclass_size("LEADER_Break"),Yn=[];for(let y=0;y<Oe;y++){let wt=Fe+y*ui,St=c(s(wt,"LEADER_Node","has_lastleaderlinepoint")),fi=c(s(wt,"LEADER_Node","has_dogleg")),or=s(wt,"LEADER_Node","num_breaks"),ar=s(wt,"LEADER_Node","breaks"),Vn=[];for(let He=0;He<or;He++){let Lt=ar+He*zn;Vn.push({start:s(Lt,"LEADER_Break","start"),end:s(Lt,"LEADER_Break","end")})}let lr=s(wt,"LEADER_Node","num_lines"),cr=s(wt,"LEADER_Node","lines"),pi=[];for(let He=0;He<lr;He++){let Lt=cr+He*sr,Xe=s(Lt,"LEADER_Line","num_points"),$e=s(Lt,"LEADER_Line","points"),An=Xe>0?n.dwg_ptr_to_point3d_array($e,Xe):[],Sn=s(Lt,"LEADER_Line","num_breaks"),yt=s(Lt,"LEADER_Line","breaks"),Hn=[];for(let ie=0;ie<Sn;ie++){let Xn=yt+ie*zn;Hn.push({start:s(Xn,"LEADER_Break","start"),end:s(Xn,"LEADER_Break","end")})}pi.push({vertices:An,leaderLineIndex:s(Lt,"LEADER_Line","line_index"),breaks:Hn.length>0?Hn:void 0})}Yn.push({lastLeaderLinePoint:St?s(wt,"LEADER_Node","lastleaderlinepoint"):void 0,lastLeaderLinePointSet:St,doglegVector:fi?s(wt,"LEADER_Node","dogleg_vector"):void 0,doglegVectorSet:fi,doglegLength:s(wt,"LEADER_Node","dogleg_length"),breaks:Vn.length>0?Vn:void 0,leaderBranchIndex:s(wt,"LEADER_Node","branch_index"),leaderLines:pi})}return{type:"MULTILEADER",...e,subclassMarker:"AcDbMLeader",version:u,leaderStyleId:f,propertyOverrideFlag:_,leaderLineType:m,leaderLineColor:g,leaderLineTypeId:x,leaderLineWeight:E,landingEnabled:M,doglegEnabled:T,doglegLength:b,arrowheadId:S,arrowheadSize:C||ut,contentType:R,textStyleId:N,textLeftAttachmentType:F||Ct,textRightAttachmentType:L||ue,textAngleType:Y||Qt,textAlignmentType:tt||Ht,textColor:W,textFrameEnabled:$,landingGap:K,textAttachment:at,textFlowDirection:pe,blockContentId:X,blockContentColor:O,blockContentScale:j,blockContentRotation:st,blockContentConnectionType:nt,annotativeScaleEnabled:ft,arrowheadOverrides:Ft.length>0?Ft:void 0,blockAttributes:Dt.length>0?Dt:void 0,textDirectionNegative:it,textAlignInIPE:ct,textAttachmentPoint:G,textAttachmentDirection:dt,bottomTextAttachmentDirection:_t,topTextAttachmentDirection:ht,contentScale:q||U,contentBasePosition:z,normal:Zt,textHeight:At,textRotation:Me,textWidth:Ce,textLineSpacingFactor:Ve,textLineSpacingStyle:_e,textAnchor:Ue,textDirection:Ae,textBackgroundColor:gt,textBackgroundScaleFactor:bt,textBackgroundTransparency:ce,textBackgroundColorOn:kt,textFillOn:Se,textColumnType:rt,textUseAutoHeight:Rt,textColumnWidth:It,textColumnGutterWidth:Wt,textColumnFlowReversed:jt,textColumnHeight:te,textUseWordBreak:ee,textContent:ne,hasMText:Xt,hasBlock:fe,blockContent:Nt,planeOrigin:Ee,planeXAxisDirection:ae,planeYAxisDirection:le,planeNormalReversed:mt,leaderSections:Yn.length>0?Yn:void 0}}convertOle2Frame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"oleversion"),s=n.dwg_dynapi_entity_data(t,"oleclient"),l=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_dynapi_entity_data(t,"pt1"),d=n.dwg_dynapi_entity_data(t,"pt2"),u=n.dwg_dynapi_entity_data(t,"lock_aspect"),f=n.dwg_dynapi_entity_data(t,"type"),_=n.dwg_dynapi_entity_data(t,"mode"),m=n.dwg_entity_ole2frame_get_data(t),g=m?jn(m):"";if(m){let x=Pc(m);x&&(c=x.upperLeft,d=x.lowerRight)}return{type:"OLE2FRAME",...e,oleVersion:r,oleClient:s,dataSize:l,leftUpPoint:c,rightDownPoint:d,lockAspect:u,oleObjectType:f,tileModeDescriptor:_,binaryData:g}}convertOleFrame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"flag"),s=n.dwg_dynapi_entity_data(t,"mode"),l=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_entity_oleframe_get_data(t),d=c?jn(c):"";return{type:"OLEFRAME",...e,flag:r,mode:s,dataSize:l,binaryData:d}}convertMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_height"),l=n.dwg_dynapi_entity_data(t,"rect_height"),c=n.dwg_dynapi_entity_data(t,"rect_width"),d=n.dwg_dynapi_entity_data(t,"extents_width"),u=n.dwg_dynapi_entity_data(t,"extents_height"),f=n.dwg_dynapi_entity_data(t,"attachment"),_=n.dwg_dynapi_entity_data(t,"flow_dir"),m=n.dwg_dynapi_entity_data(t,"text"),g=n.dwg_entity_mtext_get_style_name(t),x=n.dwg_dynapi_entity_data(t,"extrusion"),E=n.dwg_dynapi_entity_data(t,"x_axis_dir"),M=n.dwg_dynapi_entity_data(t,"linespace_style"),T=n.dwg_dynapi_entity_data(t,"linespace_factor"),b=n.dwg_dynapi_entity_data(t,"bg_fill_flag"),S=n.dwg_dynapi_entity_data(t,"bg_fill_scale"),C=n.dwg_dynapi_entity_data(t,"bg_fill_color"),R=n.dwg_dynapi_entity_data(t,"bg_fill_trans"),N=b===1?bc(C):void 0,F=n.dwg_dynapi_entity_data(t,"column_type"),L=n.dwg_dynapi_entity_data(t,"flow_reversed"),Y=n.dwg_dynapi_entity_data(t,"auto_height"),tt=n.dwg_dynapi_entity_data(t,"column_width"),W=n.dwg_dynapi_entity_data(t,"gutter"),$=n.dwg_dynapi_entity_data(t,"num_column_heights"),X=n.dwg_dynapi_entity_data(t,"column_heights"),O=n.dwg_ptr_to_double_array(X,$);return{type:"MTEXT",...e,insertionPoint:r,textHeight:s,rectHeight:l,rectWidth:c,extentsHeight:u,extentsWidth:d,attachmentPoint:f,drawingDirection:_,text:m,styleName:g,extrusionDirection:x,direction:E,rotation:0,lineSpacingStyle:M,lineSpacing:T,backgroundFill:b,fillBoxScale:S,...N!==void 0?{backgroundFillColor:N}:{},backgroundFillTransparency:R,columnType:F,columnFlowReversed:L,columnAutoHeight:Y,columnWidth:tt,columnGutter:W,columnHeightCount:$,columnHeights:O}}convertPoint(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"x"),s=n.dwg_dynapi_entity_data(t,"y"),l=n.dwg_dynapi_entity_data(t,"z"),c=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"x_ang");return{type:"POINT",...e,position:{x:r,y:s,z:l},thickness:c,extrusionDirection:d,angle:u}}convertMesh(t,e){let{success:n,subdivisionLevel:r,vertices:s,faces:l}=this.libredwg.dwg_entity_mesh_get_data(e);return(!n||!Rc(l,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed MESH entity, handle:",t.handle)),{type:"MESH",...t,subdivisionLevel:r,vertices:s,faces:l}}convertPolyline2d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),l=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"elevation"),f=r.dwg_dynapi_entity_data(t,"thickness"),_=r.dwg_dynapi_entity_data(t,"extrusion"),m=r.dwg_entity_polyline_2d_get_vertices(n)??[];return{type:"POLYLINE2D",...e,flag:s,smoothType:l,startWidth:c,endWidth:d,elevation:u,thickness:f,extrusionDirection:_,vertices:m.map(g=>({x:g.point.x,y:g.point.y,z:g.point.z,startWidth:g.start_width,endWidth:g.end_width,bulge:g.bulge,flag:g.flag,tangentDirection:g.tangent_dir})),meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertPolyline3d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),l=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"extrusion"),f=r.dwg_entity_polyline_3d_get_vertices(n)??[];return{type:"POLYLINE3D",...e,flag:s,smoothType:l,startWidth:c,endWidth:d,extrusionDirection:u,vertices:f.map(_=>({x:_.point.x,y:_.point.y,z:_.point.z,flag:_.flag}))}}convertPolylinePface(t,e){let n=this.libredwg,{success:r,points:s,faces:l}=n.dwg_entity_polyline_pface_get_mesh(e);(!r||!Lc(l,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed polyface mesh, handle:",t.handle));let c=[];for(let d=0;d+2<s.length;d+=3)c.push({x:s[d],y:s[d+1],z:s[d+2],flag:192});for(let d=0;d+3<l.length;d+=4)c.push({x:0,y:0,z:0,flag:128,polyfaceIndex0:l[d],polyfaceIndex1:l[d+1],polyfaceIndex2:l[d+2],polyfaceIndex3:l[d+3]});return{type:"POLYLINE2D",...t,flag:64,smoothType:0,startWidth:0,endWidth:0,elevation:0,vertices:c,meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertProxyEntity(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"proxy_id"),l=r.dwg_dynapi_entity_data(t,"class_id"),c=r.dwg_dynapi_entity_data(t,"data_numbits"),d=r.dwg_dynapi_entity_data(t,"version"),u=r.dwg_dynapi_entity_data(t,"from_dxf"),f=r.dwg_dynapi_entity_data(t,"num_objids"),_=r.dwg_entity_get_preview(n),m=_?.length??0,g=r.dwg_entity_proxy_entity_get_entity_data(t),x=_?jn(_):void 0,E=g?jn(g):void 0,M;if(f>0){let S=r.dwg_dynapi_entity_data(t,"objids");S&&(M=r.dwg_ptr_to_object_ref_array(S,f).map(R=>ge(R.absolute_ref)))}let T=this.getOriginalDxfName(l),b={type:"ACAD_PROXY_ENTITY",subclassMarker:"AcDbProxyEntity",...e,proxyEntityClassId:s||498,applicationEntityClassId:l};return T&&(b.originalDxfName=T),m>0&&(b.graphicsDataSize=m),x&&(b.graphicsData=x),c>0&&(b.entityDataSize=c),E&&(b.entityData=E),M&&M.length>0&&(b.linkedObjectIds=M),d&&(b.objectDrawingFormat=d),(u===0||u===1)&&(b.originalDataFormat=u),b}getOriginalDxfName(t){if(this.classes.length===0||t<0)return;let e=t>=500?t-500:t;if(e>=0&&e<this.classes.length)return this.classes[e].dxfName}convertRay(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"RAY",...e,firstPoint:r,unitDirection:s}}convertSection(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"state"),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"name"),c=n.dwg_dynapi_entity_data(t,"vert_dir"),d=n.dwg_dynapi_entity_data(t,"top_height"),u=n.dwg_dynapi_entity_data(t,"bottom_height"),f=n.dwg_dynapi_entity_data(t,"indicator_alpha"),_=n.dwg_dynapi_entity_data(t,"indicator_color"),m=n.dwg_dynapi_entity_data(t,"num_verts"),g=n.dwg_dynapi_entity_data(t,"verts"),x=m>0?n.dwg_ptr_to_point3d_array(g,m):[],E=n.dwg_dynapi_entity_data(t,"num_blverts"),M=n.dwg_dynapi_entity_data(t,"blverts"),T=E>0?n.dwg_ptr_to_point3d_array(M,E):[],b=n.dwg_dynapi_entity_data(t,"geometrySettingHardId"),S=n.dwg_ref_get_handle_absolute_ref(b)??0n;return{type:"SECTION",...e,state:r,flags:s,name:l,verticalDirection:c,topHeight:d,bottomHeight:u,indicatorTransparency:f,indicatorColor:_.rgb,numberOfVertices:m,vertices:x,numberOfBackLineVertices:E,backLineVertices:T,geometrySettingHardId:S}}convertShape(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"scale"),l=n.dwg_dynapi_entity_data(t,"rotation"),c=n.dwg_dynapi_entity_data(t,"width_factor"),d=n.dwg_dynapi_entity_data(t,"oblique_angle"),u=n.dwg_dynapi_entity_data(t,"thickness"),f=n.dwg_dynapi_entity_data(t,"extrusion"),_=n.dwg_dynapi_entity_data(t,"style_id"),m=n.dwg_entity_text_get_style_name(t);return{type:"SHAPE",subclassMarker:"AcDbShape",...e,thickness:u,insertionPoint:r,size:s,shapeNumber:_,styleName:m,rotation:l,xScale:c,obliqueAngle:d,extrusionDirection:f}}convertSolid(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),l=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"SOLID",...e,corner1:r,corner2:s,corner3:l,corner4:c,thickness:d,extrusionDirection:u}}convertTrace(t,e){return{...this.convertSolid(t,e),type:"TRACE"}}convertSpline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"splineflags"),s=n.dwg_dynapi_entity_data(t,"degree"),l=n.dwg_dynapi_entity_data(t,"knot_tol"),c=n.dwg_dynapi_entity_data(t,"num_knots"),d=n.dwg_dynapi_entity_data(t,"knots"),u=n.dwg_ptr_to_double_array(d,c),f=n.dwg_dynapi_entity_data(t,"fit_tol"),_=n.dwg_dynapi_entity_data(t,"num_fit_pts"),m=n.dwg_dynapi_entity_data(t,"fit_pts"),g=n.dwg_ptr_to_point3d_array(m,_),x=n.dwg_dynapi_entity_data(t,"weighted"),E=n.dwg_dynapi_entity_data(t,"ctrl_tol"),M=n.dwg_dynapi_entity_data(t,"num_ctrl_pts"),T=n.dwg_dynapi_entity_data(t,"ctrl_pts"),b=n.dwg_ptr_to_point4d_array(T,M),S=n.dwg_dynapi_entity_data(t,"beg_tan_vec"),C=n.dwg_dynapi_entity_data(t,"end_tan_vec");return{type:"SPLINE",...e,flag:r,degree:s,numberOfKnots:c,numberOfControlPoints:M,numberOfFitPoints:_,knotTolerance:l,controlTolerance:E,fitTolerance:f,startTangent:S,endTangent:C,knots:u,weights:x?b.map(R=>R.w):void 0,controlPoints:b.map(R=>({x:R.x,y:R.y,z:R.z})),fitPoints:g}}convertTable(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,"ldata","name"),s=n.dwg_dynapi_entity_data(t,"ins_pt"),l=n.dwg_dynapi_entity_data(t,"horiz_direction"),c=n.dwg_dynapi_entity_data(t,"flag_for_table_value"),d=n.dwg_dynapi_entity_data(t,"num_rows"),u=n.dwg_dynapi_entity_data(t,"num_cols"),f=n.dwg_dynapi_entity_data(t,"row_heights"),_=n.dwg_ptr_to_double_array(f,d),m=n.dwg_dynapi_entity_data(t,"col_widths"),g=n.dwg_ptr_to_double_array(m,u),x=n.dwg_dynapi_entity_data(t,"tablestyle"),E=n.dwg_ref_get_id(x)??"",M=n.dwg_dynapi_entity_data(t,"block_header"),T=n.dwg_ref_get_id(M)??"",b=n.dwg_dynapi_entity_data(t,"table_flag_override"),S=n.dwg_dynapi_entity_data(t,"border_color_overrides_flag"),C=n.dwg_dynapi_entity_data(t,"border_lineweight_overrides_flag"),R=n.dwg_dynapi_entity_data(t,"border_visibility_overrides_flag"),N=n.dwg_dynapi_entity_data(t,"num_cells"),F=n.dwg_dynapi_entity_data(t,"cells"),L=n.dwg_ptr_to_table_cell_array(F,N);return{type:"ACAD_TABLE",...e,name:r,startPoint:s,directionVector:l,tableValue:c,rowCount:d,columnCount:u,overrideFlag:b,borderColorOverrideFlag:S,borderLineWeightOverrideFlag:C,borderVisibilityOverrideFlag:R,rowHeightArr:_,columnWidthArr:g,tableStyleId:E,blockRecordHandle:T,cells:this.convertTableCells(L),bmpPreview:""}}convertTableCells(t){return t.map(e=>{var n,r;return{text:e.text_value,attachmentPoint:e.cell_alignment,textStyle:e.text_style?String(e.text_style):void 0,rotation:e.rotation,cellType:e.type,flagValue:e.flags,mergedValue:e.is_merged_value,autoFit:e.is_autofit_flag,topBorderVisibility:!!e.top_visibility,bottomBorderVisibility:!!e.bottom_visibility,leftBorderVisibility:!!e.left_visibility,rightBorderVisibility:!!e.right_visibility,overrideFlag:e.cell_flag_override,virtualEdgeFlag:e.virtual_edge_flag,blockTableRecordId:e.block_handle?String(e.block_handle.absolute_ref??""):void 0,blockScale:e.block_scale,blockAttrNum:((n=e.attr_defs)==null?void 0:n.length)??0,attrDefineId:(r=e.attr_defs)==null?void 0:r.map(s=>{var l;return String(((l=s.attdef)==null?void 0:l.absolute_ref)??"")}),textHeight:e.text_height??0,extendedCellFlags:e.additional_data_flag}})}convertTextBase(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"text_value"),r=e.dwg_dynapi_entity_data(t,"thickness"),s=e.dwg_dynapi_entity_data(t,"ins_pt"),l=e.dwg_dynapi_entity_data(t,"alignment_pt"),c=e.dwg_dynapi_entity_data(t,"rotation"),d=e.dwg_dynapi_entity_data(t,"height"),u=e.dwg_dynapi_entity_data(t,"width_factor"),f=e.dwg_dynapi_entity_data(t,"oblique_angle"),_=e.dwg_entity_text_get_style_name(t),m=e.dwg_dynapi_entity_data(t,"generation"),g=e.dwg_dynapi_entity_data(t,"horiz_alignment"),x=e.dwg_dynapi_entity_data(t,"vert_alignment"),E=e.dwg_dynapi_entity_data(t,"elevation"),M=e.dwg_dynapi_entity_data(t,"extrusion");return{text:n,thickness:r,startPoint:s,endPoint:l,textHeight:d,rotation:c,xScale:u,obliqueAngle:f,styleName:_,generationFlag:m,halign:g,valign:x,elevation:E,extrusionDirection:M}}convertText(t,e){return{type:"TEXT",...e,...this.convertTextBase(t)}}convertTolerance(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_value"),l=n.dwg_dynapi_entity_data(t,"x_direction"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_entity_get_dimstyle_name(t);return{type:"TOLERANCE",...e,styleName:d,insertionPoint:r,text:s,extrusionDirection:c,xAxisDirection:l}}convertViewport(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"width"),l=n.dwg_dynapi_entity_data(t,"height"),c=n.dwg_dynapi_entity_data(t,"on_off"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"SNAPBASE"),f=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),_=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),m=n.dwg_dynapi_entity_data(t,"VIEWDIR"),g=n.dwg_dynapi_entity_data(t,"view_target"),x=n.dwg_dynapi_entity_data(t,"lens_length"),E=n.dwg_dynapi_entity_data(t,"front_clip_z"),M=n.dwg_dynapi_entity_data(t,"back_clip_z"),T=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),b=n.dwg_dynapi_entity_data(t,"SNAPANG"),S=n.dwg_dynapi_entity_data(t,"twist_angle"),C=n.dwg_dynapi_entity_data(t,"circle_zoom"),R=n.dwg_dynapi_entity_data(t,"num_frozen_layers"),N;if(R>0){let U=n.dwg_dynapi_entity_data(t,"frozen_layers");U&&(N=n.dwg_ptr_to_object_ref_ptr_array(U,R).map(K=>n.dwg_ref_get_id(K)).filter(K=>!!K))}let F=n.dwg_dynapi_entity_data(t,"status_flag"),L=n.dwg_dynapi_entity_data(t,"clip_boundary"),Y=n.dwg_ref_get_id(L),tt=n.dwg_dynapi_entity_data(t,"style_sheet"),W=n.dwg_dynapi_entity_data(t,"render_mode"),$=n.dwg_dynapi_entity_data(t,"UCSVP"),X=n.dwg_dynapi_entity_data(t,"ucsorg"),O=n.dwg_dynapi_entity_data(t,"ucsxdir"),j=n.dwg_dynapi_entity_data(t,"ucsydir"),st=n.dwg_dynapi_entity_data(t,"named_ucs"),nt=n.dwg_ref_get_id(st),ft=n.dwg_dynapi_entity_data(t,"base_ucs"),it=n.dwg_ref_get_id(ft),ct=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),G=n.dwg_dynapi_entity_data(t,"ucs_elevation"),dt=n.dwg_dynapi_entity_data(t,"shadeplot_mode"),_t=n.dwg_dynapi_entity_data(t,"use_default_lights"),ht=n.dwg_dynapi_entity_data(t,"default_lighting_type"),q=n.dwg_dynapi_entity_data(t,"brightness"),xt=n.dwg_dynapi_entity_data(t,"contrast"),pt=n.dwg_dynapi_entity_data(t,"grid_major"),qt=n.dwg_dynapi_entity_data(t,"background"),Ft=n.dwg_ref_get_id(qt),Gt=n.dwg_dynapi_entity_data(t,"shadeplot"),et=n.dwg_ref_get_id(Gt),Kt=n.dwg_dynapi_entity_data(t,"visualstyle"),Dt=n.dwg_ref_get_id(Kt),Mt=n.dwg_dynapi_entity_data(t,"sun"),I=n.dwg_ref_get_id(Mt);return{type:"VIEWPORT",...e,viewportCenter:r,width:s,height:l,status:c,viewportId:0,displayCenter:d,snapBase:u,snapSpacing:f,gridSpacing:_,viewDirection:m,targetPoint:g,perspectiveLensLength:x,frontClipZ:E,backClipZ:M,viewHeight:T,snapAngle:b,viewTwistAngle:S,circleZoomPercent:C,frozenLayerIds:N,statusBitFlags:F,clippingBoundaryId:Y,sheetName:tt,renderMode:W,ucsPerViewport:$,ucsOrigin:X,ucsXAxis:O,ucsYAxis:j,ucsId:nt??"",ucsBaseId:it??"",orthographicType:ct,elevation:G,shadePlotMode:dt,majorGridFrequency:pt,backgroundId:Ft??"",shadePlotId:et??"",visualStyleId:Dt??"",isDefaultLighting:!!_t,defaultLightingType:ht,brightness:q,contrast:xt,sunId:I??""}}convertWipeout(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),l=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),f=n.dwg_dynapi_entity_data(t,"clipping"),_=n.dwg_dynapi_entity_data(t,"brightness"),m=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),E=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),T=n.dwg_dynapi_entity_data(t,"clip_verts"),b=n.dwg_ptr_to_point2d_array(T,M),S=n.dwg_dynapi_entity_data(t,"imagedef"),C=n.dwg_ref_get_absref(S)??0,R=n.dwg_dynapi_entity_data(t,"imagedefreactor"),N=n.dwg_ref_get_absref(R)??0;return{type:"WIPEOUT",...e,version:r,position:s,uPixel:l,vPixel:c,imageSize:d,imageDefHandle:C,flags:u,clipping:f,brightness:_,contrast:m,fade:g,imageDefReactorHandle:N,clippingBoundaryType:E,countBoundaryPoints:M,clippingBoundaryPath:b,clipMode:x}}convertXline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"XLINE",...e,firstPoint:r,unitDirection:s}}getDimensionCommonAttrs(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"class_version"),r=e.dwg_entity_get_block_name(t,"block"),s=e.dwg_dynapi_entity_data(t,"def_pt"),l=e.dwg_dynapi_entity_data(t,"text_midpt"),c=e.dwg_dynapi_entity_data(t,"attachmentPoint"),d=e.dwg_dynapi_entity_data(t,"flag"),u=e.dwg_dynapi_entity_data(t,"lspace_factor"),f=e.dwg_dynapi_entity_data(t,"lspace_factor"),_=e.dwg_dynapi_entity_data(t,"act_measurement"),m=e.dwg_dynapi_entity_data(t,"user_text"),g=e.dwg_dynapi_entity_data(t,"text_rotation"),x=e.dwg_dynapi_entity_data(t,"ins_rotation"),E=e.dwg_dynapi_entity_data(t,"extrusion"),M=e.dwg_entity_get_dimstyle_name(t);return{type:"DIMENSION",version:n,name:r,definitionPoint:s,textPoint:l,dimensionType:d,attachmentPoint:c,textLineSpacingStyle:u,textLineSpacingFactor:f||1,measurement:_,text:m,textRotation:g,ocsRotation:x,extrusionDirection:E,styleName:M}}getCommonAttrs(t){let e=this.libredwg,n=e.dwg_object_entity_get_color_object(t),r=n.method,s=n.index,l;(r==194||(n.rgb>>>24&255)===194)&&(l=n.rgb&16777215);let c=this.getLayerName(t),d=e.dwg_object_entity_get_handle_object(t),u=e.dwg_object_entity_get_ownerhandle_object(t),f=e.dwg_object_entity_get_xdicobjhandle_object(t),_=this.getLtypeName(t),m=e.dwg_object_entity_get_line_weight(t),g=e.dwg_object_entity_get_ltype_scale(t),x=!e.dwg_object_entity_get_invisible(t),E=e.dwg_object_entity_get_xdata(t);return{handle:ge(d.value),ownerDictionaryHardId:ge(f.absolute_ref),ownerBlockRecordSoftId:ge(u.absolute_ref),layer:c,color:l,colorIndex:s,colorName:n.name,lineType:_,lineweight:m,lineTypeScale:g,isVisible:x,transparency:n.alpha,transparencyType:n.alpha_type,xdata:E}}getLayerName(t){let n=this.libredwg.dwg_object_entity_get_layer_object_ref(t);return this.layers.get(ge(n.handleref.value))??"0"}getLtypeName(t){let n=this.libredwg.dwg_object_entity_get_ltype_object_ref(t);return this.ltypes.get(ge(n.handleref.value))??""}};Pt(io,"ACIS_SURFACE_DXF_NAMES",new Set(["SURFACE","PLANESURFACE","EXTRUDEDSURFACE","LOFTEDSURFACE","REVOLVEDSURFACE","SWEPTSURFACE","NURBSURFACE"]));var Dc=io,Pi=class{constructor(t){Pt(this,"libredwg"),Pt(this,"entityConverter"),Pt(this,"orphanEntitiesByBlock",null),Pt(this,"ownerlessOrphanIndices",null),Pt(this,"orphanIndexDataPtr",null),Pt(this,"layerPlotFlagSupported",!0),this.libredwg=t,this.entityConverter=new Dc(t)}convert(t){var e;this.entityConverter.clear(),this.orphanEntitiesByBlock=null,this.ownerlessOrphanIndices=null,this.orphanIndexDataPtr=t,this.layerPlotFlagSupported=!0;let n={tables:{APPID:{entries:[]},BLOCK_RECORD:{entries:[]},DIMSTYLE:{entries:[]},LAYER:{entries:[]},LTYPE:{entries:[]},STYLE:{entries:[]},VPORT:{entries:[]}},objects:{ASSOCNETWORK:[],ASSOCACTION:[],ASSOCDEPENDENCY:[],ASSOCARRAYACTIONBODY:[],ASSOCVERTEXACTIONPARAM:[],ASSOCEDGEACTIONPARAM:[],DICTIONARY:[],GROUP:[],IMAGEDEF:[],LAYER_FILTER:[],LAYER_INDEX:[],LAYOUT:[],MLEADERSTYLE:[],SPATIAL_FILTER:[],XRECORD:[]},header:{},entities:[],classes:[]},r=this.libredwg;this.convertHeader(t,n.header),this.layerPlotFlagSupported=r.dwg_get_version_type(t).version>=22,this.convertClasses(t,n.classes),this.entityConverter.setClasses(n.classes);let s=r.dwg_get_num_objects(t);for(let d=0;d<s;d++){let u=r.dwg_get_object(t,d);if(u){let f=this.safeObjectTio(u);if(f)switch(r.dwg_object_get_fixedtype(u)){case V.DWG_TYPE_LAYER:{let m=this.convertLayer(f,u);n.tables.LAYER.entries.push(m),this.entityConverter.layers.set(m.handle,m.name)}break;case V.DWG_TYPE_LTYPE:{let m=this.convertLineType(f,u);n.tables.LTYPE.entries.push(m),this.entityConverter.ltypes.set(m.handle,m.name)}break}}}for(let d=0;d<s;d++){let u=r.dwg_get_object(t,d);if(u){let f=this.safeObjectTio(u);if(f)switch(r.dwg_object_get_fixedtype(u)){case V.DWG_TYPE_APPID:n.tables.APPID.entries.push(this.convertAppId(f));break;case V.DWG_TYPE_BLOCK_HEADER:{let m=this.convertBlockRecord(f,u);n.tables.BLOCK_RECORD.entries.push(m),(Cr(m.name)||Ic(m.name))&&m.entities.forEach(g=>{n.entities.push(g),g.type==="INSERT"&&g.attribs.forEach(x=>{n.entities.push(x)})})}break;case V.DWG_TYPE_DIMSTYLE:n.tables.DIMSTYLE.entries.push(this.convertDimStyle(f,u));break;case V.DWG_TYPE_STYLE:n.tables.STYLE.entries.push(this.convertStyle(f,u));break;case V.DWG_TYPE_VPORT:n.tables.VPORT.entries.push(this.convertViewport(f,u));break;case V.DWG_TYPE_DICTIONARY:n.objects.DICTIONARY.push(this.convertDictionary(f,u));break;case V.DWG_TYPE_GROUP:n.objects.GROUP.push(this.convertGroup(f,u));break;case V.DWG_TYPE_IMAGEDEF:n.objects.IMAGEDEF.push(this.convertImageDef(f,u));break;case V.DWG_TYPE_LAYERFILTER:n.objects.LAYER_FILTER.push(this.convertLayerFilter(f,u));break;case V.DWG_TYPE_LAYER_INDEX:n.objects.LAYER_INDEX.push(this.convertLayerIndex(f,u));break;case V.DWG_TYPE_LAYOUT:n.objects.LAYOUT.push(this.convertLayout(f,u));break;case V.DWG_TYPE_MLEADERSTYLE:n.objects.MLEADERSTYLE.push(this.convertMLeaderStyle(f,u));break;case V.DWG_TYPE_SPATIAL_FILTER:n.objects.SPATIAL_FILTER.push(this.convertSpatialFilter(f,u));break;case V.DWG_TYPE_XRECORD:n.objects.XRECORD.push(this.convertXRecord(f,u));break;case V.DWG_TYPE_ASSOCNETWORK:n.objects.ASSOCNETWORK.push(this.convertAssocNetwork(f,u));break;case V.DWG_TYPE_ASSOCACTION:n.objects.ASSOCACTION.push(this.convertAssocAction(f,u));break;case V.DWG_TYPE_ASSOCDEPENDENCY:n.objects.ASSOCDEPENDENCY.push(this.convertAssocDependency(f,u));break;case V.DWG_TYPE_ASSOCARRAYACTIONBODY:n.objects.ASSOCARRAYACTIONBODY.push(this.convertAssocArrayActionBody(f,u));break;case V.DWG_TYPE_ASSOCVERTEXACTIONPARAM:n.objects.ASSOCVERTEXACTIONPARAM.push(this.convertAssocVertexActionParam(f,u));break;case V.DWG_TYPE_ASSOCEDGEACTIONPARAM:n.objects.ASSOCEDGEACTIONPARAM.push(this.convertAssocEdgeActionParam(f,u));break}}}let l=n.entities.filter(d=>d.type==="VIEWPORT");l.sort((d,u)=>{let f=parseInt(d.handle,16),_=parseInt(u.handle,16);return f-_}),l.forEach((d,u)=>{d.viewportId=u+1});let c=r.dwg_bmp(t);return(e=c?.data)!=null&&e.length&&(n.thumbnailImage=c.data),n}getConversionStats(){return{unknownEntityCount:this.entityConverter.unknownEntityCount,invalidMeshCount:this.entityConverter.invalidMeshCount}}safeObjectTio(t){let e=this.libredwg;try{if(e.dwg_object_get_supertype(t)!=br.DWG_SUPERTYPE_OBJECT)return null;let n=e.dwg_object_to_object_tio(t);return n||null}catch{return null}}convertHeader(t,e){let n=this.libredwg;Ac.forEach(r=>{let s=r;(r=="DIMBLK"||r=="DIMBLK1"||r=="DIMBLK2")&&(s=s+"_T");let l=n.dwg_dynapi_header_data(t,s);r=="CELTYPE"||r=="CLAYER"||r=="CLAYER"||r=="DIMSTYLE"||r=="DIMTXSTY"||r=="TEXTSTYLE"?l=l?n.dwg_ref_get_object_name(l):"":r=="DRAGVS"&&(l=l?n.dwg_ref_get_absref(l)??2:2),e[r]=l})}convertClasses(t,e){let n=this.libredwg,r=n.dwg_get_num_classes(t);for(let s=0;s<r;s++){let l=n.dwg_get_class(t,s);e.push({dxfName:l.dxfname,cppName:l.cppname,appName:l.appname,capabilitiesFlag:l.proxyflag,instanceCount:l.num_instances,wasAProxyFlag:l.s_zombie,isAnEntityFlag:l.item_class_id===498})}}convertAppId(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"name"),r=e.dwg_dynapi_entity_data(t,"flag");return{name:n,standardFlag:r}}convertBlockRecord(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_entity_block_header_get_block(t);s.name&&(r.name=s.name);let l=n.dwg_dynapi_entity_data(t,"num_owned"),c=n.dwg_dynapi_entity_data(t,"flag"),d=n.dwg_dynapi_entity_data(t,"description"),u=n.dwg_dynapi_entity_data(t,"base_pt"),f=n.dwg_dynapi_entity_data(t,"insert_units"),_=n.dwg_dynapi_entity_data(t,"explodable"),m=n.dwg_dynapi_entity_data(t,"block_scaling"),g=n.dwg_dynapi_entity_data(t,"layout"),x=n.dwg_ref_get_id(g)??"",E,M=n.dwg_entity_block_header_get_preview(t);M&&M.length>0&&(E=jn(M));let T=this.convertEntities(e,r.handle);if(!T||T.length==0){T=[];let b=n.dwg_dynapi_entity_data(t,"entities");if(b){let S=n.dwg_ptr_to_object_ref_ptr_array(b,l),C=this.entityConverter;for(let R=0;R<l;R++){let N=n.dwg_ref_get_object(S[R]),F=C.convert(N);F&&(F.ownerBlockRecordSoftId=r.handle,T.push(F))}}}if(this.orphanIndexDataPtr!=null){let b=this.convertOrphanOwnedEntities(this.orphanIndexDataPtr,e,r.handle,Cr(r.name)===!0);if(b.length)if(T.length===0)T=b;else{let S=new Set(T.map(C=>C.handle));for(let C of b)S.has(C.handle)||T.push(C)}}return{...r,flags:c,description:d,basePoint:u,layout:x,insertionUnits:f,explodability:_,scalability:m,bmpPreview:E,entities:T}}convertEntities(t,e){let n=this.libredwg,r=this.entityConverter,s=[],l=n.get_first_owned_entity(t);for(;l;){let c=r.convert(l);c&&(c.ownerBlockRecordSoftId=e,s.push(c)),l=n.get_next_owned_entity(t,l)}return s}convertOrphanOwnedEntities(t,e,n,r){this.ensureOrphanEntityIndex(t);let l=(this.orphanEntitiesByBlock??new Map).get(e)??[],c=r&&this.ownerlessOrphanIndices?this.ownerlessOrphanIndices:[],d=l.length&&c.length?l.concat(c):l.length?l:c;if(d.length===0)return[];let u=this.libredwg,f=this.entityConverter,_=[];for(let m of d){let g=u.dwg_get_object(t,m),x=f.convert(g);x&&(x.ownerBlockRecordSoftId=n,_.push(x))}return _}isOwnedByMissingBlock(t,e){if(!e)return!1;let n=this.libredwg;try{let r=n.dwg_dynapi_common_value(e,"entmode");if(!r.success||Number(r.data)!==0)return!1;let s=n.dwg_dynapi_common_value(e,"ownerhandle");if(!s.success||!s.data)return!1;let l=n.dwg_ref_get_absref(s.data);return l==null?!1:!n.dwg_resolve_handle_silent(t,BigInt(l))}catch{return!1}}ensureOrphanEntityIndex(t){if(this.orphanEntitiesByBlock)return;let e=this.libredwg,n=e.dwg_get_num_objects(t),r=new Map,s=[],l=[],c=new Map;for(let _=0;_<n;_++){let m=e.dwg_get_object(t,_);if(m){if(e.dwg_object_get_supertype(m)===br.DWG_SUPERTYPE_ENTITY)s.push(_),r.set(m,_);else if(e.dwg_object_get_fixedtype(m)===V.DWG_TYPE_BLOCK_HEADER){l.push(m);let g=e.dwg_object_to_object_tio(m);g&&c.set(g,m)}}}let d=new Set;for(let _ of l){let m=e.get_first_owned_entity(_),g=0;for(;m&&g++<=s.length;){let x=r.get(m);if(x===void 0||d.has(x))break;d.add(x),m=e.get_next_owned_entity(_,m)}}let u=new Map,f=[];for(let _ of s){if(d.has(_))continue;let m=e.dwg_get_object(t,_),g=m?e.dwg_object_to_entity_tio(m):0,x=g?e.dwg_entity_owner(g):0,E=x?c.get(x)??0:0;if(E){let M=u.get(E);M?M.push(_):u.set(E,[_])}else this.isOwnedByMissingBlock(t,g)||f.push(_)}this.orphanEntitiesByBlock=u,this.ownerlessOrphanIndices=f}convertDimStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"DIMTOL"),l=n.dwg_dynapi_entity_data(t,"DIMLIM"),c=n.dwg_dynapi_entity_data(t,"DIMTIH"),d=n.dwg_dynapi_entity_data(t,"DIMTOH"),u=n.dwg_dynapi_entity_data(t,"DIMSE1"),f=n.dwg_dynapi_entity_data(t,"DIMSE2"),_=n.dwg_dynapi_entity_data(t,"DIMALT"),m=n.dwg_dynapi_entity_data(t,"DIMTOFL"),g=n.dwg_dynapi_entity_data(t,"DIMSAH"),x=n.dwg_dynapi_entity_data(t,"DIMTIX"),E=n.dwg_dynapi_entity_data(t,"DIMSOXD"),M=n.dwg_dynapi_entity_data(t,"DIMALTD"),T=n.dwg_dynapi_entity_data(t,"DIMZIN"),b=n.dwg_dynapi_entity_data(t,"DIMSD1"),S=n.dwg_dynapi_entity_data(t,"DIMSD2"),C=n.dwg_dynapi_entity_data(t,"DIMTOLJ"),R=n.dwg_dynapi_entity_data(t,"DIMJUST"),N=n.dwg_dynapi_entity_data(t,"DIMFIT"),F=n.dwg_dynapi_entity_data(t,"DIMUPT"),L=n.dwg_dynapi_entity_data(t,"DIMTZIN"),Y=n.dwg_dynapi_entity_data(t,"DIMALTZ"),tt=n.dwg_dynapi_entity_data(t,"DIMALTTZ"),W=n.dwg_dynapi_entity_data(t,"DIMTAD"),$=n.dwg_dynapi_entity_data(t,"DIMUNIT"),X=n.dwg_dynapi_entity_data(t,"DIMAUNIT"),O=n.dwg_dynapi_entity_data(t,"DIMDEC"),j=n.dwg_dynapi_entity_data(t,"DIMTDEC"),st=n.dwg_dynapi_entity_data(t,"DIMALTU"),nt=n.dwg_dynapi_entity_data(t,"DIMALTTD"),ft=n.dwg_dynapi_entity_data(t,"DIMSCALE"),it=n.dwg_dynapi_entity_data(t,"DIMASZ"),ct=n.dwg_dynapi_entity_data(t,"DIMEXO"),G=n.dwg_dynapi_entity_data(t,"DIMDLI"),dt=n.dwg_dynapi_entity_data(t,"DIMEXE"),_t=n.dwg_dynapi_entity_data(t,"DIMRND"),ht=n.dwg_dynapi_entity_data(t,"DIMDLE"),q=n.dwg_dynapi_entity_data(t,"DIMTP"),xt=n.dwg_dynapi_entity_data(t,"DIMTM"),pt=n.dwg_dynapi_entity_data(t,"DIMFXL"),qt=n.dwg_dynapi_entity_data(t,"DIMJOGANG"),Ft=n.dwg_dynapi_entity_data(t,"DIMTFILL"),Gt=n.dwg_dynapi_entity_data(t,"DIMTFILLCLR"),et=n.dwg_dynapi_entity_data(t,"DIMAZIN"),Kt=n.dwg_dynapi_entity_data(t,"DIMARCSYM"),Dt=n.dwg_dynapi_entity_data(t,"DIMTXT"),Mt=n.dwg_dynapi_entity_data(t,"DIMCEN"),I=n.dwg_dynapi_entity_data(t,"DIMTSZ"),U=n.dwg_dynapi_entity_data(t,"DIMALTF"),z=n.dwg_dynapi_entity_data(t,"DIMLFAC"),K=n.dwg_dynapi_entity_data(t,"DIMTVP"),at=n.dwg_dynapi_entity_data(t,"DIMTFAC"),At=n.dwg_dynapi_entity_data(t,"DIMGAP"),ut=n.dwg_dynapi_entity_data(t,"DIMPOST"),Ct=n.dwg_dynapi_entity_data(t,"DIMAPOST"),ue=n.dwg_dynapi_entity_data(t,"DIMBLK_T"),Qt=n.dwg_dynapi_entity_data(t,"DIMBLK1_T"),Ht=n.dwg_dynapi_entity_data(t,"DIMBLK2_T"),Xt=n.dwg_dynapi_entity_data(t,"DIMALTRND"),fe=n.dwg_dynapi_entity_data(t,"DIMCLRD_N"),Ee=n.dwg_dynapi_entity_data(t,"DIMCLRE_N"),ae=n.dwg_dynapi_entity_data(t,"DIMCLRT_N"),le=n.dwg_dynapi_entity_data(t,"DIMCLRD"),mt=n.dwg_dynapi_entity_data(t,"DIMCLRE"),pe=n.dwg_dynapi_entity_data(t,"DIMCLRT"),Zt=n.dwg_dynapi_entity_data(t,"DIMADEC"),Me=n.dwg_dynapi_entity_data(t,"DIMFRAC"),Ce=n.dwg_dynapi_entity_data(t,"DIMLUNIT"),Ve=n.dwg_dynapi_entity_data(t,"DIMDSEP"),_e=n.dwg_dynapi_entity_data(t,"DIMTMOVE"),Ue=n.dwg_dynapi_entity_data(t,"DIMATFIT"),Ae=n.dwg_dynapi_entity_data(t,"DIMFXLON"),gt=n.dwg_dynapi_entity_data(t,"DIMTXTDIRECTION"),bt=n.dwg_dynapi_entity_data(t,"DIMALTMZF"),ce=n.dwg_dynapi_entity_data(t,"DIMALTMZS"),kt=n.dwg_dynapi_entity_data(t,"DIMMZF"),Se=n.dwg_dynapi_entity_data(t,"DIMMZS"),rt=n.dwg_dynapi_entity_data(t,"DIMLWD"),Rt=n.dwg_dynapi_entity_data(t,"DIMLWE"),It=n.dwg_dynapi_entity_data(t,"DIMTXSTY"),Wt=n.dwg_ref_get_absref(It)??void 0,jt=n.dwg_dynapi_entity_data(t,"DIMLDRBLK"),te=n.dwg_ref_get_absref(jt)??void 0;return{...r,DIMPOST:ut,DIMAPOST:Ct,DIMBLK:ue,DIMBLK1:Qt,DIMBLK2:Ht,DIMSCALE:ft,DIMASZ:it,DIMEXO:ct,DIMDLI:G,DIMEXE:dt,DIMRND:_t,DIMDLE:ht,DIMTP:q,DIMTM:xt,DIMTXT:Dt,DIMCEN:Mt,DIMTSZ:I,DIMALTF:U,DIMLFAC:z,DIMTVP:K,DIMTFAC:at,DIMGAP:At,DIMALTRND:Xt,DIMTOL:s,DIMLIM:l,DIMTIH:c,DIMTOH:d,DIMSE1:u,DIMSE2:f,DIMTAD:W,DIMZIN:T,DIMAZIN:et,DIMALT:_,DIMALTD:M,DIMTOFL:m,DIMSAH:g,DIMTIX:x,DIMSOXD:E,DIMCLRD:le,DIMCLRE:mt,DIMCLRT:pe,DIMADEC:Zt,DIMUNIT:$,DIMDEC:O,DIMTDEC:j,DIMALTU:st,DIMALTTD:nt,DIMAUNIT:X,DIMFRAC:Me,DIMLUNIT:Ce,DIMDSEP:String.fromCharCode(Ve),DIMTMOVE:_e,DIMJUST:R,DIMSD1:b,DIMSD2:S,DIMTOLJ:C,DIMTZIN:L,DIMALTZ:Y,DIMALTTZ:tt,DIMFIT:N,DIMUPT:F,DIMATFIT:Ue,DIMTXSTY:Wt,DIMLDRBLK:te,DIMLWD:rt,DIMLWE:Rt,DIMFXL:pt,DIMJOGANG:qt,DIMTFILL:Ft,DIMTFILLCLR:Gt,DIMARCSYM:Kt,DIMCLRD_N:fe,DIMCLRE_N:Ee,DIMCLRT_N:ae,DIMFXLON:Ae,DIMTXTDIRECTION:gt,DIMALTMZF:bt,DIMALTMZS:ce,DIMMZF:kt,DIMMZS:Se}}convertLayer(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"frozen"),c=n.dwg_dynapi_entity_data(t,"off"),d=n.dwg_dynapi_entity_data(t,"frozen_in_new"),u=n.dwg_dynapi_entity_data(t,"locked"),f=n.dwg_dynapi_entity_data(t,"plotflag");this.layerPlotFlagSupported||(f=1);let _=n.dwg_dynapi_entity_data(t,"linewt"),m=n.dwg_dynapi_entity_data(t,"color"),g=n.dwg_dynapi_entity_data(t,"ltype"),x="Continuous";if(g)try{x=n.dwg_ref_get_object_name(g)}catch{}let E=m.method,M=256,T=16777215;return E===195||(m.rgb>>>24&255)===195?M=m.rgb&255:E==194||(m.rgb>>>24&255)===194?T=m.rgb&16777215:m.index>=1&&m.index<=255&&(M=m.index),{...r,standardFlag:s,colorIndex:M,color:T,colorName:m.name,transparency:m.alpha,lineType:x,frozen:l!=0,off:c!=0,frozenInNew:d!=0,locked:u!=0,plotFlag:f,lineweight:_,plotStyleNameObjectId:"",materialObjectId:""}}convertLineType(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"description"),c=n.dwg_dynapi_entity_data(t,"numdashes"),d=n.dwg_dynapi_entity_data(t,"pattern_len"),u=n.dwg_dynapi_entity_data(t,"dashes"),f=u?n.dwg_ptr_to_ltype_dash_array(u,c):[];return{...r,description:l,standardFlag:s,numberOfLineTypes:c,totalPatternLength:d,pattern:this.convertLineTypePattern(f)}}convertLineTypePattern(t){let e=[];return t.forEach(n=>{e.push({elementLength:n.length||0,elementTypeFlag:n.shape_flag||0,shapeNumber:n.complex_shapecode,scale:n.scale,rotation:n.rotation,offsetX:n.x_offset,offsetY:n.y_offset,text:n.text})}),e}convertStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"width_factor"),c=n.dwg_dynapi_entity_data(t,"oblique_angle"),d=n.dwg_dynapi_entity_data(t,"generation"),u=n.dwg_dynapi_entity_data(t,"last_height"),f=n.dwg_dynapi_entity_data(t,"font_file"),_=n.dwg_dynapi_entity_data(t,"bigfont_file");return{...r,standardFlag:s,fixedTextHeight:0,widthFactor:l,obliqueAngle:c,textGenerationFlag:d,lastHeight:u,font:f,bigFont:_}}convertViewport(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),l=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),c=n.dwg_dynapi_entity_data(t,"aspect_ratio"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"view_target"),f=n.dwg_dynapi_entity_data(t,"VIEWDIR"),_=n.dwg_dynapi_entity_data(t,"view_twist"),m=n.dwg_dynapi_entity_data(t,"lens_length"),g=n.dwg_dynapi_entity_data(t,"front_clip_z"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),E=n.dwg_dynapi_entity_data(t,"VIEWMODE"),M=n.dwg_dynapi_entity_data(t,"render_mode"),T=n.dwg_dynapi_entity_data(t,"use_default_lights")!=0,b=n.dwg_dynapi_entity_data(t,"default_lightning_type"),S=n.dwg_dynapi_entity_data(t,"brightness"),C=n.dwg_dynapi_entity_data(t,"contrast"),R=n.dwg_dynapi_entity_data(t,"ambient_color"),N=n.dwg_dynapi_entity_data(t,"lower_left"),F=n.dwg_dynapi_entity_data(t,"upper_right"),L=n.dwg_dynapi_entity_data(t,"circle_zoom"),Y=n.dwg_dynapi_entity_data(t,"UCSICON"),tt=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),W=n.dwg_dynapi_entity_data(t,"SNAPANG"),$=n.dwg_dynapi_entity_data(t,"SNAPBASE"),X=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),O=n.dwg_dynapi_entity_data(t,"ucsorg"),j=n.dwg_dynapi_entity_data(t,"ucsxdir"),st=n.dwg_dynapi_entity_data(t,"ucsydir"),nt=n.dwg_dynapi_entity_data(t,"ucs_elevation"),ft=n.dwg_dynapi_entity_data(t,"grid_major"),it=n.dwg_dynapi_entity_data(t,"background"),ct=it?n.dwg_ref_get_id(it)??"":void 0,G=n.dwg_dynapi_entity_data(t,"visualstyle"),dt=G?n.dwg_ref_get_id(G)??"":void 0;return{...r,standardFlag:s,lowerLeftCorner:N,upperRightCorner:F,center:d,snapBasePoint:$,snapSpacing:X,gridSpacing:tt,viewDirectionFromTarget:f,viewTarget:u,lensLength:m,frontClippingPlane:g,backClippingPlane:x,viewHeight:l,aspectRatio:c,snapRotationAngle:W,viewTwistAngle:_,circleSides:L,frozenLayers:[],styleSheet:"",renderMode:M,viewMode:E,ucsIconSetting:Y,ucsOrigin:O,ucsXAxis:j,ucsYAxis:st,orthographicType:0,elevation:nt,shadePlotSetting:0,majorGridLines:ft,backgroundObjectId:ct,visualStyleObjectId:dt,isDefaultLightingOn:T,defaultLightingType:b,brightness:S,contrast:C,ambientColor:R.index}}getCommonTableEntryAttrs(t,e){let n=this.libredwg,r=n.dwg_object_get_tio(e),s=n.dwg_object_object_get_ownerhandle_object(r),l=n.dwg_object_get_handle_object(e);return{handle:ge(l.value),ownerHandle:ge(s.absolute_ref),name:n.dwg_dynapi_entity_data(t,"name")}}convertDictionary(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"is_hardowner"),l=n.dwg_dynapi_entity_data(t,"cloning"),c=n.dwg_dynapi_entity_data(t,"numitems"),d=n.dwg_dynapi_entity_data(t,"itemhandles"),u=n.dwg_ptr_to_object_ref_array(d,c),f=n.dwg_object_dictionary_get_texts(e),_={};return u.forEach((m,g)=>_[f[g]]=ge(m.absolute_ref)),{...r,isHardOwner:!!s,cloningFlag:l,entries:_}}convertImageDef(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"image_size"),l=n.dwg_dynapi_entity_data(t,"file_path"),c=n.dwg_dynapi_entity_data(t,"is_loaded"),d=n.dwg_dynapi_entity_data(t,"pixel_size"),u=n.dwg_dynapi_entity_data(t,"resunits");return{...r,fileName:l,size:s,sizeOfOnePixel:d,isLoaded:c,resolutionUnits:u}}convertLayerFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"num_names")??0,l=n.dwg_dynapi_entity_data(t,"names"),c=l&&s>0?n.dwg_ptr_to_wchar_string_array(l,s).filter(d=>d!=null&&d!==""):[];return{...r,...c.length?{layerNames:c}:{}}}convertLayerIndex(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"last_updated"),l=n.dwg_dynapi_entity_data(t,"num_entries")??0,c=n.dwg_dynapi_entity_data(t,"entries"),d=n.dwg_dynapi_subclass_size("LAYER_entry"),u=[],f=[],_=[];if(c&&d>0)for(let m=0;m<l;m++){let g=c+m*d,x=n.dwg_dynapi_subclass_data(g,"LAYER_entry","name");u.push(x??"");let E=n.dwg_dynapi_subclass_data(g,"LAYER_entry","handle");f.push(E?n.dwg_ref_get_id(E)??"":""),_.push(n.dwg_dynapi_subclass_data(g,"LAYER_entry","numlayers")??0)}return{...r,...s!=null?{timeStamp:s}:{},...u.length?{layerNames:u}:{},...f.length?{idBufferIds:f}:{},..._.length?{idBufferEntryCounts:_}:{}}}convertLayout(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"layout_name"),l=n.dwg_dynapi_entity_data(t,"tab_order"),c=n.dwg_dynapi_entity_data(t,"layout_flags"),d=n.dwg_dynapi_entity_data(t,"INSBASE"),u=n.dwg_dynapi_entity_data(t,"LIMMIN"),f=n.dwg_dynapi_entity_data(t,"LIMMAX"),_=n.dwg_dynapi_entity_data(t,"UCSORG"),m=n.dwg_dynapi_entity_data(t,"UCSXDIR"),g=n.dwg_dynapi_entity_data(t,"UCSYDIR"),x=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),E=n.dwg_dynapi_entity_data(t,"EXTMIN"),M=n.dwg_dynapi_entity_data(t,"EXTMAX"),T=n.dwg_dynapi_entity_data(t,"ucs_elevation"),b=n.dwg_dynapi_entity_data(t,"block_header"),S=n.dwg_ref_get_id(b)??"",C=n.dwg_dynapi_entity_data(t,"active_viewport"),R=n.dwg_ref_get_id(C)??"",N=n.dwg_dynapi_entity_data(t,"named_ucs"),F=N?n.dwg_ref_get_id(N)??"":void 0,L=this.convertLayoutPlotSettings(t);return{...r,layoutName:s,controlFlag:c,tabOrder:l,minLimit:u,maxLimit:f,insertionPoint:d,minExtent:E,maxExtent:M,elevation:T,ucsOrigin:_,ucsXAxis:m,ucsYAxis:g,orthographicType:x,paperSpaceTableId:S,viewportId:R,namedUcsId:F,shadePlotId:L?.shadePlotId??"",...L?{plotSettings:L}:{}}}convertLayoutPlotSettings(t){let e=this.libredwg,n=e.dwg_dynapi_entity_field_offset(t,"plotsettings");if(!(n>0))return;let r=t+n,s=x=>e.dwg_dynapi_subclass_data(r,"Dwg_Object_PLOTSETTINGS",x),l=s("paper_width")??0,c=s("paper_height")??0,d=s("plot_origin"),u=s("plot_window_ll"),f=s("plot_window_ur"),_=s("paper_image_origin"),m=s("shadeplot"),g=s("plot_rotation_mode")??0;return{pageSetupName:s("printer_cfg_file")??"",configName:s("paper_size")??"",paperSize:s("canonical_media_name")??"",plotViewName:s("plotview_name")??"",marginLeft:s("left_margin")??0,marginBottom:s("bottom_margin")??0,marginRight:s("right_margin")??0,marginTop:s("top_margin")??0,paperWidth:l,paperHeight:c,plotOriginX:d?.x??0,plotOriginY:d?.y??0,windowAreaXMin:u?.x??0,windowAreaYMin:u?.y??0,windowAreaXMax:f?.x??0,windowAreaYMax:f?.y??0,printScaleNominator:s("paper_units")??1,printScaleDenominator:s("drawing_units")??1,layoutFlag:s("plot_flags")??0,plotPaperUnit:s("plot_paper_unit")??1,plotRotation:g,plotType:s("plot_type")??5,currentStyleSheet:s("stylesheet")??"",standardScaleType:s("std_scale_type")??0,shadePlotMode:s("shadeplot_type")??0,shadePlotResolution:s("shadeplot_reslevel")??0,shadePlotCustomDPI:s("shadeplot_customdpi")??void 0,scaleFactor:s("std_scale_factor")??1,imageOriginX:_?.x??0,imageOriginY:_?.y??0,shadePlotId:m?e.dwg_ref_get_id(m)??"":""}}convertMLeaderStyle(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=u=>n.dwg_dynapi_entity_data(t,u),l=u=>n.dwg_ref_get_id(u),c=u=>u>0,d=u=>u!=null?no(u):void 0;return{...r,subclassMarker:"AcDbMLeaderStyle",unknown1:s("class_version"),contentType:s("content_type"),drawMLeaderOrderType:s("mleader_order"),drawLeaderOrderType:s("leader_order"),maxLeaderSegmentPoints:s("max_points"),firstSegmentAngleConstraint:s("first_seg_angle"),secondSegmentAngleConstraint:s("second_seg_angle"),leaderLineType:s("type"),leaderLineColor:d(s("line_color")),leaderLineTypeId:l(s("line_type")),leaderLineWeight:s("linewt"),landingEnabled:c(s("has_landing")),landingGap:s("landing_gap"),doglegEnabled:c(s("has_dogleg")),doglegLength:s("landing_dist"),description:s("description"),arrowheadId:l(s("arrow_head")),arrowheadSize:s("arrow_head_size"),defaultMTextContents:s("text_default"),textStyleId:l(s("text_style")),textLeftAttachmentType:s("attach_left"),textAngleType:s("text_angle_type"),textAlignmentType:s("text_align_type"),textRightAttachmentType:s("attach_right"),textColor:d(s("text_color")),textHeight:s("text_height"),textFrameEnabled:c(s("has_text_frame")),textAlignAlwaysLeft:c(s("text_always_left")),alignSpace:s("align_space"),blockContentId:l(s("block")),blockContentColor:d(s("block_color")),blockContentScale:s("block_scale"),blockContentScaleEnabled:c(s("use_block_scale")),blockContentRotation:s("block_rotation"),blockContentRotationEnabled:c(s("use_block_rotation")),blockContentConnectionType:s("block_connection"),scale:s("scale"),overwritePropertyValue:c(s("is_changed")),annotative:c(s("is_annotative")),breakGapSize:s("break_size"),textAttachmentDirection:s("attach_dir"),bottomTextAttachmentDirection:s("attach_bottom"),topTextAttachmentDirection:s("attach_top"),unknown2:c(s("text_extended"))}}convertSpatialFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"origin"),l=n.dwg_dynapi_entity_data(t,"num_clip_verts"),c=n.dwg_dynapi_entity_data(t,"clip_verts"),d=n.dwg_ptr_to_point2d_array(c,l),u=n.dwg_dynapi_entity_data(t,"extrusion"),f=n.dwg_dynapi_entity_data(t,"display_boundary_on"),_=n.dwg_dynapi_entity_data(t,"front_clip_on"),m=n.dwg_dynapi_entity_data(t,"front_clip_z"),g=n.dwg_dynapi_entity_data(t,"back_clip_on"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),E=n.dwg_dynapi_entity_data(t,"transform"),M=n.dwg_ptr_to_double_array(E,12),T=n.dwg_dynapi_entity_data(t,"inverse_transform"),b=n.dwg_ptr_to_double_array(T,12);return{...r,origin:s,numberOfPointsOnClipBoundary:l,vertices:d,extrusionDirection:u,clipBoundaryVisible:!!f,frontClippingPlaneFlag:!!_,frontClippingPlaneDistance:m,backClippingPlaneFlag:!!g,backClippingPlaneDistance:x,matrix:M,invertBlockMatrix:b}}convertGroup(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"name")??"",l=!!n.dwg_dynapi_entity_data(t,"unnamed"),c=n.dwg_dynapi_entity_data(t,"selectable"),d=c!=null?!!c:!0,u=n.dwg_dynapi_entity_data(t,"num_groups")??0,f=n.dwg_dynapi_entity_data(t,"groups")??0,m=(u>0&&f?n.dwg_ptr_to_object_ref_array(f,u):[]).map(g=>ge(g.absolute_ref));return{...r,description:s,unnamed:l,selectable:d,objectHandles:m}}convertXRecord(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"cloning"),l=n.dwg_object_xrecord_get_xdata(t)??[],c=n.dwg_object_get_tio(e),d=c?n.dwg_object_object_get_xdicobjhandle_object(c):null,u=d&&d.absolute_ref?ge(d.absolute_ref):void 0;return{...r,...s!=null?{cloning:s}:{},...u?{extensionDictionary:u}:{},data:l}}refId(t){return t?this.libredwg.dwg_ref_get_id(t)??"0":"0"}refIds(t,e){return!t||e<=0?[]:this.libredwg.dwg_ptr_to_object_ref_array(t,e).map(n=>ge(n.absolute_ref))}assocHandleRefs(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("ASSOCACTION_Deps"),s=[];if(!t||r<=0)return s;for(let l=0;l<e;l++){let c=t+l*r;s.push({handle:this.refId(n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","dep")),isOwned:!!n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","is_owned")})}return s}assocVariant(t){let e=this.libredwg,n=e.dwg_dynapi_subclass_data(t,"EvalVariant","code")??0,r=c=>e.dwg_dynapi_subclass_data(t,"EvalVariant",c),s=(c,d)=>n>=c&&n<=d,l=null;return s(38,59)||s(140,149)||s(460,469)||s(1040,1042)?l=r("u.bd"):s(90,99)||s(420,429)||s(440,459)||n===1071?l=r("u.bl")|0:s(60,79)||s(170,179)||s(270,279)||s(370,389)||s(400,409)||n===1070?l=r("u.bs")<<16>>16:s(280,289)?l=r("u.rc"):(s(1,4)||s(6,9)||s(100,102)||s(300,309)||s(410,419)||s(430,439)||s(470,479)||n===999||s(1e3,1009))&&(l=null),{code:n,value:l}}assocValueParams(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("VALUEPARAM"),s=n.dwg_dynapi_subclass_size("VALUEPARAM_vars"),l=[];if(!t||r<=0)return l;for(let c=0;c<e;c++){let d=t+c*r,u=g=>n.dwg_dynapi_subclass_data(d,"VALUEPARAM",g),f=u("num_vars")??0,_=u("vars"),m=[];for(let g=0;_&&s>0&&g<f;g++){let x=_+g*s;m.push({...this.assocVariant(x),variableHandle:this.refId(n.dwg_dynapi_subclass_data(x,"VALUEPARAM_vars","handle"))})}l.push({classVersion:u("class_version")??0,name:u("name")??"",unitType:u("unit_type")??0,values:m,controlledObjectDependencyHandle:this.refId(u("controlled_objdep"))})}return l}convertAssocAction(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("geometry_status")??0,owningNetworkHandle:this.refId(r("owningnetwork")),actionBodyHandle:this.refId(r("actionbody")),actionIndex:r("action_index")??0,maxDependencyIndex:r("max_assoc_dep_index")??0,dependencies:this.assocHandleRefs(r("deps"),r("num_deps")??0),ownedParamHandles:this.refIds(r("owned_params"),r("num_owned_params")??0),valueParams:this.assocValueParams(r("values"),r("num_values")??0)}}convertAssocNetwork(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocAction(t,e),networkVersion:r("network_version")??0,maxActionIndex:r("network_action_index")??0,actions:this.assocHandleRefs(r("actions"),r("num_actions")??0),ownedActionHandles:this.refIds(r("owned_actions"),r("num_owned_actions")??0)}}convertAssocDependency(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("status")??0,isReadDependency:!!r("is_read_dep"),isWriteDependency:!!r("is_write_dep"),isAttachedToObject:!!r("is_attached_to_object"),isDelegatingToOwningAction:!!r("is_delegating_to_owning_action"),order:(r("order")??0)|0,name:r("has_name")?r("name")??"":"",dependentOnHandle:this.refId(r("dep_on")),prevDependencyHandle:this.refId(r("readdep")),nextDependencyHandle:this.refId(r("node")),dependencyBodyHandle:this.refId(r("dep_body")),dependencyIndex:(r("depbodyid")??0)|0}}convertAssocArrayActionBody(t,e){let n=this.libredwg,r=f=>n.dwg_dynapi_entity_data(t,f),s=f=>f?n.dwg_ptr_to_double_array(f,16):[],l=[],c=r("num_arrayitems")??0,d=r("arrayitems"),u=n.dwg_dynapi_subclass_size("ASSOCARRAYITEM");for(let f=0;d&&u>0&&f<c;f++){let _=d+f*u,m=(M,T=_)=>n.dwg_dynapi_subclass_data(T,"ASSOCARRAYITEM",M),g=m("flags")??0,x;if(g&4)x=s(m("transmatrix"));else{let M=m("x_dir")??{x:0,y:0,z:0};x=[1,0,0,M.x,0,1,0,M.y,0,0,1,M.z,0,0,0,1]}let E=g&2?s(m("rel_transform")):void 0;l.push({...E?{relativeMatrix:E}:{},...g&16?{secondaryEntityHandle:this.refId(m("h2"))}:{},classVersion:m("class_version")??0,itemIndex:m("itemloc")??0,rowIndex:m("itemloc",_+4)??0,levelIndex:m("itemloc",_+8)??0,flags:g,matrix:x,entityHandle:this.refId(m("h1"))})}return{...this.getCommonObjectAttrs(e),actionBodyVersion:r("aab_version")??0,classVersion:r("aaab_version")??0,parametersClassName:r("paramblock")??"",parametersVersion:r("aap_version")??0,items:l,arrayTransform:s(r("transmatrix"))}}convertAssocActionParamBase(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("is_r2013")??0,paramVersion:r("aap_version")??0,name:r("name")??"",singleDependencyVersion:r("asdap_class_version")??0,dependencyHandle:this.refId(r("dep"))}}convertAssocVertexActionParam(t,e){let n=this.libredwg;return{...this.convertAssocActionParamBase(t,e),vertexVersion:n.dwg_dynapi_entity_data(t,"class_version")??0,point:n.dwg_dynapi_entity_data(t,"pt")??{x:0,y:0,z:0}}}convertAssocEdgeActionParam(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocActionParamBase(t,e),edgeVersion:r("class_version")??0,hasCachedCurve:!!r("has_action"),curveType:r("action_type")??0}}getCommonObjectAttrs(t){let e=this.libredwg,n=e.dwg_object_get_tio(t),r=e.dwg_object_object_get_ownerhandle_object(n),s=e.dwg_object_get_handle_object(t);return{handle:ge(s.value),ownerHandle:ge(r.absolute_ref)}}},Pe=class i{constructor(){Pt(this,"min"),Pt(this,"max"),Pt(this,"valid"),this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}expandByPoint(t){return this.min.x=Math.min(this.min.x,t.x),this.min.y=Math.min(this.min.y,t.y),this.max.x=Math.max(this.max.x,t.x),this.max.y=Math.max(this.max.y,t.y),this.valid=!0,this}transform(t,e){let n=this.getCorners().map(r=>({x:r.x*t.x+e.x,y:r.y*t.y+e.y}));this.reset();for(let r of n)this.expandByPoint(r);return this}rotate(t,e){let n=Math.cos(t),r=Math.sin(t),s=this.getCorners().map(l=>{let c=l.x-e.x,d=l.y-e.y;return{x:e.x+c*n-d*r,y:e.y+c*r+d*n}});this.reset();for(let l of s)this.expandByPoint(l);return this}clone(){let t=new i;return t.min={x:this.min.x,y:this.min.y},t.max={x:this.max.x,y:this.max.y},t.valid=this.valid,t}reset(){this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}getCorners(){return[{x:this.min.x,y:this.min.y},{x:this.min.x,y:this.max.y},{x:this.max.x,y:this.min.y},{x:this.max.x,y:this.max.y}]}};function Nc(i,t,e,n,r){let s=e.length;if(s===0)throw new Error("points must not be empty");let l=e[0].length;if(i<0||i>1)throw new Error(`t out of bounds [0,1]: ${i}`);if(t<1)throw new Error("degree must be at least 1 (linear)");if(t>s-1)throw new Error("degree must be less than or equal to point count - 1");let c=r??new Array(s).fill(1),d=n??(()=>{let E=[];for(let M=0;M<s+t+1;M++)E.push(M);return E})();if(d.length!==s+t+1)throw new Error("bad knot vector length");let u=[t,d.length-1-t],f=d[u[0]],_=d[u[1]];i=i*(_-f)+f,i=Math.max(i,f),i=Math.min(i,_);let m=u[0];for(;m<u[1]&&!(i>=d[m]&&i<=d[m+1]);m++);let g=new Array(s);for(let E=0;E<s;E++){g[E]=new Array(l+1);for(let M=0;M<l;M++)g[E][M]=e[E][M]*c[E];g[E][l]=c[E]}for(let E=1;E<=t+1;E++)for(let M=m;M>m-t-1+E;M--){let T=d[M+t+1-E]-d[M],b=T===0?0:(i-d[M])/T;for(let S=0;S<l+1;S++)g[M][S]=(1-b)*g[M-1][S]+b*g[M][S]}let x=new Array(l);for(let E=0;E<l;E++)x[E]=Uc(g[m][E]/g[m][l],-9);return x}function Uc(i,t){if(isNaN(i)||!Number.isInteger(t))return NaN;let[e,n="0"]=i.toString().split("e"),r=Math.round(+`${e}e${+n-t}`),[s,l="0"]=r.toString().split("e");return+`${s}e${+l+t}`}var Ii={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215,0];function Zn(i,t,e){return Math.max(t,Math.min(e,i))}var so=class oo{constructor(){Pt(this,"_colorIndex"),Pt(this,"_color"),Pt(this,"_colorName"),this._colorIndex=256,this._color=null,this._colorName=null}get color(){return this._color}set color(t){t==null?this._color=null:(this._color=Math.round(Zn(t,0,256*256*256-1)),this._colorIndex=this.getColorIndexByValue(this._color),this._colorName=this.getColorNameByValue(this._color))}get hexColor(){if(this._color&&this._color>0&&this._color<=16777215){let t=this._color.toString(16).toUpperCase();for(;t.length<6;)t="0"+t;return`0x${t}`}return""}get cssColor(){return`rgb(${this.red},${this.green},${this.blue})`}get red(){return this.color!=null?this.color>>16&255:null}get green(){return this.color!=null?this.color>>8&255:null}get blue(){return this.color!=null?this.color&255:null}get colorIndex(){return this._colorIndex}set colorIndex(t){t==null?this._colorIndex=null:(this._colorIndex=Zn(t,0,256),this._color=Er[t],this._colorName=this.getColorNameByValue(this._color))}get colorName(){return this._colorName}set colorName(t){if(t){let e=Ii[t.toLowerCase()];e!==void 0?(this._colorName=t,this._color=e,this._colorIndex=this.getColorIndexByValue(this._color)):console.warn("Unknown color: "+t)}else this._colorName=null}get hasColorName(){return this._colorName==null}get hasColorIndex(){return this._colorIndex==null}get isByLayer(){return this.colorIndex==256}setByLayer(){return this.colorIndex=256,this}get isByBlock(){return this.colorIndex==0}setByBlock(){return this.colorIndex=0,this}setScalar(t){return this.setRGB(t,t,t),this}setRGB(t,e,n){let r=Math.round(Zn(t,0,255)),s=Math.round(Zn(e,0,255)),l=Math.round(Zn(n,0,255));return this.color=(r<<16)+(s<<8)+l,this}setColorName(t){let e=Ii[t.toLowerCase()];return e!==void 0?this.color=e:console.warn("Unknown color "+t),this}clone(){let t=new oo;return t.colorIndex=this.colorIndex,t.color=this.color,t._colorName=this._colorName,this}copy(t){return this.colorIndex=t.colorIndex,this.color=t.color,this._colorName=t._colorName,this}equals(t){return t.color==this.color&&t.colorIndex==this.colorIndex&&t._colorName==this._colorName}toString(){return this.isByLayer?"ByLayer":this.isByBlock?"ByBlock":this.colorName?this.colorName:this.hexColor}getColorNameByValue(t){for(let[e,n]of Object.entries(Ii))if(n===t)return e;return null}getColorIndexByValue(t){let e=Er.length-1;for(let n=1;n<e;++n)if(Er[n]===t)return n;return null}};Pt(so,"NAMES",Ii);var Oc=so,sn=class i{constructor(t,e){Pt(this,"x"),Pt(this,"y"),this.x=t,this.y=e}add(t){return new i(this.x+t.x,this.y+t.y)}sub(t){return new i(this.x-t.x,this.y-t.y)}multiply(t){return new i(this.x*t,this.y*t)}length(){return Math.sqrt(this.x**2+this.y**2)}norm(){let t=this.length();return t===0?new i(0,0):new i(this.x/t,this.y/t)}};function Fc(i,t,e,n=5){let r,s,l;e<0?(r=Math.atan(-e)*4,s=new sn(i.x,i.y),l=new sn(t.x,t.y)):(r=Math.atan(e)*4,s=new sn(t.x,t.y),l=new sn(i.x,i.y));let c=l.sub(s),d=c.length(),u=s.add(c.multiply(.5)),f=Math.abs(d/2/Math.tan(r/2)),_=c.norm(),m=new sn(_.x*Math.cos(Math.PI/2)-_.y*Math.sin(Math.PI/2),_.y*Math.cos(Math.PI/2)+_.x*Math.sin(Math.PI/2)),g=r<Math.PI?u.add(m.multiply(-f)):u.add(m.multiply(f)),x=Math.atan2(l.y-g.y,l.x-g.x)/Math.PI*180,E=Math.atan2(s.y-g.y,s.x-g.x)/Math.PI*180;E<x&&(E+=360);let M=l.sub(g).length(),T=Math.floor(x/n)*n+n,b=Math.ceil(E/n)*n-n,S=[];for(let C=T;C<=b;C+=n){let R=C/180*Math.PI,N=g.add(new sn(Math.cos(R)*M,Math.sin(R)*M));S.push(N)}return e<0&&S.reverse(),S}function Bc(i,t=!1){let e=[],n=i.vertices.map(r=>({x:r.x,y:r.y,bulge:r.bulge}));t&&n.push(n[0]);for(let r=0,s=n.length;r<s-1;++r){let l=n[r],c=n[r+1];e.push(l),n[r].bulge&&(e=e.concat(Fc(l,c,i.vertices[r].bulge))),r===s-2&&e.push(c)}return e}var Ir=class{constructor(){Pt(this,"blockMap",new Map)}rotate(t,e){let n=Math.cos(e),r=Math.sin(e);return{x:t.x*n-t.y*r,y:t.x*r+t.y*n}}interpolateBSpline(t,e,n,r=25,s){let l=[],c=t.map(f=>[f.x,f.y]),d=[n[e]],u=[n[e],n[n.length-1-e]];for(let f=e+1;f<n.length-e;++f)d[d.length-1]!==n[f]&&d.push(n[f]);for(let f=1;f<d.length;++f){let _=d[f-1],m=d[f];for(let g=0;g<=r;++g){let E=(g/r*(m-_)+_-u[0])/(u[1]-u[0]);E=Math.max(0,Math.min(1,E));let M=Nc(E,e,c,n,s);l.push({x:M[0],y:M[1]})}}return l}addFlipXIfApplicable(t,{bbox:e,element:n}){return"extrusionDirection"in t&&t.extrusionDirection.z===-1?{bbox:new Pe().expandByPoint({x:-e.min.x,y:e.min.y}).expandByPoint({x:-e.max.x,y:e.max.y}),element:`<g transform="matrix(-1 0 0 1 0 0)">${n}</g>`}:{bbox:e,element:n}}line(t){let e=new Pe().expandByPoint({x:t.startPoint.x,y:t.startPoint.y}).expandByPoint({x:t.endPoint.x,y:t.endPoint.y}),n=`<line x1="${t.startPoint.x}" y1="${t.startPoint.y}" x2="${t.endPoint.x}" y2="${t.endPoint.y}" />`;return{bbox:e,element:n}}ray(t){let n=t.firstPoint,r={x:n.x+t.unitDirection.x*1e4,y:n.y+t.unitDirection.y*1e4},s=new Pe().expandByPoint(n).expandByPoint(r),l=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:l}}xline(t){let n={x:t.firstPoint.x-t.unitDirection.x*1e4,y:t.firstPoint.y-t.unitDirection.y*1e4},r={x:t.firstPoint.x+t.unitDirection.x*1e4,y:t.firstPoint.y+t.unitDirection.y*1e4},s=new Pe().expandByPoint(n).expandByPoint(r),l=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:l}}extractMTextLines(t){return t.replace(/\\U\+([0-9A-Fa-f]{4})/g,(e,n)=>String.fromCharCode(parseInt(n,16))).replace(/\\P/g,`
`).replace(/\\[LOlo]/g,"").replace(/\\[Ff][^;\\]*?(?:\|[^;\\]*)*;/g,"").replace(/\\[KkCcHhWwTtAa][^;\\]*;?/g,"").replace(/\\[a-zA-Z]+;?/g,"").replace(/%%(d|p|c|%)/gi,"").replace(/\\\\/g,"\\").replace(/\\~/g,"\xA0").replace(/[{}]/g,"").split(`
`).map(e=>e.trim()).filter(e=>e.length>0)}lines(t,e,n,r,s="start"){let l=new Pe().expandByPoint({x:n.x,y:n.y}).expandByPoint({x:n.x+r,y:n.y-t.length*e*1.5}),c=t.map((d,u)=>{let f=n.x,_=n.y-u*e*1.5,m=`translate(${f},${_}) scale(1,-1) translate(${-f},${-_})`;return`<text x="${f}" y="${_}" font-size="${e}" text-anchor="${s}" transform="${m}">${d}</text>`});return{bbox:l,element:c.join(`
`)}}mtext(t){let e=t.textHeight,n=t.insertionPoint,r=this.extractMTextLines(t.text),s=t.attachmentPoint,l="start";return s==_n.BottomCenter||s==_n.MiddleCenter||s==_n.TopCenter?l="middle":(s==_n.BottomRight||s==_n.MiddleRight||s==_n.TopRight)&&(l="end"),this.lines(r,e,n,t.extentsWidth,l)}table(t){let{rowCount:e,columnCount:n,rowHeightArr:r,columnWidthArr:s,startPoint:l,cells:c}=t,d=l.x,u=l.y,f=[];for(let M=0,T=u;M<e;M++){let b=r[M],S=d;for(let C=0;C<n;C++){let R=M*n+C,N=c[R],F=s[C];f.push({x:S,y:T,width:F,height:b,cell:N,row:M,col:C}),S+=F}T+=b}let _=f.map(({x:M,y:T,width:b,height:S,cell:C})=>{let R=[];C.topBorderVisibility&&R.push(`<line x1="${M}" y1="${T}" x2="${M+b}" y2="${T}" stroke="black" />`),C.bottomBorderVisibility&&R.push(`<line x1="${M}" y1="${T+S}" x2="${M+b}" y2="${T+S}" stroke="black" />`),C.leftBorderVisibility&&R.push(`<line x1="${M}" y1="${T}" x2="${M}" y2="${T+S}" stroke="black" />`),C.rightBorderVisibility&&R.push(`<line x1="${M+b}" y1="${T}" x2="${M+b}" y2="${T+S}" stroke="black" />`);let N=M+b/2,F=T+S/2+C.textHeight/3,L=`<text x="${N}" y="${F}" font-size="${C.textHeight}" text-anchor="middle" dominant-baseline="middle">${C.text}</text>`;return[...R,L].join(`
`)}).join(`
`),m=s.reduce((M,T)=>M+T,0),g=r.reduce((M,T)=>M+T,0),x=new Pe().expandByPoint({x:d,y:u}).expandByPoint({x:d+m,y:u+g}),E=`
  <svg xmlns="http://www.w3.org/2000/svg" width="${m}" height="${g}" viewBox="${d} ${u} ${m} ${g}">
  ${_}
  </svg>
    `.trim();return{bbox:x,element:E}}text(t){let e=t.textHeight,n=t.startPoint,r=[t.text],s=t.endPoint.x-t.endPoint.x;t.halign==0&&(s=t.text.length*e+t.startPoint.x);let l="start";return t.halign==Tr.CENTER?l="middle":t.halign==Tr.RIGHT&&(l="end"),this.lines(r,e,n,s,l)}vertices(t,e=!1){let n=t.reduce((s,l)=>s.expandByPoint(l),new Pe),r=t.reduce((s,l,c)=>(s+=c===0?"M":"L",s+=l.x+","+l.y,s),"");return e&&(r+="Z"),{bbox:n,element:`<path d="${r}" />`}}circle(t){let e=new Pe().expandByPoint({x:t.center.x+t.radius,y:t.center.y+t.radius}).expandByPoint({x:t.center.x-t.radius,y:t.center.y-t.radius}),n=`<circle cx="${t.center.x}" cy="${t.center.y}" r="${t.radius}" />`;return{bbox:e,element:n}}ellipseOrArc(t,e,n,r,s,l,c){let d=Math.sqrt(n*n+r*r),u=s*d,f=-Math.atan2(-r,n),_=this.bboxEllipseOrArc(t,e,n,r,s,l,c);if(Math.abs(l-c)<1e-9||Math.abs(l-c+Math.PI*2)<1e-9){let m=`<g transform="rotate(${f/Math.PI*180} ${t}, ${e})"><ellipse cx="${t}" cy="${e}" rx="${d}" ry="${u}" /></g>`;return{bbox:_,element:m}}else{let m=this.rotate({x:Math.cos(l)*d,y:Math.sin(l)*u},f),g={x:t+m.x,y:e+m.y},x=this.rotate({x:Math.cos(c)*d,y:Math.sin(c)*u},f),E={x:t+x.x,y:e+x.y},T=(c<l?c+Math.PI*2:c)-l<Math.PI?0:1,S=`<path d="${`M ${g.x} ${g.y} A ${d} ${u} ${f/Math.PI*180} ${T} 1 ${E.x} ${E.y}`}" />`;return{bbox:_,element:S}}}bboxEllipseOrArc(t,e,n,r,s,l,c){for(;l<0;)l+=Math.PI*2;for(;c<=l;)c+=Math.PI*2;let d=[];if(Math.abs(n)<1e-12||Math.abs(r)<1e-12)for(let g=0;g<4;g++)d.push(g/2*Math.PI);else d[0]=Math.atan(-r*s/n)-Math.PI,d[1]=Math.atan(n*s/r)-Math.PI,d[2]=d[0]-Math.PI,d[3]=d[1]-Math.PI;for(let g=4;g>=0;g--){for(;d[g]<l;)d[g]+=Math.PI*2;d[g]>c&&d.splice(g,1)}d.push(l),d.push(c);let u=d.map(g=>({x:Math.cos(g),y:Math.sin(g)})),f=[[n,-r*s],[r,n*s]];return u.map(g=>({x:g.x*f[0][0]+g.y*f[0][1]+t,y:g.x*f[1][0]+g.y*f[1][1]+e})).reduce((g,x)=>(g.expandByPoint(x),g),new Pe)}ellipse(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.majorAxisEndPoint.x,t.majorAxisEndPoint.y,t.axisRatio,t.startAngle,t.endAngle);return{bbox:e,element:n}}arc(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.radius,0,1,t.startAngle,t.endAngle);return{bbox:e,element:n}}dimension(t){let e=this.blockMap.get(t.name);return e?{bbox:e.bbox,element:`<use href="#${t.name}" />`}:null}insert(t){let e=this.blockMap.get(t.name);if(e){let n=t.insertionPoint,r=t.rotation*(180/Math.PI),s=`translate(${n.x},${n.y}) rotate(${r}) scale(${t.xScale},${t.yScale})`;return{bbox:e.bbox.clone().transform({x:t.xScale,y:t.yScale},{x:n.x,y:n.y}).rotate(t.rotation,n),element:`<use href="#${t.name}" transform="${s}" />`}}return null}block(t,e){let n=t.entities,{bbox:r,elements:s}=n.reduce((l,c)=>{let d=this.entityToBoundsAndElement(c);if(d){let{bbox:u,element:f}=d;u.valid&&(l.bbox.expandByPoint(u.min),l.bbox.expandByPoint(u.max));let _=this.getEntityColor(e.tables.LAYER.entries,c),m=c.type=="TEXT"||c.type=="MTEXT"?_.cssColor:"none";_.isByBlock?l.elements.push(`<g id="${c.handle}">${f}</g>`):l.elements.push(`<g id="${c.handle}" stroke="${_.cssColor}" fill="${m}">${f}</g>`)}return l},{bbox:new Pe,elements:[]});return r.valid?{bbox:r,element:`<g id="${t.name}">${s.join(`
`)}</g>`}:null}entityToBoundsAndElement(t){let e=null;switch(t.type){case"ARC":e=this.arc(t);break;case"CIRCLE":e=this.circle(t);break;case"DIMENSION":e=this.dimension(t);break;case"ELLIPSE":e=this.ellipse(t);break;case"INSERT":e=this.insert(t);break;case"LINE":e=this.line(t);break;case"LWPOLYLINE":{let n=t,r=!!(n.flag&512),s=Bc(n,r);e=this.vertices(s,r);break}case"MTEXT":e=this.mtext(t);break;case"SPLINE":{let n=t;e=this.vertices(this.interpolateBSpline(n.controlPoints,n.degree,n.knots,25,n.weights));break}case"POLYLINE":break;case"RAY":e=this.ray(t);break;case"TABLE":case"ACAD_TABLE":e=this.table(t);break;case"TEXT":e=this.text(t);break;case"XLINE":e=this.xline(t);break;default:e=null;break}return e?this.addFlipXIfApplicable(t,e):null}getEntityColor(t,e){let n=new Oc;if(e.colorIndex!=null?n.colorIndex=e.colorIndex:e.colorName?n.colorName=e.colorName:e.color!=null&&(n.color=e.color),n.colorIndex==7&&(n.colorIndex=256),n.isByLayer){let r=t.find(s=>s.name===e.layer);r!=null&&(n.colorIndex=r.colorIndex)}return n.color==null&&(n.color=16777215),n}convert(t){let e=null;this.blockMap.clear();let n="";t.tables.BLOCK_RECORD.entries.forEach(l=>{if(Cr(l.name))e=l;else{let c=this.block(l,t);c&&(n+=c.element,this.blockMap.set(l.name,c))}});let r=this.block(e,t),s=r&&r.bbox.valid?{x:r.bbox.min.x,y:-r.bbox.max.y,width:r.bbox.max.x-r.bbox.min.x,height:r.bbox.max.y-r.bbox.min.y}:{x:0,y:0,width:0,height:0};return`<?xml version="1.0"?>
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1"
  preserveAspectRatio="xMinYMin meet"
  viewBox="${s.x} ${s.y} ${s.width} ${s.height}"
  width="100%" height="100%"
>
  <defs>${n}</defs>
  <g stroke="#000000" stroke-width="0.1%" fill="none" transform="matrix(1,0,0,-1,0,0)">
    ${r?r.element:""}
  </g>
</svg>`}},js=eo.findIndex(i=>i.type==="r2007");var Rr=class Pr{constructor(t){return Pt(this,"wasmInstance"),Pt(this,"decoder"),Pt(this,"activeDwg",0),this.wasmInstance=t,new Proxy(this,{get:(e,n,r)=>n in e?Reflect.get(e,n,r):Reflect.get(e.wasmInstance,n,r)})}dwg_read_data(t,e){let n=typeof t=="string"?new TextEncoder().encode(t):new Uint8Array(t);if(e==Tn.DWG){let r="tmp.dwg";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dwg_read_file(r);if(s.error&wr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DWG: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dwg file with error code:",s.error),s.data}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}else if(e==Tn.DXF){let r="tmp.dxf";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dxf_read_file(r);if(s.error&wr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DXF: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dxf file with error code:",s.error),s.data?s.data:void 0}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}}dwg_write_dxf(t){let e="tmp.dwg",n="tmp.dxf";try{this.wasmInstance.FS.writeFile(e,new Uint8Array(t));let r=this.wasmInstance.dwg_write_dxf(e,n);return r!=0?(console.log("Convert dwg to dxf with error code: ",r),null):this.wasmInstance.FS.readFile(n)}finally{this.wasmInstance.FS.analyzePath(e,!1).exists&&this.wasmInstance.FS.unlink(e),this.wasmInstance.FS.analyzePath(n,!1).exists&&this.wasmInstance.FS.unlink(n)}}dwg_get_version_type(t){let e=this.wasmInstance.dwg_get_version_type(t);return eo[e]}dwg_get_codepage(t){return this.wasmInstance.dwg_get_codepage(t)}dwg_bmp(t){return this.wasmInstance.dwg_bmp(t)}dwg_get_num_classes(t){return this.wasmInstance.dwg_get_num_classes(t)}dwg_get_class(t,e){return this.wasmInstance.dwg_get_class(t,e)}convert(t){return this.prepareStringDecoder(t),new Pi(this).convert(t)}convertEx(t){this.prepareStringDecoder(t);let e=new Pi(this);return{database:e.convert(t),stats:e.getConversionStats()}}prepareStringDecoder(t){this.activeDwg=t;let e=this.wasmInstance.dwg_get_version_type(t),n=js>=0&&e>=js?"utf-8":Mc(this.dwg_get_codepage(t));this.decoder=new TextDecoder(n||"utf-8")}dwg_to_svg(t){return new Ir().convert(t)}dwg_free(t){if(t){t===this.activeDwg&&(this.activeDwg=0,this.decoder=void 0);try{this.wasmInstance.dwg_free(t)}catch{try{this.wasmInstance.dwg_abandon(t)}catch{}}}}dwg_free_object(t){this.wasmInstance.dwg_free_object(t)}dwg_ref_object(t,e){return this.wasmInstance.dwg_ref_object(t,e)}dwg_ref_object_silent(t,e){return this.wasmInstance.dwg_ref_object_silent(t,e)}dwg_ref_object_relative(t,e,n){return this.wasmInstance.dwg_ref_object_relative(t,e,n)}dwg_resolve_handle(t,e){return this.wasmInstance.dwg_resolve_handle(t,e)}dwg_resolve_handle_silent(t,e){return this.wasmInstance.dwg_resolve_handle_silent(t,e)}dwg_resolve_handleref(t,e){return this.wasmInstance.dwg_resolve_handleref(t,e)}dwg_ref_get_absref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_absref(t);return e===0?null:e}dwg_ref_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_value(t);return e===0n?null:e}dwg_ref_get_handle_absolute_ref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_absolute_ref(t);return e===0n?null:e}dwg_obj_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_obj_get_handle_value(t);return e===0n?null:e}dwg_ref_get_id(t){let e=this.dwg_ref_get_absref(t);return e?.toString(16).toUpperCase()}dwg_ref_get_object_name(t){let e=this.wasmInstance,n=e.dwg_ref_get_object(t),r=e.dwg_object_to_object_tio(n);return this.dwg_dynapi_entity_data(r,"name")}dwg_obj_obj_to_object(t){return this.wasmInstance.dwg_obj_obj_to_object(t)}dwg_obj_generic_to_object(t){return this.wasmInstance.dwg_obj_generic_to_object(t)}dwg_object_to_object(t){return this.wasmInstance.dwg_object_to_object(t)}dwg_object_to_object_tio(t){return this.wasmInstance.dwg_object_to_object_tio(t)}dwg_object_to_entity(t){return this.wasmInstance.dwg_object_to_entity(t)}dwg_object_to_entity_tio(t){return this.wasmInstance.dwg_object_to_entity_tio(t)}dwg_getall_entities_in_model_space(t){let e=this.wasmInstance,n=e.dwg_model_space_object(t),r=[],s=e.get_first_owned_entity(n);for(;s;)r.push(s),s=e.get_next_owned_entity(n,s);return r}dwg_getall_object_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let l=0;l<r;l++){let c=n.dwg_get_object(t,l),d=n.dwg_object_to_object_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_entity_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let l=0;l<r;l++){let c=n.dwg_get_object(t,l),d=n.dwg_object_to_entity_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_LAYER(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_LAYER)}dwg_getall_LTYPE(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_LTYPE)}dwg_getall_STYLE(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_STYLE)}dwg_getall_DIMSTYLE(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_DIMSTYLE)}dwg_getall_VPORT(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_VPORT)}dwg_getall_LAYOUT(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_LAYOUT)}dwg_getall_BLOCK(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_BLOCK)}dwg_getall_BLOCK_HEADER(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_BLOCK_HEADER)}dwg_getall_IMAGEDEF(t){return this.dwg_getall_object_by_type(t,V.DWG_TYPE_IMAGEDEF)}dwg_getall_VERTEX_2D(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_VERTEX_2D)}dwg_getall_VERTEX_3D(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_VERTEX_3D)}dwg_getall_POLYLINE_2D(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_POLYLINE_2D)}dwg_getall_POLYLINE_3D(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_POLYLINE_3D)}dwg_getall_IMAGE(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_IMAGE)}dwg_getall_LWPOLYLINE(t){return this.dwg_getall_entity_by_type(t,V.DWG_TYPE_LWPOLYLINE)}dwg_ptr_to_object_ref_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_array(t,e)}dwg_ptr_to_object_ref_ptr_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_ptr_array(t,e)}dwg_ptr_to_wchar_string_array(t,e){return this.wasmInstance.dwg_ptr_to_wchar_string_array(t,e)}dwg_ptr_to_unsigned_char_array(t,e){return this.wasmInstance.dwg_ptr_to_unsigned_char_array(t,e)}dwg_ptr_to_signed_char_array(t,e){return this.wasmInstance.dwg_ptr_to_signed_char_array(t,e)}dwg_ptr_to_uint16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint16_t_array(t,e)}dwg_ptr_to_int16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int16_t_array(t,e)}dwg_ptr_to_uint32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint32_t_array(t,e)}dwg_ptr_to_int32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int32_t_array(t,e)}dwg_ptr_to_uint64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint64_t_array(t,e)}dwg_ptr_to_int64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int64_t_array(t,e)}dwg_ptr_to_double_array(t,e){return this.wasmInstance.dwg_ptr_to_double_array(t,e)}dwg_ptr_to_point2d_array(t,e){return this.wasmInstance.dwg_ptr_to_point2d_array(t,e)}dwg_ptr_to_point3d_array(t,e){return this.wasmInstance.dwg_ptr_to_point3d_array(t,e)}dwg_ptr_to_point4d_array(t,e){return this.wasmInstance.dwg_ptr_to_point4d_array(t,e)}dwg_ptr_to_ltype_dash_array(t,e){return this.wasmInstance.dwg_ptr_to_ltype_dash_array(t,e)}dwg_ptr_to_table_cell_array(t,e){return this.wasmInstance.dwg_ptr_to_table_cell_array(t,e)}dwg_ptr_to_hatch_defline_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_defline_array(t,e)}dwg_ptr_to_hatch_path_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_path_array(t,e)}dwg_ptr_to_hatch_gradient_color_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_gradient_color_array(t,e)}dwg_ptr_to_mline_vertex_array(t,e){return this.wasmInstance.dwg_ptr_to_mline_vertex_array(t,e)}dwg_dynapi_entity_value(t,e){let n=this.wasmInstance.dwg_dynapi_entity_value(t,e);return n.bin&&this.decoder&&(n.data=this.decoder.decode(n.bin)),typeof n.data=="string"&&(n.data=Ks(n.data)),n}dwg_dynapi_entity_data(t,e){return this.dwg_dynapi_entity_value(t,e).data}dwg_copy_bytes_from_heap(t,e){if(!Number.isSafeInteger(t)||t<=0||!Number.isSafeInteger(e)||e<=0)throw new RangeError("Invalid WASM heap byte range");if(e>Pr.MAX_SAB_BYTES)throw new RangeError("WASM heap byte range exceeds maximum size");let n=this.dwg_ptr_to_unsigned_char_array(t,e);if(!Array.isArray(n)||n.length!==e)throw new RangeError("WASM heap byte range is out of bounds");return Uint8Array.from(n)}dwg_dynapi_header_value(t,e){return this.wasmInstance.dwg_dynapi_header_value(t,e)}dwg_dynapi_header_data(t,e){return this.dwg_dynapi_header_value(t,e).data}dwg_dynapi_common_value(t,e){return this.wasmInstance.dwg_dynapi_common_value(t,e)}dwg_dynapi_common_data(t,e){return this.dwg_dynapi_common_value(t,e).data}dwg_dynapi_subclass_value(t,e,n){let r=this.wasmInstance.dwg_dynapi_subclass_value(t,e,n,this.activeDwg);return r.bin&&this.decoder&&(r.data=this.decoder.decode(r.bin)),typeof r.data=="string"&&(r.data=Ks(r.data)),r}dwg_dynapi_subclass_data(t,e,n){return this.dwg_dynapi_subclass_value(t,e,n).data}dwg_dynapi_subclass_size(t){return this.wasmInstance.dwg_dynapi_subclass_size(t)}dwg_dynapi_entity_field_offset(t,e){return this.wasmInstance.dwg_dynapi_entity_field_offset(t,e)}dwg_dynapi_subclass_field_offset(t,e){return this.wasmInstance.dwg_dynapi_subclass_field_offset(t,e)}dwg_object_get_handle_object(t){return this.wasmInstance.dwg_object_get_handle_object(t)}dwg_object_object_get_handle_object(t){return this.wasmInstance.dwg_object_object_get_handle_object(t)}dwg_object_object_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_object_get_ownerhandle_object(t)}dwg_object_entity_get_handle_object(t){return this.wasmInstance.dwg_object_entity_get_handle_object(t)}dwg_object_entity_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_entity_get_ownerhandle_object(t)}dwg_object_entity_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_entity_get_xdicobjhandle_object(t)}dwg_object_entity_get_layer_object_ref(t){return this.wasmInstance.dwg_object_entity_get_layer_object_ref(t)}dwg_object_entity_get_ltype_object_ref(t){return this.wasmInstance.dwg_object_entity_get_ltype_object_ref(t)}dwg_object_entity_get_color_object(t){return this.wasmInstance.dwg_object_entity_get_color_object(t)}dwg_object_entity_get_xdata(t){return this.wasmInstance.dwg_object_entity_get_xdata(t)}dwg_object_object_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_object_get_xdicobjhandle_object(t)}dwg_object_xrecord_get_xdata(t){return this.wasmInstance.dwg_object_xrecord_get_xdata(t)??[]}dwg_entity_owner(t){return this.wasmInstance.dwg_entity_owner(t)}dwg_entity_get_block_name(t,e){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),l=n.dwg_object_to_object_tio(s);return this.dwg_entity_block_header_get_block(l).name}dwg_entity_get_dimstyle_name(t,e="dimstyle"){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),l=n.dwg_object_to_object_tio(s);return this.dwg_dynapi_entity_data(l,"name")}dwg_entity_block_header_get_block(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"block_entity"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_entity_tio(r),l=this.dwg_dynapi_entity_data(s,"name"),c=this.dwg_dynapi_entity_data(s,"base_pt");return{name:l,base_pt:c}}dwg_entity_block_header_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_block_header_get_preview!="function")return null;let n=e.dwg_entity_block_header_get_preview(t);return n?.data??null}dwg_entity_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_get_preview!="function")return null;let n=e.dwg_entity_get_preview(t);return n?.data??null}dwg_entity_proxy_entity_get_entity_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_proxy_entity_get_entity_data!="function")return null;let n=e.dwg_entity_proxy_entity_get_entity_data(t);return n?.data??null}dwg_entity_ole2frame_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_ole2frame_get_data!="function")return null;let n=e.dwg_entity_ole2frame_get_data(t);return n?.data??null}dwg_entity_oleframe_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_oleframe_get_data!="function")return null;let n=e.dwg_entity_oleframe_get_data(t);return n?.data??null}get_first_owned_entity(t){return this.wasmInstance.get_first_owned_entity(t)}get_next_owned_entity(t,e){return this.wasmInstance.get_next_owned_entity(t,e)}dwg_entity_mtext_get_style_name(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"style"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_object_tio(r);return this.dwg_dynapi_entity_data(s,"name")}dwg_entity_text_get_style_name(t){return this.dwg_entity_mtext_get_style_name(t)}dwg_entity_polyline_2d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_2d_get_numpoints(t).data}dwg_entity_polyline_2d_get_points(t){return this.wasmInstance.dwg_entity_polyline_2d_get_points(t).data}dwg_entity_polyline_2d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_2d_get_vertices(t).data}dwg_object_get_acds_sab(t){let e=this.wasmInstance.dwg_object_get_acds_sab(t);return e?this.dwg_copy_bytes_from_heap(e.pointer,e.size):null}dwg_entity_mesh_get_data(t){let n=this.wasmInstance.dwg_entity_mesh_get_data(t);return{success:n.success===!0,subdivisionLevel:n.subdivisionLevel??0,vertices:n.vertices??new Float64Array(0),faces:n.faces??new Uint32Array(0)}}dwg_entity_polyline_pface_get_mesh(t){let n=this.wasmInstance.dwg_entity_polyline_pface_get_mesh(t);return{success:n.success===!0,points:n.points??new Float64Array(0),faces:n.faces??new Int32Array(0)}}dwg_entity_polyline_3d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_3d_get_numpoints(t).data}dwg_entity_polyline_3d_get_points(t){return this.wasmInstance.dwg_entity_polyline_3d_get_points(t).data}dwg_entity_polyline_3d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_3d_get_vertices(t).data}dwg_entity_insert_get_attribs(t){return this.wasmInstance.dwg_entity_insert_get_attribs(t).data}dwg_object_dictionary_get_texts(t){return this.wasmInstance.dwg_object_dictionary_get_texts(t).data}static createByWasmInstance(t){return this.instance==null?new Pr(t):this.instance}static async create(t){let e=t==null?await Ci():await Ci({locateFile:n=>`${t}/${n}`});return this.createByWasmInstance(e)}};Pt(Rr,"instance");Pt(Rr,"MAX_SAB_BYTES",64*1024*1024);var ao=Rr;var on=Math.PI*2;function Li(i,t,e,n,r,s){return[i,t,e,n,r,s]}var Gc=Li(1,0,0,1,0,0);function Lr(i,t){return[i[0]*t[0]+i[2]*t[1],i[1]*t[0]+i[3]*t[1],i[0]*t[2]+i[2]*t[3],i[1]*t[2]+i[3]*t[3],i[0]*t[4]+i[2]*t[5]+i[4],i[1]*t[4]+i[3]*t[5]+i[5]]}function Dr(i,t,e){return[i[0]*t+i[2]*e+i[4],i[1]*t+i[3]*e+i[5]]}var kc=Li(-1,0,0,1,0,0);function Ri(i,t,e,n,r,s,l){for(;r<=n;)r+=on;let c=r-n,d=Math.max(2,Math.min(96,Math.ceil(c/on*64)));for(let u=0;u<=d;u++){let f=n+c*u/d;s.push(i+e*Math.cos(f),t+e*Math.sin(f))}return s}function lo(i,t,e,n,r,s){if(!r||Math.abs(r)<1e-9){s.push(e,n);return}let l=4*Math.atan(r),c=e-i,d=n-t,u=Math.hypot(c,d);if(u<1e-12){s.push(e,n);return}let f=u/(2*Math.sin(l/2)),_=(i+e)/2,m=(t+n)/2,g=f*Math.cos(l/2),x=-d/u,E=c/u,M=_+x*g,T=m+E*g,b=Math.atan2(t-T,i-M),S=Math.max(2,Math.min(48,Math.ceil(Math.abs(l)/on*48)));for(let R=1;R<=S;R++){let N=b+l*R/S;s.push(M+Math.abs(f)*Math.cos(N)*Math.sign(f)*Math.sign(f),T+Math.abs(f)*Math.sin(N))}s.length-=S*2;let C=Math.hypot(i-M,t-T);for(let R=1;R<=S;R++){let N=b+l*R/S;s.push(M+C*Math.cos(N),T+C*Math.sin(N))}}function co(i){return i?i.replace(/\\P/g," ").replace(/\\[ACFHQTWfhpqtwc][^;]*;/g,"").replace(/\\S([^;]*);/g,"$1").replace(/\\[LlOoKkX]/g,"").replace(/[{}]/g,"").replace(/%%[cC]/g,"\xD8").replace(/%%[dD]/g,"\xB0").replace(/%%[pP]/g,"\xB1").replace(/\\~/g," ").replace(/\s+/g," ").trim():""}function ho(i,t={}){let e=new Map;for(let b of i.tables.BLOCK_RECORD.entries)e.set(b.name,b);let n=new Map;for(let b of i.tables.LAYER.entries)n.set(b.name,b);let r=i.tables.BLOCK_RECORD.entries.find(b=>/^\*model_space$/i.test(b.name)),s=i.entities;if(r){let b=s.filter(S=>S.ownerBlockRecordSoftId===r.handle);b.length&&(s=b)}let l=[],c=[],d=[],u={skipped:{},mline:0},f=0,_=t.maxPrims||2e6;function m(b,S,C,R,N,F){if(C.length<4||l.length>_)return;let L={L:b,k:S,pts:C,c:R,g:N};F&&Object.assign(L,F),l.push(L)}function g(b,S){let C=new Array(S.length);for(let R=0;R<S.length;R+=2){let N=Dr(b,S[R],S[R+1]);C[R]=N[0],C[R+1]=N[1]}return C}function x(b,S){return b.extrusionDirection&&b.extrusionDirection.z<-.5?Lr(S,kc):S}function E(b,S,C,R,N,F){for(let L of b){if(L.isVisible===!1)continue;let Y=L.layer;(Y==="0"||!Y)&&C&&(Y=C);let tt=n.get(Y);if(!(tt&&(tt.off||tt.frozen)))try{switch(L.type){case"LINE":{m(Y,"p",g(S,[L.startPoint.x,L.startPoint.y,L.endPoint.x,L.endPoint.y]),!1,R);break}case"LWPOLYLINE":case"POLYLINE2D":case"POLYLINE3D":{let W=L.vertices||[];if(W.length<2)break;let $=!!(L.flag&1)||L.closed===!0,X=[W[0].x,W[0].y],O=W.length;for(let st=0;st<($?O:O-1);st++){let nt=W[st],ft=W[(st+1)%O];lo(nt.x,nt.y,ft.x,ft.y,L.type==="POLYLINE3D"?0:nt.bulge||0,X)}let j=L.type==="POLYLINE3D"?S:x(L,S);m(Y,"p",g(j,X),$,R),$&&t.fillPolyLayers&&t.fillPolyLayers.has(Y)&&m(Y,"f",g(j,X),!0,R);break}case"ARC":{let W=Ri(L.center.x,L.center.y,L.radius,L.startAngle,L.endAngle,[]),$=x(L,S),X=Dr($,L.center.x,L.center.y),O=Math.sqrt(Math.abs($[0]*$[3]-$[1]*$[2]));m(Y,"p",g($,W),!1,R,{arc:{cx:X[0],cy:X[1],r:L.radius*O}});break}case"CIRCLE":{let W=Ri(L.center.x,L.center.y,L.radius,0,on,[]);m(Y,"p",g(x(L,S),W),!0,R);break}case"ELLIPSE":{let W=L.center,$=L.majorAxisEndPoint,X=L.axisRatio,O=L.startAngle??0,j=L.endAngle??on;for(;j<=O;)j+=on;let st=48,nt=[];for(let ft=0;ft<=st;ft++){let it=O+(j-O)*ft/st,ct=Math.cos(it),G=Math.sin(it);nt.push(W.x+$.x*ct-$.y*X*G,W.y+$.y*ct+$.x*X*G)}m(Y,"p",g(S,nt),Math.abs(j-O-on)<1e-6,R);break}case"SPLINE":{let W=L.fitPoints&&L.fitPoints.length>1?L.fitPoints:L.controlPoints;if(W&&W.length>1){let $=[];for(let X of W)$.push(X.x,X.y);m(Y,"p",g(S,$),!1,R)}break}case"SOLID":case"TRACE":{let W=L.corner1&&[L.corner1,L.corner2,L.corner4||L.corner3,L.corner3];if(W&&W.every(Boolean)){let $=[W[0].x,W[0].y,W[1].x,W[1].y,W[2].x,W[2].y,W[3].x,W[3].y];m(Y,"f",g(x(L,S),$),!0,R)}break}case"HATCH":{let W=x(L,S);for(let $ of L.boundaryPaths||[]){let X=[];if($.vertices){let O=$.vertices;if(O.length<3)continue;X.push(O[0].x,O[0].y);for(let j=0;j<O.length;j++){let st=O[j],nt=O[(j+1)%O.length];lo(st.x,st.y,nt.x,nt.y,$.hasBulge&&st.bulge||0,X)}}else if($.edges){for(let O of $.edges)if(O.type===1||O.start&&O.end)X.length||X.push(O.start.x,O.start.y),X.push(O.end.x,O.end.y);else if(O.type===2||O.radius!=null){let j=O.startAngle,st=O.endAngle;(Math.abs(j)>7||Math.abs(st)>7)&&(j*=Math.PI/180,st*=Math.PI/180);let nt=[];if(O.isCCW===!1){Ri(O.center.x,O.center.y,O.radius,-st,-j,nt);let ft=[];for(let it=nt.length-2;it>=0;it-=2)ft.push(nt[it],nt[it+1]);nt=ft}else Ri(O.center.x,O.center.y,O.radius,j,st,nt);for(let ft of nt)X.push(ft)}else if(O.controlPoints)for(let j of O.controlPoints)X.push(j.x,j.y);else if(O.center&&O.end){let j=O.startAngle,st=O.endAngle;for((Math.abs(j)>7||Math.abs(st)>7)&&(j*=Math.PI/180,st*=Math.PI/180);st<=j;)st+=on;let nt=O.lengthOfMinorAxis;for(let ft=0;ft<=24;ft++){let it=j+(st-j)*ft/24,ct=Math.cos(it),G=Math.sin(it);X.push(O.center.x+O.end.x*ct-O.end.y*nt*G,O.center.y+O.end.y*ct+O.end.x*nt*G)}}}X.length>=6&&m(Y,"f",g(W,X),!0,R,{pat:L.solidFill?"SOLID":L.patternName||"SOLID"})}break}case"TEXT":case"MTEXT":case"ATTRIB":{let W=(L.type==="MTEXT",co(L.text));if(!W)break;let $=L.insertionPoint||L.startPoint;if(!$)break;L.type==="TEXT"&&(L.halign||L.valign)&&L.endPoint&&(L.endPoint.x||L.endPoint.y)&&($=L.endPoint);let X=Dr(L.type==="MTEXT"?S:x(L,S),$.x,$.y),O=Math.sqrt(Math.abs(S[0]*S[3]-S[1]*S[2])),j=X[0],st=X[1];if(L.type==="MTEXT"&&L.extentsWidth){let nt=L.attachmentPoint||1,ft=L.extentsWidth*O,it=(L.extentsHeight||L.textHeight)*O,ct=(nt-1)%3,G=Math.floor((nt-1)/3);j+=(1-ct)*ft/2*1,st+=(G-1)*it/2*-1*-1,st+=G===0?-it/2:G===2?it/2:0}c.push({L:Y,s:W,x:j,y:st,h:(L.textHeight||1)*O,g:R});break}case"INSERT":{let W=e.get(L.name);if(!W||N>10)break;let $=W.basePoint||{x:0,y:0},X=L.rotation||0,O=L.xScale??1,j=L.yScale??1,st=Math.cos(X),nt=Math.sin(X),ft=Math.max(1,L.columnCount||1),it=Math.max(1,L.rowCount||1),ct=N===0?++f:R;N===0&&d.push({g:ct,name:L.name,L:Y});for(let G=0;G<ft;G++)for(let dt=0;dt<it;dt++){let _t=G*(L.columnSpacing||0),ht=dt*(L.rowSpacing||0),q=Li(st*O,nt*O,-nt*j,st*j,L.insertionPoint.x+st*_t-nt*ht,L.insertionPoint.y+nt*_t+st*ht);q=Lr(q,Li(1,0,0,1,-$.x,-$.y));let xt=Lr(x(L,S),q);E(W.entities||[],xt,Y,ct,N+1,L.name)}L.attribs&&E(L.attribs,S,Y,ct,N+1,L.name);break}case"MLINE":u.mline++;{let W=L.vertices;if(W&&W.length>1){let $=[];for(let X of W){let O=X.vertex||X;$.push(O.x,O.y)}m(Y,"p",g(S,$),!1,R,{mline:!0})}break}default:u.skipped[L.type]=(u.skipped[L.type]||0)+1}}catch{u.skipped["ERR_"+L.type]=(u.skipped["ERR_"+L.type]||0)+1}}}E(s,Gc,null,0,0,null);let M=new Map,T=(b,S)=>{let C=M.get(b);if(!C){let R=n.get(b);C={name:b,color:R?R.colorIndex:7,rgb:R?R.color:null,n:0,fills:0,texts:0,inserts:0},M.set(b,C)}C[S]++};for(let b of l)T(b.L,b.k==="f"?"fills":"n");for(let b of c)T(b.L,"texts");for(let b of d)T(b.L,"inserts");return{prims:l,texts:c,inserts:d,layers:[...M.values()],stats:u,header:i.header}}var Wc=/(רחצה|מקלחת|שירותים|שרותים|שירות|wc|toilet|bath|shower|כביסה|laundry|מטבח|kitchen)/i,zc=/(ממ"ד|ממ״ד|ממד|ממ'ד|מרחב מוגן|מקלט|ממ"ק|ממ״ק|ממ"מ|shelter|safe room|mamad)/i,Yc=/(מרפסת|balcon|terrace|גג)/i,Vc=/(חניה|חנייה|חניון|parking|רמפה|ramp)/i,uo=/(סלון|מטבח|חדר|שינה|רחצה|ממ"ד|ממד|מרפסת|שירותים|שרותים|כביסה|מבואה|פרוזדור|מסדרון|הורים|ארונות|אוכל|מחסן|לובי|משרד|חניה|חניון|מעלית|מדרגות|room|kitchen|bath|bed|living|lobby|office|storage|corridor|parking|wc|toilet|stair|elev)/i;var Hc={mm:.001,cm:.01,dm:.1,m:1,in:.0254,ft:.3048};function Xc(i,t){let e=1/0,n=1/0,r=-1/0,s=-1/0;for(let l of i){if(t&&!t(l))continue;let c=l.pts;for(let d=0;d<c.length;d+=2){let u=c[d],f=c[d+1];u<e&&(e=u),u>r&&(r=u),f<n&&(n=f),f>s&&(s=f)}}return e===1/0?null:[e,n,r,s]}var Nr=new WeakMap;function $c(i,t){if(!t&&Nr.has(i)){let r=Nr.get(i);return r&&r.slice()}let e=0;for(let r of i)t&&!t(r)||(e+=r.pts.length>>1);let n=null;if(e){let r=new Float64Array(e),s=new Float64Array(e),l=0;for(let x of i){if(t&&!t(x))continue;let E=x.pts;for(let M=0;M+1<E.length;M+=2)r[l]=E[M],s[l++]=E[M+1]}r.sort(),s.sort();let c=(x,E)=>x[Math.min(x.length-1,Math.max(0,Math.floor(E*(x.length-1))))],d=c(r,.01),u=c(r,.99),f=c(s,.01),_=c(s,.99),m=(u-d)*.08,g=(_-f)*.08;n=[Math.max(r[0],d-m),Math.max(s[0],f-g),Math.min(r[e-1],u+m),Math.min(s[e-1],_+g)]}return t||Nr.set(i,n),n&&n.slice()}function qc(i){if(!i)return null;let t=i.match(/(?:^|[^\d])(\d{2,3})\s*[_xX×\/]\s*(\d{2,3})(?:\s*[_xX×\/]\s*(\d{3}))?(?!\d)/);if(!t)return null;let e=+t[1],n=+t[2],r=t[3]?+t[3]:null,s=r||n;return s>=180&&s<=600?{w:r?e+n:e,h:s}:null}function Di(i,t,e,n,r,s){let{W:l,H:c,r:d,ox:u,oy:f,a:_}=i,m=(t-u)/d,g=(e-f)/d,x=(n-u)/d,E=(r-f)/d,M=Math.hypot(x-m,E-g),T=Math.max(1,Math.ceil(M*2)),b=M>0?(x-m)/M*.6:0,S=M>0?(E-g)/M*.6:0;m-=b,g-=S,x+=b,E+=S;let C=-1,R=-1;for(let N=0;N<=T+2;N++){let F=N/(T+2),L=Math.floor(m+(x-m)*F),Y=Math.floor(g+(E-g)*F);L===C&&Y===R||(C>=0&&L!==C&&Y!==R&&C>=0&&C<l&&Y>=0&&Y<c&&(_[Y*l+C]=s),L>=0&&L<l&&Y>=0&&Y<c&&(_[Y*l+L]=s),C=L,R=Y)}}function Ur(i,t,e,n){let{W:r,H:s,r:l,ox:c,oy:d}=i,u=n||i.a,f=1/0,_=-1/0;for(let E of t)for(let M=1;M<E.length;M+=2)E[M]<f&&(f=E[M]),E[M]>_&&(_=E[M]);let m=Math.max(0,Math.floor((f-d)/l)),g=Math.min(s-1,Math.ceil((_-d)/l)),x=[];for(let E=m;E<=g;E++){let M=d+(E+.5)*l;x.length=0;for(let T of t){let b=T.length/2;for(let S=0;S<b;S++){let C=T[2*S],R=T[2*S+1],N=T[(2*S+2)%(2*b)],F=T[(2*S+3)%(2*b)];(R<=M&&F>M||F<=M&&R>M)&&x.push(C+(M-R)/(F-R)*(N-C))}}x.sort((T,b)=>T-b);for(let T=0;T+1<x.length;T+=2){let b=Math.max(0,Math.round((x[T]-c)/l)),S=Math.min(r-1,Math.round((x[T+1]-c)/l)-1);for(let C=b;C<=S;C++)u[E*r+C]=e}}}function fo(i){let t=0,e=i.length/2;for(let n=0;n<e;n++){let r=(n+1)%e;t+=i[2*n]*i[2*r+1]-i[2*r]*i[2*n+1]}return t/2}function Kc(i,t=!0){let e=0,n=i.length/2;for(let r=0;r<(t?n:n-1);r++){let s=(r+1)%n;e+=Math.hypot(i[2*s]-i[2*r],i[2*s+1]-i[2*r+1])}return e}function Ni(i,t,e){let n=new Float32Array(t*e),r=1e9;for(let l=0;l<t*e;l++)n[l]=i[l]?0:r;let s=1.4142;for(let l=0;l<e;l++){let c=l*t;for(let d=0;d<t;d++){let u=c+d,f=n[u];if(!f)continue;let _;d>0&&(_=n[u-1]+1)<f&&(f=_),l>0&&((_=n[u-t]+1)<f&&(f=_),d>0&&(_=n[u-t-1]+s)<f&&(f=_),d<t-1&&(_=n[u-t+1]+s)<f&&(f=_)),n[u]=f}}for(let l=e-1;l>=0;l--){let c=l*t;for(let d=t-1;d>=0;d--){let u=c+d,f=n[u];if(!f)continue;let _;d<t-1&&(_=n[u+1]+1)<f&&(f=_),l<e-1&&((_=n[u+t]+1)<f&&(f=_),d<t-1&&(_=n[u+t+1]+s)<f&&(f=_),d>0&&(_=n[u+t-1]+s)<f&&(f=_)),n[u]=f}}return n}function Or(i,t,e){let n=i*t,r=new Int32Array(n),s=new Int32Array(1024),l=1,c=f=>{let _=f;for(;s[_]!==_;)_=s[_];for(;s[f]!==_;){let m=s[f];s[f]=_,f=m}return _};for(let f=0,_=0;f<t;f++)for(let m=0;m<i;m++,_++){if(!e[_])continue;let g=m>0?r[_-1]:0,x=f>0?r[_-i]:0;if(!g&&!x){if(l>=s.length){let E=new Int32Array(s.length*2);E.set(s),s=E}s[l]=l,r[_]=l++}else if(!x)r[_]=g;else if(!g)r[_]=x;else{let E=c(g),M=c(x);E!==M&&(E<M?s[M]=E:s[E]=M),r[_]=E<M?E:M}}let d=new Int32Array(l),u=[null];for(let f=0,_=0;f<t;f++)for(let m=0;m<i;m++,_++){let g=r[_];if(!g)continue;let x=c(g),E=d[x],M;E?M=u[E]:(E=d[x]=u.length,M={id:E,n:0,i0:1e9,j0:1e9,i1:-1,j1:-1,border:!1,seed:_,sx:0,sy:0},u.push(M)),r[_]=E,M.n++,M.sx+=m,M.sy+=f,m<M.i0&&(M.i0=m),m>M.i1&&(M.i1=m),f<M.j0&&(M.j0=f),f>M.j1&&(M.j1=f),(m===0||f===0||m===i-1||f===t-1)&&(M.border=!0)}return{lab:r,comps:u}}var po=(i,t)=>{let e=new Uint8Array(i);for(let n=0;n<i;n++)t(n)&&(e[n]=1);return e};function _o(i,t,e,n=()=>{}){let r=Hc[e.unit]||1,s=e.region,l=I=>{if(!s)return!0;let U=I.pts;for(let z=0;z<U.length;z+=2)if(U[z]>=s[0]&&U[z]<=s[2]&&U[z+1]>=s[1]&&U[z+1]<=s[3])return!0;return!1},c=I=>{let U=t.get(I.L)||"ignore";if(I.g&&e.blockRole){let z=e.blockRole.get(I.g);z&&(U==="lines"||U==="ignore"||U==="wall"||U==="column")&&(U=z)}return U},d=[];for(let I of i.prims){if(!l(I))continue;let U=c(I);if(U==="ignore")continue;let z=new Float64Array(I.pts.length);for(let K=0;K<z.length;K++)z[K]=I.pts[K]*r;d.push({role:U,k:I.k,pts:z,c:I.c,g:I.g,pat:I.pat,arc:I.arc?{cx:I.arc.cx*r,cy:I.arc.cy*r,r:I.arc.r*r}:null,L:I.L})}let u=[];for(let I of i.texts)(t.get(I.L)||"ignore")==="text"&&(s&&!(I.x>=s[0]&&I.x<=s[2]&&I.y>=s[1]&&I.y<=s[3])||u.push({s:I.s,x:I.x*r,y:I.y*r,h:I.h*r}));let f=d.filter(I=>I.role==="wall"||I.role==="column");if(!f.length)return{error:'\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E1\u05DE\u05DF \u05DC\u05E4\u05D7\u05D5\u05EA \u05E9\u05DB\u05D1\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8 "\u05E7\u05D9\u05E8\u05D5\u05EA".'};let _=d.filter(I=>I.role==="wall"||I.role==="column"||I.role==="railing"),m=$c(_),g=Xc(_);m=[Math.max(g[0],m[0]),Math.max(g[1],m[1]),Math.min(g[2],m[2]),Math.min(g[3],m[3])];let x=1;m=[m[0]-x,m[1]-x,m[2]+x,m[3]+x];let E=(m[2]-m[0])*(m[3]-m[1]),M=e.maxCells||14e6,T=Math.max(e.res||.025,Math.sqrt(E/M));T=Math.ceil(T*1e3)/1e3;let b=Math.ceil((m[2]-m[0])/T),S=Math.ceil((m[3]-m[1])/T),C=b*S;n(`\u05E8\u05E9\u05EA ${b}\xD7${S} \u05D1\u05E8\u05D6\u05D5\u05DC\u05D5\u05E6\u05D9\u05D4 ${Math.round(T*1e3)/10} \u05E1"\u05DE`);let R={W:b,H:S,r:T,ox:m[0],oy:m[1],a:null},N=new Uint8Array(C);R.a=N;let F=new Uint8Array(C),L=new Map,Y=["","concrete","block","diaphragm","gypsum","plain"],tt=e.maxWall||.6,W=0;for(let I of f)if(I.k==="f"){let U=Math.abs(fo(I.pts)),z=Kc(I.pts),K=z>0?2*U/z:0;if(I.role==="wall"&&K>Math.max(tt*2,1.2)){W++;continue}Ur(R,[I.pts],1);let at=I.role==="column"?"concrete":e.patMat&&e.patMat.get(I.pat)||"plain",At=Y.indexOf(at);At>0&&Ur(R,[I.pts],At,F)}else{let U=I.pts,z=U.length/2;for(let K=0;K<z-1;K++)Di(R,U[2*K],U[2*K+1],U[2*K+2],U[2*K+3],1);I.c&&z>2&&Di(R,U[2*z-2],U[2*z-1],U[0],U[1],1),I.role==="column"&&I.c&&z>2&&Math.abs(fo(I.pts))<25&&Ur(R,[I.pts],1)}{let I=Ni(N,b,S),{lab:U,comps:z}=Or(b,S,po(C,ut=>!N[ut])),K=tt/T/2+.75,at=new Float32Array(z.length);for(let ut=0;ut<C;ut++){let Ct=U[ut];Ct&&I[ut]>at[Ct]&&(at[Ct]=I[ut])}let At=0;for(let ut=0;ut<C;ut++){let Ct=U[ut];Ct&&!z[Ct].border&&at[Ct]<=K&&(N[ut]=1,At++)}n(`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA \u05DB\u05E4\u05D5\u05DC\u05D9\u05DD: ${At} \u05EA\u05D0\u05D9\u05DD`)}for(let I=0;I<3;I++)for(let U=0;U<C;U++){if(!N[U]||F[U])continue;let z=U%b,K=z>0&&F[U-1]||z<b-1&&F[U+1]||U>=b&&F[U-b]||U+b<C&&F[U+b];K&&(F[U]=K)}let $=new Uint8Array(C);R.a=$;for(let I of d)if(I.role==="railing"){let U=I.pts,z=U.length/2;for(let K=0;K<z-1;K++)Di(R,U[2*K],U[2*K+1],U[2*K+2],U[2*K+3],1);I.c&&Di(R,U[2*z-2],U[2*z-1],U[0],U[1],1)}for(let I=0;I<C;I++)N[I]&&($[I]=0);let X=new Map,O=new Map(i.inserts.map(I=>[I.g,I.name])),j=0;for(let I of d){if(I.role!=="door"&&I.role!=="window")continue;let U=I.g?"g"+I.g+I.role:"l"+j+++I.role,z=X.get(U);z||(z={type:I.role,prims:[],box:[1/0,1/0,-1/0,-1/0],name:I.g?O.get(I.g):null},X.set(U,z)),z.prims.push(I);let K=I.pts;for(let at=0;at<K.length;at+=2)z.box[0]=Math.min(z.box[0],K[at]),z.box[1]=Math.min(z.box[1],K[at+1]),z.box[2]=Math.max(z.box[2],K[at]),z.box[3]=Math.max(z.box[3],K[at+1])}let st=[],nt=[];for(let[I,U]of X)(I[0]==="l"?nt:st).push(U);nt.sort((I,U)=>I.box[0]-U.box[0]);let ft=new Uint8Array(nt.length);for(let I=0;I<nt.length;I++){if(ft[I])continue;let U=nt[I];ft[I]=1;let z=!0;for(;z;){z=!1;for(let K=I+1;K<nt.length;K++){if(ft[K])continue;let at=nt[K];if(at.type===U.type){if(at.box[0]>U.box[2]+.05)break;at.box[0]<=U.box[2]+.05&&at.box[2]>=U.box[0]-.05&&at.box[1]<=U.box[3]+.05&&at.box[3]>=U.box[1]-.05&&(ft[K]=1,U.prims.push(...at.prims),U.box=[Math.min(U.box[0],at.box[0]),Math.min(U.box[1],at.box[1]),Math.max(U.box[2],at.box[2]),Math.max(U.box[3],at.box[3])],z=!0)}}}st.push(U)}let it=new Int32Array(C),ct=[],G=[[1,0,1],[0,1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2]],dt=e.maxOpening||3.2;for(let I of st){let U=I.box[2]-I.box[0],z=I.box[3]-I.box[1];if(Math.max(U,z)<.25||Math.max(U,z)>12)continue;let K=I.prims.filter(gt=>gt.arc&&gt.arc.r>.25&&gt.arc.r<2).map(gt=>gt.arc.r),at=Math.max(U,z);I.type==="door"&&K.length&&(K.sort((gt,bt)=>bt-gt),at=K.length>=2&&K[1]>.25?K[0]+K[1]:K[0]);let At=Math.min(dt,at+.12),ut=.3,Ct=Math.max(0,Math.floor((I.box[0]-ut-R.ox)/T)),ue=Math.min(b-1,Math.ceil((I.box[2]+ut-R.ox)/T)),Qt=Math.max(0,Math.floor((I.box[1]-ut-R.oy)/T)),Ht=Math.min(S-1,Math.ceil((I.box[3]+ut-R.oy)/T)),Xt=ct.length+1,fe=0,Ee=1e9,ae=1e9,le=-1,mt=-1,pe=At/T,Zt=ue-Ct+1,Me=Ht-Qt+1,Ce=new Uint8Array(Zt*Me),Ve=(tt+.1)/T;for(let[gt,bt,ce]of G){if(gt&&bt){let Rt=!1;for(let It=Qt;It<=Ht&&!Rt;It++)for(let Wt=Ct;Wt<=ue;Wt++)if(it[It*b+Wt]===-Xt){Rt=!0;break}if(Rt)continue}let kt=Math.ceil(pe/ce);Ce.fill(0);for(let Rt=Qt;Rt<=Ht;Rt++)for(let It=Ct;It<=ue;It++){let Wt=Rt*b+It;if(N[Wt]||it[Wt])continue;let jt=0,te=0,ee=!1,ne=!1;for(let Nt=1;Nt<=kt;Nt++){let Oe=It+gt*Nt,Fe=Rt+bt*Nt;if(Oe<0||Fe<0||Oe>=b||Fe>=S)break;if(N[Fe*b+Oe]){ee=!0,jt=Nt;break}}if(ee){for(let Nt=1;Nt<=kt-jt+1;Nt++){let Oe=It-gt*Nt,Fe=Rt-bt*Nt;if(Oe<0||Fe<0||Oe>=b||Fe>=S)break;if(N[Fe*b+Oe]){ne=!0,te=Nt;break}}!ne||(jt+te-1)*ce>pe||(Ce[(Rt-Qt)*Zt+(It-Ct)]=1)}}let Se=-bt,rt=gt;for(let Rt=Qt;Rt<=Ht;Rt++)for(let It=Ct;It<=ue;It++){if(!Ce[(Rt-Qt)*Zt+(It-Ct)])continue;let Wt=1;for(let jt of[1,-1]){let te=It+Se*jt,ee=Rt+rt*jt;for(;te>=Ct&&ee>=Qt&&te<=ue&&ee<=Ht&&Ce[(ee-Qt)*Zt+(te-Ct)]&&(Wt++,te+=Se*jt,ee+=rt*jt,!(Wt>Ve*2)););}Wt*ce<=Ve&&(it[Rt*b+It]=-Xt)}}for(let gt=Qt;gt<=Ht;gt++)for(let bt=Ct;bt<=ue;bt++){let ce=gt*b+bt;it[ce]===-Xt&&(it[ce]=Xt,fe++,bt<Ee&&(Ee=bt),bt>le&&(le=bt),gt<ae&&(ae=gt),gt>mt&&(mt=gt))}let _e=qc(I.name),Ue=null;_e&&(Ue=_e.h*.01);let Ae=[];if(I.type==="door")for(let gt of I.prims){if(!gt.arc||gt.arc.r<.3||gt.arc.r>1.8)continue;let bt=gt.pts,ce=bt.length/2,kt=[[bt[0],bt[1]],[bt[2*ce-2],bt[2*ce-1]]],Se=([Wt,jt])=>{let te=0;for(let ee=.2;ee<=.8;ee+=.2){let ne=Math.floor((gt.arc.cx+(Wt-gt.arc.cx)*ee-R.ox)/T),Nt=Math.floor((gt.arc.cy+(jt-gt.arc.cy)*ee-R.oy)/T);ne>=0&&Nt>=0&&ne<b&&Nt<S&&it[Nt*b+ne]===Xt&&te++}return te},rt=Se(kt[0]),Rt=Se(kt[1]),It=rt>Rt?kt[1]:Rt>rt?kt[0]:null;It&&Ae.push([gt.arc.cx,gt.arc.cy,It[0],It[1]])}ct.push({type:I.type,n:fe,name:I.name,h:Ue,w:fe?Math.max(le-Ee+1,mt-ae+1)*T:0,leaves:Ae,cx:(I.box[0]+I.box[2])/2,cy:(I.box[1]+I.box[3])/2})}n(`\u05E4\u05EA\u05D7\u05D9\u05DD: ${ct.filter(I=>I.type==="door"&&I.n).length} \u05D3\u05DC\u05EA\u05D5\u05EA, ${ct.filter(I=>I.type==="window"&&I.n).length} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA`);let _t=new Uint8Array(C),ht=new Uint8Array(C);for(let I=0;I<C;I++)N[I]||it[I]>0||$[I]?_t[I]=1:ht[I]=1;let q=Or(b,S,ht),xt=.6/(T*T),pt=0,qt=0,Ft=[];for(let I of q.comps)I&&(I.border?qt+=I.n:pt+=I.n);let Gt=q.lab,et=new Int32Array(q.comps.length).fill(-1);for(let I of q.comps)!I||I.border||I.n<xt||(et[I.id]=Ft.length,Ft.push({id:Ft.length,comp:I.id,n:I.n,area:I.n*T*T,cx:R.ox+(I.sx/I.n+.5)*T,cy:R.oy+(I.sy/I.n+.5)*T,texts:[],name:"",ceil:null,box:[I.i0,I.j0,I.i1,I.j1]}));for(let I of u){let U=Math.floor((I.x-R.ox)/T),z=Math.floor((I.y-R.oy)/T);if(U<0||z<0||U>=b||z>=S)continue;let K=et[Gt[z*b+U]];K>=0&&Ft[K].texts.push(I)}for(let I of Ft){let U=I.texts.filter(z=>z.s.trim().length>=2&&/[a-zA-Z֐-׿]/.test(z.s)&&!/^\s*[\d.,]+\s*(m2|מ"ר|מ״ר|sqm)?\s*$/i.test(z.s)&&!/^(a|s|f)\s?=/i.test(z.s));if(U.sort((z,K)=>uo.test(K.s)-uo.test(z.s)||/[\u0590-\u05FF]/.test(K.s)-/[\u0590-\u05FF]/.test(z.s)||K.h-z.h),I.name=U.length?U[0].s.slice(0,40):"",I.texts.length){let z=U[0]||I.texts[0];I.lx=z.x,I.ly=z.y}I.kind=zc.test(I.name)?"mamad":Wc.test(I.name)?"wet":Yc.test(I.name)?"balc":Vc.test(I.name)?"park":"dry"}let Kt=new Uint8Array(C),Dt=!1;{let I=Ni(_t,b,S),U=(e.closeR??2)/T,z=Or(b,S,po(C,ut=>I[ut]>U)),K=new Uint8Array(C);for(let ut=0;ut<C;ut++){let Ct=z.lab[ut];Ct&&z.comps[Ct].border&&(K[ut]=1)}let at=Ni(K,b,S);for(let ut=0;ut<C;ut++)Kt[ut]=at[ut]>U+.5||Gt[ut]&&!q.comps[Gt[ut]].border?1:0;let At=0;for(let ut=0;ut<C;ut++)At+=Kt[ut];At<50&&(Dt=!0,Kt.fill(1))}let Mt={};{let I=new Uint8Array(C);for(let z=0;z<C;z++)I[z]=N[z]?0:1;let U=Ni(I,b,S);for(let z=1;z<S-1;z++)for(let K=1;K<b-1;K++){let at=z*b+K,At=U[at];if(At&&(At>=U[at-1]&&At>=U[at+1]&&At>U[at-1]-.01&&(U[at-1]<At||U[at+1]<At)||At>=U[at-b]&&At>=U[at+b]&&(U[at-b]<At||U[at+b]<At))){let ut=Math.round((2*At-1)*T*100/5)*5;ut>0&&ut<=100&&(Mt[ut]=(Mt[ut]||0)+1)}}for(let z of Ft){if(z.kind!=="mamad")continue;let K=z.comp,at=[],At=0,[ut,Ct,ue,Qt]=z.box;for(let Ht=Math.max(1,Ct-1);Ht<=Math.min(S-2,Qt+1);Ht++)for(let Xt=Math.max(1,ut-1);Xt<=Math.min(b-2,ue+1);Xt++){let fe=Ht*b+Xt;if(Gt[fe]===K)for(let[Ee,ae]of[[1,0],[-1,0],[0,1],[0,-1]]){let le=fe+Ee+ae*b;if(!N[le])continue;let mt=0,pe=Xt+Ee,Zt=Ht+ae;for(;pe>=0&&Zt>=0&&pe<b&&Zt<S&&N[Zt*b+pe]&&mt<200;)mt++,pe+=Ee,Zt+=ae;at.push(mt*T),At++}}at.sort((Ht,Xt)=>Ht-Xt),z.wallMin=at.length?at[Math.floor(at.length*.1)]:null}}return{G:{W:b,H:S,r:T,ox:R.ox,oy:R.oy},wall:N,wmat:F,MATS:Y,rail:$,open:it,ops:ct,rooms:Ft,roomLab:Gt,roomOf:et,floor:Kt,fallback:Dt,thick:Mt,hatchSkipped:W,texts:u,prims:d,box:m}}var mo=0,go=1,yo=2,vo=3,xo=4,Eo=5,Mo=6,Ao=7;var Zo=300;var So=1e3,Ui=1001,To=1002;var Zc=1006;var Jc=1008;var Qc=1009;var jc=1015;var td=1023;var Zi=2300,es=2301,Fr=2302,bo=2400,wo=2401,Co=2402;var Jo="",We="srgb",Qo="srgb-linear",jo="linear",ns="srgb";var Io=35044;var Oi=2e3,Po=2001,si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,l=r.length;s<l;s++)r[s].call(this,t);t.target=null}}},de=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ed=Math.PI/180,Xf=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(de[i&255]+de[i>>8&255]+de[i>>16&255]+de[i>>24&255]+"-"+de[t&255]+de[t>>8&255]+"-"+de[t>>16&15|64]+de[t>>24&255]+"-"+de[e&63|128]+de[e>>8&255]+"-"+de[e>>16&255]+de[e>>24&255]+de[n&255]+de[n>>8&255]+de[n>>16&255]+de[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function nd(i,t){return(i%t+t)%t}function Br(i,t,e){return(1-e)*i+e*t}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,l=this.y-t.y;return this.x=s*n-l*r+t.x,this.y=s*r+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(t,e,n,r,s,l,c,d,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,l,c,d,u)}set(t,e,n,r,s,l,c,d,u){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=e,f[4]=s,f[5]=d,f[6]=n,f[7]=l,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,l=n[0],c=n[3],d=n[6],u=n[1],f=n[4],_=n[7],m=n[2],g=n[5],x=n[8],E=r[0],M=r[3],T=r[6],b=r[1],S=r[4],C=r[7],R=r[2],N=r[5],F=r[8];return s[0]=l*E+c*b+d*R,s[3]=l*M+c*S+d*N,s[6]=l*T+c*C+d*F,s[1]=u*E+f*b+_*R,s[4]=u*M+f*S+_*N,s[7]=u*T+f*C+_*F,s[2]=m*E+g*b+x*R,s[5]=m*M+g*S+x*N,s[8]=m*T+g*C+x*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],l=t[4],c=t[5],d=t[6],u=t[7],f=t[8];return e*l*f-e*c*u-n*s*f+n*c*d+r*s*u-r*l*d}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],l=t[4],c=t[5],d=t[6],u=t[7],f=t[8],_=f*l-c*u,m=c*d-f*s,g=u*s-l*d,x=e*_+n*m+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return t[0]=_*E,t[1]=(r*u-f*n)*E,t[2]=(c*n-r*l)*E,t[3]=m*E,t[4]=(f*e-r*d)*E,t[5]=(r*s-c*e)*E,t[6]=g*E,t[7]=(n*d-u*e)*E,t[8]=(l*e-n*s)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,l,c){let d=Math.cos(s),u=Math.sin(s);return this.set(n*d,n*u,-n*(d*l+u*c)+l+t,-r*u,r*d,-r*(-u*l+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Gr.makeScale(t,e)),this}rotate(t){return this.premultiply(Gr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gr=new vt;function id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var De={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ns&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ns&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jo?jo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lo=[.64,.33,.3,.6,.15,.06],Do=[.2126,.7152,.0722],No=[.3127,.329],Uo=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oo=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[Qo]:{primaries:Lo,whitePoint:No,transfer:jo,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:Do,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Lo,whitePoint:No,transfer:ns,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:Do,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var bn,is=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bn===void 0&&(bn=Ro("canvas")),bn.width=t.width,bn.height=t.height;let n=bn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let l=0;l<s.length;l++)s[l]=tn(s[l]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,rs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?s.push(kr(r[l].image)):s.push(kr(r[l]))}else s=kr(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function kr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?is.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sd=0,oi=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,r=Ui,s=Zc,l=Jc,c=td,d=Qc,u=i.DEFAULT_ANISOTROPY,f=Jo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=nr(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=l,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=d,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Zo;oi.DEFAULT_ANISOTROPY=1;var ai=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*r+l[12]*s,this.y=l[1]*e+l[5]*n+l[9]*r+l[13]*s,this.z=l[2]*e+l[6]*n+l[10]*r+l[14]*s,this.w=l[3]*e+l[7]*n+l[11]*r+l[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,d=t.elements,u=d[0],f=d[4],_=d[8],m=d[1],g=d[5],x=d[9],E=d[2],M=d[6],T=d[10];if(Math.abs(f-m)<.01&&Math.abs(_-E)<.01&&Math.abs(x-M)<.01){if(Math.abs(f+m)<.1&&Math.abs(_+E)<.1&&Math.abs(x+M)<.1&&Math.abs(u+g+T-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(u+1)/2,C=(g+1)/2,R=(T+1)/2,N=(f+m)/4,F=(_+E)/4,L=(x+M)/4;return S>C&&S>R?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=N/n,s=F/n):C>R?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=N/r,s=L/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=F/s,r=L/s),this.set(n,r,s,e),this}let b=Math.sqrt((M-x)*(M-x)+(_-E)*(_-E)+(m-f)*(m-f));return Math.abs(b)<.001&&(b=1),this.x=(M-x)/b,this.y=(_-E)/b,this.z=(m-f)/b,this.w=Math.acos((u+g+T-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var hn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,l,c){let d=n[r+0],u=n[r+1],f=n[r+2],_=n[r+3],m=s[l+0],g=s[l+1],x=s[l+2],E=s[l+3];if(c===0){t[e+0]=d,t[e+1]=u,t[e+2]=f,t[e+3]=_;return}if(c===1){t[e+0]=m,t[e+1]=g,t[e+2]=x,t[e+3]=E;return}if(_!==E||d!==m||u!==g||f!==x){let M=1-c,T=d*m+u*g+f*x+_*E,b=T>=0?1:-1,S=1-T*T;if(S>Number.EPSILON){let R=Math.sqrt(S),N=Math.atan2(R,T*b);M=Math.sin(M*N)/R,c=Math.sin(c*N)/R}let C=c*b;if(d=d*M+m*C,u=u*M+g*C,f=f*M+x*C,_=_*M+E*C,M===1-c){let R=1/Math.sqrt(d*d+u*u+f*f+_*_);d*=R,u*=R,f*=R,_*=R}}t[e]=d,t[e+1]=u,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,r,s,l){let c=n[r],d=n[r+1],u=n[r+2],f=n[r+3],_=s[l],m=s[l+1],g=s[l+2],x=s[l+3];return t[e]=c*x+f*_+d*g-u*m,t[e+1]=d*x+f*m+u*_-c*g,t[e+2]=u*x+f*g+c*m-d*_,t[e+3]=f*x-c*_-d*m-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,l=t._order,c=Math.cos,d=Math.sin,u=c(n/2),f=c(r/2),_=c(s/2),m=d(n/2),g=d(r/2),x=d(s/2);switch(l){case"XYZ":this._x=m*f*_+u*g*x,this._y=u*g*_-m*f*x,this._z=u*f*x+m*g*_,this._w=u*f*_-m*g*x;break;case"YXZ":this._x=m*f*_+u*g*x,this._y=u*g*_-m*f*x,this._z=u*f*x-m*g*_,this._w=u*f*_+m*g*x;break;case"ZXY":this._x=m*f*_-u*g*x,this._y=u*g*_+m*f*x,this._z=u*f*x+m*g*_,this._w=u*f*_-m*g*x;break;case"ZYX":this._x=m*f*_-u*g*x,this._y=u*g*_+m*f*x,this._z=u*f*x-m*g*_,this._w=u*f*_+m*g*x;break;case"YZX":this._x=m*f*_+u*g*x,this._y=u*g*_+m*f*x,this._z=u*f*x-m*g*_,this._w=u*f*_-m*g*x;break;case"XZY":this._x=m*f*_-u*g*x,this._y=u*g*_-m*f*x,this._z=u*f*x+m*g*_,this._w=u*f*_+m*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],l=e[1],c=e[5],d=e[9],u=e[2],f=e[6],_=e[10],m=n+c+_;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(f-d)*g,this._y=(s-u)*g,this._z=(l-r)*g}else if(n>c&&n>_){let g=2*Math.sqrt(1+n-c-_);this._w=(f-d)/g,this._x=.25*g,this._y=(r+l)/g,this._z=(s+u)/g}else if(c>_){let g=2*Math.sqrt(1+c-n-_);this._w=(s-u)/g,this._x=(r+l)/g,this._y=.25*g,this._z=(d+f)/g}else{let g=2*Math.sqrt(1+_-n-c);this._w=(l-r)/g,this._x=(s+u)/g,this._y=(d+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,l=t._w,c=e._x,d=e._y,u=e._z,f=e._w;return this._x=n*f+l*c+r*u-s*d,this._y=r*f+l*d+s*c-n*u,this._z=s*f+l*u+n*d-r*c,this._w=l*f-n*c-r*d-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,l=this._w,c=l*t._w+n*t._x+r*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=l,this._x=n,this._y=r,this._z=s,this;let d=1-c*c;if(d<=Number.EPSILON){let g=1-e;return this._w=g*l+e*this._w,this._x=g*n+e*this._x,this._y=g*r+e*this._y,this._z=g*s+e*this._z,this.normalize(),this}let u=Math.sqrt(d),f=Math.atan2(u,c),_=Math.sin((1-e)*f)/u,m=Math.sin(e*f)/u;return this._w=l*_+this._w*m,this._x=n*_+this._x*m,this._y=r*_+this._y*m,this._z=s*_+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,l=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*l,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*l,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,l=t.y,c=t.z,d=t.w,u=2*(l*r-c*n),f=2*(c*e-s*r),_=2*(s*n-l*e);return this.x=e+d*u+l*_-c*f,this.y=n+d*f+c*u-s*_,this.z=r+d*_+s*f-l*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,l=e.x,c=e.y,d=e.z;return this.x=r*d-s*c,this.y=s*l-n*d,this.z=n*c-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wr.copy(this).projectOnVector(t),this.sub(Wr)}reflect(t){return this.sub(Wr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wr=new k,Fo=new hn,vn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let l=0,c=s.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,Be):Be.fromBufferAttribute(s,l),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fi.copy(n.boundingBox)),Fi.applyMatrix4(t.matrixWorld),this.union(Fi)}let r=t.children;for(let s=0,l=r.length;s<l;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ei),Bi.subVectors(this.max,ei),wn.subVectors(t.a,ei),Cn.subVectors(t.b,ei),In.subVectors(t.c,ei),an.subVectors(Cn,wn),ln.subVectors(In,Cn),mn.subVectors(wn,In);let e=[0,-an.z,an.y,0,-ln.z,ln.y,0,-mn.z,mn.y,an.z,0,-an.x,ln.z,0,-ln.x,mn.z,0,-mn.x,-an.y,an.x,0,-ln.y,ln.x,0,-mn.y,mn.x,0];return!zr(e,wn,Cn,In,Bi)||(e=[1,0,0,0,1,0,0,0,1],!zr(e,wn,Cn,In,Bi))?!1:(Gi.crossVectors(an,ln),e=[Gi.x,Gi.y,Gi.z],zr(e,wn,Cn,In,Bi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ze),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ze=[new k,new k,new k,new k,new k,new k,new k,new k],Be=new k,Fi=new vn,wn=new k,Cn=new k,In=new k,an=new k,ln=new k,mn=new k,ei=new k,Bi=new k,Gi=new k,gn=new k;function zr(i,t,e,n,r){for(let s=0,l=i.length-3;s<=l;s+=3){gn.fromArray(i,s);let c=r.x*Math.abs(gn.x)+r.y*Math.abs(gn.y)+r.z*Math.abs(gn.z),d=t.dot(gn),u=e.dot(gn),f=n.dot(gn);if(Math.max(-Math.max(d,u,f),Math.min(d,u,f))>c)return!1}return!0}var od=new vn,ni=new k,Yr=new k,ss=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let r=0;for(let s=0,l=t.length;s<l;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ni.subVectors(t,this.center);let e=ni.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ni,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ni.copy(t.center).add(Yr)),this.expandByPoint(ni.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var en=class i{constructor(t,e,n,r,s,l,c,d,u,f,_,m,g,x,E,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,l,c,d,u,f,_,m,g,x,E,M)}set(t,e,n,r,s,l,c,d,u,f,_,m,g,x,E,M){let T=this.elements;return T[0]=t,T[4]=e,T[8]=n,T[12]=r,T[1]=s,T[5]=l,T[9]=c,T[13]=d,T[2]=u,T[6]=f,T[10]=_,T[14]=m,T[3]=g,T[7]=x,T[11]=E,T[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Pn.setFromMatrixColumn(t,0).length(),s=1/Pn.setFromMatrixColumn(t,1).length(),l=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),u=Math.sin(r),f=Math.cos(s),_=Math.sin(s);if(t.order==="XYZ"){let m=l*f,g=l*_,x=c*f,E=c*_;e[0]=d*f,e[4]=-d*_,e[8]=u,e[1]=g+x*u,e[5]=m-E*u,e[9]=-c*d,e[2]=E-m*u,e[6]=x+g*u,e[10]=l*d}else if(t.order==="YXZ"){let m=d*f,g=d*_,x=u*f,E=u*_;e[0]=m+E*c,e[4]=x*c-g,e[8]=l*u,e[1]=l*_,e[5]=l*f,e[9]=-c,e[2]=g*c-x,e[6]=E+m*c,e[10]=l*d}else if(t.order==="ZXY"){let m=d*f,g=d*_,x=u*f,E=u*_;e[0]=m-E*c,e[4]=-l*_,e[8]=x+g*c,e[1]=g+x*c,e[5]=l*f,e[9]=E-m*c,e[2]=-l*u,e[6]=c,e[10]=l*d}else if(t.order==="ZYX"){let m=l*f,g=l*_,x=c*f,E=c*_;e[0]=d*f,e[4]=x*u-g,e[8]=m*u+E,e[1]=d*_,e[5]=E*u+m,e[9]=g*u-x,e[2]=-u,e[6]=c*d,e[10]=l*d}else if(t.order==="YZX"){let m=l*d,g=l*u,x=c*d,E=c*u;e[0]=d*f,e[4]=E-m*_,e[8]=x*_+g,e[1]=_,e[5]=l*f,e[9]=-c*f,e[2]=-u*f,e[6]=g*_+x,e[10]=m-E*_}else if(t.order==="XZY"){let m=l*d,g=l*u,x=c*d,E=c*u;e[0]=d*f,e[4]=-_,e[8]=u*f,e[1]=m*_+E,e[5]=l*f,e[9]=g*_-x,e[2]=x*_-g,e[6]=c*f,e[10]=E*_+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,ld)}lookAt(t,e,n){let r=this.elements;return Te.subVectors(t,e),Te.lengthSq()===0&&(Te.z=1),Te.normalize(),cn.crossVectors(n,Te),cn.lengthSq()===0&&(Math.abs(n.z)===1?Te.x+=1e-4:Te.z+=1e-4,Te.normalize(),cn.crossVectors(n,Te)),cn.normalize(),ki.crossVectors(Te,cn),r[0]=cn.x,r[4]=ki.x,r[8]=Te.x,r[1]=cn.y,r[5]=ki.y,r[9]=Te.y,r[2]=cn.z,r[6]=ki.z,r[10]=Te.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,l=n[0],c=n[4],d=n[8],u=n[12],f=n[1],_=n[5],m=n[9],g=n[13],x=n[2],E=n[6],M=n[10],T=n[14],b=n[3],S=n[7],C=n[11],R=n[15],N=r[0],F=r[4],L=r[8],Y=r[12],tt=r[1],W=r[5],$=r[9],X=r[13],O=r[2],j=r[6],st=r[10],nt=r[14],ft=r[3],it=r[7],ct=r[11],G=r[15];return s[0]=l*N+c*tt+d*O+u*ft,s[4]=l*F+c*W+d*j+u*it,s[8]=l*L+c*$+d*st+u*ct,s[12]=l*Y+c*X+d*nt+u*G,s[1]=f*N+_*tt+m*O+g*ft,s[5]=f*F+_*W+m*j+g*it,s[9]=f*L+_*$+m*st+g*ct,s[13]=f*Y+_*X+m*nt+g*G,s[2]=x*N+E*tt+M*O+T*ft,s[6]=x*F+E*W+M*j+T*it,s[10]=x*L+E*$+M*st+T*ct,s[14]=x*Y+E*X+M*nt+T*G,s[3]=b*N+S*tt+C*O+R*ft,s[7]=b*F+S*W+C*j+R*it,s[11]=b*L+S*$+C*st+R*ct,s[15]=b*Y+S*X+C*nt+R*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],l=t[1],c=t[5],d=t[9],u=t[13],f=t[2],_=t[6],m=t[10],g=t[14],x=t[3],E=t[7],M=t[11],T=t[15];return x*(+s*d*_-r*u*_-s*c*m+n*u*m+r*c*g-n*d*g)+E*(+e*d*g-e*u*m+s*l*m-r*l*g+r*u*f-s*d*f)+M*(+e*u*_-e*c*g-s*l*_+n*l*g+s*c*f-n*u*f)+T*(-r*c*f-e*d*_+e*c*m+r*l*_-n*l*m+n*d*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],l=t[4],c=t[5],d=t[6],u=t[7],f=t[8],_=t[9],m=t[10],g=t[11],x=t[12],E=t[13],M=t[14],T=t[15],b=_*M*u-E*m*u+E*d*g-c*M*g-_*d*T+c*m*T,S=x*m*u-f*M*u-x*d*g+l*M*g+f*d*T-l*m*T,C=f*E*u-x*_*u+x*c*g-l*E*g-f*c*T+l*_*T,R=x*_*d-f*E*d-x*c*m+l*E*m+f*c*M-l*_*M,N=e*b+n*S+r*C+s*R;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=b*F,t[1]=(E*m*s-_*M*s-E*r*g+n*M*g+_*r*T-n*m*T)*F,t[2]=(c*M*s-E*d*s+E*r*u-n*M*u-c*r*T+n*d*T)*F,t[3]=(_*d*s-c*m*s-_*r*u+n*m*u+c*r*g-n*d*g)*F,t[4]=S*F,t[5]=(f*M*s-x*m*s+x*r*g-e*M*g-f*r*T+e*m*T)*F,t[6]=(x*d*s-l*M*s-x*r*u+e*M*u+l*r*T-e*d*T)*F,t[7]=(l*m*s-f*d*s+f*r*u-e*m*u-l*r*g+e*d*g)*F,t[8]=C*F,t[9]=(x*_*s-f*E*s-x*n*g+e*E*g+f*n*T-e*_*T)*F,t[10]=(l*E*s-x*c*s+x*n*u-e*E*u-l*n*T+e*c*T)*F,t[11]=(f*c*s-l*_*s-f*n*u+e*_*u+l*n*g-e*c*g)*F,t[12]=R*F,t[13]=(f*E*r-x*_*r+x*n*m-e*E*m-f*n*M+e*_*M)*F,t[14]=(x*c*r-l*E*r-x*n*d+e*E*d+l*n*M-e*c*M)*F,t[15]=(l*_*r-f*c*r+f*n*d-e*_*d-l*n*m+e*c*m)*F,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,l=t.x,c=t.y,d=t.z,u=s*l,f=s*c;return this.set(u*l+n,u*c-r*d,u*d+r*c,0,u*c+r*d,f*c+n,f*d-r*l,0,u*d-r*c,f*d+r*l,s*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,l){return this.set(1,n,s,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,l=e._y,c=e._z,d=e._w,u=s+s,f=l+l,_=c+c,m=s*u,g=s*f,x=s*_,E=l*f,M=l*_,T=c*_,b=d*u,S=d*f,C=d*_,R=n.x,N=n.y,F=n.z;return r[0]=(1-(E+T))*R,r[1]=(g+C)*R,r[2]=(x-S)*R,r[3]=0,r[4]=(g-C)*N,r[5]=(1-(m+T))*N,r[6]=(M+b)*N,r[7]=0,r[8]=(x+S)*F,r[9]=(M-b)*F,r[10]=(1-(m+E))*F,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Pn.set(r[0],r[1],r[2]).length(),l=Pn.set(r[4],r[5],r[6]).length(),c=Pn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ge.copy(this);let u=1/s,f=1/l,_=1/c;return Ge.elements[0]*=u,Ge.elements[1]*=u,Ge.elements[2]*=u,Ge.elements[4]*=f,Ge.elements[5]*=f,Ge.elements[6]*=f,Ge.elements[8]*=_,Ge.elements[9]*=_,Ge.elements[10]*=_,e.setFromRotationMatrix(Ge),n.x=s,n.y=l,n.z=c,this}makePerspective(t,e,n,r,s,l,c=Oi){let d=this.elements,u=2*s/(e-t),f=2*s/(n-r),_=(e+t)/(e-t),m=(n+r)/(n-r),g,x;if(c===Oi)g=-(l+s)/(l-s),x=-2*l*s/(l-s);else if(c===Po)g=-l/(l-s),x=-l*s/(l-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=f,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=x,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,s,l,c=Oi){let d=this.elements,u=1/(e-t),f=1/(n-r),_=1/(l-s),m=(e+t)*u,g=(n+r)*f,x,E;if(c===Oi)x=(l+s)*_,E=-2*_;else if(c===Po)x=s*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*u,d[4]=0,d[8]=0,d[12]=-m,d[1]=0,d[5]=2*f,d[9]=0,d[13]=-g,d[2]=0,d[6]=0,d[10]=E,d[14]=-x,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pn=new k,Ge=new en,ad=new k(0,0,0),ld=new k(1,1,1),cn=new k,ki=new k,Te=new k,Bo=new en,Go=new hn,Ji=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],l=r[4],c=r[8],d=r[1],u=r[5],f=r[9],_=r[2],m=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-l,s)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(d,u)):(this._y=Math.atan2(-_,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-l,u)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-xe(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-l,u));break;case"YZX":this._z=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-_,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Go.setFromEuler(this),this.setFromQuaternion(Go,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cd=0,ko=new k,Rn=new hn,Je=new en,Wi=new k,ii=new k,dd=new k,hd=new hn,Wo=new k(1,0,0),zo=new k(0,1,0),Yo=new k(0,0,1),Vo={type:"added"},ud={type:"removed"},Ln={type:"childadded",child:null},Vr={type:"childremoved",child:null},Gn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Ji,n=new hn,r=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new en},normalMatrix:{value:new vt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(Wo,t)}rotateY(t){return this.rotateOnAxis(zo,t)}rotateZ(t){return this.rotateOnAxis(Yo,t)}translateOnAxis(t,e){return ko.copy(t).applyQuaternion(this.quaternion),this.position.add(ko.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wo,t)}translateY(t){return this.translateOnAxis(zo,t)}translateZ(t){return this.translateOnAxis(Yo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wi.copy(t):Wi.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(ii,Wi,this.up):Je.lookAt(Wi,ii,this.up),this.quaternion.setFromRotationMatrix(Je),r&&(Je.extractRotation(r.matrixWorld),Rn.setFromRotationMatrix(Je),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vo),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vo),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let u=0,f=d.length;u<f;u++){let _=d[u];s(t.shapes,_)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,u=this.material.length;d<u;d++)c.push(s(t.materials,this.material[d]));r.material=c}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];r.animations.push(s(t.animations,d))}}if(e){let c=l(t.geometries),d=l(t.materials),u=l(t.textures),f=l(t.images),_=l(t.shapes),m=l(t.skeletons),g=l(t.animations),x=l(t.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function l(c){let d=[];for(let u in c){let f=c[u];delete f.metadata,d.push(f)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Gn.DEFAULT_UP=new k(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=new k,Qe=new k,Hr=new k,je=new k,Dn=new k,Nn=new k,Ho=new k,Xr=new k,$r=new k,qr=new k,Kr=new ai,Zr=new ai,Jr=new ai,as=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ke.subVectors(t,e),r.cross(ke);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ke.subVectors(r,e),Qe.subVectors(n,e),Hr.subVectors(t,e);let l=ke.dot(ke),c=ke.dot(Qe),d=ke.dot(Hr),u=Qe.dot(Qe),f=Qe.dot(Hr),_=l*u-c*c;if(_===0)return s.set(0,0,0),null;let m=1/_,g=(u*d-c*f)*m,x=(l*f-c*d)*m;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getInterpolation(t,e,n,r,s,l,c,d){return this.getBarycoord(t,e,n,r,je)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,je.x),d.addScaledVector(l,je.y),d.addScaledVector(c,je.z),d)}static getInterpolatedAttribute(t,e,n,r,s,l){return Kr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),Kr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,n),Jr.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Kr,s.x),l.addScaledVector(Zr,s.y),l.addScaledVector(Jr,s.z),l}static isFrontFacing(t,e,n,r){return ke.subVectors(n,e),Qe.subVectors(t,e),ke.cross(Qe).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),Qe.subVectors(this.a,this.b),ke.cross(Qe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,l,c;Dn.subVectors(r,n),Nn.subVectors(s,n),Xr.subVectors(t,n);let d=Dn.dot(Xr),u=Nn.dot(Xr);if(d<=0&&u<=0)return e.copy(n);$r.subVectors(t,r);let f=Dn.dot($r),_=Nn.dot($r);if(f>=0&&_<=f)return e.copy(r);let m=d*_-f*u;if(m<=0&&d>=0&&f<=0)return l=d/(d-f),e.copy(n).addScaledVector(Dn,l);qr.subVectors(t,s);let g=Dn.dot(qr),x=Nn.dot(qr);if(x>=0&&g<=x)return e.copy(s);let E=g*u-d*x;if(E<=0&&u>=0&&x<=0)return c=u/(u-x),e.copy(n).addScaledVector(Nn,c);let M=f*x-g*_;if(M<=0&&_-f>=0&&g-x>=0)return Ho.subVectors(s,r),c=(_-f)/(_-f+(g-x)),e.copy(r).addScaledVector(Ho,c);let T=1/(M+E+m);return l=E*T,c=m*T,e.copy(n).addScaledVector(Dn,l).addScaledVector(Nn,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ta={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function Qr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=De.workingColorSpace){if(t=nd(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,l=2*n-s;this.r=Qr(l,s,t+1/3),this.g=Qr(l,s,t),this.b=Qr(l,s,t-1/3)}return De.toWorkingColorSpace(this,r),this}setStyle(t,e=We){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=ta[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return De.fromWorkingColorSpace(he.copy(this),t),Math.round(xe(he.r*255,0,255))*65536+Math.round(xe(he.g*255,0,255))*256+Math.round(xe(he.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(he.copy(this),e);let n=he.r,r=he.g,s=he.b,l=Math.max(n,r,s),c=Math.min(n,r,s),d,u,f=(c+l)/2;if(c===l)d=0,u=0;else{let _=l-c;switch(u=f<=.5?_/(l+c):_/(2-l-c),l){case n:d=(r-s)/_+(r<s?6:0);break;case r:d=(s-n)/_+2;break;case s:d=(n-r)/_+4;break}d/=6}return t.h=d,t.s=u,t.l=f,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(he.copy(this),e),t.r=he.r,t.g=he.g,t.b=he.b,t}getStyle(t=We){De.fromWorkingColorSpace(he.copy(this),t);let e=he.r,n=he.g,r=he.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(zi);let n=Br(dn.h,zi.h,e),r=Br(dn.s,zi.s,e),s=Br(dn.l,zi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},he=new se;se.NAMES=ta;var Vt=new k,Yi=new oe,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=jc,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yi.fromBufferAttribute(this,e),Yi.applyMatrix3(t),this.setXY(e,Yi.x,Yi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyMatrix3(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyMatrix4(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.applyNormalMatrix(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vt.fromBufferAttribute(this,e),Vt.transformDirection(t),this.setXYZ(e,Vt.x,Vt.y,Vt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),r=ye(r,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Io&&(t.usage=this.usage),t}};var ls=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cs=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},fd=0,Le=new en,jr=new Gn,Un=new k,be=new vn,ri=new vn,Jt=new k,un=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?cs:ls)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return jr.lookAt(t),jr.updateMatrix(),this.applyMatrix4(jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Un).negate(),this.translate(Un.x,Un.y,Un.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let l=t[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ne(n,3))}else{for(let n=0,r=e.count;n<r;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];be.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,be.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,be.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(be.min),this.boundingBox.expandByPoint(be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(be.setFromBufferAttribute(t),e)for(let s=0,l=e.length;s<l;s++){let c=e[s];ri.setFromBufferAttribute(c),this.morphTargetsRelative?(Jt.addVectors(be.min,ri.min),be.expandByPoint(Jt),Jt.addVectors(be.max,ri.max),be.expandByPoint(Jt)):(be.expandByPoint(ri.min),be.expandByPoint(ri.max))}be.getCenter(n);let r=0;for(let s=0,l=t.count;s<l;s++)Jt.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Jt));if(e)for(let s=0,l=e.length;s<l;s++){let c=e[s],d=this.morphTargetsRelative;for(let u=0,f=c.count;u<f;u++)Jt.fromBufferAttribute(c,u),d&&(Un.fromBufferAttribute(t,u),Jt.add(Un)),r=Math.max(r,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let l=this.getAttribute("tangent"),c=[],d=[];for(let L=0;L<n.count;L++)c[L]=new k,d[L]=new k;let u=new k,f=new k,_=new k,m=new oe,g=new oe,x=new oe,E=new k,M=new k;function T(L,Y,tt){u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,Y),_.fromBufferAttribute(n,tt),m.fromBufferAttribute(s,L),g.fromBufferAttribute(s,Y),x.fromBufferAttribute(s,tt),f.sub(u),_.sub(u),g.sub(m),x.sub(m);let W=1/(g.x*x.y-x.x*g.y);isFinite(W)&&(E.copy(f).multiplyScalar(x.y).addScaledVector(_,-g.y).multiplyScalar(W),M.copy(_).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(W),c[L].add(E),c[Y].add(E),c[tt].add(E),d[L].add(M),d[Y].add(M),d[tt].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,Y=b.length;L<Y;++L){let tt=b[L],W=tt.start,$=tt.count;for(let X=W,O=W+$;X<O;X+=3)T(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let S=new k,C=new k,R=new k,N=new k;function F(L){R.fromBufferAttribute(r,L),N.copy(R);let Y=c[L];S.copy(Y),S.sub(R.multiplyScalar(R.dot(Y))).normalize(),C.crossVectors(N,Y);let W=C.dot(d[L])<0?-1:1;l.setXYZW(L,S.x,S.y,S.z,W)}for(let L=0,Y=b.length;L<Y;++L){let tt=b[L],W=tt.start,$=tt.count;for(let X=W,O=W+$;X<O;X+=3)F(t.getX(X+0)),F(t.getX(X+1)),F(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let r=new k,s=new k,l=new k,c=new k,d=new k,u=new k,f=new k,_=new k;if(t)for(let m=0,g=t.count;m<g;m+=3){let x=t.getX(m+0),E=t.getX(m+1),M=t.getX(m+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,E),l.fromBufferAttribute(e,M),f.subVectors(l,s),_.subVectors(r,s),f.cross(_),c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),c.add(f),d.add(f),u.add(f),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(E,d.x,d.y,d.z),n.setXYZ(M,u.x,u.y,u.z)}else for(let m=0,g=e.count;m<g;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),f.subVectors(l,s),_.subVectors(r,s),f.cross(_),n.setXYZ(m+0,f.x,f.y,f.z),n.setXYZ(m+1,f.x,f.y,f.z),n.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jt.fromBufferAttribute(t,e),Jt.normalize(),t.setXYZ(e,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function t(c,d){let u=c.array,f=c.itemSize,_=c.normalized,m=new u.constructor(d.length*f),g=0,x=0;for(let E=0,M=d.length;E<M;E++){c.isInterleavedBufferAttribute?g=d[E]*c.data.stride+c.offset:g=d[E]*f;for(let T=0;T<f;T++)m[x++]=u[g++]}return new ze(m,f,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let c in r){let d=r[c],u=t(d,n);e.setAttribute(c,u)}let s=this.morphAttributes;for(let c in s){let d=[],u=s[c];for(let f=0,_=u.length;f<_;f++){let m=u[f],g=t(m,n);d.push(g)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,d=l.length;c<d;c++){let u=l[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let u in d)d[u]!==void 0&&(t[u]=d[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let u=n[d];t.data.attributes[d]=u.toJSON(t.data)}let r={},s=!1;for(let d in this.morphAttributes){let u=this.morphAttributes[d],f=[];for(let _=0,m=u.length;_<m;_++){let g=u[_];f.push(g.toJSON(t.data))}f.length>0&&(r[d]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let u in r){let f=r[u];this.setAttribute(u,f.clone(e))}let s=t.morphAttributes;for(let u in s){let f=[],_=s[u];for(let m=0,g=_.length;m<g;m++)f.push(_[m].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let u=0,f=l.length;u<f;u++){let _=l[u];this.addGroup(_.start,_.count,_.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qi=class i extends un{constructor(t=1,e=1,n=1,r=1,s=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:l};let c=this;r=Math.floor(r),s=Math.floor(s),l=Math.floor(l);let d=[],u=[],f=[],_=[],m=0,g=0;x("z","y","x",-1,-1,n,e,t,l,s,0),x("z","y","x",1,-1,n,e,-t,l,s,1),x("x","z","y",1,1,t,n,e,r,l,2),x("x","z","y",1,-1,t,n,-e,r,l,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(d),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(_,2));function x(E,M,T,b,S,C,R,N,F,L,Y){let tt=C/F,W=R/L,$=C/2,X=R/2,O=N/2,j=F+1,st=L+1,nt=0,ft=0,it=new k;for(let ct=0;ct<st;ct++){let G=ct*W-X;for(let dt=0;dt<j;dt++){let _t=dt*tt-$;it[E]=_t*b,it[M]=G*S,it[T]=O,u.push(it.x,it.y,it.z),it[E]=0,it[M]=0,it[T]=N>0?1:-1,f.push(it.x,it.y,it.z),_.push(dt/F),_.push(1-ct/L),nt+=1}}for(let ct=0;ct<L;ct++)for(let G=0;G<F;G++){let dt=m+G+j*ct,_t=m+G+j*(ct+1),ht=m+(G+1)+j*(ct+1),q=m+(G+1)+j*ct;d.push(dt,_t,q),d.push(_t,ht,q),ft+=6}c.addGroup(g,ft,Y),g+=ft,m+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function pd(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function ve(i){let t={};for(let e=0;e<i.length;e++){let n=pd(i[e]);for(let r in n)t[r]=n[r]}return t}var _d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,md=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Md=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Id=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,th=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ih=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sh=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ah=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,lh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ch=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hh=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ph=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_h=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ah=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Th=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ch=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ih=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ph=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$h=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Jh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ru=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,su=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ou=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,au=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lu=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cu=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,du=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_u=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gu=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Eu=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mu=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Au=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Su=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cu=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Iu=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pu=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ru=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Du=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Uu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ou=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ku=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zu=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$u=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:_d,alphahash_pars_fragment:md,alphamap_fragment:gd,alphamap_pars_fragment:yd,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:Ed,aomap_pars_fragment:Md,batching_pars_vertex:Ad,batching_vertex:Sd,begin_vertex:Td,beginnormal_vertex:bd,bsdfs:wd,iridescence_fragment:Cd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Dd,color_fragment:Nd,color_pars_fragment:Ud,color_pars_vertex:Od,color_vertex:Fd,common:Bd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:kd,displacementmap_pars_vertex:Wd,displacementmap_vertex:zd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Vd,colorspace_fragment:Hd,colorspace_pars_fragment:Xd,envmap_fragment:$d,envmap_common_pars_fragment:qd,envmap_pars_fragment:Kd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:ah,envmap_vertex:Jd,fog_vertex:Qd,fog_pars_vertex:jd,fog_fragment:th,fog_pars_fragment:eh,gradientmap_pars_fragment:nh,lightmap_pars_fragment:ih,lights_lambert_fragment:rh,lights_lambert_pars_fragment:sh,lights_pars_begin:oh,lights_toon_fragment:lh,lights_toon_pars_fragment:ch,lights_phong_fragment:dh,lights_phong_pars_fragment:hh,lights_physical_fragment:uh,lights_physical_pars_fragment:fh,lights_fragment_begin:ph,lights_fragment_maps:_h,lights_fragment_end:mh,logdepthbuf_fragment:gh,logdepthbuf_pars_fragment:yh,logdepthbuf_pars_vertex:vh,logdepthbuf_vertex:xh,map_fragment:Eh,map_pars_fragment:Mh,map_particle_fragment:Ah,map_particle_pars_fragment:Sh,metalnessmap_fragment:Th,metalnessmap_pars_fragment:bh,morphinstance_vertex:wh,morphcolor_vertex:Ch,morphnormal_vertex:Ih,morphtarget_pars_vertex:Ph,morphtarget_vertex:Rh,normal_fragment_begin:Lh,normal_fragment_maps:Dh,normal_pars_fragment:Nh,normal_pars_vertex:Uh,normal_vertex:Oh,normalmap_pars_fragment:Fh,clearcoat_normal_fragment_begin:Bh,clearcoat_normal_fragment_maps:Gh,clearcoat_pars_fragment:kh,iridescence_pars_fragment:Wh,opaque_fragment:zh,packing:Yh,premultiplied_alpha_fragment:Vh,project_vertex:Hh,dithering_fragment:Xh,dithering_pars_fragment:$h,roughnessmap_fragment:qh,roughnessmap_pars_fragment:Kh,shadowmap_pars_fragment:Zh,shadowmap_pars_vertex:Jh,shadowmap_vertex:Qh,shadowmask_pars_fragment:jh,skinbase_vertex:tu,skinning_pars_vertex:eu,skinning_vertex:nu,skinnormal_vertex:iu,specularmap_fragment:ru,specularmap_pars_fragment:su,tonemapping_fragment:ou,tonemapping_pars_fragment:au,transmission_fragment:lu,transmission_pars_fragment:cu,uv_pars_fragment:du,uv_pars_vertex:hu,uv_vertex:uu,worldpos_vertex:fu,background_vert:pu,background_frag:_u,backgroundCube_vert:mu,backgroundCube_frag:gu,cube_vert:yu,cube_frag:vu,depth_vert:xu,depth_frag:Eu,distanceRGBA_vert:Mu,distanceRGBA_frag:Au,equirect_vert:Su,equirect_frag:Tu,linedashed_vert:bu,linedashed_frag:wu,meshbasic_vert:Cu,meshbasic_frag:Iu,meshlambert_vert:Pu,meshlambert_frag:Ru,meshmatcap_vert:Lu,meshmatcap_frag:Du,meshnormal_vert:Nu,meshnormal_frag:Uu,meshphong_vert:Ou,meshphong_frag:Fu,meshphysical_vert:Bu,meshphysical_frag:Gu,meshtoon_vert:ku,meshtoon_frag:Wu,points_vert:zu,points_frag:Yu,shadow_vert:Vu,shadow_frag:Hu,sprite_vert:Xu,sprite_frag:$u},J={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Xo={basic:{uniforms:ve([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ve([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new se(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ve([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ve([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ve([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new se(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ve([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ve([J.points,J.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ve([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ve([J.common,J.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ve([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ve([J.sprite,J.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:ve([J.common,J.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:ve([J.lights,J.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Xo.physical={uniforms:ve([Xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var yn=(1+Math.sqrt(5))/2,On=1/yn,$f=[new k(-yn,On,0),new k(yn,On,0),new k(-On,0,yn),new k(On,0,yn),new k(0,yn,-On),new k(0,yn,On),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];var qf=new Float32Array(16),Kf=new Float32Array(9),Zf=new Float32Array(4);var Jf={[mo]:go,[yo]:Mo,[xo]:Ao,[vo]:Eo,[go]:mo,[Mo]:yo,[Ao]:xo,[Eo]:vo};var Vi=new k,Hi=new k,ts=new k,Xi=new as,ji=class extends un{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(ed*e),l=t.getIndex(),c=t.getAttribute("position"),d=l?l.count:c.count,u=[0,0,0],f=["a","b","c"],_=new Array(3),m={},g=[];for(let x=0;x<d;x+=3){l?(u[0]=l.getX(x),u[1]=l.getX(x+1),u[2]=l.getX(x+2)):(u[0]=x,u[1]=x+1,u[2]=x+2);let{a:E,b:M,c:T}=Xi;if(E.fromBufferAttribute(c,u[0]),M.fromBufferAttribute(c,u[1]),T.fromBufferAttribute(c,u[2]),Xi.getNormal(ts),_[0]=`${Math.round(E.x*r)},${Math.round(E.y*r)},${Math.round(E.z*r)}`,_[1]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,_[2]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let b=0;b<3;b++){let S=(b+1)%3,C=_[b],R=_[S],N=Xi[f[b]],F=Xi[f[S]],L=`${C}_${R}`,Y=`${R}_${C}`;Y in m&&m[Y]?(ts.dot(m[Y].normal)<=s&&(g.push(N.x,N.y,N.z),g.push(F.x,F.y,F.z)),m[Y]=null):L in m||(m[L]={index0:u[b],index1:u[S],normal:ts.clone()})}}for(let x in m)if(m[x]){let{index0:E,index1:M}=m[x];Vi.fromBufferAttribute(c,E),Hi.fromBufferAttribute(c,M),g.push(Vi.x,Vi.y,Vi.z),g.push(Hi.x,Hi.y,Hi.z)}this.setAttribute("position",new Ne(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var qu={triangulate:function(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=ea(i,0,r,e,!0),l=[];if(!s||s.next===s.prev)return l;let c,d,u,f,_,m,g;if(n&&(s=ju(i,t,s,e)),i.length>80*e){c=u=i[0],d=f=i[1];for(let x=e;x<r;x+=e)_=i[x],m=i[x+1],_<c&&(c=_),m<d&&(d=m),_>u&&(u=_),m>f&&(f=m);g=Math.max(u-c,f-d),g=g!==0?32767/g:0}return li(s,l,e,c,d,g,0),l}};function ea(i,t,e,n,r){let s,l;if(r===hf(i,t,e,n)>0)for(s=t;s<e;s+=n)l=$o(s,i[s],i[s+1],l);else for(s=e-n;s>=t;s-=n)l=$o(s,i[s],i[s+1],l);return l&&ir(l,l.next)&&(di(l),l=l.next),l}function xn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||Ot(e.prev,e,e.next)===0)){if(di(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function li(i,t,e,n,r,s,l){if(!i)return;!l&&s&&sf(i,n,r,s);let c=i,d,u;for(;i.prev!==i.next;){if(d=i.prev,u=i.next,s?Zu(i,n,r,s):Ku(i)){t.push(d.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),di(i),i=u.next,c=u.next;continue}if(i=u,i===c){l?l===1?(i=Ju(xn(i),t,e),li(i,t,e,n,r,s,2)):l===2&&Qu(i,t,e,n,r,s):li(xn(i),t,e,n,r,s,1);break}}}function Ku(i){let t=i.prev,e=i,n=i.next;if(Ot(t,e,n)>=0)return!1;let r=t.x,s=e.x,l=n.x,c=t.y,d=e.y,u=n.y,f=r<s?r<l?r:l:s<l?s:l,_=c<d?c<u?c:u:d<u?d:u,m=r>s?r>l?r:l:s>l?s:l,g=c>d?c>u?c:u:d>u?d:u,x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=m&&x.y>=_&&x.y<=g&&Fn(r,c,s,d,l,u,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Zu(i,t,e,n){let r=i.prev,s=i,l=i.next;if(Ot(r,s,l)>=0)return!1;let c=r.x,d=s.x,u=l.x,f=r.y,_=s.y,m=l.y,g=c<d?c<u?c:u:d<u?d:u,x=f<_?f<m?f:m:_<m?_:m,E=c>d?c>u?c:u:d>u?d:u,M=f>_?f>m?f:m:_>m?_:m,T=ds(g,x,t,e,n),b=ds(E,M,t,e,n),S=i.prevZ,C=i.nextZ;for(;S&&S.z>=T&&C&&C.z<=b;){if(S.x>=g&&S.x<=E&&S.y>=x&&S.y<=M&&S!==r&&S!==l&&Fn(c,f,d,_,u,m,S.x,S.y)&&Ot(S.prev,S,S.next)>=0||(S=S.prevZ,C.x>=g&&C.x<=E&&C.y>=x&&C.y<=M&&C!==r&&C!==l&&Fn(c,f,d,_,u,m,C.x,C.y)&&Ot(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;S&&S.z>=T;){if(S.x>=g&&S.x<=E&&S.y>=x&&S.y<=M&&S!==r&&S!==l&&Fn(c,f,d,_,u,m,S.x,S.y)&&Ot(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;C&&C.z<=b;){if(C.x>=g&&C.x<=E&&C.y>=x&&C.y<=M&&C!==r&&C!==l&&Fn(c,f,d,_,u,m,C.x,C.y)&&Ot(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Ju(i,t,e){let n=i;do{let r=n.prev,s=n.next.next;!ir(r,s)&&na(r,n,n.next,s)&&ci(r,s)&&ci(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),di(n),di(n.next),n=i=s),n=n.next}while(n!==i);return xn(n)}function Qu(i,t,e,n,r,s){let l=i;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&lf(l,c)){let d=ia(l,c);l=xn(l,l.next),d=xn(d,d.next),li(l,t,e,n,r,s,0),li(d,t,e,n,r,s,0);return}c=c.next}l=l.next}while(l!==i)}function ju(i,t,e,n){let r=[],s,l,c,d,u;for(s=0,l=t.length;s<l;s++)c=t[s]*n,d=s<l-1?t[s+1]*n:i.length,u=ea(i,c,d,n,!1),u===u.next&&(u.steiner=!0),r.push(af(u));for(r.sort(tf),s=0;s<r.length;s++)e=ef(r[s],e);return e}function tf(i,t){return i.x-t.x}function ef(i,t){let e=nf(i,t);if(!e)return t;let n=ia(e,i);return xn(n,n.next),xn(e,e.next)}function nf(i,t){let e=t,n=-1/0,r,s=i.x,l=i.y;do{if(l<=e.y&&l>=e.next.y&&e.next.y!==e.y){let m=e.x+(l-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=s&&m>n&&(n=m,r=e.x<e.next.x?e:e.next,m===s))return r}e=e.next}while(e!==t);if(!r)return null;let c=r,d=r.x,u=r.y,f=1/0,_;e=r;do s>=e.x&&e.x>=d&&s!==e.x&&Fn(l<u?s:n,l,d,u,l<u?n:s,l,e.x,e.y)&&(_=Math.abs(l-e.y)/(s-e.x),ci(e,i)&&(_<f||_===f&&(e.x>r.x||e.x===r.x&&rf(r,e)))&&(r=e,f=_)),e=e.next;while(e!==c);return r}function rf(i,t){return Ot(i.prev,i,t.prev)<0&&Ot(t.next,i,i.next)<0}function sf(i,t,e,n){let r=i;do r.z===0&&(r.z=ds(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,of(r)}function of(i){let t,e,n,r,s,l,c,d,u=1;do{for(e=i,i=null,s=null,l=0;e;){for(l++,n=e,c=0,t=0;t<u&&(c++,n=n.nextZ,!!n);t++);for(d=u;c>0||d>0&&n;)c!==0&&(d===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,c--):(r=n,n=n.nextZ,d--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,u*=2}while(l>1);return i}function ds(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function af(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fn(i,t,e,n,r,s,l,c){return(r-l)*(t-c)>=(i-l)*(s-c)&&(i-l)*(n-c)>=(e-l)*(t-c)&&(e-l)*(s-c)>=(r-l)*(n-c)}function lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cf(i,t)&&(ci(i,t)&&ci(t,i)&&df(i,t)&&(Ot(i.prev,i,t.prev)||Ot(i,t.prev,t))||ir(i,t)&&Ot(i.prev,i,i.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function na(i,t,e,n){let r=qi(Ot(i,t,e)),s=qi(Ot(i,t,n)),l=qi(Ot(e,n,i)),c=qi(Ot(e,n,t));return!!(r!==s&&l!==c||r===0&&$i(i,e,t)||s===0&&$i(i,n,t)||l===0&&$i(e,i,n)||c===0&&$i(e,t,n))}function $i(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qi(i){return i>0?1:i<0?-1:0}function cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&na(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ci(i,t){return Ot(i.prev,i,i.next)<0?Ot(i,t,i.next)>=0&&Ot(i,i.prev,t)>=0:Ot(i,t,i.prev)<0||Ot(i,i.next,t)<0}function df(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ia(i,t){let e=new hs(i.i,i.x,i.y),n=new hs(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function $o(i,t,e,n){let r=new hs(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function di(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hs(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hf(i,t,e,n){let r=0;for(let s=t,l=e-n;s<e;s+=n)r+=(i[l]-i[s])*(i[s+1]+i[l+1]),l=s;return r}var tr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];qo(t),Ko(n,t);let l=t.length;e.forEach(qo);for(let d=0;d<e.length;d++)r.push(l),l+=e[d].length,Ko(n,e[d]);let c=qu.triangulate(n,r);for(let d=0;d<c.length;d+=3)s.push(c.slice(d,d+3));return s}};function qo(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ko(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ki(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var kn=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let l;n:{i:if(!(t<r)){for(let c=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=e[++n],t<r)break e}l=e.length;break n}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let d=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(r=s,s=e[--n-1],t>=s)break e}l=n,n=0;break n}break t}for(;n<l;){let c=n+l>>>1;t<e[c]?l=c:n=c+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let l=0;l!==r;++l)e[l]=n[s+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},us=class extends kn{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bo,endingEnd:bo}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,l=t+1,c=r[s],d=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case wo:s=t,c=2*e-n;break;case Co:s=r.length-2,c=e+r[s]-r[s+1];break;default:s=t,c=n}if(d===void 0)switch(this.getSettings_().endingEnd){case wo:l=t,d=2*n-e;break;case Co:l=1,d=n+r[1]-r[0];break;default:l=t-1,d=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(d-n),this._offsetPrev=s*f,this._offsetNext=l*f}interpolate_(t,e,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,d=t*c,u=d-c,f=this._offsetPrev,_=this._offsetNext,m=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),E=x*x,M=E*x,T=-m*M+2*m*E-m*x,b=(1+m)*M+(-1.5-2*m)*E+(-.5+m)*x+1,S=(-1-g)*M+(1.5+g)*E+.5*x,C=g*M-g*E;for(let R=0;R!==c;++R)s[R]=T*l[f+R]+b*l[u+R]+S*l[d+R]+C*l[_+R];return s}},fs=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,d=t*c,u=d-c,f=(n-e)/(r-e),_=1-f;for(let m=0;m!==c;++m)s[m]=l[u+m]*_+l[d+m]*f;return s}},ps=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ps(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new us(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case es:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return Fr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,l=r-1;for(;s!==r&&n[s]<t;)++s;for(;l!==-1&&n[l]>e;)--l;if(++l,s!==0||l!==r){s>=l&&(l=Math.max(l,1),s=l-1);let c=this.getValueSize();this.times=n.slice(s,l),this.values=this.values.slice(s*c,l*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let c=0;c!==s;c++){let d=n[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),t=!1;break}if(l!==null&&l>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,l),t=!1;break}l=d}if(r!==void 0&&uf(r))for(let c=0,d=r.length;c!==d;++c){let u=r[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fr,s=t.length-1,l=1;for(let c=1;c<s;++c){let d=!1,u=t[c],f=t[c+1];if(u!==f&&(c!==1||u!==t[0]))if(r)d=!0;else{let _=c*n,m=_-n,g=_+n;for(let x=0;x!==n;++x){let E=e[_+x];if(E!==e[m+x]||E!==e[g+x]){d=!0;break}}}if(d){if(c!==l){t[l]=t[c];let _=c*n,m=l*n;for(let g=0;g!==n;++g)e[m+g]=e[_+g]}++l}}if(s>0){t[l]=t[s];for(let c=s*n,d=l*n,u=0;u!==n;++u)e[d+u]=e[c+u];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=es;var En=class extends Ye{constructor(t,e,n){super(t,e,n)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=Zi;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Ye{};_s.prototype.ValueTypeName="color";var ms=class extends Ye{};ms.prototype.ValueTypeName="number";var gs=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,l=this.sampleValues,c=this.valueSize,d=(n-e)/(r-e),u=t*c;for(let f=u+c;u!==f;u+=4)hn.slerpFlat(s,0,l,u-c,l,u,d);return s}},er=class extends Ye{InterpolantFactoryMethodLinear(t){return new gs(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Zi;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Ye{};ys.prototype.ValueTypeName="vector";var vs=class{constructor(t,e,n){let r=this,s=!1,l=0,c=0,d,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,l,c),s=!0},this.itemEnd=function(f){l++,r.onProgress!==void 0&&r.onProgress(f,l,c),l===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return d?d(f):f},this.setURLModifier=function(f){return d=f,this},this.addHandler=function(f,_){return u.push(f,_),this},this.removeHandler=function(f){let _=u.indexOf(f);return _!==-1&&u.splice(_,2),this},this.getHandler=function(f){for(let _=0,m=u.length;_<m;_+=2){let g=u[_],x=u[_+1];if(g.global&&(g.lastIndex=0),g.test(f))return x}return null}}},ff=new vs,xs=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms="\\[\\]\\.:\\/",pf=new RegExp("["+Ms+"]","g"),As="[^"+Ms+"]",_f="[^"+Ms.replace("\\.","")+"]",mf=/((?:WC+[\/:])*)/.source.replace("WC",As),gf=/(WCOD+)?/.source.replace("WCOD",_f),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",As),vf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",As),xf=new RegExp("^"+mf+gf+yf+vf+"$"),Ef=["material","materials","bones","map"],Es=class{constructor(t,e,n){let r=n||Ut.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ut=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pf,"")}static parseTrackName(t){let e=xf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ef.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let l=0;l<s.length;l++){let c=s[l];if(c.name===e||c.uuid===e)return c;let d=n(c.children);if(d)return d}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let l=t[r];if(l===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=s}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Es;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qf=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Wn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},l={},c=i[0].morphTargetsRelative,d=new un,u=0;for(let f=0;f<i.length;++f){let _=i[f],m=0;if(e!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in _.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(_.attributes[g]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in _.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;l[g]===void 0&&(l[g]=[]),l[g].push(_.morphAttributes[g])}if(t){let g;if(e)g=_.index.count;else if(_.attributes.position!==void 0)g=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;d.addGroup(u,g,f),u+=g}}if(e){let f=0,_=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let x=0;x<g.count;++x)_.push(g.getX(x)+f);f+=i[m].attributes.position.count}d.setIndex(_)}for(let f in s){let _=ra(s[f]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;d.setAttribute(f,_)}for(let f in l){let _=l[f][0].length;if(_===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[f]=[];for(let m=0;m<_;++m){let g=[];for(let E=0;E<l[f].length;++E)g.push(l[f][E][m]);let x=ra(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;d.morphAttributes[f].push(x)}}return d}function ra(i){let t,e,n,r=-1,s=0;for(let u=0;u<i.length;++u){let f=i[u];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}let l=new t(s),c=new ze(l,e,n),d=0;for(let u=0;u<i.length;++u){let f=i[u];if(f.isInterleavedBufferAttribute){let _=d/e;for(let m=0,g=f.count;m<g;m++)for(let x=0;x<e;x++){let E=f.getComponent(m,x);c.setComponent(m+_,x,E)}}else l.set(f.array,d);d+=f.count*e}return r!==void 0&&(c.gpuType=r),c}function Ss(i,t,e,n,r,s){let l=i+1,c=new Map,d=new Map,u=(E,M)=>{c.has(E)?d.set(E,M):c.set(E,M)},f=(E,M)=>E>=0&&M>=0&&E<i&&M<t&&e(M*i+E);for(let E=0;E<t;E++)for(let M=0;M<i;M++)e(E*i+M)&&(f(M,E-1)||u(E*l+M,E*l+M+1),f(M+1,E)||u(E*l+M+1,(E+1)*l+M+1),f(M,E+1)||u((E+1)*l+M+1,(E+1)*l+M),f(M-1,E)||u((E+1)*l+M,E*l+M));let _=[],m=(E,M)=>{let T=c.get(E),b=d.get(E),S;if(b===void 0)S=T,c.delete(E);else{let C=E%l,R=(E-C)/l,N=M%l,F=(M-N)/l,L=C-N,Y=R-F;(W=>{let $=W%l,X=(W-$)/l;return L*(X-R)-Y*($-C)})(T)>0?(S=T,c.set(E,b),d.delete(E)):(S=b,d.delete(E))}return S};for(let E of[...c.keys()])for(;c.has(E);){let M=[E],T=E,b=m(E,E-1),S=0;for(;b!==E&&b!==void 0&&S++<5e6;){M.push(b);let C=m(b,T);T=b,b=C}M.length>=4&&_.push(M)}let g=[];for(let E of _){let M=[];for(let b of E){let S=b%l,C=(b-S)/l;M.push([S,C])}if(M=Tf(M),M=bf(M,.7),M.length<3)continue;let T=Af(M);Math.abs(T)<1.5||g.push({pts:M.map(([b,S])=>[r+b*n,s+S*n]),a:T*n*n})}let x=g.filter(E=>E.a>0).map(E=>({...E,holes:[],bb:sa(E.pts)}));x.sort((E,M)=>E.a-M.a);for(let E of g){if(E.a>0)continue;let[M,T]=E.pts[0],b=sa(E.pts);for(let S of x)if(!(b[0]<S.bb[0]-1e-6||b[1]<S.bb[1]-1e-6||b[2]>S.bb[2]+1e-6||b[3]>S.bb[3]+1e-6)&&!(S.a<-E.a)&&Sf(S.pts,(E.pts[0][0]+E.pts[1][0])/2,(E.pts[0][1]+E.pts[1][1])/2)){S.holes.push(E.pts);break}}return x}function sa(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(let[s,l]of i)s<t&&(t=s),l<e&&(e=l),s>n&&(n=s),l>r&&(r=l);return[t,e,n,r]}function Af(i){let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2}function Sf(i,t,e){let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){let[l,c]=i[r],[d,u]=i[s];c>e!=u>e&&t<(d-l)*(e-c)/(u-c)+l&&(n=!n)}return n}function Tf(i){let t=[];for(let e=0;e<i.length;e++){let n=i[(e-1+i.length)%i.length],r=i[e],s=i[(e+1)%i.length];(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0])!==0&&t.push(r)}return t}function rr(i,t,e,n,r){let s=0,l=-1,[c,d]=i[e],[u,f]=i[n],_=u-c,m=f-d,g=Math.hypot(_,m)||1e-9;for(let x=e+1;x<n;x++){let E=Math.abs((i[x][0]-c)*m-(i[x][1]-d)*_)/g;E>s&&(s=E,l=x)}s>t&&(r[l]=1,rr(i,t,e,l,r),rr(i,t,l,n,r))}function bf(i,t){if(i.length<5)return i;let e=0,n=-1;for(let c=1;c<i.length;c++){let d=(i[c][0]-i[0][0])**2+(i[c][1]-i[0][1])**2;d>n&&(n=d,e=c)}let r=i.concat([i[0]]),s=new Uint8Array(r.length);s[0]=1,s[e]=1,s[r.length-1]=1,rr(r,t,0,e,s),rr(r,t,e,r.length-1,s);let l=[];for(let c=0;c<r.length-1;c++)s[c]&&l.push(r[c]);return l}function we(i,t,e,n,r,s={}){let l=[],c=[],d=[],u=(m,g,x)=>l.push(m-n,x,-(g-r)),f=(m,g)=>d.push(m,g);for(let m of i){let g=[m.pts,...m.holes];if(!s.noSides)for(let b of g)for(let S=0;S<b.length;S++){let[C,R]=b[S],[N,F]=b[(S+1)%b.length],L=N-C,Y=F-R,tt=Math.hypot(L,Y);if(tt<1e-9)continue;let W=Y/tt,$=L/tt;u(C,R,t),u(N,F,t),u(N,F,e),u(C,R,t),u(N,F,e),u(C,R,e);let X=(C*L+R*Y)/tt,O=X+tt;f(X,t),f(O,t),f(O,e),f(X,t),f(O,e),f(X,e);for(let j=0;j<6;j++)c.push(W,0,$)}let x=m.pts.map(([b,S])=>new oe(b,S)),E=m.holes.map(b=>b.map(([S,C])=>new oe(S,C))),M;try{M=tr.triangulateShape(x,E)}catch{continue}let T=x.concat(...E);for(let[b,S,C]of M){let R=T[b],N=T[S],F=T[C],L=(N.x-R.x)*(F.y-R.y)-(N.y-R.y)*(F.x-R.x)>0,[Y,tt,W]=L?[R,N,F]:[R,F,N];s.noTop||(u(Y.x,Y.y,e),u(tt.x,tt.y,e),u(W.x,W.y,e),c.push(0,1,0,0,1,0,0,1,0),f(Y.x,Y.y),f(tt.x,tt.y),f(W.x,W.y)),s.noBottom||(u(Y.x,Y.y,t),u(W.x,W.y,t),u(tt.x,tt.y,t),c.push(0,-1,0,0,-1,0,0,-1,0),f(Y.x,Y.y),f(W.x,W.y),f(tt.x,tt.y))}}let _=new un;return _.setAttribute("position",new Ne(l,3)),_.setAttribute("normal",new Ne(c,3)),_.setAttribute("uv",new Ne(d,2)),_}function wf(i){let t={a:{}};for(let e in i.attributes){let n=i.attributes[e];t.a[e]=[n.array instanceof Float32Array?n.array:new Float32Array(n.array),n.itemSize]}return i.index&&(t.i=i.index.array instanceof Uint32Array||i.index.array instanceof Uint16Array?i.index.array:new Uint32Array(i.index.array)),t}function oa(i,t=new Set){for(let e of i.items){for(let n in e.d.a)t.add(e.d.a[n][0].buffer);e.d.i&&t.add(e.d.i.buffer)}return t}var Cf={concrete:"m:concrete",diaphragm:"m:diaphragm",block:"wall",gypsum:"m:gypsum"};function If(i,t){let{cx:e,cy:n}=aa(i,t),r=t.floorH-t.slab,s=[];for(let l of i.rooms){if(!l.shapes)continue;let c=Math.min(r,l.ceil||r);s.push(we(l.shapes,c-.001,c,e,n,{noTop:!0,noSides:!0}))}return i.fallback&&i.floorShapes&&s.push(we(i.floorShapes,r,r+.001,e,n,{noTop:!0,noSides:!0})),s.length?Wn(s):null}var aa=(i,t)=>({cx:t.center?t.center[0]:(i.box[0]+i.box[2])/2,cy:t.center?t.center[1]:(i.box[1]+i.box[3])/2});function la(i,t){let{G:e,wall:n,rail:r,open:s,ops:l,rooms:c,roomLab:d,floor:u}=i,{W:f,H:_,r:m,ox:g,oy:x}=e,{cx:E,cy:M}=aa(i,t),T=G=>Ss(f,_,G,m,g,x),b=[],S=(G,dt,_t,ht)=>{!dt||!dt.attributes.position.count||b.push({name:G,mat:_t,d:wf(dt),...ht||{}})},C=t.floorH-t.slab,R=i.wmat,N=i.MATS,F=T(G=>n[G]===1),L=we(F,0,C,E,M),Y=new Set;for(let G=0;G<R.length;G++)n[G]&&R[G]&&Y.add(R[G]);if(!Y.size||Y.size===1&&N[[...Y][0]]==="plain")S("walls",L,"wall");else{S("walls",we(T(G=>n[G]===1&&(!R[G]||N[R[G]]==="plain")),0,C,E,M),"wall");for(let G of Y)N[G]!=="plain"&&S("walls",we(T(dt=>n[dt]===1&&R[dt]===G),0,C,E,M),Cf[N[G]]||"wall")}S("edges",new ji(L,25),"edges",{line:!0});let tt=t.sill,W=t.head,$=new Map;l.forEach((G,dt)=>{if(!G.n)return;let _t;G.type==="door"?_t="d"+Math.min(C,t.useNameH&&G.h?G.h:t.doorH).toFixed(3):_t="w",$.has(_t)||$.set(_t,new Set),$.get(_t).add(dt+1)});let X=[],O=[],j=[];for(let[G,dt]of $){let _t=T(ht=>s[ht]>0&&dt.has(s[ht]));if(G==="w")W<C&&X.push(we(_t,W,C,E,M)),tt>0&&O.push(we(_t,0,tt,E,M)),j.push(we(_t,tt,W,E,M,{noTop:!0,noBottom:!0}));else{let ht=+G.slice(1);ht<C-.01&&X.push(we(_t,ht,C,E,M))}}X.length&&S("walls",Wn(X),"wall"),O.length&&S("walls",Wn(O),"wall"),j.length&&S("glass",Wn(j),"glass",{renderOrder:3});let st=[];l.forEach(G=>{if(G.type!=="door"||!G.n)return;let dt=Math.min(C,t.useNameH&&G.h?G.h:t.doorH)-.01;for(let[_t,ht,q,xt]of G.leaves){let pt=Math.hypot(q-_t,xt-ht);if(pt<.2)continue;let qt=new Qi(pt,dt,.04);qt.translate(pt/2,dt/2,0),qt.rotateY(Math.atan2(xt-ht,q-_t)),qt.translate(_t-E,.005,-(ht-M)),st.push(qt)}}),st.length&&S("leaves",Wn(st),"leaf");let nt=T(G=>r[G]===1);nt.length&&S("rail",we(nt,0,t.railH,E,M),"rail");let ft=T(G=>u[G]===1);S("slab",we(ft,-t.slab,-.001,E,M),"slab"),i.fallback&&(i.floorShapes=ft);for(let G of c){let dt=G.comp,[_t,ht,q,xt]=G.box,pt=q-_t+3,qt=xt-ht+3,Ft=Ss(pt,qt,Gt=>{let et=Gt%pt+_t-1,Kt=Math.floor(Gt/pt)+ht-1;return et>=0&&Kt>=0&&et<f&&Kt<_&&d[Kt*f+et]===dt&&!n[Kt*f+et]},m,g+(_t-1)*m,x+(ht-1)*m);G.shapes=Ft,S("finish",we(Ft,0,.012,E,M,{noBottom:!0}),"finish",{room:G.id})}S("ceil",If(i,t),"ceil"),S("ceilSlab",we(ft,C,t.floorH,E,M),"slab");let it=i.prims||[],ct=0;for(let G of it){if(G.role!=="lines"&&G.role!=="door"&&G.role!=="window")continue;let dt=G.pts.length/2;ct+=dt-1+(G.c&&dt>2?1:0)}if(ct>0){let G=new Float32Array(ct*6),dt=0,_t=(ht,q,xt,pt)=>{G[dt++]=ht-E,G[dt++]=.016,G[dt++]=-(q-M),G[dt++]=xt-E,G[dt++]=.016,G[dt++]=-(pt-M)};for(let ht of it){if(ht.role!=="lines"&&ht.role!=="door"&&ht.role!=="window")continue;let q=ht.pts,xt=q.length/2;for(let pt=0;pt<xt-1;pt++)_t(q[2*pt],q[2*pt+1],q[2*pt+2],q[2*pt+3]);ht.c&&xt>2&&_t(q[2*xt-2],q[2*xt-1],q[0],q[1])}b.push({name:"planlines",mat:"lines",line:!0,d:{a:{position:[G,3]}}})}return{items:b,cx:E,cy:M,wallTop:C}}function Pf(i){let t=new Uint8Array(i);if(t[0]!==70||t[1]!==76||t[2]!==84||t[3]!==49)throw new Error("bad flat pack");let e=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),r=8+e+(4-(8+e)%4)%4,s=new Float32Array(t.buffer.slice(t.byteOffset+r)),l=0;for(let c of n.prims){let d=c.n;delete c.n;let u=new Array(d);for(let f=0;f<d;f++)u[f]=s[l+f];l+=d,c.pts=u}return n}async function ca(i){let t=atob(i.trim()),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);let n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return Pf(n)}var da=null,hi=new Map,Rf=async()=>da||(da=await ao.create("."));function Lf(i,t){let e=new TextDecoder().decode(new Uint8Array(t,0,Math.min(6,t.byteLength))),n;if(/^AC10\d\d/.test(e))n=i.dwg_read_data(t,Tn.DWG);else{let l=new TextDecoder("utf-8",{fatal:!1}).decode(t);/\uFFFD/.test(l.slice(0,2e5))&&(l=new TextDecoder("windows-1255").decode(t)),n=i.dwg_read_data(l,Tn.DXF)}if(!n)throw new Error("read failed");let r=i.convert(n);try{i.dwg_free(n)}catch{}let s=ho(r);if(!s.prims.length)throw new Error("empty");return s}function Df(i,t,e,n=()=>{}){let r=[],s=_o(i,t,e,c=>r.push(c));if(s.error)return{plan:s,logs:r};n("\u05D9\u05D5\u05E6\u05E8 \u05D2\u05D9\u05D0\u05D5\u05DE\u05D8\u05E8\u05D9\u05D4");let l=la(s,e);return{plan:s,geo:l,logs:r}}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=async i=>{let{id:t,op:e}=i.data,n=r=>self.postMessage({id:t,progress:r});try{if(e==="ping")return self.postMessage({id:t,res:"pong"});if(e==="parse"){n("\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05E0\u05D5\u05E2 \u05E7\u05E8\u05D9\u05D0\u05EA \u05D4-DWG");let r=await Rf();n("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8");let s=Lf(r,i.data.buf);return hi.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="packed"){let r=await fetch(i.data.url);if(!r.ok)throw new Error("HTTP "+r.status);let s=await ca(await r.text());return hi.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="setFlat")return hi.set(i.data.key,i.data.flat),self.postMessage({id:t,res:!0});if(e==="drop")return hi.delete(i.data.key),self.postMessage({id:t,res:!0});if(e==="build"){let r=hi.get(i.data.key);if(!r)throw new Error("no-flat");let s=Df(r,i.data.roles,i.data.S,n),{plan:l}=s;delete l.prims;let c=new Set;if(!l.error){for(let d of["wall","wmat","rail","open","roomLab","roomOf","floor"])c.add(l[d].buffer);oa(s.geo,c)}return self.postMessage({id:t,res:s},[...c])}throw new Error("unknown op "+e)}catch(r){self.postMessage({id:t,err:String(r&&r.message||r)})}});export{Df as buildAll,Lf as parseBuf};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
