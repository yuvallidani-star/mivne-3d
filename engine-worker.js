async function Sc(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:o}=await import("node:module");var a=o(import.meta.url)}var c=[],d="./this.program",h=(o,l)=>{throw l},f=import.meta.url,_="";function p(o){return e.locateFile?e.locateFile(o,_):_+o}var g,x;if(s){var v=a("node:fs");f.startsWith("file:")&&(_=a("node:path").dirname(a("node:url").fileURLToPath(f))+"/"),x=o=>{o=C(o)?new URL(o):o;var l=v.readFileSync(o);return l},g=async(o,l=!0)=>{o=C(o)?new URL(o):o;var u=v.readFileSync(o,l?void 0:"utf8");return u},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),h=(o,l)=>{throw process.exitCode=o,l}}else if(n||r){try{_=new URL(".",f).href}catch{}r&&(x=o=>{var l=new XMLHttpRequest;return l.open("GET",o,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),g=async o=>{if(C(o))return new Promise((u,m)=>{var E=new XMLHttpRequest;E.open("GET",o,!0),E.responseType="arraybuffer",E.onload=()=>{if(E.status==200||E.status==0&&E.response){u(E.response);return}m(E.status)},E.onerror=m,E.send(null)});var l=await fetch(o,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}var M=console.log.bind(console),T=console.error.bind(console),b,S=!1,C=o=>o.startsWith("file://");class P{}class U extends P{}var F,L,V=!1;function j(){var o=wi.buffer;J=new Int8Array(o),Rt=new Int16Array(o),vt=new Uint8Array(o),ot=new Uint16Array(o),it=new Int32Array(o),H=new Uint32Array(o),N=new Float32Array(o),Q=new Float64Array(o),W=new BigInt64Array(o),yt=new BigUint64Array(o)}function G(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Z(e.preRun.shift());ht(k)}function q(){V=!0,!e.noFSInit&&!y.initialized&&y.init(),Vt.init(),pn.__wasm_call_ctors(),y.ignorePermissions=!1}function K(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)O(e.postRun.shift());ht(I)}function B(o){e.onAbort?.(o),o=`Aborted(${o})`,T(o),S=!0,o+=". Build with -sASSERTIONS for more info.";var l=new WebAssembly.RuntimeError(o);throw L?.(l),l}var st;function dt(){return e.locateFile?p("libredwg-web.wasm"):new URL("libredwg-web.wasm",import.meta.url).href}function at(o){if(o==st&&b)return new Uint8Array(b);if(x)return x(o);throw"both async and sync fetching of the wasm failed"}async function pt(o){if(!b)try{var l=await g(o);return new Uint8Array(l)}catch{}return at(o)}async function lt(o,l){try{var u=await pt(o),m=await WebAssembly.instantiate(u,l);return m}catch(E){T(`failed to asynchronously prepare wasm: ${E}`),B(E)}}async function _t(o,l,u){if(!o&&!C(l)&&!s)try{var m=fetch(l,{credentials:"same-origin"}),E=await WebAssembly.instantiateStreaming(m,u);return E}catch(A){T(`wasm streaming compile failed: ${A}`),T("falling back to ArrayBuffer instantiation")}return lt(l,u)}function gt(){var o={env:Zs,wasi_snapshot_preview1:Zs};return o}async function Nt(){function o(A,w){return pn=A.exports,pn=Ac(pn),Mc(pn),j(),pn}function l(A){return o(A.instance)}var u=gt();if(e.instantiateWasm)return new Promise((A,w)=>{e.instantiateWasm(u,(R,D)=>{A(o(R,D))})});st??=dt();var m=await _t(b,st,u),E=l(m);return E}class Gt{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var Rt,it,W,J,N,Q,ot,H,yt,vt,ht=o=>{for(;o.length>0;)o.shift()(e)},I=[],O=o=>I.push(o),k=[],Z=o=>k.push(o),nt=!0;function Mt(o,l,u="i8"){switch(u.endsWith("*")&&(u="*"),u){case"i1":J[o>>>0]=l;break;case"i8":J[o>>>0]=l;break;case"i16":Rt[o>>>1>>>0]=l;break;case"i32":it[o>>>2>>>0]=l;break;case"i64":W[o>>>3>>>0]=BigInt(l);break;case"float":N[o>>>2>>>0]=l;break;case"double":Q[o>>>3>>>0]=l;break;case"*":H[o>>>2>>>0]=l;break;default:B(`invalid type for setValue: ${u}`)}}var ct=o=>Xs(o),Tt=()=>qs();class Zt{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){H[this.ptr+4>>>2>>>0]=l}get_type(){return H[this.ptr+4>>>2>>>0]}set_destructor(l){H[this.ptr+8>>>2>>>0]=l}get_destructor(){return H[this.ptr+8>>>2>>>0]}set_caught(l){l=l?1:0,J[this.ptr+12>>>0]=l}get_caught(){return J[this.ptr+12>>>0]!=0}set_rethrown(l){l=l?1:0,J[this.ptr+13>>>0]=l}get_rethrown(){return J[this.ptr+13>>>0]!=0}init(l,u){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(u)}set_adjusted_ptr(l){H[this.ptr+16>>>2>>>0]=l}get_adjusted_ptr(){return H[this.ptr+16>>>2>>>0]}}var $t=0,Wt=9007199254740992,zt=-9007199254740992,ne=o=>o<zt||o>Wt?NaN:Number(o);function he(o,l,u){o>>>=0,l>>>=0,u>>>=0;var m=new Zt(o);m.init(l,u),$t++,B()}var Jt=()=>{var o=it[+wt.varargs>>>2>>>0];return wt.varargs+=4,o},Qt=Jt,xt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(o).slice(1)},normalizeArray:(o,l)=>{for(var u=0,m=o.length-1;m>=0;m--){var E=o[m];E==="."?o.splice(m,1):E===".."?(o.splice(m,1),u++):u&&(o.splice(m,1),u--)}if(l)for(;u;u--)o.unshift("..");return o},normalize:o=>{var l=xt.isAbs(o),u=o.slice(-1)==="/";return o=xt.normalizeArray(o.split("/").filter(m=>!!m),!l).join("/"),!o&&!l&&(o="."),o&&u&&(o+="/"),(l?"/":"")+o},dirname:o=>{var l=xt.splitPath(o),u=l[0],m=l[1];return!u&&!m?".":(m&&(m=m.slice(0,-1)),u+m)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>xt.normalize(o.join("/")),join2:(o,l)=>xt.normalize(o+"/"+l)},ge=()=>{if(s){var o=a("node:crypto");return l=>o.randomFillSync(l)}return l=>(crypto.getRandomValues(l),0)},te=o=>(te=ge())(o),Se={resolve:(...o)=>{for(var l="",u=!1,m=o.length-1;m>=-1&&!u;m--){var E=m>=0?o[m]:y.cwd();if(typeof E!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!E)return"";l=E+"/"+l,u=xt.isAbs(E)}return l=xt.normalizeArray(l.split("/").filter(A=>!!A),!u).join("/"),(u?"/":"")+l||"."},relative:(o,l)=>{o=Se.resolve(o).slice(1),l=Se.resolve(l).slice(1);function u(z){for(var $=0;$<z.length&&z[$]==="";$++);for(var ft=z.length-1;ft>=0&&z[ft]==="";ft--);return $>ft?[]:z.slice($,ft-$+1)}for(var m=u(o.split("/")),E=u(l.split("/")),A=Math.min(m.length,E.length),w=A,R=0;R<A;R++)if(m[R]!==E[R]){w=R;break}for(var D=[],R=w;R<m.length;R++)D.push("..");return D=D.concat(E.slice(w)),D.join("/")}},Ie=globalThis.TextDecoder&&new TextDecoder,Ve=(o,l,u,m)=>{var E=l+u;if(m)return E;for(;o[l]&&!(l>=E);)++l;return l},ye=(o,l=0,u,m)=>{l>>>=0;var E=Ve(o,l,u,m);if(E-l>16&&o.buffer&&Ie)return Ie.decode(o.subarray(l,E));for(var A="";l<E;){var w=o[l++];if(!(w&128)){A+=String.fromCharCode(w);continue}var R=o[l++]&63;if((w&224)==192){A+=String.fromCharCode((w&31)<<6|R);continue}var D=o[l++]&63;if((w&240)==224?w=(w&15)<<12|R<<6|D:w=(w&7)<<18|R<<12|D<<6|o[l++]&63,w<65536)A+=String.fromCharCode(w);else{var z=w-65536;A+=String.fromCharCode(55296|z>>10,56320|z&1023)}}return A},Ue=[],Te=o=>{for(var l=0,u=0;u<o.length;++u){var m=o.charCodeAt(u);m<=127?l++:m<=2047?l+=2:m>=55296&&m<=57343?(l+=4,++u):l+=3}return l},Et=(o,l,u,m)=>{if(u>>>=0,!(m>0))return 0;for(var E=u,A=u+m-1,w=0;w<o.length;++w){var R=o.codePointAt(w);if(R<=127){if(u>=A)break;l[u++>>>0]=R}else if(R<=2047){if(u+1>=A)break;l[u++>>>0]=192|R>>6,l[u++>>>0]=128|R&63}else if(R<=65535){if(u+2>=A)break;l[u++>>>0]=224|R>>12,l[u++>>>0]=128|R>>6&63,l[u++>>>0]=128|R&63}else{if(u+3>=A)break;l[u++>>>0]=240|R>>18,l[u++>>>0]=128|R>>12&63,l[u++>>>0]=128|R>>6&63,l[u++>>>0]=128|R&63,w++}}return l[u>>>0]=0,u-E},It=(o,l,u)=>{var m=u>0?u:Te(o)+1,E=new Array(m),A=Et(o,E,0,E.length);return l&&(E.length=A),E},ue=()=>{if(!Ue.length){var o=null;if(s){var l=256,u=Buffer.alloc(l),m=0,E=process.stdin.fd;try{m=v.readSync(E,u,0,l)}catch(A){if(A.toString().includes("EOF"))m=0;else throw A}m>0&&(o=u.slice(0,m).toString("utf-8"))}else globalThis.window?.prompt&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;Ue=It(o,!0)}return Ue.shift()},Vt={ttys:[],init(){},shutdown(){},register(o,l){Vt.ttys[o]={input:[],output:[],ops:l},y.registerDevice(o,Vt.stream_ops)},stream_ops:{open(o){var l=Vt.ttys[o.node.rdev];if(!l)throw new y.ErrnoError(43);o.tty=l,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,l,u,m,E){if(!o.tty||!o.tty.ops.get_char)throw new y.ErrnoError(60);for(var A=0,w=0;w<m;w++){var R;try{R=o.tty.ops.get_char(o.tty)}catch{throw new y.ErrnoError(29)}if(R===void 0&&A===0)throw new y.ErrnoError(6);if(R==null)break;A++,l[u+w]=R}return A&&(o.node.atime=Date.now()),A},write(o,l,u,m,E){if(!o.tty||!o.tty.ops.put_char)throw new y.ErrnoError(60);try{for(var A=0;A<m;A++)o.tty.ops.put_char(o.tty,l[u+A])}catch{throw new y.ErrnoError(29)}return m&&(o.node.mtime=o.node.ctime=Date.now()),A}},default_tty_ops:{get_char(o){return ue()},put_char(o,l){l===null||l===10?(M(ye(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(M(ye(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,l,u){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,l){l===null||l===10?(T(ye(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(T(ye(o.output)),o.output=[])}}},be=o=>{B()},ut={ops_table:null,mount(o){return ut.createNode(null,"/",16895,0)},createNode(o,l,u,m){if(y.isBlkdev(u)||y.isFIFO(u))throw new y.ErrnoError(63);ut.ops_table||={dir:{node:{getattr:ut.node_ops.getattr,setattr:ut.node_ops.setattr,lookup:ut.node_ops.lookup,mknod:ut.node_ops.mknod,rename:ut.node_ops.rename,unlink:ut.node_ops.unlink,rmdir:ut.node_ops.rmdir,readdir:ut.node_ops.readdir,symlink:ut.node_ops.symlink},stream:{llseek:ut.stream_ops.llseek}},file:{node:{getattr:ut.node_ops.getattr,setattr:ut.node_ops.setattr},stream:{llseek:ut.stream_ops.llseek,read:ut.stream_ops.read,write:ut.stream_ops.write,mmap:ut.stream_ops.mmap,msync:ut.stream_ops.msync}},link:{node:{getattr:ut.node_ops.getattr,setattr:ut.node_ops.setattr,readlink:ut.node_ops.readlink},stream:{}},chrdev:{node:{getattr:ut.node_ops.getattr,setattr:ut.node_ops.setattr},stream:y.chrdev_stream_ops}};var E=y.createNode(o,l,u,m);return y.isDir(E.mode)?(E.node_ops=ut.ops_table.dir.node,E.stream_ops=ut.ops_table.dir.stream,E.contents={}):y.isFile(E.mode)?(E.node_ops=ut.ops_table.file.node,E.stream_ops=ut.ops_table.file.stream,E.usedBytes=0,E.contents=ut.emptyFileContents??=new Uint8Array(0)):y.isLink(E.mode)?(E.node_ops=ut.ops_table.link.node,E.stream_ops=ut.ops_table.link.stream):y.isChrdev(E.mode)&&(E.node_ops=ut.ops_table.chrdev.node,E.stream_ops=ut.ops_table.chrdev.stream),E.atime=E.mtime=E.ctime=Date.now(),o&&(o.contents[l]=E,o.atime=o.mtime=o.ctime=E.atime),E},getFileDataAsTypedArray(o){return o.contents.subarray(0,o.usedBytes)},expandFileStorage(o,l){var u=o.contents.length;if(!(u>=l)){var m=1024*1024;l=Math.max(l,u*(u<m?2:1.125)>>>0),u&&(l=Math.max(l,256));var E=ut.getFileDataAsTypedArray(o);o.contents=new Uint8Array(l),o.contents.set(E)}},resizeFileStorage(o,l){if(o.usedBytes!=l){var u=o.contents;o.contents=new Uint8Array(l),o.contents.set(u.subarray(0,Math.min(l,o.usedBytes))),o.usedBytes=l}},node_ops:{getattr(o){var l={};return l.dev=y.isChrdev(o.mode)?o.id:1,l.ino=o.id,l.mode=o.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=o.rdev,y.isDir(o.mode)?l.size=4096:y.isFile(o.mode)?l.size=o.usedBytes:y.isLink(o.mode)?l.size=o.link.length:l.size=0,l.atime=new Date(o.atime),l.mtime=new Date(o.mtime),l.ctime=new Date(o.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(o,l){for(let u of["mode","atime","mtime","ctime"])l[u]!=null&&(o[u]=l[u]);l.size!==void 0&&ut.resizeFileStorage(o,l.size)},lookup(o,l){throw ut.doesNotExistError||(ut.doesNotExistError=new y.ErrnoError(44),ut.doesNotExistError.stack="<generic error, no stack>"),ut.doesNotExistError},mknod(o,l,u,m){return ut.createNode(o,l,u,m)},rename(o,l,u){var m;try{m=y.lookupNode(l,u)}catch{}if(m){if(y.isDir(o.mode))for(var E in m.contents)throw new y.ErrnoError(55);y.hashRemoveNode(m)}delete o.parent.contents[o.name],l.contents[u]=o,o.name=u,l.ctime=l.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,l){delete o.contents[l],o.ctime=o.mtime=Date.now()},rmdir(o,l){var u=y.lookupNode(o,l);for(var m in u.contents)throw new y.ErrnoError(55);delete o.contents[l],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,l,u){var m=ut.createNode(o,l,41471,0);return m.link=u,m},readlink(o){if(!y.isLink(o.mode))throw new y.ErrnoError(28);return o.link}},stream_ops:{read(o,l,u,m,E){var A=o.node.contents;if(E>=o.node.usedBytes)return 0;var w=Math.min(o.node.usedBytes-E,m);return l.set(A.subarray(E,E+w),u),w},write(o,l,u,m,E,A){if(l.buffer===J.buffer&&(A=!1),!m)return 0;var w=o.node;return w.mtime=w.ctime=Date.now(),A?(w.contents=l.subarray(u,u+m),w.usedBytes=m):w.usedBytes===0&&E===0?(w.contents=l.slice(u,u+m),w.usedBytes=m):(ut.expandFileStorage(w,E+m),w.contents.set(l.subarray(u,u+m),E),w.usedBytes=Math.max(w.usedBytes,E+m)),m},llseek(o,l,u){var m=l;if(u===1?m+=o.position:u===2&&y.isFile(o.node.mode)&&(m+=o.node.usedBytes),m<0)throw new y.ErrnoError(28);return m},mmap(o,l,u,m,E){if(!y.isFile(o.node.mode))throw new y.ErrnoError(43);var A,w,R=o.node.contents;if(!(E&2)&&R.buffer===J.buffer)w=!1,A=R.byteOffset;else{if(w=!0,A=be(l),!A)throw new y.ErrnoError(48);R&&((u>0||u+l<R.length)&&(R.subarray?R=R.subarray(u,u+l):R=Array.prototype.slice.call(R,u,u+l)),J.set(R,A>>>0))}return{ptr:A,allocated:w}},msync(o,l,u,m,E){return ut.stream_ops.write(o,l,0,m,u,!1),0}}},Ut=o=>{if(typeof o!="string")return o;var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},u=l[o];if(typeof u>"u")throw new Error(`Unknown file open mode: ${o}`);return u},Lt=o=>(typeof o=="string"&&(o=It(o,!0)),o.subarray||(o=new Uint8Array(o)),o),Ht=(o,l)=>{var u=0;return o&&(u|=365),l&&(u|=146),u},ie=async o=>{var l=await g(o);return new Uint8Array(l)},re=(...o)=>y.createDataFile(...o),se=o=>o,oe=0,Ft=null,Oe=o=>{if(oe--,e.monitorRunDependencies?.(oe),oe==0&&Ft){var l=Ft;Ft=null,l()}},Fe=o=>{oe++,e.monitorRunDependencies?.(oe)},ui=[],or=async(o,l)=>{typeof Browser<"u"&&Browser.init();for(var u of ui)if(u.canHandle(l))return u.handle(o,l);return o},Yn=async(o,l,u,m,E,A,w,R)=>{var D=l?Se.resolve(xt.join2(o,l)):o,z=se(`cp ${D}`);Fe(z);try{var $=u;typeof u=="string"&&($=await ie(u)),$=await or($,D),R?.(),A||re(o,l,$,m,E,w)}finally{Oe(z)}},Vn=(o,l,u,m,E,A,w,R,D,z)=>{Yn(o,l,u,m,E,R,D,z).then(A).catch(w)},y={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(o){this.errno=o}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,l,u,m){o||(o=this),this.parent=o,this.mount=o.mount,this.id=y.nextInode++,this.name=l,this.mode=u,this.rdev=m,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return y.isDir(this.mode)}get isDevice(){return y.isChrdev(this.mode)}},lookupPath(o,l={}){if(!o)throw new y.ErrnoError(44);l.follow_mount??=!0,xt.isAbs(o)||(o=y.cwd()+"/"+o);t:for(var u=0;u<40;u++){for(var m=o.split("/").filter(z=>!!z),E=y.root,A="/",w=0;w<m.length;w++){var R=w===m.length-1;if(R&&l.parent)break;if(m[w]!=="."){if(m[w]===".."){if(A=xt.dirname(A),y.isRoot(E)){o=A+"/"+m.slice(w+1).join("/"),u--;continue t}else E=E.parent;continue}A=xt.join2(A,m[w]);try{E=y.lookupNode(E,m[w])}catch(z){if(z?.errno===44&&R&&l.noent_okay)return{path:A};throw z}if(y.isMountpoint(E)&&(!R||l.follow_mount)&&(E=E.mounted.root),y.isLink(E.mode)&&(!R||l.follow)){if(!E.node_ops.readlink)throw new y.ErrnoError(52);var D=E.node_ops.readlink(E);xt.isAbs(D)||(D=xt.dirname(A)+"/"+D),o=D+"/"+m.slice(w+1).join("/");continue t}}}return{path:A,node:E}}throw new y.ErrnoError(32)},getPath(o){for(var l;;){if(y.isRoot(o)){var u=o.mount.mountpoint;return l?u[u.length-1]!=="/"?`${u}/${l}`:u+l:u}l=l?`${o.name}/${l}`:o.name,o=o.parent}},hashName(o,l){for(var u=0,m=0;m<l.length;m++)u=(u<<5)-u+l.charCodeAt(m)|0;return(o+u>>>0)%y.nameTable.length},hashAddNode(o){var l=y.hashName(o.parent.id,o.name);o.name_next=y.nameTable[l],y.nameTable[l]=o},hashRemoveNode(o){var l=y.hashName(o.parent.id,o.name);if(y.nameTable[l]===o)y.nameTable[l]=o.name_next;else for(var u=y.nameTable[l];u;){if(u.name_next===o){u.name_next=o.name_next;break}u=u.name_next}},lookupNode(o,l){var u=y.mayLookup(o);if(u)throw new y.ErrnoError(u);for(var m=y.hashName(o.id,l),E=y.nameTable[m];E;E=E.name_next){var A=E.name;if(E.parent.id===o.id&&A===l)return E}return y.lookup(o,l)},createNode(o,l,u,m){var E=new y.FSNode(o,l,u,m);return y.hashAddNode(E),E},destroyNode(o){y.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var l=["r","w","rw"][o&3];return o&512&&(l+="w"),l},nodePermissions(o,l){return y.ignorePermissions?0:l.includes("r")&&!(o.mode&292)||l.includes("w")&&!(o.mode&146)||l.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!y.isDir(o.mode))return 54;var l=y.nodePermissions(o,"x");return l||(o.node_ops.lookup?0:2)},mayCreate(o,l){if(!y.isDir(o.mode))return 54;try{var u=y.lookupNode(o,l);return 20}catch{}return y.nodePermissions(o,"wx")},mayDelete(o,l,u){var m;try{m=y.lookupNode(o,l)}catch(A){return A.errno}var E=y.nodePermissions(o,"wx");if(E)return E;if(u){if(!y.isDir(m.mode))return 54;if(y.isRoot(m)||y.getPath(m)===y.cwd())return 10}else if(y.isDir(m.mode))return 31;return 0},mayOpen(o,l){if(!o)return 44;if(y.isLink(o.mode))return 32;var u=y.flagsToPermissionString(l);return y.isDir(o.mode)&&(u!=="r"||l&576)?31:y.nodePermissions(o,u)},checkOpExists(o,l){if(!o)throw new y.ErrnoError(l);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=y.MAX_OPEN_FDS;o++)if(!y.streams[o])return o;throw new y.ErrnoError(33)},getStreamChecked(o){var l=y.getStream(o);if(!l)throw new y.ErrnoError(8);return l},getStream:o=>y.streams[o],createStream(o,l=-1){return o=Object.assign(new y.FSStream,o),l==-1&&(l=y.nextfd()),o.fd=l,y.streams[l]=o,o},closeStream(o){y.streams[o]=null},dupStream(o,l=-1){var u=y.createStream(o,l);return u.stream_ops?.dup?.(u),u},doSetAttr(o,l,u){var m=o?.stream_ops.setattr,E=m?o:l;m??=l.node_ops.setattr,y.checkOpExists(m,63);try{m(E,u)}catch(A){throw A instanceof RangeError?new y.ErrnoError(22):A}},chrdev_stream_ops:{open(o){var l=y.getDevice(o.node.rdev);o.stream_ops=l.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new y.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,l)=>o<<8|l,registerDevice(o,l){y.devices[o]={stream_ops:l}},getDevice:o=>y.devices[o],getMounts(o){for(var l=[],u=[o];u.length;){var m=u.pop();l.push(m),u.push(...m.mounts)}return l},syncfs(o,l){typeof o=="function"&&(l=o,o=!1),y.syncFSRequests++,y.syncFSRequests>1&&T(`warning: ${y.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var u=y.getMounts(y.root.mount),m=0;function E(R){return y.syncFSRequests--,l(R)}function A(R){if(R)return A.errored?void 0:(A.errored=!0,E(R));++m>=u.length&&E(null)}for(var w of u)w.type.syncfs?w.type.syncfs(w,o,A):A(null)},mount(o,l,u){var m=u==="/",E=!u,A;if(m&&y.root)throw new y.ErrnoError(10);if(!m&&!E){var w=y.lookupPath(u,{follow_mount:!1});if(u=w.path,A=w.node,y.isMountpoint(A))throw new y.ErrnoError(10);if(!y.isDir(A.mode))throw new y.ErrnoError(54)}var R={type:o,opts:l,mountpoint:u,mounts:[]},D=o.mount(R);return D.mount=R,R.root=D,m?y.root=D:A&&(A.mounted=R,A.mount&&A.mount.mounts.push(R)),D},unmount(o){var l=y.lookupPath(o,{follow_mount:!1});if(!y.isMountpoint(l.node))throw new y.ErrnoError(28);var u=l.node,m=u.mounted,E=y.getMounts(m);for(var[A,w]of Object.entries(y.nameTable))for(;w;){var R=w.name_next;E.includes(w.mount)&&y.destroyNode(w),w=R}u.mounted=null;var D=u.mount.mounts.indexOf(m);u.mount.mounts.splice(D,1)},lookup(o,l){return o.node_ops.lookup(o,l)},mknod(o,l,u){var m=y.lookupPath(o,{parent:!0}),E=m.node,A=xt.basename(o);if(!A)throw new y.ErrnoError(28);if(A==="."||A==="..")throw new y.ErrnoError(20);var w=y.mayCreate(E,A);if(w)throw new y.ErrnoError(w);if(!E.node_ops.mknod)throw new y.ErrnoError(63);return E.node_ops.mknod(E,A,l,u)},statfs(o){return y.statfsNode(y.lookupPath(o,{follow:!0}).node)},statfsStream(o){return y.statfsNode(o.node)},statfsNode(o){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:y.nextInode,ffree:y.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(l,o.node_ops.statfs(o.mount.opts.root)),l},create(o,l=438){return l&=4095,l|=32768,y.mknod(o,l,0)},mkdir(o,l=511){return l&=1023,l|=16384,y.mknod(o,l,0)},mkdirTree(o,l){var u=o.split("/"),m="";for(var E of u)if(E){(m||xt.isAbs(o))&&(m+="/"),m+=E;try{y.mkdir(m,l)}catch(A){if(A.errno!=20)throw A}}},mkdev(o,l,u){return typeof u>"u"&&(u=l,l=438),l|=8192,y.mknod(o,l,u)},symlink(o,l){if(!Se.resolve(o))throw new y.ErrnoError(44);var u=y.lookupPath(l,{parent:!0}),m=u.node;if(!m)throw new y.ErrnoError(44);var E=xt.basename(l),A=y.mayCreate(m,E);if(A)throw new y.ErrnoError(A);if(!m.node_ops.symlink)throw new y.ErrnoError(63);return m.node_ops.symlink(m,E,o)},rename(o,l){var u=xt.dirname(o),m=xt.dirname(l),E=xt.basename(o),A=xt.basename(l),w,R,D;if(w=y.lookupPath(o,{parent:!0}),R=w.node,w=y.lookupPath(l,{parent:!0}),D=w.node,!R||!D)throw new y.ErrnoError(44);if(R.mount!==D.mount)throw new y.ErrnoError(75);var z=y.lookupNode(R,E),$=Se.relative(o,m);if($.charAt(0)!==".")throw new y.ErrnoError(28);if($=Se.relative(l,u),$.charAt(0)!==".")throw new y.ErrnoError(55);var ft;try{ft=y.lookupNode(D,A)}catch{}if(z!==ft){var rt=y.isDir(z.mode),tt=y.mayDelete(R,E,rt);if(tt)throw new y.ErrnoError(tt);if(tt=ft?y.mayDelete(D,A,rt):y.mayCreate(D,A),tt)throw new y.ErrnoError(tt);if(!R.node_ops.rename)throw new y.ErrnoError(63);if(y.isMountpoint(z)||ft&&y.isMountpoint(ft))throw new y.ErrnoError(10);if(D!==R&&(tt=y.nodePermissions(R,"w"),tt))throw new y.ErrnoError(tt);y.hashRemoveNode(z);try{R.node_ops.rename(z,D,A),z.parent=D}catch(mt){throw mt}finally{y.hashAddNode(z)}}},rmdir(o){var l=y.lookupPath(o,{parent:!0}),u=l.node,m=xt.basename(o),E=y.lookupNode(u,m),A=y.mayDelete(u,m,!0);if(A)throw new y.ErrnoError(A);if(!u.node_ops.rmdir)throw new y.ErrnoError(63);if(y.isMountpoint(E))throw new y.ErrnoError(10);u.node_ops.rmdir(u,m),y.destroyNode(E)},readdir(o){var l=y.lookupPath(o,{follow:!0}),u=l.node,m=y.checkOpExists(u.node_ops.readdir,54);return m(u)},unlink(o){var l=y.lookupPath(o,{parent:!0}),u=l.node;if(!u)throw new y.ErrnoError(44);var m=xt.basename(o),E=y.lookupNode(u,m),A=y.mayDelete(u,m,!1);if(A)throw new y.ErrnoError(A);if(!u.node_ops.unlink)throw new y.ErrnoError(63);if(y.isMountpoint(E))throw new y.ErrnoError(10);u.node_ops.unlink(u,m),y.destroyNode(E)},readlink(o){var l=y.lookupPath(o),u=l.node;if(!u)throw new y.ErrnoError(44);if(!u.node_ops.readlink)throw new y.ErrnoError(28);return u.node_ops.readlink(u)},stat(o,l){var u=y.lookupPath(o,{follow:!l}),m=u.node,E=y.checkOpExists(m.node_ops.getattr,63);return E(m)},fstat(o){var l=y.getStreamChecked(o),u=l.node,m=l.stream_ops.getattr,E=m?l:u;return m??=u.node_ops.getattr,y.checkOpExists(m,63),m(E)},lstat(o){return y.stat(o,!0)},doChmod(o,l,u,m){y.doSetAttr(o,l,{mode:u&4095|l.mode&-4096,ctime:Date.now(),dontFollow:m})},chmod(o,l,u){var m;if(typeof o=="string"){var E=y.lookupPath(o,{follow:!u});m=E.node}else m=o;y.doChmod(null,m,l,u)},lchmod(o,l){y.chmod(o,l,!0)},fchmod(o,l){var u=y.getStreamChecked(o);y.doChmod(u,u.node,l,!1)},doChown(o,l,u){y.doSetAttr(o,l,{timestamp:Date.now(),dontFollow:u})},chown(o,l,u,m){var E;if(typeof o=="string"){var A=y.lookupPath(o,{follow:!m});E=A.node}else E=o;y.doChown(null,E,m)},lchown(o,l,u){y.chown(o,l,u,!0)},fchown(o,l,u){var m=y.getStreamChecked(o);y.doChown(m,m.node,!1)},doTruncate(o,l,u){if(y.isDir(l.mode))throw new y.ErrnoError(31);if(!y.isFile(l.mode))throw new y.ErrnoError(28);var m=y.nodePermissions(l,"w");if(m)throw new y.ErrnoError(m);y.doSetAttr(o,l,{size:u,timestamp:Date.now()})},truncate(o,l){if(l<0)throw new y.ErrnoError(28);var u;if(typeof o=="string"){var m=y.lookupPath(o,{follow:!0});u=m.node}else u=o;y.doTruncate(null,u,l)},ftruncate(o,l){var u=y.getStreamChecked(o);if(l<0||(u.flags&2097155)===0)throw new y.ErrnoError(28);y.doTruncate(u,u.node,l)},utime(o,l,u){var m=y.lookupPath(o,{follow:!0}),E=m.node,A=y.checkOpExists(E.node_ops.setattr,63);A(E,{atime:l,mtime:u})},open(o,l,u=438){if(o==="")throw new y.ErrnoError(44);l=Ut(l),l&64?u=u&4095|32768:u=0;var m,E;if(typeof o=="object")m=o;else{E=o.endsWith("/");var A=y.lookupPath(o,{follow:!(l&131072),noent_okay:!0});m=A.node,o=A.path}var w=!1;if(l&64)if(m){if(l&128)throw new y.ErrnoError(20)}else{if(E)throw new y.ErrnoError(31);m=y.mknod(o,u|511,0),w=!0}if(!m)throw new y.ErrnoError(44);if(y.isChrdev(m.mode)&&(l&=-513),l&65536&&!y.isDir(m.mode))throw new y.ErrnoError(54);if(!w){var R=y.mayOpen(m,l);if(R)throw new y.ErrnoError(R)}l&512&&!w&&y.truncate(m,0),l&=-131713;var D=y.createStream({node:m,path:y.getPath(m),flags:l,seekable:!0,position:0,stream_ops:m.stream_ops,ungotten:[],error:!1});return D.stream_ops.open&&D.stream_ops.open(D),w&&y.chmod(m,u&511),D},close(o){if(y.isClosed(o))throw new y.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(l){throw l}finally{y.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,l,u){if(y.isClosed(o))throw new y.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new y.ErrnoError(70);if(u!=0&&u!=1&&u!=2)throw new y.ErrnoError(28);return o.position=o.stream_ops.llseek(o,l,u),o.ungotten=[],o.position},read(o,l,u,m,E){if(m<0||E<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===1)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.read)throw new y.ErrnoError(28);var A=typeof E<"u";if(!A)E=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var w=o.stream_ops.read(o,l,u,m,E);return A||(o.position+=w),w},write(o,l,u,m,E,A){if(m<0||E<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===0)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.write)throw new y.ErrnoError(28);o.seekable&&o.flags&1024&&y.llseek(o,0,2);var w=typeof E<"u";if(!w)E=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var R=o.stream_ops.write(o,l,u,m,E,A);return w||(o.position+=R),R},mmap(o,l,u,m,E){if((m&2)!==0&&(E&2)===0&&(o.flags&2097155)!==2)throw new y.ErrnoError(2);if((o.flags&2097155)===1)throw new y.ErrnoError(2);if(!o.stream_ops.mmap)throw new y.ErrnoError(43);if(!l)throw new y.ErrnoError(28);return o.stream_ops.mmap(o,l,u,m,E)},msync(o,l,u,m,E){return o.stream_ops.msync?o.stream_ops.msync(o,l,u,m,E):0},ioctl(o,l,u){if(!o.stream_ops.ioctl)throw new y.ErrnoError(59);return o.stream_ops.ioctl(o,l,u)},readFile(o,l={}){l.flags=l.flags??0,l.encoding=l.encoding??"binary",l.encoding!=="utf8"&&l.encoding!=="binary"&&B(`Invalid encoding type "${l.encoding}"`);var u=y.open(o,l.flags),m=y.stat(o),E=m.size,A=new Uint8Array(E);return y.read(u,A,0,E,0),l.encoding==="utf8"&&(A=ye(A)),y.close(u),A},writeFile(o,l,u={}){u.flags=u.flags??577;var m=y.open(o,u.flags,u.mode);l=Lt(l),y.write(m,l,0,l.byteLength,void 0,u.canOwn),y.close(m)},cwd:()=>y.currentPath,chdir(o){var l=y.lookupPath(o,{follow:!0});if(l.node===null)throw new y.ErrnoError(44);if(!y.isDir(l.node.mode))throw new y.ErrnoError(54);var u=y.nodePermissions(l.node,"x");if(u)throw new y.ErrnoError(u);y.currentPath=l.path},createDefaultDirectories(){y.mkdir("/tmp"),y.mkdir("/home"),y.mkdir("/home/web_user")},createDefaultDevices(){y.mkdir("/dev"),y.registerDevice(y.makedev(1,3),{read:()=>0,write:(m,E,A,w,R)=>w,llseek:()=>0}),y.mkdev("/dev/null",y.makedev(1,3)),Vt.register(y.makedev(5,0),Vt.default_tty_ops),Vt.register(y.makedev(6,0),Vt.default_tty1_ops),y.mkdev("/dev/tty",y.makedev(5,0)),y.mkdev("/dev/tty1",y.makedev(6,0));var o=new Uint8Array(1024),l=0,u=()=>(l===0&&(te(o),l=o.byteLength),o[--l]);y.createDevice("/dev","random",u),y.createDevice("/dev","urandom",u),y.mkdir("/dev/shm"),y.mkdir("/dev/shm/tmp")},createSpecialDirectories(){y.mkdir("/proc");var o=y.mkdir("/proc/self");y.mkdir("/proc/self/fd"),y.mount({mount(){var l=y.createNode(o,"fd",16895,73);return l.stream_ops={llseek:ut.stream_ops.llseek},l.node_ops={lookup(u,m){var E=+m,A=y.getStreamChecked(E),w={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>A.path},id:E+1};return w.parent=w,w},readdir(){return Array.from(y.streams.entries()).filter(([u,m])=>m).map(([u,m])=>u.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(o,l,u){o?y.createDevice("/dev","stdin",o):y.symlink("/dev/tty","/dev/stdin"),l?y.createDevice("/dev","stdout",null,l):y.symlink("/dev/tty","/dev/stdout"),u?y.createDevice("/dev","stderr",null,u):y.symlink("/dev/tty1","/dev/stderr");var m=y.open("/dev/stdin",0),E=y.open("/dev/stdout",1),A=y.open("/dev/stderr",1)},staticInit(){y.nameTable=new Array(4096),y.mount(ut,{},"/"),y.createDefaultDirectories(),y.createDefaultDevices(),y.createSpecialDirectories(),y.filesystems={MEMFS:ut}},init(o,l,u){y.initialized=!0,o??=e.stdin,l??=e.stdout,u??=e.stderr,y.createStandardStreams(o,l,u)},quit(){y.initialized=!1;for(var o of y.streams)o&&y.close(o)},findObject(o,l){var u=y.analyzePath(o,l);return u.exists?u.object:null},analyzePath(o,l){try{var u=y.lookupPath(o,{follow:!l});o=u.path}catch{}var m={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var u=y.lookupPath(o,{parent:!0});m.parentExists=!0,m.parentPath=u.path,m.parentObject=u.node,m.name=xt.basename(o),u=y.lookupPath(o,{follow:!l}),m.exists=!0,m.path=u.path,m.object=u.node,m.name=u.node.name,m.isRoot=u.path==="/"}catch(E){m.error=E.errno}return m},createPath(o,l,u,m){o=typeof o=="string"?o:y.getPath(o);for(var E=l.split("/").reverse();E.length;){var A=E.pop();if(A){var w=xt.join2(o,A);try{y.mkdir(w)}catch(R){if(R.errno!=20)throw R}o=w}}return w},createFile(o,l,u,m,E){var A=xt.join2(typeof o=="string"?o:y.getPath(o),l),w=Ht(m,E);return y.create(A,w)},createDataFile(o,l,u,m,E,A){var w=l;o&&(o=typeof o=="string"?o:y.getPath(o),w=l?xt.join2(o,l):o);var R=Ht(m,E),D=y.create(w,R);if(u){u=Lt(u),y.chmod(D,R|146);var z=y.open(D,577);y.write(z,u,0,u.length,0,A),y.close(z),y.chmod(D,R)}},createDevice(o,l,u,m){var E=xt.join2(typeof o=="string"?o:y.getPath(o),l),A=Ht(!!u,!!m);y.createDevice.major??=64;var w=y.makedev(y.createDevice.major++,0);return y.registerDevice(w,{open(R){R.seekable=!1},close(R){m?.buffer?.length&&m(10)},read(R,D,z,$,ft){for(var rt=0,tt=0;tt<$;tt++){var mt;try{mt=u()}catch{throw new y.ErrnoError(29)}if(mt===void 0&&rt===0)throw new y.ErrnoError(6);if(mt==null)break;rt++,D[z+tt]=mt}return rt&&(R.node.atime=Date.now()),rt},write(R,D,z,$,ft){for(var rt=0;rt<$;rt++)try{m(D[z+rt])}catch{throw new y.ErrnoError(29)}return $&&(R.node.mtime=R.node.ctime=Date.now()),rt}}),y.mkdev(E,A,w)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(globalThis.XMLHttpRequest)B("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{o.contents=x(o.url)}catch{throw new y.ErrnoError(29)}},createLazyFile(o,l,u,m,E){class A{lengthKnown=!1;chunks=[];get(rt){if(!(rt>this.length-1||rt<0)){var tt=rt%this.chunkSize,mt=rt/this.chunkSize|0;return this.getter(mt)[tt]}}setDataGetter(rt){this.getter=rt}cacheLength(){var rt=new XMLHttpRequest;rt.open("HEAD",u,!1),rt.send(null),rt.status>=200&&rt.status<300||rt.status===304||B("Couldn't load "+u+". Status: "+rt.status);var tt=Number(rt.getResponseHeader("Content-length")),mt,Ct=(mt=rt.getResponseHeader("Accept-Ranges"))&&mt==="bytes",Xt=(mt=rt.getResponseHeader("Content-Encoding"))&&mt==="gzip",Yt=1024*1024;Ct||(Yt=tt);var le=(Pe,Ke)=>{Pe>Ke&&B(`invalid range (${Pe}, ${Ke}) or no bytes requested!`),Ke>tt-1&&B(`only ${tt} bytes available! programmer error!`);var qt=new XMLHttpRequest;return qt.open("GET",u,!1),tt!==Yt&&qt.setRequestHeader("Range","bytes="+Pe+"-"+Ke),qt.responseType="arraybuffer",qt.overrideMimeType&&qt.overrideMimeType("text/plain; charset=x-user-defined"),qt.send(null),qt.status>=200&&qt.status<300||qt.status===304||B("Couldn't load "+u+". Status: "+qt.status),qt.response!==void 0?new Uint8Array(qt.response||[]):It(qt.responseText??"",!0)},jt=this;jt.setDataGetter(Pe=>{var Ke=Pe*Yt,qt=(Pe+1)*Yt-1;return qt=Math.min(qt,tt-1),typeof jt.chunks[Pe]>"u"&&(jt.chunks[Pe]=le(Ke,qt)),typeof jt.chunks[Pe]>"u"&&B("doXHR failed!"),jt.chunks[Pe]}),(Xt||!tt)&&(Yt=tt=1,tt=this.getter(0).length,Yt=tt,M("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=tt,this._chunkSize=Yt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){r||B("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var w=new A,R={isDevice:!1,contents:w}}else var R={isDevice:!1,url:u};var D=y.createFile(o,l,R,m,E);R.contents?D.contents=R.contents:R.url&&(D.contents=null,D.url=R.url),Object.defineProperties(D,{usedBytes:{get:function(){return this.contents.length}}});var z={};for(let[ft,rt]of Object.entries(D.stream_ops))z[ft]=(...tt)=>(y.forceLoadFile(D),rt(...tt));function $(ft,rt,tt,mt,Ct){var Xt=ft.node.contents;if(Ct>=Xt.length)return 0;var Yt=Math.min(Xt.length-Ct,mt);if(Xt.slice)for(var le=0;le<Yt;le++)rt[tt+le]=Xt[Ct+le];else for(var le=0;le<Yt;le++)rt[tt+le]=Xt.get(Ct+le);return Yt}return z.read=(ft,rt,tt,mt,Ct)=>(y.forceLoadFile(D),$(ft,rt,tt,mt,Ct)),z.mmap=(ft,rt,tt,mt,Ct)=>{y.forceLoadFile(D);var Xt=be(rt);if(!Xt)throw new y.ErrnoError(48);return $(ft,J,Xt,rt,tt),{ptr:Xt,allocated:!0}},D.stream_ops=z,D}},Pt=(o,l,u)=>(o>>>=0,o?ye(vt,o,l,u):""),wt={currentUmask:18,calculateAt(o,l,u){if(xt.isAbs(l))return l;var m;if(o===-100)m=y.cwd();else{var E=wt.getStreamFromFD(o);m=E.path}if(l.length==0){if(!u)throw new y.ErrnoError(44);return m}return m+"/"+l},writeStat(o,l){H[o>>>2>>>0]=l.dev,H[o+4>>>2>>>0]=l.mode,H[o+8>>>2>>>0]=l.nlink,H[o+12>>>2>>>0]=l.uid,H[o+16>>>2>>>0]=l.gid,H[o+20>>>2>>>0]=l.rdev,W[o+24>>>3>>>0]=BigInt(l.size),it[o+32>>>2>>>0]=4096,it[o+36>>>2>>>0]=l.blocks;var u=l.atime.getTime(),m=l.mtime.getTime(),E=l.ctime.getTime();return W[o+40>>>3>>>0]=BigInt(Math.floor(u/1e3)),H[o+48>>>2>>>0]=u%1e3*1e3*1e3,W[o+56>>>3>>>0]=BigInt(Math.floor(m/1e3)),H[o+64>>>2>>>0]=m%1e3*1e3*1e3,W[o+72>>>3>>>0]=BigInt(Math.floor(E/1e3)),H[o+80>>>2>>>0]=E%1e3*1e3*1e3,W[o+88>>>3>>>0]=BigInt(l.ino),0},writeStatFs(o,l){H[o+4>>>2>>>0]=l.bsize,H[o+60>>>2>>>0]=l.bsize,W[o+8>>>3>>>0]=BigInt(l.blocks),W[o+16>>>3>>>0]=BigInt(l.bfree),W[o+24>>>3>>>0]=BigInt(l.bavail),W[o+32>>>3>>>0]=BigInt(l.files),W[o+40>>>3>>>0]=BigInt(l.ffree),H[o+48>>>2>>>0]=l.fsid,H[o+64>>>2>>>0]=l.flags,H[o+56>>>2>>>0]=l.namelen},doMsync(o,l,u,m,E){if(!y.isFile(l.node.mode))throw new y.ErrnoError(43);if(m&2)return 0;var A=vt.slice(o,o+u);y.msync(l,A,E,u,m)},getStreamFromFD(o){var l=y.getStreamChecked(o);return l},varargs:void 0,getStr(o){var l=Pt(o);return l}};function fi(o,l,u){u>>>=0,wt.varargs=u;try{var m=wt.getStreamFromFD(o);switch(l){case 0:{var E=Jt();if(E<0)return-28;for(;y.streams[E];)E++;var A;return A=y.dupStream(m,E),A.fd}case 1:case 2:return 0;case 3:return m.flags;case 4:{var E=Jt(),w=289792;return m.flags=m.flags&~w|E&w,0}case 12:{var E=Qt(),R=0;return Rt[E+R>>>1>>>0]=2,0}case 13:case 14:return 0}return-28}catch(D){if(typeof y>"u"||D.name!=="ErrnoError")throw D;return-D.errno}}function ar(o,l){l>>>=0;try{return wt.writeStat(l,y.fstat(o))}catch(u){if(typeof y>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function lr(o,l,u){u>>>=0,wt.varargs=u;try{var m=wt.getStreamFromFD(o);switch(l){case 21509:return m.tty?0:-59;case 21505:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tcgets){var E=m.tty.ops.ioctl_tcgets(m),A=Qt();it[A>>>2>>>0]=E.c_iflag||0,it[A+4>>>2>>>0]=E.c_oflag||0,it[A+8>>>2>>>0]=E.c_cflag||0,it[A+12>>>2>>>0]=E.c_lflag||0;for(var w=0;w<32;w++)J[A+w+17>>>0]=E.c_cc[w]||0;return 0}return 0}case 21510:case 21511:case 21512:return m.tty?0:-59;case 21506:case 21507:case 21508:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tcsets){for(var A=Qt(),R=it[A>>>2>>>0],D=it[A+4>>>2>>>0],z=it[A+8>>>2>>>0],$=it[A+12>>>2>>>0],ft=[],w=0;w<32;w++)ft.push(J[A+w+17>>>0]);return m.tty.ops.ioctl_tcsets(m.tty,l,{c_iflag:R,c_oflag:D,c_cflag:z,c_lflag:$,c_cc:ft})}return 0}case 21519:{if(!m.tty)return-59;var A=Qt();return it[A>>>2>>>0]=0,0}case 21520:return m.tty?-28:-59;case 21537:case 21531:{var A=Qt();return y.ioctl(m,l,A)}case 21523:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tiocgwinsz){var rt=m.tty.ops.ioctl_tiocgwinsz(m.tty),A=Qt();Rt[A>>>1>>>0]=rt[0],Rt[A+2>>>1>>>0]=rt[1]}return 0}case 21524:return m.tty?0:-59;case 21515:return m.tty?0:-59;default:return-28}}catch(tt){if(typeof y>"u"||tt.name!=="ErrnoError")throw tt;return-tt.errno}}function Hn(o,l){o>>>=0,l>>>=0;try{return o=wt.getStr(o),wt.writeStat(l,y.lstat(o))}catch(u){if(typeof y>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}function cr(o,l,u,m){l>>>=0,u>>>=0;try{l=wt.getStr(l);var E=m&256,A=m&4096;return m=m&-6401,l=wt.calculateAt(o,l,A),wt.writeStat(u,E?y.lstat(l):y.stat(l))}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return-w.errno}}function dr(o,l,u,m){l>>>=0,m>>>=0,wt.varargs=m;try{l=wt.getStr(l),l=wt.calculateAt(o,l);var E=m?Jt():0;return u&64&&(E&=~wt.currentUmask),y.open(l,u,E).fd}catch(A){if(typeof y>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function pi(o,l){o>>>=0,l>>>=0;try{return o=wt.getStr(o),wt.writeStat(l,y.stat(o))}catch(u){if(typeof y>"u"||u.name!=="ErrnoError")throw u;return-u.errno}}var He=()=>B(""),Ot=o=>{o>>>=0;for(var l="";;){var u=vt[o++>>>0];if(!u)return l;l+=String.fromCharCode(u)}},Xe={},$e={},An={},Sn=class extends Error{constructor(l){super(l),this.name="BindingError"}},At=o=>{throw new Sn(o)};function Xn(o,l,u={}){var m=l.name;if(o||At(`type "${m}" must have a positive integer typeid pointer`),$e.hasOwnProperty(o)){if(u.ignoreDuplicateRegistrations)return;At(`Cannot register type '${m}' twice`)}if($e[o]=l,delete An[o],Xe.hasOwnProperty(o)){var E=Xe[o];delete Xe[o],E.forEach(A=>A())}}function ae(o,l,u={}){return Xn(o,l,u)}var $n=(o,l,u)=>{switch(l){case 1:return u?m=>J[m>>>0]:m=>vt[m>>>0];case 2:return u?m=>Rt[m>>>1>>>0]:m=>ot[m>>>1>>>0];case 4:return u?m=>it[m>>>2>>>0]:m=>H[m>>>2>>>0];case 8:return u?m=>W[m>>>3>>>0]:m=>yt[m>>>3>>>0];default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},ga=function(o,l,u,m,E){o>>>=0,l>>>=0,u>>>=0,l=Ot(l);let A=m===0n,w=R=>R;if(A){let R=u*8;w=D=>BigInt.asUintN(R,D),E=w(E)}ae(o,{name:l,fromWireType:w,toWireType:(R,D)=>(typeof D=="number"&&(D=BigInt(D)),D),readValueFromPointer:$n(l,u,!A),destructorFunction:null})};function ya(o,l,u,m){o>>>=0,l>>>=0,l=Ot(l),ae(o,{name:l,fromWireType:function(E){return!!E},toWireType:function(E,A){return A?u:m},readValueFromPointer:function(E){return this.fromWireType(vt[E>>>0])},destructorFunction:null})}var va=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),hr=o=>{function l(u){return u.$$.ptrType.registeredClass.name}At(l(o)+" instance already deleted")},ur=!1,Cs=o=>{},xa=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},Is=o=>{o.count.value-=1;var l=o.count.value===0;l&&xa(o)},qn=o=>globalThis.FinalizationRegistry?(ur=new FinalizationRegistry(l=>{Is(l.$$)}),qn=l=>{var u=l.$$,m=!!u.smartPtr;if(m){var E={$$:u};ur.register(l,E,l)}return l},Cs=l=>ur.unregister(l),qn(o)):(qn=l=>l,o),_i=[],Ea=()=>{for(;_i.length;){var o=_i.pop();o.$$.deleteScheduled=!1,o.delete()}},Ps,Ma=()=>{let o=mi.prototype;Object.assign(o,{isAliasOf(u){if(!(this instanceof mi)||!(u instanceof mi))return!1;var m=this.$$.ptrType.registeredClass,E=this.$$.ptr;u.$$=u.$$;for(var A=u.$$.ptrType.registeredClass,w=u.$$.ptr;m.baseClass;)E=m.upcast(E),m=m.baseClass;for(;A.baseClass;)w=A.upcast(w),A=A.baseClass;return m===A&&E===w},clone(){if(this.$$.ptr||hr(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var u=qn(Object.create(Object.getPrototypeOf(this),{$$:{value:va(this.$$)}}));return u.$$.count.value+=1,u.$$.deleteScheduled=!1,u},delete(){this.$$.ptr||hr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&At("Object already scheduled for deletion"),Cs(this),Is(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||hr(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&At("Object already scheduled for deletion"),_i.push(this),_i.length===1&&Ps&&Ps(Ea),this.$$.deleteScheduled=!0,this}});let l=Symbol.dispose;l&&(o[l]=o.delete)};function mi(){}var gi=(o,l)=>Object.defineProperty(l,"name",{value:o}),Rs={},Aa=(o,l,u)=>{if(o[l].overloadTable===void 0){var m=o[l];o[l]=function(...E){return o[l].overloadTable.hasOwnProperty(E.length)||At(`Function '${u}' called with an invalid number of arguments (${E.length}) - expects one of (${o[l].overloadTable})!`),o[l].overloadTable[E.length].apply(this,E)},o[l].overloadTable=[],o[l].overloadTable[m.argCount]=m}},Kn=(o,l,u)=>{e.hasOwnProperty(o)?((u===void 0||e[o].overloadTable!==void 0&&e[o].overloadTable[u]!==void 0)&&At(`Cannot register public name '${o}' twice`),Aa(e,o,o),e[o].overloadTable.hasOwnProperty(u)&&At(`Cannot register multiple overloads of a function with the same number of arguments (${u})!`),e[o].overloadTable[u]=l):(e[o]=l,e[o].argCount=u)},Sa=48,Ta=57,ba=o=>{o=o.replace(/[^a-zA-Z0-9_]/g,"$");var l=o.charCodeAt(0);return l>=Sa&&l<=Ta?`_${o}`:o};function wa(o,l,u,m,E,A,w,R){this.name=o,this.constructor=l,this.instancePrototype=u,this.rawDestructor=m,this.baseClass=E,this.getActualType=A,this.upcast=w,this.downcast=R,this.pureVirtualFunctions=[]}var yi=(o,l,u)=>{for(;l!==u;)l.upcast||At(`Expected null or instance of ${u.name}, got an instance of ${l.name}`),o=l.upcast(o),l=l.baseClass;return o},fr=o=>{if(o===null)return"null";var l=typeof o;return l==="object"||l==="array"||l==="function"?o.toString():""+o};function Ca(o,l){if(l===null)return this.isReference&&At(`null is not a valid ${this.name}`),0;l.$$||At(`Cannot pass "${fr(l)}" as a ${this.name}`),l.$$.ptr||At(`Cannot pass deleted object as a pointer of type ${this.name}`);var u=l.$$.ptrType.registeredClass,m=yi(l.$$.ptr,u,this.registeredClass);return m}function Ia(o,l){var u;if(l===null)return this.isReference&&At(`null is not a valid ${this.name}`),this.isSmartPointer?(u=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,u),u):0;(!l||!l.$$)&&At(`Cannot pass "${fr(l)}" as a ${this.name}`),l.$$.ptr||At(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&At(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var m=l.$$.ptrType.registeredClass;if(u=yi(l.$$.ptr,m,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&At("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?u=l.$$.smartPtr:At(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:u=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)u=l.$$.smartPtr;else{var E=l.clone();u=this.rawShare(u,ve.toHandle(()=>E.delete())),o!==null&&o.push(this.rawDestructor,u)}break;default:At("Unsupported sharing policy")}return u}function Pa(o,l){if(l===null)return this.isReference&&At(`null is not a valid ${this.name}`),0;l.$$||At(`Cannot pass "${fr(l)}" as a ${this.name}`),l.$$.ptr||At(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&At(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var u=l.$$.ptrType.registeredClass,m=yi(l.$$.ptr,u,this.registeredClass);return m}function vi(o){return this.fromWireType(H[o>>>2>>>0])}var Ls=(o,l,u)=>{if(l===u)return o;if(u.baseClass===void 0)return null;var m=Ls(o,l,u.baseClass);return m===null?null:u.downcast(m)},Ra={},La=(o,l)=>{for(l===void 0&&At("ptr should not be undefined");o.baseClass;)l=o.upcast(l),o=o.baseClass;return l},Da=(o,l)=>(l=La(o,l),Ra[l]),Na=class extends Error{constructor(l){super(l),this.name="InternalError"}},xi=o=>{throw new Na(o)},Ei=(o,l)=>{(!l.ptrType||!l.ptr)&&xi("makeClassHandle requires ptr and ptrType");var u=!!l.smartPtrType,m=!!l.smartPtr;return u!==m&&xi("Both smartPtrType and smartPtr must be specified"),l.count={value:1},qn(Object.create(o,{$$:{value:l,writable:!0}}))};function Ua(o){var l=this.getPointee(o);if(!l)return this.destructor(o),null;var u=Da(this.registeredClass,l);if(u!==void 0){if(u.$$.count.value===0)return u.$$.ptr=l,u.$$.smartPtr=o,u.clone();var m=u.clone();return this.destructor(o),m}function E(){return this.isSmartPointer?Ei(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:o}):Ei(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var A=this.registeredClass.getActualType(l),w=Rs[A];if(!w)return E.call(this);var R;this.isConst?R=w.constPointerType:R=w.pointerType;var D=Ls(l,this.registeredClass,R.registeredClass);return D===null?E.call(this):this.isSmartPointer?Ei(R.registeredClass.instancePrototype,{ptrType:R,ptr:D,smartPtrType:this,smartPtr:o}):Ei(R.registeredClass.instancePrototype,{ptrType:R,ptr:D})}var Oa=()=>{Object.assign(Mi.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},readValueFromPointer:vi,fromWireType:Ua})};function Mi(o,l,u,m,E,A,w,R,D,z,$){this.name=o,this.registeredClass=l,this.isReference=u,this.isConst=m,this.isSmartPointer=E,this.pointeeType=A,this.sharingPolicy=w,this.rawGetPointee=R,this.rawConstructor=D,this.rawShare=z,this.rawDestructor=$,!E&&l.baseClass===void 0?m?(this.toWireType=Ca,this.destructorFunction=null):(this.toWireType=Pa,this.destructorFunction=null):this.toWireType=Ia}var Ds=(o,l,u)=>{e.hasOwnProperty(o)||xi("Replacing nonexistent public symbol"),e[o].overloadTable!==void 0&&u!==void 0?e[o].overloadTable[u]=l:(e[o]=l,e[o].argCount=u)},Ns=[],Us=o=>{var l=Ns[o];return l||(Ns[o]=l=Ks.get(o)),l},Fa=(o,l,u=[],m=!1)=>{var E=Us(l),A=E(...u);function w(R){return o[0]=="p"?R>>>0:R}return w(A)},Ba=(o,l,u=!1)=>(...m)=>Fa(o,l,m,u),fn=(o,l,u=!1)=>{o=Ot(o);function m(){if(o.includes("p"))return Ba(o,l,u);var A=Us(l);return A}var E=m();return typeof E!="function"&&At(`unknown function pointer with signature ${o}: ${l}`),E};class Ga extends Error{}var Os=o=>{var l=Hs(o),u=Ot(l);return qe(l),u},Ai=(o,l)=>{var u=[],m={};function E(A){if(!m[A]&&!$e[A]){if(An[A]){An[A].forEach(E);return}u.push(A),m[A]=!0}}throw l.forEach(E),new Ga(`${o}: `+u.map(Os).join([", "]))},Si=(o,l,u)=>{o.forEach(R=>An[R]=l);function m(R){var D=u(R);D.length!==o.length&&xi("Mismatched type converter count");for(var z=0;z<o.length;++z)ae(o[z],D[z])}var E=new Array(l.length),A=[],w=0;for(let[R,D]of l.entries())$e.hasOwnProperty(D)?E[R]=$e[D]:(A.push(D),Xe.hasOwnProperty(D)||(Xe[D]=[]),Xe[D].push(()=>{E[R]=$e[D],++w,w===A.length&&m(E)}));A.length===0&&m(E)};function ka(o,l,u,m,E,A,w,R,D,z,$,ft,rt){o>>>=0,l>>>=0,u>>>=0,m>>>=0,E>>>=0,A>>>=0,w>>>=0,R>>>=0,D>>>=0,z>>>=0,$>>>=0,ft>>>=0,rt>>>=0,$=Ot($),A=fn(E,A),R&&=fn(w,R),z&&=fn(D,z),rt=fn(ft,rt);var tt=ba($);Kn(tt,function(){Ai(`Cannot construct ${$} due to unbound types`,[m])}),Si([o,l,u],m?[m]:[],mt=>{mt=mt[0];var Ct,Xt;m?(Ct=mt.registeredClass,Xt=Ct.instancePrototype):Xt=mi.prototype;var Yt=gi($,function(...xr){if(Object.getPrototypeOf(this)!==le)throw new Sn(`Use 'new' to construct ${$}`);if(jt.constructor_body===void 0)throw new Sn(`${$} has no accessible constructor`);var Js=jt.constructor_body[xr.length];if(Js===void 0)throw new Sn(`Tried to invoke ctor of ${$} with invalid number of parameters (${xr.length}) - expected (${Object.keys(jt.constructor_body).toString()}) parameters instead!`);return Js.apply(this,xr)}),le=Object.create(Xt,{constructor:{value:Yt}});Yt.prototype=le;var jt=new wa($,Yt,le,rt,Ct,A,R,z);jt.baseClass&&(jt.baseClass.__derivedClasses??=[],jt.baseClass.__derivedClasses.push(jt));var Pe=new Mi($,jt,!0,!1,!1),Ke=new Mi($+"*",jt,!1,!1,!1),qt=new Mi($+" const*",jt,!1,!0,!1);return Rs[o]={pointerType:Ke,constPointerType:qt},Ds(tt,Yt),[Pe,Ke,qt]})}var pr=o=>{for(;o.length;){var l=o.pop(),u=o.pop();u(l)}},Fs=(o,l,u)=>(o instanceof Object||At(`${u} with invalid "this": ${o}`),o instanceof l.registeredClass.constructor||At(`${u} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||At(`cannot call emscripten binding method ${u} on deleted object`),yi(o.$$.ptr,o.$$.ptrType.registeredClass,l.registeredClass)),Wa=function(o,l,u,m,E,A,w,R,D,z){o>>>=0,l>>>=0,u>>>=0,m>>>=0,E>>>=0,A>>>=0,w>>>=0,R>>>=0,D>>>=0,z>>>=0,l=Ot(l),E=fn(m,E),Si([],[o],$=>{$=$[0];var ft=`${$.name}.${l}`,rt={get(){Ai(`Cannot access ${ft} due to unbound types`,[u,w])},enumerable:!0,configurable:!0};return D?rt.set=()=>Ai(`Cannot access ${ft} due to unbound types`,[u,w]):rt.set=tt=>At(ft+" is a read-only property"),Object.defineProperty($.registeredClass.instancePrototype,l,rt),Si([],D?[u,w]:[u],tt=>{var mt=tt[0],Ct={get(){var Yt=Fs(this,$,ft+" getter");return mt.fromWireType(E(A,Yt))},enumerable:!0};if(D){D=fn(R,D);var Xt=tt[1];Ct.set=function(Yt){var le=Fs(this,$,ft+" setter"),jt=[];D(z,le,Xt.toWireType(jt,Yt)),pr(jt)}}return Object.defineProperty($.registeredClass.instancePrototype,l,Ct),[]}),[]})},Bs=[],rn=[0,1,,1,null,1,!0,1,!1,1];function _r(o){if(o>>>=0,o>9&&--rn[o+1]===0){var l=rn[o];rn[o]=void 0,Bs.push(o)}}var ve={toValue:o=>(o||At(`Cannot use deleted val. handle = ${o}`),rn[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let l=Bs.pop()||rn.length;return rn[l]=o,rn[l+1]=1,l}}}},za={name:"emscripten::val",fromWireType:o=>{var l=ve.toValue(o);return _r(o),l},toWireType:(o,l)=>ve.toHandle(l),readValueFromPointer:vi,destructorFunction:null};function Ya(o){return o>>>=0,ae(o,za)}var mr=(o,l,u)=>{switch(l){case 1:return u?function(m){return this.fromWireType(J[m>>>0])}:function(m){return this.fromWireType(vt[m>>>0])};case 2:return u?function(m){return this.fromWireType(Rt[m>>>1>>>0])}:function(m){return this.fromWireType(ot[m>>>1>>>0])};case 4:return u?function(m){return this.fromWireType(it[m>>>2>>>0])}:function(m){return this.fromWireType(H[m>>>2>>>0])};default:throw new TypeError(`invalid integer width (${l}): ${o}`)}};function Va(o){return o===0?"object":o===1?"number":"string"}function Ha(o,l,u,m,E){o>>>=0,l>>>=0,u>>>=0,l=Ot(l);let A=Va(E);switch(A){case"object":{let z=function(){};z.values={},ae(o,{name:l,constructor:z,valueType:A,fromWireType:function($){return this.constructor.values[$]},toWireType:($,ft)=>ft.value,readValueFromPointer:mr(l,u,m),destructorFunction:null}),Kn(l,z);break}case"number":{var w={};ae(o,{name:l,keysMap:w,valueType:A,fromWireType:z=>z,toWireType:(z,$)=>$,readValueFromPointer:mr(l,u,m),destructorFunction:null}),Kn(l,w),delete e[l].argCount;break}case"string":{var R={},D={},w={};ae(o,{name:l,valuesMap:R,reverseMap:D,keysMap:w,valueType:A,fromWireType:function($){return this.reverseMap[$]},toWireType:function($,ft){return this.valuesMap[ft]},readValueFromPointer:mr(l,u,m),destructorFunction:null}),Kn(l,w),delete e[l].argCount;break}}}var Gs=(o,l)=>{var u=$e[o];return u===void 0&&At(`${l} has unknown type ${Os(o)}`),u};function Xa(o,l,u){o>>>=0,l>>>=0;var m=Gs(o,"enum");switch(l=Ot(l),m.valueType){case"object":{var E=m.constructor,A=Object.create(m.constructor.prototype,{value:{value:u},constructor:{value:gi(`${m.name}_${l}`,function(){})}});E.values[u]=A,E[l]=A;break}case"number":{m.keysMap[l]=u;break}case"string":{m.valuesMap[l]=u,m.reverseMap[u]=l,m.keysMap[l]=l;break}}}var $a=(o,l)=>{switch(l){case 4:return function(u){return this.fromWireType(N[u>>>2>>>0])};case 8:return function(u){return this.fromWireType(Q[u>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${o}`)}},qa=function(o,l,u){o>>>=0,l>>>=0,u>>>=0,l=Ot(l),ae(o,{name:l,fromWireType:m=>m,toWireType:(m,E)=>E,readValueFromPointer:$a(l,u),destructorFunction:null})};function ks(o){for(var l=1;l<o.length;++l)if(o[l]!==null&&o[l].destructorFunction===void 0)return!0;return!1}function Ka(o,l,u,m){var E=ks(o),A=o.length-2,w=[],R=["fn"];l&&R.push("thisWired");for(var D=0;D<A;++D)w.push(`arg${D}`),R.push(`arg${D}Wired`);w=w.join(","),R=R.join(",");var z=`return function (${w}) {
`;E&&(z+=`var destructors = [];
`);var $=E?"destructors":"null",ft=["humanName","throwBindingError","invoker","fn","runDestructors","fromRetWire","toClassParamWire"];l&&(z+=`var thisWired = toClassParamWire(${$}, this);
`);for(var D=0;D<A;++D){var rt=`toArg${D}Wire`;z+=`var arg${D}Wired = ${rt}(${$}, arg${D});
`,ft.push(rt)}if(z+=(u||m?"var rv = ":"")+`invoker(${R});
`,E)z+=`runDestructors(destructors);
`;else for(var D=l?1:2;D<o.length;++D){var tt=D===1?"thisWired":"arg"+(D-2)+"Wired";o[D].destructorFunction!==null&&(z+=`${tt}_dtor(${tt});
`,ft.push(`${tt}_dtor`))}return u&&(z+=`var ret = fromRetWire(rv);
return ret;
`),z+=`}
`,new Function(ft,z)}function Za(o,l,u,m,E,A){var w=l.length;w<2&&At("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var R=l[1]!==null&&u!==null,D=ks(l),z=!l[0].isVoid,$=l[0],ft=l[1],rt=[o,At,m,E,pr,$.fromWireType.bind($),ft?.toWireType.bind(ft)],tt=2;tt<w;++tt){var mt=l[tt];rt.push(mt.toWireType.bind(mt))}if(!D)for(var tt=R?1:2;tt<l.length;++tt)l[tt].destructorFunction!==null&&rt.push(l[tt].destructorFunction);var Xt=Ka(l,R,z,A)(...rt);return gi(o,Xt)}var Ja=(o,l)=>{for(var u=[],m=0;m<o;m++)u.push(H[l+m*4>>>2>>>0]);return u},Qa=o=>{o=o.trim();let l=o.indexOf("(");return l===-1?o:o.slice(0,l)};function ja(o,l,u,m,E,A,w,R){o>>>=0,u>>>=0,m>>>=0,E>>>=0,A>>>=0;var D=Ja(l,u);o=Ot(o),o=Qa(o),E=fn(m,E,w),Kn(o,function(){Ai(`Cannot call ${o} due to unbound types`,D)},l-1),Si([],D,z=>{var $=[z[0],null].concat(z.slice(1));return Ds(o,Za(o,$,null,E,A,w),l-1),[]})}var tl=function(o,l,u,m,E){o>>>=0,l>>>=0,u>>>=0,l=Ot(l);let A=m===0,w=D=>D;if(A){var R=32-8*u;w=D=>D<<R>>>R,E=w(E)}ae(o,{name:l,fromWireType:w,toWireType:(D,z)=>z,readValueFromPointer:$n(l,u,m!==0),destructorFunction:null})};function el(o,l,u){o>>>=0,u>>>=0;var m=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],E=m[l];function A(w){var R=H[w>>>2>>>0],D=H[w+4>>>2>>>0];return new E(J.buffer,D,R)}u=Ot(u),ae(o,{name:u,fromWireType:A,readValueFromPointer:A},{ignoreDuplicateRegistrations:!0})}var sn=(o,l,u)=>Et(o,vt,l,u);function nl(o,l){o>>>=0,l>>>=0,l=Ot(l);var u=!0;ae(o,{name:l,fromWireType(m){var E=H[m>>>2>>>0],A=m+4,w;if(u)w=Pt(A,E,!0);else{w="";for(var R=0;R<E;++R)w+=String.fromCharCode(vt[A+R>>>0])}return qe(m),w},toWireType(m,E){E instanceof ArrayBuffer&&(E=new Uint8Array(E));var A,w=typeof E=="string";w||ArrayBuffer.isView(E)&&E.BYTES_PER_ELEMENT==1||At("Cannot pass non-string to std::string"),u&&w?A=Te(E):A=E.length;var R=bi(4+A+1),D=R+4;if(H[R>>>2>>>0]=A,w)if(u)sn(E,D,A+1);else for(var z=0;z<A;++z){var $=E.charCodeAt(z);$>255&&(qe(R),At("String has UTF-16 code units that do not fit in 8 bits")),vt[D+z>>>0]=$}else vt.set(E,D>>>0);return m!==null&&m.push(qe,R),R},readValueFromPointer:vi,destructorFunction(m){qe(m)}})}var Ws=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,il=(o,l,u)=>{var m=o>>>1,E=Ve(ot,m,l/2,u);if(E-m>16&&Ws)return Ws.decode(ot.subarray(m>>>0,E>>>0));for(var A="",w=m;w<E;++w){var R=ot[w>>>0];A+=String.fromCharCode(R)}return A},rl=(o,l,u)=>{if(u??=2147483647,u<2)return 0;u-=2;for(var m=l,E=u<o.length*2?u/2:o.length,A=0;A<E;++A){var w=o.charCodeAt(A);Rt[l>>>1>>>0]=w,l+=2}return Rt[l>>>1>>>0]=0,l-m},sl=o=>o.length*2,ol=(o,l,u)=>{for(var m="",E=o>>>2,A=0;!(A>=l/4);A++){var w=H[E+A>>>0];if(!w&&!u)break;m+=String.fromCodePoint(w)}return m},al=(o,l,u)=>{if(l>>>=0,u??=2147483647,u<4)return 0;for(var m=l,E=m+u-4,A=0;A<o.length;++A){var w=o.codePointAt(A);if(w>65535&&A++,it[l>>>2>>>0]=w,l+=4,l+4>E)break}return it[l>>>2>>>0]=0,l-m},ll=o=>{for(var l=0,u=0;u<o.length;++u){var m=o.codePointAt(u);m>65535&&u++,l+=4}return l};function cl(o,l,u){o>>>=0,l>>>=0,u>>>=0,u=Ot(u);var m,E,A;l===2?(m=il,E=rl,A=sl):(m=ol,E=al,A=ll),ae(o,{name:u,fromWireType:w=>{var R=H[w>>>2>>>0],D=m(w+4,R*l,!0);return qe(w),D},toWireType:(w,R)=>{typeof R!="string"&&At(`Cannot pass non-string to C++ string type ${u}`);var D=A(R),z=bi(4+D+l);return H[z>>>2>>>0]=D/l,E(R,z+4,D+l),w!==null&&w.push(qe,z),z},readValueFromPointer:vi,destructorFunction(w){qe(w)}})}var dl=function(o,l){o>>>=0,l>>>=0,l=Ot(l),ae(o,{isVoid:!0,name:l,fromWireType:()=>{},toWireType:(u,m)=>{}})},gr=[],hl=o=>{var l=gr.length;return gr.push(o),l},ul=(o,l)=>{for(var u=new Array(o),m=0;m<o;++m)u[m]=Gs(H[l+m*4>>>2>>>0],`parameter ${m}`);return u},fl=(o,l,u)=>{var m=[],E=o(m,u);return m.length&&(H[l>>>2>>>0]=ve.toHandle(m)),E},pl={},yr=o=>{var l=pl[o];return l===void 0?Ot(o):l},_l=function(o,l,u){l>>>=0;var m=8,[E,...A]=ul(o,l),w=E.toWireType.bind(E),R=A.map(tt=>tt.readValueFromPointer.bind(tt));o--;var D={toValue:ve.toValue},z=R.map((tt,mt)=>{var Ct=`argFromPtr${mt}`;return D[Ct]=tt,`${Ct}(args${mt?"+"+mt*m:""})`}),$;switch(u){case 0:$="toValue(handle)";break;case 2:$="new (toValue(handle))";break;case 3:$="";break;case 1:D.getStringOrSymbol=yr,$="toValue(handle)[getStringOrSymbol(methodName)]";break}$+=`(${z})`,E.isVoid||(D.toReturnWire=w,D.emval_returnValue=fl,$=`return emval_returnValue(toReturnWire, destructorsRef, ${$})`),$=`return function (handle, methodName, destructorsRef, args) {
${$}
}`;var ft=new Function(Object.keys(D),$)(...Object.values(D)),rt=`methodCaller<(${A.map(tt=>tt.name)}) => ${E.name}>`;return hl(gi(rt,ft))};function ml(o){return o>>>=0,o?(o=yr(o),ve.toHandle(globalThis[o])):ve.toHandle(globalThis)}function gl(o){o>>>=0,o>9&&(rn[o+1]+=1)}function yl(o,l,u,m,E){return o>>>=0,l>>>=0,u>>>=0,m>>>=0,E>>>=0,gr[o](l,u,m,E)}function vl(){return ve.toHandle([])}function xl(o){return o>>>=0,ve.toHandle(yr(o))}function El(){return ve.toHandle({})}function Ml(o){o>>>=0;var l=ve.toValue(o);pr(l),_r(o)}function Al(o,l,u){o>>>=0,l>>>=0,u>>>=0,o=ve.toValue(o),l=ve.toValue(l),u=ve.toValue(u),o[l]=u}function Sl(o,l){o=ne(o),l>>>=0;var u=new Date(o*1e3);it[l>>>2>>>0]=u.getUTCSeconds(),it[l+4>>>2>>>0]=u.getUTCMinutes(),it[l+8>>>2>>>0]=u.getUTCHours(),it[l+12>>>2>>>0]=u.getUTCDate(),it[l+16>>>2>>>0]=u.getUTCMonth(),it[l+20>>>2>>>0]=u.getUTCFullYear()-1900,it[l+24>>>2>>>0]=u.getUTCDay();var m=Date.UTC(u.getUTCFullYear(),0,1,0,0,0,0),E=(u.getTime()-m)/(1e3*60*60*24)|0;it[l+28>>>2>>>0]=E}var Tl=o=>o%4===0&&(o%100!==0||o%400===0),bl=[0,31,60,91,121,152,182,213,244,274,305,335],wl=[0,31,59,90,120,151,181,212,243,273,304,334],Cl=o=>{var l=Tl(o.getFullYear()),u=l?bl:wl,m=u[o.getMonth()]+o.getDate()-1;return m},Il=function(o){o>>>=0;var l=(()=>{var u=new Date(it[o+20>>>2>>>0]+1900,it[o+16>>>2>>>0],it[o+12>>>2>>>0],it[o+8>>>2>>>0],it[o+4>>>2>>>0],it[o>>>2>>>0],0);if(isNaN(u.getTime()))return-1;var m=it[o+32>>>2>>>0],E=u.getTimezoneOffset(),A=new Date(u.getFullYear(),0,1),w=new Date(u.getFullYear(),6,1).getTimezoneOffset(),R=A.getTimezoneOffset(),D=Math.min(R,w);if(m<0)it[o+32>>>2>>>0]=+(w!=R&&D==E);else if(m>0!=(D==E)){var z=Math.max(R,w),$=m>0?D:z;u.setTime(u.getTime()+($-E)*6e4)}it[o+24>>>2>>>0]=u.getDay();var ft=Cl(u)|0;return it[o+28>>>2>>>0]=ft,it[o>>>2>>>0]=u.getSeconds(),it[o+4>>>2>>>0]=u.getMinutes(),it[o+8>>>2>>>0]=u.getHours(),it[o+12>>>2>>>0]=u.getDate(),it[o+16>>>2>>>0]=u.getMonth(),it[o+20>>>2>>>0]=u.getYear(),u.getTime()/1e3})();return BigInt(l)},Pl=function(o,l,u,m){o>>>=0,l>>>=0,u>>>=0,m>>>=0;var E=new Date().getFullYear(),A=new Date(E,0,1),w=new Date(E,6,1),R=A.getTimezoneOffset(),D=w.getTimezoneOffset(),z=Math.max(R,D);H[o>>>2>>>0]=z*60,it[l>>>2>>>0]=+(R!=D);var $=tt=>{var mt=tt>=0?"-":"+",Ct=Math.abs(tt),Xt=String(Math.floor(Ct/60)).padStart(2,"0"),Yt=String(Ct%60).padStart(2,"0");return`UTC${mt}${Xt}${Yt}`},ft=$(R),rt=$(D);D<R?(sn(ft,u,17),sn(rt,m,17)):(sn(ft,m,17),sn(rt,u,17))},Rl=()=>Date.now();function Ll(o){return o>>>=0,T(Pt(o))}var Dl=()=>performance.now(),Nl=()=>4294901760,Ul=(o,l)=>Math.ceil(o/l)*l,Ol=o=>{var l=wi.buffer.byteLength,u=(o-l+65535)/65536|0;try{return wi.grow(u),j(),1}catch{}};function Fl(o){o>>>=0;var l=vt.length,u=Nl();if(o>u)return!1;for(var m=1;m<=4;m*=2){var E=l*(1+.2/m);E=Math.min(E,o+100663296);var A=Math.min(u,Ul(Math.max(o,E),65536)),w=Ol(A);if(w)return!0}return!1}var Ti={},Bl=()=>d,Zn=()=>{if(!Zn.strings){var o=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:Bl()};for(var u in Ti)Ti[u]===void 0?delete l[u]:l[u]=Ti[u];var m=[];for(var u in l)m.push(`${u}=${l[u]}`);Zn.strings=m}return Zn.strings};function Gl(o,l){o>>>=0,l>>>=0;var u=0,m=0;for(var E of Zn()){var A=l+u;H[o+m>>>2>>>0]=A,u+=sn(E,A,1/0)+1,m+=4}return 0}function kl(o,l){o>>>=0,l>>>=0;var u=Zn();H[o>>>2>>>0]=u.length;var m=0;for(var E of u)m+=Te(E)+1;return H[l>>>2>>>0]=m,0}function Wl(o){try{var l=wt.getStreamFromFD(o);return y.close(l),0}catch(u){if(typeof y>"u"||u.name!=="ErrnoError")throw u;return u.errno}}var zl=(o,l,u,m)=>{for(var E=0,A=0;A<u;A++){var w=H[l>>>2>>>0],R=H[l+4>>>2>>>0];l+=8;var D=y.read(o,J,w,R,m);if(D<0)return-1;if(E+=D,D<R)break;typeof m<"u"&&(m+=D)}return E};function Yl(o,l,u,m){l>>>=0,u>>>=0,m>>>=0;try{var E=wt.getStreamFromFD(o),A=zl(E,l,u);return H[m>>>2>>>0]=A,0}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return w.errno}}function Vl(o,l,u,m){l=ne(l),m>>>=0;try{if(isNaN(l))return 22;var E=wt.getStreamFromFD(o);return y.llseek(E,l,u),W[m>>>3>>>0]=BigInt(E.position),E.getdents&&l===0&&u===0&&(E.getdents=null),0}catch(A){if(typeof y>"u"||A.name!=="ErrnoError")throw A;return A.errno}}var Hl=(o,l,u,m)=>{for(var E=0,A=0;A<u;A++){var w=H[l>>>2>>>0],R=H[l+4>>>2>>>0];l+=8;var D=y.write(o,J,w,R,m);if(D<0)return-1;if(E+=D,D<R)break;typeof m<"u"&&(m+=D)}return E};function Xl(o,l,u,m){l>>>=0,u>>>=0,m>>>=0;try{var E=wt.getStreamFromFD(o),A=Hl(E,l,u);return H[m>>>2>>>0]=A,0}catch(w){if(typeof y>"u"||w.name!=="ErrnoError")throw w;return w.errno}}function $l(o,l){return o>>>=0,l>>>=0,te(vt.subarray(o>>>0,o+l>>>0))}var zs=o=>{var l=e["_"+o];return l},ql=(o,l)=>{J.set(o,l>>>0)},Ys=o=>$s(o),Kl=o=>{var l=Te(o)+1,u=Ys(l);return sn(o,u,l),u},Vs=(o,l,u,m,E)=>{var A={string:mt=>{var Ct=0;return mt!=null&&mt!==0&&(Ct=Kl(mt)),Ct},array:mt=>{var Ct=Ys(mt.length);return ql(mt,Ct),Ct}};function w(mt){return l==="string"?Pt(mt):l==="pointer"?mt>>>0:l==="boolean"?!!mt:mt}var R=zs(o),D=[],z=0;if(m)for(var $=0;$<m.length;$++){var ft=A[u[$]];ft?(z===0&&(z=Tt()),D[$]=ft(m[$])):D[$]=m[$]}var rt=R(...D);function tt(mt){return z!==0&&ct(z),w(mt)}return rt=tt(rt),rt},Zl=(o,l,u,m)=>{var E=!u||u.every(w=>w==="number"||w==="boolean"),A=l!=="string";return A&&E&&!m?zs(o):(...w)=>Vs(o,l,u,w,m)},Jl=o=>{var l=Te(o)+1,u=bi(l);return u&&sn(o,u,l),u};if(y.createPreloadedFile=Vn,y.preloadFile=Yn,y.staticInit(),Ma(),Oa(),e.noExitRuntime&&(nt=e.noExitRuntime),e.preloadPlugins&&(ui=e.preloadPlugins),e.print&&(M=e.print),e.printErr&&(T=e.printErr),e.wasmBinary&&(b=e.wasmBinary),e.arguments&&(c=e.arguments),e.thisProgram&&(d=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.ENV=Ti,e.ccall=Vs,e.cwrap=Zl,e.setValue=Mt,e.UTF8ToString=Pt,e.stringToNewUTF8=Jl,e.FS=y;var Ql,jl,qe,bi,tc,ec,Hs,nc,ic,rc,sc,oc,ac,lc,cc,dc,hc,uc,fc,pc,_c,mc,gc,yc,vc,Xs,$s,qs,xc,Ec,wi,Ks;function Mc(o){Ql=e.__Znwm=o._Znwm,jl=e.__ZdlPvm=o._ZdlPvm,qe=o.free,bi=o.malloc,tc=o.realloc,ec=o.calloc,Hs=o.__getTypeName,nc=e._strndup=o.strndup,ic=e.__ZdaPv=o._ZdaPv,rc=e.__ZdaPvm=o._ZdaPvm,sc=e.__ZdlPv=o._ZdlPv,oc=e._emscripten_builtin_malloc=o.emscripten_builtin_malloc,ac=e.__Znam=o._Znam,lc=e.__ZnamSt11align_val_t=o._ZnamSt11align_val_t,cc=e.__ZnwmSt11align_val_t=o._ZnwmSt11align_val_t,dc=e.___libc_calloc=o.__libc_calloc,hc=e.___libc_free=o.__libc_free,uc=e.___libc_malloc=o.__libc_malloc,fc=e.___libc_realloc=o.__libc_realloc,pc=e._emscripten_builtin_calloc=o.emscripten_builtin_calloc,_c=e._emscripten_builtin_free=o.emscripten_builtin_free,mc=e._emscripten_builtin_realloc=o.emscripten_builtin_realloc,gc=e._malloc_size=o.malloc_size,yc=e._malloc_usable_size=o.malloc_usable_size,vc=e._reallocf=o.reallocf,Xs=o._emscripten_stack_restore,$s=o._emscripten_stack_alloc,qs=o.emscripten_stack_get_current,xc=wi=o.memory,Ec=Ks=o.__indirect_function_table}var Zs={__cxa_throw:he,__syscall_fcntl64:fi,__syscall_fstat64:ar,__syscall_ioctl:lr,__syscall_lstat64:Hn,__syscall_newfstatat:cr,__syscall_openat:dr,__syscall_stat64:pi,_abort_js:He,_embind_register_bigint:ga,_embind_register_bool:ya,_embind_register_class:ka,_embind_register_class_property:Wa,_embind_register_emval:Ya,_embind_register_enum:Ha,_embind_register_enum_value:Xa,_embind_register_float:qa,_embind_register_function:ja,_embind_register_integer:tl,_embind_register_memory_view:el,_embind_register_std_string:nl,_embind_register_std_wstring:cl,_embind_register_void:dl,_emval_create_invoker:_l,_emval_decref:_r,_emval_get_global:ml,_emval_incref:gl,_emval_invoke:yl,_emval_new_array:vl,_emval_new_cstring:xl,_emval_new_object:El,_emval_run_destructors:Ml,_emval_set_property:Al,_gmtime_js:Sl,_mktime_js:Il,_tzset_js:Pl,emscripten_date_now:Rl,emscripten_err:Ll,emscripten_get_now:Dl,emscripten_resize_heap:Fl,environ_get:Gl,environ_sizes_get:kl,fd_close:Wl,fd_read:Yl,fd_seek:Vl,fd_write:Xl,random_get:$l};function Ac(o){o=Object.assign({},o);var l=E=>A=>E(A)>>>0,u=E=>(A,w)=>E(A,w)>>>0,m=E=>()=>E()>>>0;return o.malloc=l(o.malloc),o.realloc=u(o.realloc),o.calloc=u(o.calloc),o.__getTypeName=l(o.__getTypeName),o.emscripten_builtin_malloc=l(o.emscripten_builtin_malloc),o.emscripten_builtin_calloc=u(o.emscripten_builtin_calloc),o._emscripten_stack_alloc=l(o._emscripten_stack_alloc),o.emscripten_stack_get_current=m(o.emscripten_stack_get_current),o}function vr(){if(oe>0){Ft=vr;return}if(G(),oe>0){Ft=vr;return}function o(){e.calledRun=!0,!S&&(q(),F?.(e),e.onRuntimeInitialized?.(),K())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),o()},1)):o()}var pn;return pn=await Nt(),vr(),V?t=e:t=new Promise((o,l)=>{F=o,L=l}),t}var Ci=Sc;var Tc=Object.defineProperty,bc=(i,t,e)=>t in i?Tc(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,Dt=(i,t,e)=>bc(i,typeof t!="symbol"?t+"":t,e);var wc=["utf-8","utf-8","iso-8859-1","iso-8859-2","iso-8859-3","iso-8859-4","iso-8859-5","iso-8859-6","iso-8859-7","iso-8859-8","iso-8859-9","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","shift-jis","macintosh","big5","euc-kr","utf-8","ibm866","windows-1250","windows-1251","windows-1252","gbk","windows-1253","windows-1254","windows-1255","windows-1256","windows-1257","windows-874","shift-jis","gbk","euc-kr","big5","utf-8","utf-16le","windows-1258"],Cc=i=>wc[i];var _n=(i=>(i[i.TopLeft=1]="TopLeft",i[i.TopCenter=2]="TopCenter",i[i.TopRight=3]="TopRight",i[i.MiddleLeft=4]="MiddleLeft",i[i.MiddleCenter=5]="MiddleCenter",i[i.MiddleRight=6]="MiddleRight",i[i.BottomLeft=7]="BottomLeft",i[i.BottomCenter=8]="BottomCenter",i[i.BottomRight=9]="BottomRight",i))(_n||{});var Ar=(i=>(i[i.PatternFill=0]="PatternFill",i[i.SolidFill=1]="SolidFill",i))(Ar||{}),Sr=(i=>(i[i.NonAssociative=0]="NonAssociative",i[i.Associative=1]="Associative",i))(Sr||{});var io=(i=>(i[i.Solid=0]="Solid",i[i.Gradient=1]="Gradient",i))(io||{}),Tr=(i=>(i[i.TwoColor=0]="TwoColor",i[i.OneColor=1]="OneColor",i))(Tr||{});var Qn=(i=>(i[i.Line=1]="Line",i[i.Circular=2]="Circular",i[i.Elliptic=3]="Elliptic",i[i.Spline=4]="Spline",i))(Qn||{});var br=(i=>(i[i.LEFT=0]="LEFT",i[i.CENTER=1]="CENTER",i[i.RIGHT=2]="RIGHT",i[i.ALIGNED=3]="ALIGNED",i[i.MIDDLE=4]="MIDDLE",i[i.FIT=5]="FIT",i))(br||{});var Ic=Object.freeze(["ACADMAINTVER","ACADVER","ANGBASE","ANGDIR","ATTMODE","AUNITS","AUPREC","CECOLOR","CELTSCALE","CELTYPE","CELWEIGHT","CEPSNID","CEPSNTYPE","CHAMFERA","CHAMFERB","CHAMFERC","CHAMFERD","CLAYER","CMLJUST","CMLSCALE","CMLSTYLE","CSHADOW","DIMADEC","DIMALT","DIMALTD","DIMALTF","DIMALTRND","DIMALTTD","DIMALTTZ","DIMALTU","DIMALTZ","DIMAPOST","DIMASO","DIMASSOC","DIMASZ","DIMATFIT","DIMAUNIT","DIMAZIN","DIMBLK","DIMBLK1","DIMBLK2","DIMCEN","DIMCLRD","DIMCLRE","DIMCLRT","DIMDEC","DIMDLE","DIMDLI","DIMDSEP","DIMEXE","DIMEXO","DIMFAC","DIMGAP","DIMJUST","DIMLDRBLK","DIMLFAC","DIMLIM","DIMLUNIT","DIMLWD","DIMLWE","DIMPOST","DIMRND","DIMSAH","DIMSCALE","DIMSD1","DIMSD2","DIMSE1","DIMSE2","DIMSHO","DIMSOXD","DIMSTYLE","DIMTAD","DIMTDEC","DIMTFAC","DIMTIH","DIMTIX","DIMTM","DIMTMOVE","DIMTOFL","DIMTOH","DIMTOL","DIMTOLJ","DIMTP","DIMTSZ","DIMTVP","DIMTXSTY","DIMTXT","DIMTZIN","DIMUPT","DIMZIN","DISPSILH","DRAGVS","DWGCODEPAGE","ELEVATION","ENDCAPS","EXTMAX","EXTMIN","EXTNAMES","FILLETRAD","FILLMODE","FINGERPRINTGUID","HALOGAP","HANDSEED","HIDETEXT","HYPERLINKBASE","INDEXCTL","INSBASE","INSUNITS","INTERFERECOLOR","INTERFEREOBJVS","INTERFEREVPVS","INTERSECTIONCOLOR","INTERSECTIONDISPLAY","JOINSTYLE","LIMCHECK","LIMMAX","LIMMIN","LTSCALE","LUNITS","LUPREC","LWDISPLAY","MAXACTVP","MEASUREMENT","MENU","MIRRTEXT","OBSCOLOR","OBSLTYPE","ORTHOMODE","PDMODE","PDSIZE","PELEVATION","PEXTMAX","PEXTMIN","PINSBASE","PLIMCHECK","PLIMMAX","PLIMMIN","PLINEGEN","PLINEWID","PROJECTNAME","PROXYGRAPHICS","PSLTSCALE","PSTYLEMODE","PSVPSCALE","PUCSBASE","PUCSNAME","PUCSORG","PUCSORGBACK","PUCSORGBOTTOM","PUCSORGFRONT","PUCSORGLEFT","PUCSORGRIGHT","PUCSORGTOP","PUCSORTHOREF","PUCSORTHOVIEW","PUCSXDIR","PUCSYDIR","QTEXTMODE","REGENMODE","SHADEDGE","SHADEDIF","SHADOWPLANELOCATION","SKETCHINC","SKPOLY","SORTENTS","SPLINESEGS","SPLINETYPE","SURFTAB1","SURFTAB2","SURFTYPE","SURFU","SURFV","TDCREATE","TDINDWG","TDUCREATE","TDUPDATE","TDUSRTIMER","TDUUPDATE","TEXTSIZE","TEXTSTYLE","THICKNESS","TILEMODE","TRACEWID","TREEDEPTH","UCSBASE","UCSNAME","UCSORG","UCSORGBACK","UCSORGBOTTOM","UCSORGFRONT","UCSORGLEFT","UCSORGRIGHT","UCSORGTOP","UCSORTHOREF","UCSORTHOVIEW","UCSXDIR","UCSYDIR","UNITMODE","USERI1","USERI2","USERI3","USERI4","USERI5","USERR1","USERR2","USERR3","USERR4","USERR5","USRTIMER","VERSIONGUID","VISRETAIN","WORLDVIEW","XCLIPFRAME","XEDIT"]);var Pc=/\\U\+([0-9A-Fa-f]{4})/g;function Qs(i){return!i||!i.includes("\\U+")?i:i.replace(Pc,(t,e)=>String.fromCharCode(parseInt(e,16)))}var ro=[{type:"invalid",hdr:"INVALI",description:"No DWG",version:0},{type:"r1.1",hdr:"MC0.0",description:"MicroCAD Release 1.1",version:0},{type:"r1.2",hdr:"AC1.2",description:"AutoCAD Release 1.2",version:0},{type:"r1.3",hdr:"AC1.3",description:"AutoCAD Release 1.3",version:1},{type:"r1.4",hdr:"AC1.40",description:"AutoCAD Release 1.4",version:2},{type:"r2.0b",hdr:"AC1.50",description:"AutoCAD 2.0 beta",version:3},{type:"r2.0",hdr:"AC1.50",description:"AutoCAD Release 2.0",version:4},{type:"r2.10",hdr:"AC2.10",description:"AutoCAD Release 2.10",version:5},{type:"r2.21",hdr:"AC2.21",description:"AutoCAD Release 2.21",version:6},{type:"r2.22",hdr:"AC2.22",description:"AutoCAD Release 2.22",version:7},{type:"r2.4",hdr:"AC1001",description:"AutoCAD Release 2.4",version:8},{type:"r2.5",hdr:"AC1002",description:"AutoCAD Release 2.5",version:9},{type:"r2.6",hdr:"AC1003",description:"AutoCAD Release 2.6",version:10},{type:"r9",hdr:"AC1004",description:"AutoCAD Release 9",version:11},{type:"r9c1",hdr:"AC1005",description:"AutoCAD Release 9c1",version:12},{type:"r10",hdr:"AC1006",description:"AutoCAD Release 10",version:13},{type:"r11b1",hdr:"AC1007",description:"AutoCAD 11 beta 1",version:14},{type:"r11b2",hdr:"AC1008",description:"AutoCAD 11 beta 2",version:15},{type:"r11",hdr:"AC1009",description:"AutoCAD Release 11/12 (LT R1/R2)",version:16},{type:"r13b1",hdr:"AC1010",description:"AutoCAD pre-R13 a",version:17},{type:"r13b2",hdr:"AC1011",description:"AutoCAD pre-R13 b",version:18},{type:"r13",hdr:"AC1012",description:"AutoCAD Release 13",version:19},{type:"r13c3",hdr:"AC1013",description:"AutoCAD Release 13c3",version:20},{type:"r14",hdr:"AC1014",description:"AutoCAD Release 14",version:21},{type:"r2000b",hdr:"AC1500",description:"AutoCAD 2000 beta",version:22},{type:"r2000",hdr:"AC1015",description:"AutoCAD Release 2000",version:23},{type:"r2000i",hdr:"AC1016",description:"AutoCAD Release 2000i",version:23},{type:"r2002",hdr:"AC1017",description:"AutoCAD Release 2002",version:23},{type:"r2004a",hdr:"AC402a",description:"AutoCAD 2004 alpha a",version:24},{type:"r2004b",hdr:"AC402b",description:"AutoCAD 2004 alpha b",version:24},{type:"r2004c",hdr:"AC1018",description:"AutoCAD 2004 beta",version:24},{type:"r2004",hdr:"AC1018",description:"AutoCAD Release 2004",version:25},{type:"r2007a",hdr:"AC701a",description:"AutoCAD 2007 alpha",version:26},{type:"r2007b",hdr:"AC1021",description:"AutoCAD 2007 beta",version:26},{type:"r2007",hdr:"AC1021",description:"AutoCAD Release 2007",version:27},{type:"r2010b",hdr:"AC1024",description:"AutoCAD 2010 beta",version:28},{type:"r2010",hdr:"AC1024",description:"AutoCAD Release 2010",version:29},{type:"r2013b",hdr:"AC1027",description:"AutoCAD 2013 beta",version:30},{type:"r2013",hdr:"AC1027",description:"AutoCAD Release 2013",version:31},{type:"r2018b",hdr:"AC1032",description:"AutoCAD 2018 beta",version:32},{type:"r2018",hdr:"AC1032",description:"AutoCAD Release 2018",version:33},{type:"r2022b",hdr:"AC103-4",description:"AutoCAD 2022 beta",version:36},{type:"r>2022",hdr:"",description:"AutoCAD Release >2022",version:0}],wr=(i=>(i[i.DWG_SUPERTYPE_ENTITY=0]="DWG_SUPERTYPE_ENTITY",i[i.DWG_SUPERTYPE_OBJECT=1]="DWG_SUPERTYPE_OBJECT",i))(wr||{}),Cr=(i=>(i[i.WRONGCRC=1]="WRONGCRC",i[i.NOTYETSUPPORTED=2]="NOTYETSUPPORTED",i[i.UNHANDLEDCLASS=4]="UNHANDLEDCLASS",i[i.INVALIDTYPE=8]="INVALIDTYPE",i[i.INVALIDHANDLE=16]="INVALIDHANDLE",i[i.INVALIDEED=32]="INVALIDEED",i[i.VALUEOUTOFBOUNDS=64]="VALUEOUTOFBOUNDS",i[i.CLASSESNOTFOUND=128]="CLASSESNOTFOUND",i[i.SECTIONNOTFOUND=256]="SECTIONNOTFOUND",i[i.PAGENOTFOUND=512]="PAGENOTFOUND",i[i.INTERNALERROR=1024]="INTERNALERROR",i[i.INVALIDDWG=2048]="INVALIDDWG",i[i.IOERROR=4096]="IOERROR",i[i.OUTOFMEM=8192]="OUTOFMEM",i))(Cr||{}),X=(i=>(i[i.DWG_TYPE_UNUSED=0]="DWG_TYPE_UNUSED",i[i.DWG_TYPE_TEXT=1]="DWG_TYPE_TEXT",i[i.DWG_TYPE_ATTRIB=2]="DWG_TYPE_ATTRIB",i[i.DWG_TYPE_ATTDEF=3]="DWG_TYPE_ATTDEF",i[i.DWG_TYPE_BLOCK=4]="DWG_TYPE_BLOCK",i[i.DWG_TYPE_ENDBLK=5]="DWG_TYPE_ENDBLK",i[i.DWG_TYPE_SEQEND=6]="DWG_TYPE_SEQEND",i[i.DWG_TYPE_INSERT=7]="DWG_TYPE_INSERT",i[i.DWG_TYPE_MINSERT=8]="DWG_TYPE_MINSERT",i[i.DWG_TYPE_VERTEX_2D=10]="DWG_TYPE_VERTEX_2D",i[i.DWG_TYPE_VERTEX_3D=11]="DWG_TYPE_VERTEX_3D",i[i.DWG_TYPE_VERTEX_MESH=12]="DWG_TYPE_VERTEX_MESH",i[i.DWG_TYPE_VERTEX_PFACE=13]="DWG_TYPE_VERTEX_PFACE",i[i.DWG_TYPE_VERTEX_PFACE_FACE=14]="DWG_TYPE_VERTEX_PFACE_FACE",i[i.DWG_TYPE_POLYLINE_2D=15]="DWG_TYPE_POLYLINE_2D",i[i.DWG_TYPE_POLYLINE_3D=16]="DWG_TYPE_POLYLINE_3D",i[i.DWG_TYPE_ARC=17]="DWG_TYPE_ARC",i[i.DWG_TYPE_CIRCLE=18]="DWG_TYPE_CIRCLE",i[i.DWG_TYPE_LINE=19]="DWG_TYPE_LINE",i[i.DWG_TYPE_DIMENSION_ORDINATE=20]="DWG_TYPE_DIMENSION_ORDINATE",i[i.DWG_TYPE_DIMENSION_LINEAR=21]="DWG_TYPE_DIMENSION_LINEAR",i[i.DWG_TYPE_DIMENSION_ALIGNED=22]="DWG_TYPE_DIMENSION_ALIGNED",i[i.DWG_TYPE_DIMENSION_ANG3PT=23]="DWG_TYPE_DIMENSION_ANG3PT",i[i.DWG_TYPE_DIMENSION_ANG2LN=24]="DWG_TYPE_DIMENSION_ANG2LN",i[i.DWG_TYPE_DIMENSION_RADIUS=25]="DWG_TYPE_DIMENSION_RADIUS",i[i.DWG_TYPE_DIMENSION_DIAMETER=26]="DWG_TYPE_DIMENSION_DIAMETER",i[i.DWG_TYPE_POINT=27]="DWG_TYPE_POINT",i[i.DWG_TYPE_3DFACE=28]="DWG_TYPE_3DFACE",i[i.DWG_TYPE_POLYLINE_PFACE=29]="DWG_TYPE_POLYLINE_PFACE",i[i.DWG_TYPE_POLYLINE_MESH=30]="DWG_TYPE_POLYLINE_MESH",i[i.DWG_TYPE_SOLID=31]="DWG_TYPE_SOLID",i[i.DWG_TYPE_TRACE=32]="DWG_TYPE_TRACE",i[i.DWG_TYPE_SHAPE=33]="DWG_TYPE_SHAPE",i[i.DWG_TYPE_VIEWPORT=34]="DWG_TYPE_VIEWPORT",i[i.DWG_TYPE_ELLIPSE=35]="DWG_TYPE_ELLIPSE",i[i.DWG_TYPE_SPLINE=36]="DWG_TYPE_SPLINE",i[i.DWG_TYPE_REGION=37]="DWG_TYPE_REGION",i[i.DWG_TYPE_3DSOLID=38]="DWG_TYPE_3DSOLID",i[i.DWG_TYPE_BODY=39]="DWG_TYPE_BODY",i[i.DWG_TYPE_RAY=40]="DWG_TYPE_RAY",i[i.DWG_TYPE_XLINE=41]="DWG_TYPE_XLINE",i[i.DWG_TYPE_DICTIONARY=42]="DWG_TYPE_DICTIONARY",i[i.DWG_TYPE_OLEFRAME=43]="DWG_TYPE_OLEFRAME",i[i.DWG_TYPE_MTEXT=44]="DWG_TYPE_MTEXT",i[i.DWG_TYPE_LEADER=45]="DWG_TYPE_LEADER",i[i.DWG_TYPE_TOLERANCE=46]="DWG_TYPE_TOLERANCE",i[i.DWG_TYPE_MLINE=47]="DWG_TYPE_MLINE",i[i.DWG_TYPE_BLOCK_CONTROL=48]="DWG_TYPE_BLOCK_CONTROL",i[i.DWG_TYPE_BLOCK_HEADER=49]="DWG_TYPE_BLOCK_HEADER",i[i.DWG_TYPE_LAYER_CONTROL=50]="DWG_TYPE_LAYER_CONTROL",i[i.DWG_TYPE_LAYER=51]="DWG_TYPE_LAYER",i[i.DWG_TYPE_STYLE_CONTROL=52]="DWG_TYPE_STYLE_CONTROL",i[i.DWG_TYPE_STYLE=53]="DWG_TYPE_STYLE",i[i.DWG_TYPE_LTYPE_CONTROL=56]="DWG_TYPE_LTYPE_CONTROL",i[i.DWG_TYPE_LTYPE=57]="DWG_TYPE_LTYPE",i[i.DWG_TYPE_VIEW_CONTROL=60]="DWG_TYPE_VIEW_CONTROL",i[i.DWG_TYPE_VIEW=61]="DWG_TYPE_VIEW",i[i.DWG_TYPE_UCS_CONTROL=62]="DWG_TYPE_UCS_CONTROL",i[i.DWG_TYPE_UCS=63]="DWG_TYPE_UCS",i[i.DWG_TYPE_VPORT_CONTROL=64]="DWG_TYPE_VPORT_CONTROL",i[i.DWG_TYPE_VPORT=65]="DWG_TYPE_VPORT",i[i.DWG_TYPE_APPID_CONTROL=66]="DWG_TYPE_APPID_CONTROL",i[i.DWG_TYPE_APPID=67]="DWG_TYPE_APPID",i[i.DWG_TYPE_DIMSTYLE_CONTROL=68]="DWG_TYPE_DIMSTYLE_CONTROL",i[i.DWG_TYPE_DIMSTYLE=69]="DWG_TYPE_DIMSTYLE",i[i.DWG_TYPE_VX_CONTROL=70]="DWG_TYPE_VX_CONTROL",i[i.DWG_TYPE_VX_TABLE_RECORD=71]="DWG_TYPE_VX_TABLE_RECORD",i[i.DWG_TYPE_GROUP=72]="DWG_TYPE_GROUP",i[i.DWG_TYPE_MLINESTYLE=73]="DWG_TYPE_MLINESTYLE",i[i.DWG_TYPE_OLE2FRAME=74]="DWG_TYPE_OLE2FRAME",i[i.DWG_TYPE_DUMMY=75]="DWG_TYPE_DUMMY",i[i.DWG_TYPE_LONG_TRANSACTION=76]="DWG_TYPE_LONG_TRANSACTION",i[i.DWG_TYPE_LWPOLYLINE=77]="DWG_TYPE_LWPOLYLINE",i[i.DWG_TYPE_HATCH=78]="DWG_TYPE_HATCH",i[i.DWG_TYPE_XRECORD=79]="DWG_TYPE_XRECORD",i[i.DWG_TYPE_PLACEHOLDER=80]="DWG_TYPE_PLACEHOLDER",i[i.DWG_TYPE_VBA_PROJECT=81]="DWG_TYPE_VBA_PROJECT",i[i.DWG_TYPE_LAYOUT=82]="DWG_TYPE_LAYOUT",i[i.DWG_TYPE_PROXY_ENTITY=498]="DWG_TYPE_PROXY_ENTITY",i[i.DWG_TYPE_PROXY_OBJECT=499]="DWG_TYPE_PROXY_OBJECT",i[i.DWG_TYPE_ACDSRECORD=500]="DWG_TYPE_ACDSRECORD",i[i.DWG_TYPE_ACDSSCHEMA=501]="DWG_TYPE_ACDSSCHEMA",i[i.DWG_TYPE_ACIDBLOCKREFERENCE=502]="DWG_TYPE_ACIDBLOCKREFERENCE",i[i.DWG_TYPE_ACMECOMMANDHISTORY=503]="DWG_TYPE_ACMECOMMANDHISTORY",i[i.DWG_TYPE_ACMESCOPE=504]="DWG_TYPE_ACMESCOPE",i[i.DWG_TYPE_ACMESTATEMGR=505]="DWG_TYPE_ACMESTATEMGR",i[i.DWG_TYPE_ACSH_BOOLEAN_CLASS=506]="DWG_TYPE_ACSH_BOOLEAN_CLASS",i[i.DWG_TYPE_ACSH_BOX_CLASS=507]="DWG_TYPE_ACSH_BOX_CLASS",i[i.DWG_TYPE_ACSH_BREP_CLASS=508]="DWG_TYPE_ACSH_BREP_CLASS",i[i.DWG_TYPE_ACSH_CHAMFER_CLASS=509]="DWG_TYPE_ACSH_CHAMFER_CLASS",i[i.DWG_TYPE_ACSH_CONE_CLASS=510]="DWG_TYPE_ACSH_CONE_CLASS",i[i.DWG_TYPE_ACSH_CYLINDER_CLASS=511]="DWG_TYPE_ACSH_CYLINDER_CLASS",i[i.DWG_TYPE_ACSH_EXTRUSION_CLASS=512]="DWG_TYPE_ACSH_EXTRUSION_CLASS",i[i.DWG_TYPE_ACSH_FILLET_CLASS=513]="DWG_TYPE_ACSH_FILLET_CLASS",i[i.DWG_TYPE_ACSH_HISTORY_CLASS=514]="DWG_TYPE_ACSH_HISTORY_CLASS",i[i.DWG_TYPE_ACSH_LOFT_CLASS=515]="DWG_TYPE_ACSH_LOFT_CLASS",i[i.DWG_TYPE_ACSH_PYRAMID_CLASS=516]="DWG_TYPE_ACSH_PYRAMID_CLASS",i[i.DWG_TYPE_ACSH_REVOLVE_CLASS=517]="DWG_TYPE_ACSH_REVOLVE_CLASS",i[i.DWG_TYPE_ACSH_SPHERE_CLASS=518]="DWG_TYPE_ACSH_SPHERE_CLASS",i[i.DWG_TYPE_ACSH_SWEEP_CLASS=519]="DWG_TYPE_ACSH_SWEEP_CLASS",i[i.DWG_TYPE_ACSH_TORUS_CLASS=520]="DWG_TYPE_ACSH_TORUS_CLASS",i[i.DWG_TYPE_ACSH_WEDGE_CLASS=521]="DWG_TYPE_ACSH_WEDGE_CLASS",i[i.DWG_TYPE_ALDIMOBJECTCONTEXTDATA=522]="DWG_TYPE_ALDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ALIGNMENTPARAMETERENTITY=523]="DWG_TYPE_ALIGNMENTPARAMETERENTITY",i[i.DWG_TYPE_ANGDIMOBJECTCONTEXTDATA=524]="DWG_TYPE_ANGDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA=525]="DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA",i[i.DWG_TYPE_ARCALIGNEDTEXT=526]="DWG_TYPE_ARCALIGNEDTEXT",i[i.DWG_TYPE_ARC_DIMENSION=527]="DWG_TYPE_ARC_DIMENSION",i[i.DWG_TYPE_ASSOC2DCONSTRAINTGROUP=528]="DWG_TYPE_ASSOC2DCONSTRAINTGROUP",i[i.DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY=529]="DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY",i[i.DWG_TYPE_ASSOCACTION=530]="DWG_TYPE_ASSOCACTION",i[i.DWG_TYPE_ASSOCACTIONPARAM=531]="DWG_TYPE_ASSOCACTIONPARAM",i[i.DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY=532]="DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYACTIONBODY=533]="DWG_TYPE_ASSOCARRAYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY=534]="DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS=535]="DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPATHPARAMETERS=536]="DWG_TYPE_ASSOCARRAYPATHPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPOLARPARAMETERS=537]="DWG_TYPE_ASSOCARRAYPOLARPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS=538]="DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS",i[i.DWG_TYPE_ASSOCASMBODYACTIONPARAM=539]="DWG_TYPE_ASSOCASMBODYACTIONPARAM",i[i.DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY=540]="DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM=541]="DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM",i[i.DWG_TYPE_ASSOCDEPENDENCY=542]="DWG_TYPE_ASSOCDEPENDENCY",i[i.DWG_TYPE_ASSOCDIMDEPENDENCYBODY=543]="DWG_TYPE_ASSOCDIMDEPENDENCYBODY",i[i.DWG_TYPE_ASSOCEDGEACTIONPARAM=544]="DWG_TYPE_ASSOCEDGEACTIONPARAM",i[i.DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY=545]="DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY",i[i.DWG_TYPE_ASSOCEDGEFILLETACTIONBODY=546]="DWG_TYPE_ASSOCEDGEFILLETACTIONBODY",i[i.DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY=547]="DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY=548]="DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCFACEACTIONPARAM=549]="DWG_TYPE_ASSOCFACEACTIONPARAM",i[i.DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY=550]="DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCGEOMDEPENDENCY=551]="DWG_TYPE_ASSOCGEOMDEPENDENCY",i[i.DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY=552]="DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCMLEADERACTIONBODY=553]="DWG_TYPE_ASSOCMLEADERACTIONBODY",i[i.DWG_TYPE_ASSOCNETWORK=554]="DWG_TYPE_ASSOCNETWORK",i[i.DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY=555]="DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCOBJECTACTIONPARAM=556]="DWG_TYPE_ASSOCOBJECTACTIONPARAM",i[i.DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY=557]="DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCORDINATEDIMACTIONBODY=558]="DWG_TYPE_ASSOCORDINATEDIMACTIONBODY",i[i.DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM=559]="DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY=560]="DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPATHACTIONPARAM=561]="DWG_TYPE_ASSOCPATHACTIONPARAM",i[i.DWG_TYPE_ASSOCPERSSUBENTMANAGER=562]="DWG_TYPE_ASSOCPERSSUBENTMANAGER",i[i.DWG_TYPE_ASSOCPLANESURFACEACTIONBODY=563]="DWG_TYPE_ASSOCPLANESURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPOINTREFACTIONPARAM=564]="DWG_TYPE_ASSOCPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY=565]="DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY",i[i.DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY=566]="DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCROTATEDDIMACTIONBODY=567]="DWG_TYPE_ASSOCROTATEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY=568]="DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY=569]="DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCVALUEDEPENDENCY=570]="DWG_TYPE_ASSOCVALUEDEPENDENCY",i[i.DWG_TYPE_ASSOCVARIABLE=571]="DWG_TYPE_ASSOCVARIABLE",i[i.DWG_TYPE_ASSOCVERTEXACTIONPARAM=572]="DWG_TYPE_ASSOCVERTEXACTIONPARAM",i[i.DWG_TYPE_BASEPOINTPARAMETERENTITY=573]="DWG_TYPE_BASEPOINTPARAMETERENTITY",i[i.DWG_TYPE_BLKREFOBJECTCONTEXTDATA=574]="DWG_TYPE_BLKREFOBJECTCONTEXTDATA",i[i.DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER=575]="DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKALIGNMENTGRIP=576]="DWG_TYPE_BLOCKALIGNMENTGRIP",i[i.DWG_TYPE_BLOCKALIGNMENTPARAMETER=577]="DWG_TYPE_BLOCKALIGNMENTPARAMETER",i[i.DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER=578]="DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKARRAYACTION=579]="DWG_TYPE_BLOCKARRAYACTION",i[i.DWG_TYPE_BLOCKBASEPOINTPARAMETER=580]="DWG_TYPE_BLOCKBASEPOINTPARAMETER",i[i.DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER=581]="DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKFLIPACTION=582]="DWG_TYPE_BLOCKFLIPACTION",i[i.DWG_TYPE_BLOCKFLIPGRIP=583]="DWG_TYPE_BLOCKFLIPGRIP",i[i.DWG_TYPE_BLOCKFLIPPARAMETER=584]="DWG_TYPE_BLOCKFLIPPARAMETER",i[i.DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT=585]="DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT",i[i.DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER=586]="DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER=587]="DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARGRIP=588]="DWG_TYPE_BLOCKLINEARGRIP",i[i.DWG_TYPE_BLOCKLINEARPARAMETER=589]="DWG_TYPE_BLOCKLINEARPARAMETER",i[i.DWG_TYPE_BLOCKLOOKUPACTION=590]="DWG_TYPE_BLOCKLOOKUPACTION",i[i.DWG_TYPE_BLOCKLOOKUPGRIP=591]="DWG_TYPE_BLOCKLOOKUPGRIP",i[i.DWG_TYPE_BLOCKLOOKUPPARAMETER=592]="DWG_TYPE_BLOCKLOOKUPPARAMETER",i[i.DWG_TYPE_BLOCKMOVEACTION=593]="DWG_TYPE_BLOCKMOVEACTION",i[i.DWG_TYPE_BLOCKPARAMDEPENDENCYBODY=594]="DWG_TYPE_BLOCKPARAMDEPENDENCYBODY",i[i.DWG_TYPE_BLOCKPOINTPARAMETER=595]="DWG_TYPE_BLOCKPOINTPARAMETER",i[i.DWG_TYPE_BLOCKPOLARGRIP=596]="DWG_TYPE_BLOCKPOLARGRIP",i[i.DWG_TYPE_BLOCKPOLARPARAMETER=597]="DWG_TYPE_BLOCKPOLARPARAMETER",i[i.DWG_TYPE_BLOCKPOLARSTRETCHACTION=598]="DWG_TYPE_BLOCKPOLARSTRETCHACTION",i[i.DWG_TYPE_BLOCKPROPERTIESTABLE=599]="DWG_TYPE_BLOCKPROPERTIESTABLE",i[i.DWG_TYPE_BLOCKPROPERTIESTABLEGRIP=600]="DWG_TYPE_BLOCKPROPERTIESTABLEGRIP",i[i.DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER=601]="DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKREPRESENTATION=602]="DWG_TYPE_BLOCKREPRESENTATION",i[i.DWG_TYPE_BLOCKROTATEACTION=603]="DWG_TYPE_BLOCKROTATEACTION",i[i.DWG_TYPE_BLOCKROTATIONGRIP=604]="DWG_TYPE_BLOCKROTATIONGRIP",i[i.DWG_TYPE_BLOCKROTATIONPARAMETER=605]="DWG_TYPE_BLOCKROTATIONPARAMETER",i[i.DWG_TYPE_BLOCKSCALEACTION=606]="DWG_TYPE_BLOCKSCALEACTION",i[i.DWG_TYPE_BLOCKSTRETCHACTION=607]="DWG_TYPE_BLOCKSTRETCHACTION",i[i.DWG_TYPE_BLOCKUSERPARAMETER=608]="DWG_TYPE_BLOCKUSERPARAMETER",i[i.DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER=609]="DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKVISIBILITYGRIP=610]="DWG_TYPE_BLOCKVISIBILITYGRIP",i[i.DWG_TYPE_BLOCKVISIBILITYPARAMETER=611]="DWG_TYPE_BLOCKVISIBILITYPARAMETER",i[i.DWG_TYPE_BLOCKXYGRIP=612]="DWG_TYPE_BLOCKXYGRIP",i[i.DWG_TYPE_BLOCKXYPARAMETER=613]="DWG_TYPE_BLOCKXYPARAMETER",i[i.DWG_TYPE_CAMERA=614]="DWG_TYPE_CAMERA",i[i.DWG_TYPE_CELLSTYLEMAP=615]="DWG_TYPE_CELLSTYLEMAP",i[i.DWG_TYPE_CONTEXTDATAMANAGER=616]="DWG_TYPE_CONTEXTDATAMANAGER",i[i.DWG_TYPE_CSACDOCUMENTOPTIONS=617]="DWG_TYPE_CSACDOCUMENTOPTIONS",i[i.DWG_TYPE_CURVEPATH=618]="DWG_TYPE_CURVEPATH",i[i.DWG_TYPE_DATALINK=619]="DWG_TYPE_DATALINK",i[i.DWG_TYPE_DATATABLE=620]="DWG_TYPE_DATATABLE",i[i.DWG_TYPE_DBCOLOR=621]="DWG_TYPE_DBCOLOR",i[i.DWG_TYPE_DETAILVIEWSTYLE=622]="DWG_TYPE_DETAILVIEWSTYLE",i[i.DWG_TYPE_DGNDEFINITION=623]="DWG_TYPE_DGNDEFINITION",i[i.DWG_TYPE_DGNUNDERLAY=624]="DWG_TYPE_DGNUNDERLAY",i[i.DWG_TYPE_DICTIONARYVAR=625]="DWG_TYPE_DICTIONARYVAR",i[i.DWG_TYPE_DICTIONARYWDFLT=626]="DWG_TYPE_DICTIONARYWDFLT",i[i.DWG_TYPE_DIMASSOC=627]="DWG_TYPE_DIMASSOC",i[i.DWG_TYPE_DMDIMOBJECTCONTEXTDATA=628]="DWG_TYPE_DMDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_DWFDEFINITION=629]="DWG_TYPE_DWFDEFINITION",i[i.DWG_TYPE_DWFUNDERLAY=630]="DWG_TYPE_DWFUNDERLAY",i[i.DWG_TYPE_DYNAMICBLOCKPROXYNODE=631]="DWG_TYPE_DYNAMICBLOCKPROXYNODE",i[i.DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER=632]="DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER",i[i.DWG_TYPE_EVALUATION_GRAPH=633]="DWG_TYPE_EVALUATION_GRAPH",i[i.DWG_TYPE_EXTRUDEDSURFACE=634]="DWG_TYPE_EXTRUDEDSURFACE",i[i.DWG_TYPE_FCFOBJECTCONTEXTDATA=635]="DWG_TYPE_FCFOBJECTCONTEXTDATA",i[i.DWG_TYPE_FIELD=636]="DWG_TYPE_FIELD",i[i.DWG_TYPE_FIELDLIST=637]="DWG_TYPE_FIELDLIST",i[i.DWG_TYPE_FLIPPARAMETERENTITY=638]="DWG_TYPE_FLIPPARAMETERENTITY",i[i.DWG_TYPE_FLIPACTIONENTITY=639]="DWG_TYPE_FLIPACTIONENTITY",i[i.DWG_TYPE_GEODATA=640]="DWG_TYPE_GEODATA",i[i.DWG_TYPE_GEOMAPIMAGE=641]="DWG_TYPE_GEOMAPIMAGE",i[i.DWG_TYPE_GEOPOSITIONMARKER=642]="DWG_TYPE_GEOPOSITIONMARKER",i[i.DWG_TYPE_GRADIENT_BACKGROUND=643]="DWG_TYPE_GRADIENT_BACKGROUND",i[i.DWG_TYPE_GROUND_PLANE_BACKGROUND=644]="DWG_TYPE_GROUND_PLANE_BACKGROUND",i[i.DWG_TYPE_HELIX=645]="DWG_TYPE_HELIX",i[i.DWG_TYPE_IBL_BACKGROUND=646]="DWG_TYPE_IBL_BACKGROUND",i[i.DWG_TYPE_IDBUFFER=647]="DWG_TYPE_IDBUFFER",i[i.DWG_TYPE_IMAGE=648]="DWG_TYPE_IMAGE",i[i.DWG_TYPE_IMAGEDEF=649]="DWG_TYPE_IMAGEDEF",i[i.DWG_TYPE_IMAGEDEF_REACTOR=650]="DWG_TYPE_IMAGEDEF_REACTOR",i[i.DWG_TYPE_IMAGE_BACKGROUND=651]="DWG_TYPE_IMAGE_BACKGROUND",i[i.DWG_TYPE_INDEX=652]="DWG_TYPE_INDEX",i[i.DWG_TYPE_LARGE_RADIAL_DIMENSION=653]="DWG_TYPE_LARGE_RADIAL_DIMENSION",i[i.DWG_TYPE_LAYERFILTER=654]="DWG_TYPE_LAYERFILTER",i[i.DWG_TYPE_LAYER_INDEX=655]="DWG_TYPE_LAYER_INDEX",i[i.DWG_TYPE_LAYOUTPRINTCONFIG=656]="DWG_TYPE_LAYOUTPRINTCONFIG",i[i.DWG_TYPE_LEADEROBJECTCONTEXTDATA=657]="DWG_TYPE_LEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_LIGHT=658]="DWG_TYPE_LIGHT",i[i.DWG_TYPE_LIGHTLIST=659]="DWG_TYPE_LIGHTLIST",i[i.DWG_TYPE_LINEARPARAMETERENTITY=660]="DWG_TYPE_LINEARPARAMETERENTITY",i[i.DWG_TYPE_LOFTEDSURFACE=661]="DWG_TYPE_LOFTEDSURFACE",i[i.DWG_TYPE_MATERIAL=662]="DWG_TYPE_MATERIAL",i[i.DWG_TYPE_MENTALRAYRENDERSETTINGS=663]="DWG_TYPE_MENTALRAYRENDERSETTINGS",i[i.DWG_TYPE_MESH=664]="DWG_TYPE_MESH",i[i.DWG_TYPE_MLEADEROBJECTCONTEXTDATA=665]="DWG_TYPE_MLEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_MLEADERSTYLE=666]="DWG_TYPE_MLEADERSTYLE",i[i.DWG_TYPE_MOVEACTIONENTITY=667]="DWG_TYPE_MOVEACTIONENTITY",i[i.DWG_TYPE_MOTIONPATH=668]="DWG_TYPE_MOTIONPATH",i[i.DWG_TYPE_MPOLYGON=669]="DWG_TYPE_MPOLYGON",i[i.DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA=670]="DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA",i[i.DWG_TYPE_MTEXTOBJECTCONTEXTDATA=671]="DWG_TYPE_MTEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_MULTILEADER=672]="DWG_TYPE_MULTILEADER",i[i.DWG_TYPE_NAVISWORKSMODEL=673]="DWG_TYPE_NAVISWORKSMODEL",i[i.DWG_TYPE_NAVISWORKSMODELDEF=674]="DWG_TYPE_NAVISWORKSMODELDEF",i[i.DWG_TYPE_NPOCOLLECTION=675]="DWG_TYPE_NPOCOLLECTION",i[i.DWG_TYPE_NURBSURFACE=676]="DWG_TYPE_NURBSURFACE",i[i.DWG_TYPE_OBJECT_PTR=677]="DWG_TYPE_OBJECT_PTR",i[i.DWG_TYPE_ORDDIMOBJECTCONTEXTDATA=678]="DWG_TYPE_ORDDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_PARTIAL_VIEWING_INDEX=679]="DWG_TYPE_PARTIAL_VIEWING_INDEX",i[i.DWG_TYPE_PDFDEFINITION=680]="DWG_TYPE_PDFDEFINITION",i[i.DWG_TYPE_PDFUNDERLAY=681]="DWG_TYPE_PDFUNDERLAY",i[i.DWG_TYPE_PERSUBENTMGR=682]="DWG_TYPE_PERSUBENTMGR",i[i.DWG_TYPE_PLANESURFACE=683]="DWG_TYPE_PLANESURFACE",i[i.DWG_TYPE_PLOTSETTINGS=684]="DWG_TYPE_PLOTSETTINGS",i[i.DWG_TYPE_POINTCLOUD=685]="DWG_TYPE_POINTCLOUD",i[i.DWG_TYPE_POINTCLOUDCOLORMAP=686]="DWG_TYPE_POINTCLOUDCOLORMAP",i[i.DWG_TYPE_POINTCLOUDDEF=687]="DWG_TYPE_POINTCLOUDDEF",i[i.DWG_TYPE_POINTCLOUDDEFEX=688]="DWG_TYPE_POINTCLOUDDEFEX",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR=689]="DWG_TYPE_POINTCLOUDDEF_REACTOR",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR_EX=690]="DWG_TYPE_POINTCLOUDDEF_REACTOR_EX",i[i.DWG_TYPE_POINTCLOUDEX=691]="DWG_TYPE_POINTCLOUDEX",i[i.DWG_TYPE_POINTPARAMETERENTITY=692]="DWG_TYPE_POINTPARAMETERENTITY",i[i.DWG_TYPE_POINTPATH=693]="DWG_TYPE_POINTPATH",i[i.DWG_TYPE_POLARGRIPENTITY=694]="DWG_TYPE_POLARGRIPENTITY",i[i.DWG_TYPE_RADIMLGOBJECTCONTEXTDATA=695]="DWG_TYPE_RADIMLGOBJECTCONTEXTDATA",i[i.DWG_TYPE_RADIMOBJECTCONTEXTDATA=696]="DWG_TYPE_RADIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_RAPIDRTRENDERSETTINGS=697]="DWG_TYPE_RAPIDRTRENDERSETTINGS",i[i.DWG_TYPE_RASTERVARIABLES=698]="DWG_TYPE_RASTERVARIABLES",i[i.DWG_TYPE_RENDERENTRY=699]="DWG_TYPE_RENDERENTRY",i[i.DWG_TYPE_RENDERENVIRONMENT=700]="DWG_TYPE_RENDERENVIRONMENT",i[i.DWG_TYPE_RENDERGLOBAL=701]="DWG_TYPE_RENDERGLOBAL",i[i.DWG_TYPE_RENDERSETTINGS=702]="DWG_TYPE_RENDERSETTINGS",i[i.DWG_TYPE_REVOLVEDSURFACE=703]="DWG_TYPE_REVOLVEDSURFACE",i[i.DWG_TYPE_ROTATIONPARAMETERENTITY=704]="DWG_TYPE_ROTATIONPARAMETERENTITY",i[i.DWG_TYPE_ROTATEACTIONENTITY=705]="DWG_TYPE_ROTATEACTIONENTITY",i[i.DWG_TYPE_RTEXT=706]="DWG_TYPE_RTEXT",i[i.DWG_TYPE_SCALE=707]="DWG_TYPE_SCALE",i[i.DWG_TYPE_SCALEACTIONENTITY=708]="DWG_TYPE_SCALEACTIONENTITY",i[i.DWG_TYPE_SECTIONOBJECT=709]="DWG_TYPE_SECTIONOBJECT",i[i.DWG_TYPE_SECTIONVIEWSTYLE=710]="DWG_TYPE_SECTIONVIEWSTYLE",i[i.DWG_TYPE_SECTION_MANAGER=711]="DWG_TYPE_SECTION_MANAGER",i[i.DWG_TYPE_SECTION_SETTINGS=712]="DWG_TYPE_SECTION_SETTINGS",i[i.DWG_TYPE_SKYLIGHT_BACKGROUND=713]="DWG_TYPE_SKYLIGHT_BACKGROUND",i[i.DWG_TYPE_SOLID_BACKGROUND=714]="DWG_TYPE_SOLID_BACKGROUND",i[i.DWG_TYPE_SORTENTSTABLE=715]="DWG_TYPE_SORTENTSTABLE",i[i.DWG_TYPE_SPATIAL_FILTER=716]="DWG_TYPE_SPATIAL_FILTER",i[i.DWG_TYPE_SPATIAL_INDEX=717]="DWG_TYPE_SPATIAL_INDEX",i[i.DWG_TYPE_STRETCHACTIONENTITY=718]="DWG_TYPE_STRETCHACTIONENTITY",i[i.DWG_TYPE_SUN=719]="DWG_TYPE_SUN",i[i.DWG_TYPE_SUNSTUDY=720]="DWG_TYPE_SUNSTUDY",i[i.DWG_TYPE_SWEPTSURFACE=721]="DWG_TYPE_SWEPTSURFACE",i[i.DWG_TYPE_TABLE=722]="DWG_TYPE_TABLE",i[i.DWG_TYPE_TABLECONTENT=723]="DWG_TYPE_TABLECONTENT",i[i.DWG_TYPE_TABLEGEOMETRY=724]="DWG_TYPE_TABLEGEOMETRY",i[i.DWG_TYPE_TABLESTYLE=725]="DWG_TYPE_TABLESTYLE",i[i.DWG_TYPE_TEXTOBJECTCONTEXTDATA=726]="DWG_TYPE_TEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_TVDEVICEPROPERTIES=727]="DWG_TYPE_TVDEVICEPROPERTIES",i[i.DWG_TYPE_VISIBILITYGRIPENTITY=728]="DWG_TYPE_VISIBILITYGRIPENTITY",i[i.DWG_TYPE_VISIBILITYPARAMETERENTITY=729]="DWG_TYPE_VISIBILITYPARAMETERENTITY",i[i.DWG_TYPE_VISUALSTYLE=730]="DWG_TYPE_VISUALSTYLE",i[i.DWG_TYPE_WIPEOUT=731]="DWG_TYPE_WIPEOUT",i[i.DWG_TYPE_WIPEOUTVARIABLES=732]="DWG_TYPE_WIPEOUTVARIABLES",i[i.DWG_TYPE_XREFPANELOBJECT=733]="DWG_TYPE_XREFPANELOBJECT",i[i.DWG_TYPE_XYPARAMETERENTITY=734]="DWG_TYPE_XYPARAMETERENTITY",i[i.DWG_TYPE_BREAKDATA=735]="DWG_TYPE_BREAKDATA",i[i.DWG_TYPE_BREAKPOINTREF=736]="DWG_TYPE_BREAKPOINTREF",i[i.DWG_TYPE_FLIPGRIPENTITY=737]="DWG_TYPE_FLIPGRIPENTITY",i[i.DWG_TYPE_LINEARGRIPENTITY=738]="DWG_TYPE_LINEARGRIPENTITY",i[i.DWG_TYPE_ROTATIONGRIPENTITY=739]="DWG_TYPE_ROTATIONGRIPENTITY",i[i.DWG_TYPE_XYGRIPENTITY=740]="DWG_TYPE_XYGRIPENTITY",i[i.DWG_TYPE__3DLINE=741]="DWG_TYPE__3DLINE",i[i.DWG_TYPE_REPEAT=742]="DWG_TYPE_REPEAT",i[i.DWG_TYPE_ENDREP=743]="DWG_TYPE_ENDREP",i[i.DWG_TYPE_JUMP=744]="DWG_TYPE_JUMP",i[i.DWG_TYPE_LOAD=745]="DWG_TYPE_LOAD",i[i.DWG_TYPE_FREED=65533]="DWG_TYPE_FREED",i[i.DWG_TYPE_UNKNOWN_ENT=65534]="DWG_TYPE_UNKNOWN_ENT",i[i.DWG_TYPE_UNKNOWN_OBJ=65535]="DWG_TYPE_UNKNOWN_OBJ",i))(X||{}),tp=Object.fromEntries(Object.entries(X).map(([i,t])=>[t,i])),Tn=(i=>(i[i.DWG=0]="DWG",i[i.DXF=1]="DXF",i))(Tn||{}),jn=(i=>(i[i.Line=1]="Line",i[i.CircularArc=2]="CircularArc",i[i.EllipticArc=3]="EllipticArc",i[i.Spline=4]="Spline",i))(jn||{}),Le=(i=>(i[i.ByLayer=192]="ByLayer",i[i.ByBlock=193]="ByBlock",i[i.Entities=194]="Entities",i[i.TrueColor=195]="TrueColor",i[i.ForegroundColor=197]="ForegroundColor",i[i.None=200]="None",i))(Le||{}),js=192,to=193,Rc=194,Er=195,eo=200;function so(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(i.rgb!=null&&e>=js&&e<=eo&&(i.rgb>>>24&255)===e)return i.rgb>>0;if(e===Le.ByLayer||n===256)return js<<24>>0;if(e===Le.ByBlock||n===0)return to<<24>>0;if(e===Le.None)return eo<<24>>0;if(e===Le.TrueColor){let r=i.rgb!=null?i.rgb&16777215:void 0;if(r!=null)return(Rc<<24|r)>>0}return e===Le.ForegroundColor?(Er<<24|7)>>0:e===Le.Entities&&n>0&&n<256||n>0&&n<256?(Er<<24|n&255)>>0:to<<24>>0}function Lc(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(!(e===Le.ByLayer||e===Le.ByBlock||e===Le.None||n===256)){if(e===Le.ForegroundColor)return 7;if(e===Le.TrueColor)return i.rgb==null?void 0:i.rgb&16777215;if(n>=1&&n<=255)return n;if(n!==0&&i.rgb!=null){let r=i.rgb&16777215;if(r!==0)return r}}}var Dc="*MODEL_SPACE",Nc="*PAPER_SPACE",Ir=i=>i&&i.toUpperCase()==Dc,Uc=i=>i&&i.toUpperCase().startsWith(Nc),xe=i=>i.toString(16).toUpperCase(),ti=i=>{let t=new Array(i.length);for(let e=0;e<i.length;e++)t[e]=i[e].toString(16).toUpperCase().padStart(2,"0");return t.join("")},Oc=i=>{if(!i||i.length<98)return null;let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=s=>({x:t.getFloat64(s,!0),y:t.getFloat64(s+8,!0),z:t.getFloat64(s+16,!0)}),n=e(2),r=e(50);return[n.x,n.y,n.z,r.x,r.y,r.z].every(Number.isFinite)?{upperLeft:n,lowerRight:r}:null};function Fc(i,t){let e=0;for(;e<i.length;){let n=i[e];if(n<3||e+1+n>i.length)return!1;for(let r=e+1;r<=e+n;r++)if(i[r]>=t)return!1;e+=n+1}return!0}function Bc(i,t){if(i.length%4!==0)return!1;for(let e=0;e<i.length;e++)if(Math.abs(i[e])>t)return!1;return!0}var oo=class ao{constructor(t){Dt(this,"libredwg"),Dt(this,"layers",new Map),Dt(this,"ltypes",new Map),Dt(this,"classes",[]),Dt(this,"unknownEntityCount"),Dt(this,"invalidMeshCount"),this.libredwg=t,this.unknownEntityCount=0,this.invalidMeshCount=0}prepare(t,e=!1){(e||this.layers.size==0)&&(this.layers.clear(),t.tables.LAYER.entries.forEach(n=>{this.layers.set(n.handle,n.name)})),(e||this.ltypes.size==0)&&(this.ltypes.clear(),t.tables.LTYPE.entries.forEach(n=>{this.ltypes.set(n.handle,n.name)})),this.classes=t.classes,this.unknownEntityCount=0,this.invalidMeshCount=0}setClasses(t){this.classes=t}clear(){this.layers.clear(),this.ltypes.clear(),this.classes=[],this.unknownEntityCount=0,this.invalidMeshCount=0}convert(t){let e=this.libredwg,n=e.dwg_object_to_entity(t),r=e.dwg_object_to_entity_tio(t);if(n&&r){let s=this.getCommonAttrs(n),a=e.dwg_object_get_fixedtype(t);if(a==X.DWG_TYPE_3DFACE)return this.convert3dFace(r,s);if(a==X.DWG_TYPE_3DSOLID)return this.convertModelerGeometry(r,s,"3DSOLID");if(a==X.DWG_TYPE_REGION)return this.convertModelerGeometry(r,s,"REGION");if(a==X.DWG_TYPE_PLANESURFACE||a==X.DWG_TYPE_EXTRUDEDSURFACE||a==X.DWG_TYPE_LOFTEDSURFACE||a==X.DWG_TYPE_REVOLVEDSURFACE||a==X.DWG_TYPE_SWEPTSURFACE||a==X.DWG_TYPE_NURBSURFACE)return this.convertSurface(r,s,t);if(a==X.DWG_TYPE_ARC)return this.convertArc(r,s);if(a==X.DWG_TYPE_ARCALIGNEDTEXT)return this.convertArcAlignedText(r,s);if(a==X.DWG_TYPE_ATTDEF)return this.convertAttdef(r,s);if(a==X.DWG_TYPE_CIRCLE)return this.convertCircle(r,s);if(a==X.DWG_TYPE_DIMENSION_ALIGNED)return this.convertAlignedDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_LINEAR)return this.convertRotatedDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_ANG3PT)return this.convert3PointAngularDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_ANG2LN)return this.convert2LineAngularDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_DIAMETER)return this.convertDiameterDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_ORDINATE)return this.convertOrdinateDimension(r,s);if(a==X.DWG_TYPE_DIMENSION_RADIUS)return this.convertRadiusDimension(r,s);if(a==X.DWG_TYPE_ELLIPSE)return this.convertEllise(r,s);if(a==X.DWG_TYPE_HATCH)return this.convertHatch(r,s);if(a==X.DWG_TYPE_IMAGE)return this.convertImage(r,s);if(a==X.DWG_TYPE_INSERT||a==X.DWG_TYPE_MINSERT)return this.convertInsert(r,s);if(a==X.DWG_TYPE_LEADER)return this.convertLeader(r,s);if(a==X.DWG_TYPE_LINE)return this.convertLine(r,s);if(a==X.DWG_TYPE_LWPOLYLINE)return this.convertLWPolyline(r,s);if(a==X.DWG_TYPE_MESH)return this.convertMesh(s,t);if(a==X.DWG_TYPE_MLINE)return this.convertMLine(r,s);if(a==X.DWG_TYPE_MULTILEADER)return this.convertMultiLeader(r,s);if(a==X.DWG_TYPE_MTEXT)return this.convertMText(r,s);if(a==X.DWG_TYPE_OLE2FRAME)return this.convertOle2Frame(r,s);if(a==X.DWG_TYPE_OLEFRAME)return this.convertOleFrame(r,s);if(a==X.DWG_TYPE_POINT)return this.convertPoint(r,s);if(a==X.DWG_TYPE_POLYLINE_2D)return this.convertPolyline2d(r,s,t);if(a==X.DWG_TYPE_POLYLINE_3D)return this.convertPolyline3d(r,s,t);if(a==X.DWG_TYPE_POLYLINE_PFACE)return this.convertPolylinePface(s,t);if(a==X.DWG_TYPE_PROXY_ENTITY)return this.convertProxyEntity(r,s,t);if(a==X.DWG_TYPE_RAY)return this.convertRay(r,s);if(a==X.DWG_TYPE_SECTIONOBJECT)return this.convertSection(r,s);if(a==X.DWG_TYPE_SHAPE)return this.convertShape(r,s);if(a==X.DWG_TYPE_SOLID)return this.convertSolid(r,s);if(a==X.DWG_TYPE_TRACE)return this.convertTrace(r,s);if(a==X.DWG_TYPE_SPLINE)return this.convertSpline(r,s);if(a==X.DWG_TYPE_TABLE)return this.convertTable(r,s);if(a==X.DWG_TYPE_TEXT)return this.convertText(r,s);if(a==X.DWG_TYPE_TOLERANCE)return this.convertTolerance(r,s);if(a==X.DWG_TYPE_VIEWPORT)return this.convertViewport(r,s);if(a==X.DWG_TYPE_WIPEOUT)return this.convertWipeout(r,s);if(a==X.DWG_TYPE_XLINE)return this.convertXline(r,s);if(a===X.DWG_TYPE_UNKNOWN_ENT){let c=e.dwg_object_get_dxfname(t),d=this.getOriginalDxfName(e.dwg_object_get_type(t));if(this.isAcisSurfaceDxfName(c)||this.isAcisSurfaceDxfName(d))return this.convertSurface(r,s,t);this.unknownEntityCount++}}}convert3dFace(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),a=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"invis_flags");return{type:"3DFACE",...e,corner1:r,corner2:s,corner3:a,corner4:c,flag:d}}isAcisSurfaceDxfName(t){return!!t&&ao.ACIS_SURFACE_DXF_NAMES.has(t)}readIsolineDensity(t,e){let n=this.libredwg.dwg_dynapi_entity_data(t,e);if(typeof n!="number"||!Number.isFinite(n))return;let r=Math.round(n);if(!(r<0||r>64))return r}convertSurface(t,e,n){let r=this.convertModelerGeometry(t,e,"SURFACE");if(!r.sabBytes&&!r.data){let s=this.libredwg.dwg_object_get_acds_sab(n);s?(r.sabBytes=s,r.version||(r.version=2)):console.warn("Missing SURFACE AcDs payload, handle:",e.handle)}return r.uIsolineDensity=this.readIsolineDensity(t,"u_isolines")??6,r.vIsolineDensity=this.readIsolineDensity(t,"v_isolines")??6,r}convertModelerGeometry(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"version"),a=r.dwg_dynapi_entity_data(t,"acis_empty"),c=r.dwg_dynapi_entity_data(t,"acis_data"),d=r.dwg_dynapi_entity_data(t,"sab_size"),h=r.dwg_dynapi_entity_data(t,"has_revision_guid"),f=r.dwg_dynapi_entity_data(t,"history_id"),_=r.dwg_ref_get_id(f),p=n==="3DSOLID"?{...e,type:n,subclassMarker:"AcDb3dSolid"}:n==="SURFACE"?{...e,type:n,subclassMarker:"AcDbSurface"}:{...e,type:n,subclassMarker:"AcDbModelerGeometry"};s&&(p.version=s),p.satCache=a;let g=Number.isSafeInteger(d)&&d>0;if((g||(s??0)>=2)&&(c||g))try{if(!c||!g)throw new RangeError(`Invalid ${n} SAB pointer or size`);p.sabBytes=r.dwg_copy_bytes_from_heap(c,d)}catch(v){console.warn(`Malformed ${n} SAB data, handle:`,e.handle,v)}else c&&(p.data=r.UTF8ToString(c));if(h){let v=r.dwg_dynapi_entity_field_offset(t,"revision_guid");if(v>=0){let M=r.UTF8ToString(t+v,38);M&&(p.guid=M)}}return _&&(p.historyObjectSoftId=_),p}convertArc(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_dynapi_entity_data(t,"start_angle"),h=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ARC",...e,thickness:a,center:r,radius:s,startAngle:d,endAngle:h,extrusionDirection:c}}convertArcAlignedText(t,e){let n=this.libredwg,r=(h,f=0)=>{let _=n.dwg_dynapi_entity_data(t,h);if(typeof _=="number"&&Number.isFinite(_))return _;if(typeof _=="string"&&_.trim()!==""){let p=Number(_);if(Number.isFinite(p))return p}return f},s=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"arc_handle"),d=r("xscale",1);return{type:"ARCALIGNEDTEXT",...e,text:n.dwg_dynapi_entity_data(t,"text_value")??"",textSize:r("text_size"),xScale:d>0?d:1,characterSpacing:r("char_spacing"),styleName:n.dwg_dynapi_entity_data(t,"style")??"",fontName:n.dwg_dynapi_entity_data(t,"font_name")??"",bigFontName:n.dwg_dynapi_entity_data(t,"bigfont_name")??"",offsetFromArc:r("offset_from_arc"),rightOffset:r("right_offset"),leftOffset:r("left_offset"),center:s??{x:0,y:0,z:0},radius:n.dwg_dynapi_entity_data(t,"radius")??0,startAngle:n.dwg_dynapi_entity_data(t,"start_angle")??0,endAngle:n.dwg_dynapi_entity_data(t,"end_angle")??0,extrusionDirection:a??{x:0,y:0,z:1},rawTextColor:n.dwg_dynapi_entity_data(t,"color")??256,characterSet:n.dwg_dynapi_entity_data(t,"character_set")??0,pitchAndFamily:n.dwg_dynapi_entity_data(t,"pitch_and_family")??0,isShx:(n.dwg_dynapi_entity_data(t,"is_shx")??0)!==0,isBold:(n.dwg_dynapi_entity_data(t,"is_bold")??0)!==0,isItalic:(n.dwg_dynapi_entity_data(t,"is_italic")??0)!==0,isUnderlined:(n.dwg_dynapi_entity_data(t,"is_underlined")??0)!==0,alignment:n.dwg_dynapi_entity_data(t,"alignment")??0,isReverse:(n.dwg_dynapi_entity_data(t,"is_reverse")??0)!==0,wizardFlag:n.dwg_dynapi_entity_data(t,"wizard_flag")??0,textPosition:n.dwg_dynapi_entity_data(t,"text_position")??1,textDirection:n.dwg_dynapi_entity_data(t,"text_direction")??1,arcHandle:c?n.dwg_ref_get_id(c)??"":""}}convertEmbeddedMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,e,"attachment"),s=n.dwg_dynapi_subclass_data(t,e,"ins_pt"),a=n.dwg_dynapi_subclass_data(t,e,"x_axis_dir"),c=n.dwg_dynapi_subclass_data(t,e,"rect_height"),d=n.dwg_dynapi_subclass_data(t,e,"rect_width"),h=n.dwg_dynapi_subclass_data(t,e,"extents_height"),f=n.dwg_dynapi_subclass_data(t,e,"extents_width");return{insertionPoint:s,rectHeight:c,rectWidth:d,extentsHeight:h,extentsWidth:f,attachmentPoint:r,direction:a}}convertAttdef(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"default_value"),s=this.convertTextBase(t);s.text=r;let a=n.dwg_dynapi_entity_data(t,"prompt"),c=n.dwg_dynapi_entity_data(t,"tag"),d=n.dwg_dynapi_entity_data(t,"flags"),h=n.dwg_dynapi_entity_data(t,"field_length"),f=n.dwg_dynapi_entity_data(t,"lock_position_flag"),_=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),p=n.dwg_dynapi_entity_data(t,"is_really_locked"),g=n.dwg_dynapi_entity_data(t,"mtext_type"),x=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTDEF",...e,text:this.convertTextBase(t),prompt:a,tag:c,flags:d,fieldLength:h,lockPositionFlag:f>0,duplicateRecordCloningFlag:_>0,mtextFlag:g,isReallyLocked:p>0,alignmentPoint:x,annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertAttrib(t,e){let n=this.libredwg,r=this.convertTextBase(t),s=n.dwg_dynapi_entity_data(t,"tag"),a=n.dwg_dynapi_entity_data(t,"flags"),c=n.dwg_dynapi_entity_data(t,"field_length"),d=n.dwg_dynapi_entity_data(t,"lock_position_flag"),h=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),f=n.dwg_dynapi_entity_data(t,"mtext_type"),_=n.dwg_dynapi_entity_data(t,"is_really_locked"),p=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTRIB",...e,text:r,tag:s,flags:a,fieldLength:c,lockPositionFlag:!!d,duplicateRecordCloningFlag:!!h,mtextFlag:f,isReallyLocked:!!_,numberOfSecondaryAttrs:0,secondaryAttrsHardId:"0",alignmentPoint:{...p,z:0},annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertCircle(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"CIRCLE",...e,thickness:a,center:r,radius:s,extrusionDirection:c}}convertAlignedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbAlignedDimension")}convertRotatedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbRotatedDimension")}convertLinearOrAlignedDimension(t,e,n){let r=this.libredwg,s=this.getDimensionCommonAttrs(t),a=r.dwg_dynapi_entity_data(t,"clone_ins_pt"),c=r.dwg_dynapi_entity_data(t,"xline1_pt"),d=r.dwg_dynapi_entity_data(t,"xline2_pt"),h=n==="AcDbRotatedDimension"?r.dwg_dynapi_entity_data(t,"dim_rotation"):0,f=r.dwg_dynapi_entity_data(t,"oblique_angle");return{subclassMarker:n,...e,...s,insertionPoint:a,subDefinitionPoint1:c,subDefinitionPoint2:d,rotationAngle:h??0,obliqueAngle:f}}convert3PointAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1_pt"),a=n.dwg_dynapi_entity_data(t,"xline2_pt"),c=n.dwg_dynapi_entity_data(t,"center_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt");return{subclassMarker:"AcDb3PointAngularDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:a,centerPoint:c,arcPoint:d}}convert2LineAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1start_pt"),a=n.dwg_dynapi_entity_data(t,"xline1end_pt"),c=n.dwg_dynapi_entity_data(t,"xline2start_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt"),h=n.dwg_dynapi_entity_data(t,"def_pt");return d&&(r.definitionPoint=d),{subclassMarker:"AcDb2LineAngularDimension",...e,...r,subDefinitionPoint1:s??a??h??d,subDefinitionPoint2:c??d??h??a,centerPoint:h??c??a??d,arcPoint:d??r.definitionPoint}}convertDiameterDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),a=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbDiametricDimension",...e,...r,centerPoint:s,leaderLength:a}}convertOrdinateDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"feature_location_pt"),a=n.dwg_dynapi_entity_data(t,"leader_endpt");return{subclassMarker:"AcDbOrdinateDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:a}}convertRadiusDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),a=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbRadialDimension",...e,...r,centerPoint:s,leaderLength:a}}convertEllise(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"sm_axis"),a=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"axis_ratio"),d=n.dwg_dynapi_entity_data(t,"start_angle"),h=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ELLIPSE",...e,center:r,majorAxisEndPoint:s,extrusionDirection:a,axisRatio:c,startAngle:d,endAngle:h}}convertHatch(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"extrusion"),s=n.dwg_dynapi_entity_data(t,"name"),a=n.dwg_dynapi_entity_data(t,"is_solid_fill"),c=n.dwg_dynapi_entity_data(t,"is_associative"),d=n.dwg_dynapi_entity_data(t,"num_paths"),h=n.dwg_dynapi_entity_data(t,"paths"),f=n.dwg_ptr_to_hatch_path_array(h,d),_=n.dwg_dynapi_entity_data(t,"style"),p=n.dwg_dynapi_entity_data(t,"pattern_type"),g=n.dwg_dynapi_entity_data(t,"angle"),x=n.dwg_dynapi_entity_data(t,"scale_spacing"),v=n.dwg_dynapi_entity_data(t,"num_deflines"),M=n.dwg_dynapi_entity_data(t,"deflines"),T=n.dwg_ptr_to_hatch_defline_array(M,v),b=n.dwg_dynapi_entity_data(t,"pixel_size"),S=n.dwg_dynapi_entity_data(t,"num_seeds"),C=n.dwg_dynapi_entity_data(t,"seeds"),P=n.dwg_ptr_to_point2d_array(C,S),U={...e,extrusionDirection:r,patternName:s,solidFill:a?Ar.SolidFill:Ar.PatternFill,associativity:c?Sr.Associative:Sr.NonAssociative,numberOfBoundaryPaths:d,boundaryPaths:this.convertHatchBoundaryPaths(f),hatchStyle:_,patternType:p,patternAngle:g,patternScale:x,numberOfDefinitionLines:v,definitionLines:T.map(L=>({angle:L.angle,base:L.pt0,offset:L.offset,numberOfDashLengths:L.dashes.length,dashLengths:L.dashes})),pixelSize:b,numberOfSeedPoints:S,seedPoints:P};if(n.dwg_dynapi_entity_data(t,"is_gradient_fill")>0){let L=n.dwg_dynapi_entity_data(t,"gradient_name"),V=n.dwg_dynapi_entity_data(t,"gradient_angle"),j=n.dwg_dynapi_entity_data(t,"gradient_shift"),G=n.dwg_dynapi_entity_data(t,"gradient_tint"),q=n.dwg_dynapi_entity_data(t,"single_color_gradient"),K=n.dwg_dynapi_entity_data(t,"colors"),B=n.dwg_ptr_to_hatch_gradient_color_array(K,q==1?1:2);return{type:"HATCH",...U,gradientFlag:io.Gradient,gradientColorFlag:q==1?Tr.OneColor:Tr.TwoColor,gradientName:L,gradientRotation:V,gradientDefinition:j,colorTint:G,gradientColors:B}}else return{type:"HATCH",...U}}convertHatchBoundaryPaths(t){return t.filter(n=>n.num_segs_or_paths>0).map(n=>{let r={boundaryPathTypeFlag:n.flag};if(n.flag&2)return{...r,hasBulge:n.bulges_present,isClosed:n.closed,numberOfVertices:n.num_segs_or_paths,vertices:n.polyline_paths.map(s=>({x:s.point.x,y:s.point.y,bulge:s.bulge}))};{let s=n.segs.map(a=>{if(a.curve_type==jn.Line)return{type:Qn.Line,start:a.first_endpoint,end:a.second_endpoint};if(a.curve_type==jn.CircularArc)return{type:Qn.Circular,center:a.center,radius:a.radius,startAngle:a.start_angle,endAngle:a.end_angle,isCCW:a.is_ccw};if(a.curve_type==jn.EllipticArc)return{type:Qn.Elliptic,center:a.center,end:a.endpoint,lengthOfMinorAxis:a.minor_major_ratio,startAngle:a.start_angle,endAngle:a.end_angle,isCCW:a.is_ccw};if(a.curve_type==jn.Spline)return{type:Qn.Spline,degree:a.degree,isRational:a.is_rational,isPeriodic:a.is_periodic,numberOfKnots:a.num_knots,numberOfControlPoints:a.num_control_points,knots:a.knots,controlPoints:a.control_points,numberOfFitData:a.num_fitpts,fitDatum:a.fitpts,startTangent:a.start_tangent,endTangent:a.end_tangent}}).filter(a=>a!=null);return{...r,numberOfEdges:s.length,edges:s}}})}convertImage(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),a=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),h=n.dwg_dynapi_entity_data(t,"display_props"),f=n.dwg_dynapi_entity_data(t,"clipping"),_=n.dwg_dynapi_entity_data(t,"brightness"),p=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),v=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),T=n.dwg_dynapi_entity_data(t,"clip_verts"),b=n.dwg_ptr_to_point3d_array(T,M),S=n.dwg_dynapi_entity_data(t,"imagedef"),C=n.dwg_ref_get_id(S)??"",P=n.dwg_dynapi_entity_data(t,"imagedefreactor"),U=n.dwg_ref_get_id(P)??"";return{type:"IMAGE",...e,version:r,position:s,uPixel:a,vPixel:c,imageSize:d,imageDefHandle:C,flags:h,clipping:f,brightness:_,contrast:p,fade:g,imageDefReactorHandle:U,clippingBoundaryType:v,countBoundaryPoints:M,clippingBoundaryPath:b,clipMode:x}}convertInsert(t,e){let n=this.libredwg,r="",s=n.dwg_dynapi_entity_data(t,"block_header");if(s){let M=n.dwg_ref_get_object(s);if(M){let T=n.dwg_object_to_object_tio(M);T&&(r=n.dwg_entity_block_header_get_block(T).name)}}r||(r=n.dwg_dynapi_entity_data(t,"block_name"));let a=n.dwg_dynapi_entity_data(t,"ins_pt"),c=n.dwg_dynapi_entity_data(t,"scale"),d=n.dwg_dynapi_entity_data(t,"rotation"),h=n.dwg_dynapi_entity_data(t,"num_cols"),f=n.dwg_dynapi_entity_data(t,"num_rows"),_=n.dwg_dynapi_entity_data(t,"col_spacing"),p=n.dwg_dynapi_entity_data(t,"row_spacing"),g=n.dwg_dynapi_entity_data(t,"extrusion"),x=n.dwg_entity_insert_get_attribs(t),v=[];return x.forEach(M=>{let T=n.dwg_object_to_entity(M),b=n.dwg_object_to_entity_tio(M);if(T&&b){let S=this.getCommonAttrs(T);n.dwg_object_get_fixedtype(M)==X.DWG_TYPE_ATTRIB&&v.push(this.convertAttrib(b,S))}}),{type:"INSERT",...e,name:r,insertionPoint:a,xScale:c?c.x:1,yScale:c?c.y:1,zScale:c?c.z:1,rotation:d,columnCount:h||1,rowCount:f||1,columnSpacing:_||0,rowSpacing:p||0,extrusionDirection:g,attribs:v}}convertLeader(t,e){let n=this.libredwg,r="";try{r=n.dwg_entity_get_dimstyle_name(t)||""}catch{r=""}let a=n.dwg_dynapi_entity_data(t,"arrowhead_on")>0,c=n.dwg_dynapi_entity_data(t,"path_type"),d=n.dwg_dynapi_entity_data(t,"annot_type"),h=n.dwg_dynapi_entity_data(t,"hookline_dir"),f=n.dwg_dynapi_entity_data(t,"hookline_on"),_=n.dwg_dynapi_entity_data(t,"box_height"),p=n.dwg_dynapi_entity_data(t,"box_width"),g=n.dwg_dynapi_entity_data(t,"num_points"),x=n.dwg_dynapi_entity_data(t,"points"),v=g>0?n.dwg_ptr_to_point3d_array(x,g):[],M=n.dwg_dynapi_entity_data(t,"byblock_color"),T=n.dwg_dynapi_entity_data(t,"extrusion"),b=n.dwg_dynapi_entity_data(t,"x_direction"),S=n.dwg_dynapi_entity_data(t,"inspt_offset"),C=n.dwg_dynapi_entity_data(t,"endptproj");return{type:"LEADER",...e,styleName:r,isArrowheadEnabled:a,isSpline:c>0,leaderCreationFlag:d,isHooklineSameDirection:h>0,isHooklineExists:f>0,textHeight:_,textWidth:p,numberOfVertices:g,vertices:v,byBlockColor:M,normal:T,horizontalDirection:b,offsetFromBlock:S,offsetFromAnnotation:C}}convertLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"start"),s=n.dwg_dynapi_entity_data(t,"end"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"LINE",...e,thickness:a,startPoint:r,endPoint:s,extrusionDirection:c}}convertLWPolyline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"num_points"),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"const_width"),c=n.dwg_dynapi_entity_data(t,"elevation"),d=n.dwg_dynapi_entity_data(t,"thickness"),h=n.dwg_dynapi_entity_data(t,"extrusion"),f=[],_=n.dwg_dynapi_entity_data(t,"num_points"),p=n.dwg_dynapi_entity_data(t,"points"),g=n.dwg_ptr_to_point2d_array(p,_),x=n.dwg_dynapi_entity_data(t,"num_bulges"),v=n.dwg_dynapi_entity_data(t,"bulges"),M=n.dwg_ptr_to_double_array(v,x),T=n.dwg_dynapi_entity_data(t,"num_widths")??0,b=n.dwg_dynapi_entity_data(t,"widths"),S=T>0&&b?n.dwg_ptr_to_double_array(b,T*2):[];return g.forEach((C,P)=>{let U={id:P,x:C.x,y:C.y,bulge:M.length>P?M[P]:0};P<T&&S.length>=(P+1)*2&&(U.startWidth=S[P*2],U.endWidth=S[P*2+1]),f.push(U)}),{type:"LWPOLYLINE",...e,numberOfVertices:r,flag:s,constantWidth:a,elevation:c,thickness:d,extrusionDirection:h,vertices:f}}convertMLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"scale"),s=n.dwg_dynapi_entity_data(t,"flags"),a=n.dwg_dynapi_entity_data(t,"justification"),c=n.dwg_dynapi_entity_data(t,"base_point"),d=n.dwg_dynapi_entity_data(t,"extrusion"),h=n.dwg_dynapi_entity_data(t,"num_lines"),f=n.dwg_dynapi_entity_data(t,"num_verts"),_=n.dwg_dynapi_entity_data(t,"verts"),p=n.dwg_ptr_to_mline_vertex_array(_,f),g=[];return p.forEach(x=>{g.push({vertex:x.vertex,vertexDirection:x.vertex_direction,miterDirection:x.miter_direction,numberOfLines:x.num_lines,lines:x.lines.map(v=>({numberOfSegmentParams:v.num_segparms,segmentParams:v.segparms,numberOfAreaFillParams:v.num_areafillparms,areaFillParams:v.areafillparms}))})}),{type:"MLINE",...e,scale:r,flags:s,justification:a,startPoint:c,extrusionDirection:d,numberOfLines:h,numberOfVertices:f,vertices:g,mlineStyle:""}}convertMultiLeader(t,e){let n=this.libredwg,r=y=>n.dwg_dynapi_entity_data(t,y),s=(y,Pt,wt)=>n.dwg_dynapi_subclass_data(y,Pt,wt),a=y=>n.dwg_ref_get_id(y),c=y=>y>0,d=y=>y!=null?so(y):void 0,h=r("class_version"),f=a(r("mleaderstyle")),_=r("flags"),p=r("type"),g=d(r("line_color")),x=a(r("line_ltype")),v=r("line_linewt"),M=c(r("has_landing")),T=c(r("has_dogleg")),b=r("landing_dist"),S=a(r("arrow_handle")),C=r("arrow_size"),P=r("style_content"),U=a(r("text_style")),F=r("text_left"),L=r("text_right"),V=r("text_angletype"),j=r("text_alignment"),G=d(r("text_color")),q=c(r("has_text_frame")),K=a(r("block_style")),B=d(r("block_color")),st=r("block_scale"),dt=r("block_rotation"),at=r("style_attachment"),pt=c(r("is_annotative")),lt=c(r("is_neg_textdir")),_t=r("ipe_alignment"),gt=r("justification"),Nt=r("attach_dir"),Gt=r("attach_bottom"),Rt=r("attach_top"),it=r("scale_factor"),W=r("num_arrowheads"),J=r("arrowheads"),N=n.dwg_dynapi_subclass_size("LEADER_ArrowHead"),Q=[];for(let y=0;y<W;y++){let Pt=J+y*N;Q.push({index:s(Pt,"LEADER_ArrowHead","is_default"),handle:a(s(Pt,"LEADER_ArrowHead","arrowhead"))??""})}let ot=r("num_blocklabels"),H=r("blocklabels"),yt=n.dwg_dynapi_subclass_size("LEADER_BlockLabel"),vt=[];for(let y=0;y<ot;y++){let Pt=H+y*yt;vt.push({id:a(s(Pt,"LEADER_BlockLabel","attdef")),index:s(Pt,"LEADER_BlockLabel","ui_index"),width:s(Pt,"LEADER_BlockLabel","width"),text:s(Pt,"LEADER_BlockLabel","label_text")})}let ht=t+n.dwg_dynapi_entity_field_offset(t,"ctx"),I=ht+n.dwg_dynapi_subclass_field_offset("MLEADER_AnnotContext","content"),O=s(ht,"MLEADER_AnnotContext","scale_factor"),k=s(ht,"MLEADER_AnnotContext","content_base"),Z=s(ht,"MLEADER_AnnotContext","landing_gap"),nt=s(ht,"MLEADER_AnnotContext","attach_dir"),Mt=s(ht,"MLEADER_AnnotContext","text_height"),ct=s(ht,"MLEADER_AnnotContext","arrow_size"),Tt=s(ht,"MLEADER_AnnotContext","text_left"),Zt=s(ht,"MLEADER_AnnotContext","text_right"),$t=s(ht,"MLEADER_AnnotContext","text_angletype"),Wt=s(ht,"MLEADER_AnnotContext","text_alignment"),zt=c(s(ht,"MLEADER_AnnotContext","has_content_txt")),ne=c(s(ht,"MLEADER_AnnotContext","has_content_blk")),he=s(ht,"MLEADER_AnnotContext","base"),Jt=s(ht,"MLEADER_AnnotContext","base_dir"),Qt=s(ht,"MLEADER_AnnotContext","base_vert"),xt=c(s(ht,"MLEADER_AnnotContext","is_normal_reversed")),ge,te,Se,Ie,Ve,ye,Ue,Te,Et,It,ue,Vt,be,ut,Ut,Lt,Ht,ie,re,se,oe;if(zt){let y=s(I,"MLEADER_Content_MText","alignment");y!=null&&y!==0&&(gt=y),te=s(I,"MLEADER_Content_MText","normal"),Ue=s(I,"MLEADER_Content_MText","location"),Se=s(I,"MLEADER_Content_MText","rotation"),Te=s(I,"MLEADER_Content_MText","direction"),Ie=s(I,"MLEADER_Content_MText","width"),Ve=s(I,"MLEADER_Content_MText","line_spacing_factor"),ye=s(I,"MLEADER_Content_MText","line_spacing_style"),ge=s(I,"MLEADER_Content_MText","flow"),Et=d(s(I,"MLEADER_Content_MText","bg_color")),It=s(I,"MLEADER_Content_MText","bg_scale"),ue=s(I,"MLEADER_Content_MText","bg_transparency"),be=c(s(I,"MLEADER_Content_MText","is_bg_fill")),Vt=c(s(I,"MLEADER_Content_MText","is_bg_mask_fill")),ut=s(I,"MLEADER_Content_MText","col_type"),Ut=c(s(I,"MLEADER_Content_MText","is_height_auto")),Lt=s(I,"MLEADER_Content_MText","col_width"),Ht=s(I,"MLEADER_Content_MText","col_gutter"),ie=c(s(I,"MLEADER_Content_MText","is_col_flow_reversed"));let Pt=s(I,"MLEADER_Content_MText","num_col_sizes"),wt=s(I,"MLEADER_Content_MText","col_sizes");Pt>0&&(re=n.dwg_ptr_to_double_array(wt,Pt)[0]),se=c(s(I,"MLEADER_Content_MText","word_break")),oe=s(I,"MLEADER_Content_MText","default_text")}let Ft;if(ne){let y=s(I,"MLEADER_Content_Block","transform");Ft={blockContentId:a(s(I,"MLEADER_Content_Block","block_table")),normal:s(I,"MLEADER_Content_Block","normal"),position:s(I,"MLEADER_Content_Block","location"),scale:s(I,"MLEADER_Content_Block","scale"),rotation:s(I,"MLEADER_Content_Block","rotation"),color:d(s(I,"MLEADER_Content_Block","color")),transformationMatrix:y?n.dwg_ptr_to_double_array(y,16):void 0}}let Oe=s(ht,"MLEADER_AnnotContext","num_leaders"),Fe=s(ht,"MLEADER_AnnotContext","leaders"),ui=n.dwg_dynapi_subclass_size("LEADER_Node"),or=n.dwg_dynapi_subclass_size("LEADER_Line"),Yn=n.dwg_dynapi_subclass_size("LEADER_Break"),Vn=[];for(let y=0;y<Oe;y++){let Pt=Fe+y*ui,wt=c(s(Pt,"LEADER_Node","has_lastleaderlinepoint")),fi=c(s(Pt,"LEADER_Node","has_dogleg")),ar=s(Pt,"LEADER_Node","num_breaks"),lr=s(Pt,"LEADER_Node","breaks"),Hn=[];for(let He=0;He<ar;He++){let Ot=lr+He*Yn;Hn.push({start:s(Ot,"LEADER_Break","start"),end:s(Ot,"LEADER_Break","end")})}let cr=s(Pt,"LEADER_Node","num_lines"),dr=s(Pt,"LEADER_Node","lines"),pi=[];for(let He=0;He<cr;He++){let Ot=dr+He*or,Xe=s(Ot,"LEADER_Line","num_points"),$e=s(Ot,"LEADER_Line","points"),An=Xe>0?n.dwg_ptr_to_point3d_array($e,Xe):[],Sn=s(Ot,"LEADER_Line","num_breaks"),At=s(Ot,"LEADER_Line","breaks"),Xn=[];for(let ae=0;ae<Sn;ae++){let $n=At+ae*Yn;Xn.push({start:s($n,"LEADER_Break","start"),end:s($n,"LEADER_Break","end")})}pi.push({vertices:An,leaderLineIndex:s(Ot,"LEADER_Line","line_index"),breaks:Xn.length>0?Xn:void 0})}Vn.push({lastLeaderLinePoint:wt?s(Pt,"LEADER_Node","lastleaderlinepoint"):void 0,lastLeaderLinePointSet:wt,doglegVector:fi?s(Pt,"LEADER_Node","dogleg_vector"):void 0,doglegVectorSet:fi,doglegLength:s(Pt,"LEADER_Node","dogleg_length"),breaks:Hn.length>0?Hn:void 0,leaderBranchIndex:s(Pt,"LEADER_Node","branch_index"),leaderLines:pi})}return{type:"MULTILEADER",...e,subclassMarker:"AcDbMLeader",version:h,leaderStyleId:f,propertyOverrideFlag:_,leaderLineType:p,leaderLineColor:g,leaderLineTypeId:x,leaderLineWeight:v,landingEnabled:M,doglegEnabled:T,doglegLength:b,arrowheadId:S,arrowheadSize:C||ct,contentType:P,textStyleId:U,textLeftAttachmentType:F||Tt,textRightAttachmentType:L||Zt,textAngleType:V||$t,textAlignmentType:j||Wt,textColor:G,textFrameEnabled:q,landingGap:Z,textAttachment:nt,textFlowDirection:ge,blockContentId:K,blockContentColor:B,blockContentScale:st,blockContentRotation:dt,blockContentConnectionType:at,annotativeScaleEnabled:pt,arrowheadOverrides:Q.length>0?Q:void 0,blockAttributes:vt.length>0?vt:void 0,textDirectionNegative:lt,textAlignInIPE:_t,textAttachmentPoint:gt,textAttachmentDirection:Nt,bottomTextAttachmentDirection:Gt,topTextAttachmentDirection:Rt,contentScale:it||O,contentBasePosition:k,normal:te,textHeight:Mt,textRotation:Se,textWidth:Ie,textLineSpacingFactor:Ve,textLineSpacingStyle:ye,textAnchor:Ue,textDirection:Te,textBackgroundColor:Et,textBackgroundScaleFactor:It,textBackgroundTransparency:ue,textBackgroundColorOn:Vt,textFillOn:be,textColumnType:ut,textUseAutoHeight:Ut,textColumnWidth:Lt,textColumnGutterWidth:Ht,textColumnFlowReversed:ie,textColumnHeight:re,textUseWordBreak:se,textContent:oe,hasMText:zt,hasBlock:ne,blockContent:Ft,planeOrigin:he,planeXAxisDirection:Jt,planeYAxisDirection:Qt,planeNormalReversed:xt,leaderSections:Vn.length>0?Vn:void 0}}convertOle2Frame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"oleversion"),s=n.dwg_dynapi_entity_data(t,"oleclient"),a=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_dynapi_entity_data(t,"pt1"),d=n.dwg_dynapi_entity_data(t,"pt2"),h=n.dwg_dynapi_entity_data(t,"lock_aspect"),f=n.dwg_dynapi_entity_data(t,"type"),_=n.dwg_dynapi_entity_data(t,"mode"),p=n.dwg_entity_ole2frame_get_data(t),g=p?ti(p):"";if(p){let x=Oc(p);x&&(c=x.upperLeft,d=x.lowerRight)}return{type:"OLE2FRAME",...e,oleVersion:r,oleClient:s,dataSize:a,leftUpPoint:c,rightDownPoint:d,lockAspect:h,oleObjectType:f,tileModeDescriptor:_,binaryData:g}}convertOleFrame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"flag"),s=n.dwg_dynapi_entity_data(t,"mode"),a=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_entity_oleframe_get_data(t),d=c?ti(c):"";return{type:"OLEFRAME",...e,flag:r,mode:s,dataSize:a,binaryData:d}}convertMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_height"),a=n.dwg_dynapi_entity_data(t,"rect_height"),c=n.dwg_dynapi_entity_data(t,"rect_width"),d=n.dwg_dynapi_entity_data(t,"extents_width"),h=n.dwg_dynapi_entity_data(t,"extents_height"),f=n.dwg_dynapi_entity_data(t,"attachment"),_=n.dwg_dynapi_entity_data(t,"flow_dir"),p=n.dwg_dynapi_entity_data(t,"text"),g=n.dwg_entity_mtext_get_style_name(t),x=n.dwg_dynapi_entity_data(t,"extrusion"),v=n.dwg_dynapi_entity_data(t,"x_axis_dir"),M=n.dwg_dynapi_entity_data(t,"linespace_style"),T=n.dwg_dynapi_entity_data(t,"linespace_factor"),b=n.dwg_dynapi_entity_data(t,"bg_fill_flag"),S=n.dwg_dynapi_entity_data(t,"bg_fill_scale"),C=n.dwg_dynapi_entity_data(t,"bg_fill_color"),P=n.dwg_dynapi_entity_data(t,"bg_fill_trans"),U=b===1?Lc(C):void 0,F=n.dwg_dynapi_entity_data(t,"column_type"),L=n.dwg_dynapi_entity_data(t,"flow_reversed"),V=n.dwg_dynapi_entity_data(t,"auto_height"),j=n.dwg_dynapi_entity_data(t,"column_width"),G=n.dwg_dynapi_entity_data(t,"gutter"),q=n.dwg_dynapi_entity_data(t,"num_column_heights"),K=n.dwg_dynapi_entity_data(t,"column_heights"),B=n.dwg_ptr_to_double_array(K,q);return{type:"MTEXT",...e,insertionPoint:r,textHeight:s,rectHeight:a,rectWidth:c,extentsHeight:h,extentsWidth:d,attachmentPoint:f,drawingDirection:_,text:p,styleName:g,extrusionDirection:x,direction:v,rotation:0,lineSpacingStyle:M,lineSpacing:T,backgroundFill:b,fillBoxScale:S,...U!==void 0?{backgroundFillColor:U}:{},backgroundFillTransparency:P,columnType:F,columnFlowReversed:L,columnAutoHeight:V,columnWidth:j,columnGutter:G,columnHeightCount:q,columnHeights:B}}convertPoint(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"x"),s=n.dwg_dynapi_entity_data(t,"y"),a=n.dwg_dynapi_entity_data(t,"z"),c=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion"),h=n.dwg_dynapi_entity_data(t,"x_ang");return{type:"POINT",...e,position:{x:r,y:s,z:a},thickness:c,extrusionDirection:d,angle:h}}convertMesh(t,e){let{success:n,subdivisionLevel:r,vertices:s,faces:a}=this.libredwg.dwg_entity_mesh_get_data(e);return(!n||!Fc(a,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed MESH entity, handle:",t.handle)),{type:"MESH",...t,subdivisionLevel:r,vertices:s,faces:a}}convertPolyline2d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),a=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),h=r.dwg_dynapi_entity_data(t,"elevation"),f=r.dwg_dynapi_entity_data(t,"thickness"),_=r.dwg_dynapi_entity_data(t,"extrusion"),p=r.dwg_entity_polyline_2d_get_vertices(n)??[];return{type:"POLYLINE2D",...e,flag:s,smoothType:a,startWidth:c,endWidth:d,elevation:h,thickness:f,extrusionDirection:_,vertices:p.map(g=>({x:g.point.x,y:g.point.y,z:g.point.z,startWidth:g.start_width,endWidth:g.end_width,bulge:g.bulge,flag:g.flag,tangentDirection:g.tangent_dir})),meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertPolyline3d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),a=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),h=r.dwg_dynapi_entity_data(t,"extrusion"),f=r.dwg_entity_polyline_3d_get_vertices(n)??[];return{type:"POLYLINE3D",...e,flag:s,smoothType:a,startWidth:c,endWidth:d,extrusionDirection:h,vertices:f.map(_=>({x:_.point.x,y:_.point.y,z:_.point.z,flag:_.flag}))}}convertPolylinePface(t,e){let n=this.libredwg,{success:r,points:s,faces:a}=n.dwg_entity_polyline_pface_get_mesh(e);(!r||!Bc(a,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed polyface mesh, handle:",t.handle));let c=[];for(let d=0;d+2<s.length;d+=3)c.push({x:s[d],y:s[d+1],z:s[d+2],flag:192});for(let d=0;d+3<a.length;d+=4)c.push({x:0,y:0,z:0,flag:128,polyfaceIndex0:a[d],polyfaceIndex1:a[d+1],polyfaceIndex2:a[d+2],polyfaceIndex3:a[d+3]});return{type:"POLYLINE2D",...t,flag:64,smoothType:0,startWidth:0,endWidth:0,elevation:0,vertices:c,meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertProxyEntity(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"proxy_id"),a=r.dwg_dynapi_entity_data(t,"class_id"),c=r.dwg_dynapi_entity_data(t,"data_numbits"),d=r.dwg_dynapi_entity_data(t,"version"),h=r.dwg_dynapi_entity_data(t,"from_dxf"),f=r.dwg_dynapi_entity_data(t,"num_objids"),_=r.dwg_entity_get_preview(n),p=_?.length??0,g=r.dwg_entity_proxy_entity_get_entity_data(t),x=_?ti(_):void 0,v=g?ti(g):void 0,M;if(f>0){let S=r.dwg_dynapi_entity_data(t,"objids");S&&(M=r.dwg_ptr_to_object_ref_array(S,f).map(P=>xe(P.absolute_ref)))}let T=this.getOriginalDxfName(a),b={type:"ACAD_PROXY_ENTITY",subclassMarker:"AcDbProxyEntity",...e,proxyEntityClassId:s||498,applicationEntityClassId:a};return T&&(b.originalDxfName=T),p>0&&(b.graphicsDataSize=p),x&&(b.graphicsData=x),c>0&&(b.entityDataSize=c),v&&(b.entityData=v),M&&M.length>0&&(b.linkedObjectIds=M),d&&(b.objectDrawingFormat=d),(h===0||h===1)&&(b.originalDataFormat=h),b}getOriginalDxfName(t){if(this.classes.length===0||t<0)return;let e=t>=500?t-500:t;if(e>=0&&e<this.classes.length)return this.classes[e].dxfName}convertRay(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"RAY",...e,firstPoint:r,unitDirection:s}}convertSection(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"state"),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"name"),c=n.dwg_dynapi_entity_data(t,"vert_dir"),d=n.dwg_dynapi_entity_data(t,"top_height"),h=n.dwg_dynapi_entity_data(t,"bottom_height"),f=n.dwg_dynapi_entity_data(t,"indicator_alpha"),_=n.dwg_dynapi_entity_data(t,"indicator_color"),p=n.dwg_dynapi_entity_data(t,"num_verts"),g=n.dwg_dynapi_entity_data(t,"verts"),x=p>0?n.dwg_ptr_to_point3d_array(g,p):[],v=n.dwg_dynapi_entity_data(t,"num_blverts"),M=n.dwg_dynapi_entity_data(t,"blverts"),T=v>0?n.dwg_ptr_to_point3d_array(M,v):[],b=n.dwg_dynapi_entity_data(t,"geometrySettingHardId"),S=n.dwg_ref_get_handle_absolute_ref(b)??0n;return{type:"SECTION",...e,state:r,flags:s,name:a,verticalDirection:c,topHeight:d,bottomHeight:h,indicatorTransparency:f,indicatorColor:_.rgb,numberOfVertices:p,vertices:x,numberOfBackLineVertices:v,backLineVertices:T,geometrySettingHardId:S}}convertShape(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"scale"),a=n.dwg_dynapi_entity_data(t,"rotation"),c=n.dwg_dynapi_entity_data(t,"width_factor"),d=n.dwg_dynapi_entity_data(t,"oblique_angle"),h=n.dwg_dynapi_entity_data(t,"thickness"),f=n.dwg_dynapi_entity_data(t,"extrusion"),_=n.dwg_dynapi_entity_data(t,"style_id"),p=n.dwg_entity_text_get_style_name(t);return{type:"SHAPE",subclassMarker:"AcDbShape",...e,thickness:h,insertionPoint:r,size:s,shapeNumber:_,styleName:p,rotation:a,xScale:c,obliqueAngle:d,extrusionDirection:f}}convertSolid(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),a=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"thickness"),h=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"SOLID",...e,corner1:r,corner2:s,corner3:a,corner4:c,thickness:d,extrusionDirection:h}}convertTrace(t,e){return{...this.convertSolid(t,e),type:"TRACE"}}convertSpline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"splineflags"),s=n.dwg_dynapi_entity_data(t,"degree"),a=n.dwg_dynapi_entity_data(t,"knot_tol"),c=n.dwg_dynapi_entity_data(t,"num_knots"),d=n.dwg_dynapi_entity_data(t,"knots"),h=n.dwg_ptr_to_double_array(d,c),f=n.dwg_dynapi_entity_data(t,"fit_tol"),_=n.dwg_dynapi_entity_data(t,"num_fit_pts"),p=n.dwg_dynapi_entity_data(t,"fit_pts"),g=n.dwg_ptr_to_point3d_array(p,_),x=n.dwg_dynapi_entity_data(t,"weighted"),v=n.dwg_dynapi_entity_data(t,"ctrl_tol"),M=n.dwg_dynapi_entity_data(t,"num_ctrl_pts"),T=n.dwg_dynapi_entity_data(t,"ctrl_pts"),b=n.dwg_ptr_to_point4d_array(T,M),S=n.dwg_dynapi_entity_data(t,"beg_tan_vec"),C=n.dwg_dynapi_entity_data(t,"end_tan_vec");return{type:"SPLINE",...e,flag:r,degree:s,numberOfKnots:c,numberOfControlPoints:M,numberOfFitPoints:_,knotTolerance:a,controlTolerance:v,fitTolerance:f,startTangent:S,endTangent:C,knots:h,weights:x?b.map(P=>P.w):void 0,controlPoints:b.map(P=>({x:P.x,y:P.y,z:P.z})),fitPoints:g}}convertTable(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,"ldata","name"),s=n.dwg_dynapi_entity_data(t,"ins_pt"),a=n.dwg_dynapi_entity_data(t,"horiz_direction"),c=n.dwg_dynapi_entity_data(t,"flag_for_table_value"),d=n.dwg_dynapi_entity_data(t,"num_rows"),h=n.dwg_dynapi_entity_data(t,"num_cols"),f=n.dwg_dynapi_entity_data(t,"row_heights"),_=n.dwg_ptr_to_double_array(f,d),p=n.dwg_dynapi_entity_data(t,"col_widths"),g=n.dwg_ptr_to_double_array(p,h),x=n.dwg_dynapi_entity_data(t,"tablestyle"),v=n.dwg_ref_get_id(x)??"",M=n.dwg_dynapi_entity_data(t,"block_header"),T=n.dwg_ref_get_id(M)??"",b=n.dwg_dynapi_entity_data(t,"table_flag_override"),S=n.dwg_dynapi_entity_data(t,"border_color_overrides_flag"),C=n.dwg_dynapi_entity_data(t,"border_lineweight_overrides_flag"),P=n.dwg_dynapi_entity_data(t,"border_visibility_overrides_flag"),U=n.dwg_dynapi_entity_data(t,"num_cells"),F=n.dwg_dynapi_entity_data(t,"cells"),L=n.dwg_ptr_to_table_cell_array(F,U);return{type:"ACAD_TABLE",...e,name:r,startPoint:s,directionVector:a,tableValue:c,rowCount:d,columnCount:h,overrideFlag:b,borderColorOverrideFlag:S,borderLineWeightOverrideFlag:C,borderVisibilityOverrideFlag:P,rowHeightArr:_,columnWidthArr:g,tableStyleId:v,blockRecordHandle:T,cells:this.convertTableCells(L),bmpPreview:""}}convertTableCells(t){return t.map(e=>{var n,r;return{text:e.text_value,attachmentPoint:e.cell_alignment,textStyle:e.text_style?String(e.text_style):void 0,rotation:e.rotation,cellType:e.type,flagValue:e.flags,mergedValue:e.is_merged_value,autoFit:e.is_autofit_flag,topBorderVisibility:!!e.top_visibility,bottomBorderVisibility:!!e.bottom_visibility,leftBorderVisibility:!!e.left_visibility,rightBorderVisibility:!!e.right_visibility,overrideFlag:e.cell_flag_override,virtualEdgeFlag:e.virtual_edge_flag,blockTableRecordId:e.block_handle?String(e.block_handle.absolute_ref??""):void 0,blockScale:e.block_scale,blockAttrNum:((n=e.attr_defs)==null?void 0:n.length)??0,attrDefineId:(r=e.attr_defs)==null?void 0:r.map(s=>{var a;return String(((a=s.attdef)==null?void 0:a.absolute_ref)??"")}),textHeight:e.text_height??0,extendedCellFlags:e.additional_data_flag}})}convertTextBase(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"text_value"),r=e.dwg_dynapi_entity_data(t,"thickness"),s=e.dwg_dynapi_entity_data(t,"ins_pt"),a=e.dwg_dynapi_entity_data(t,"alignment_pt"),c=e.dwg_dynapi_entity_data(t,"rotation"),d=e.dwg_dynapi_entity_data(t,"height"),h=e.dwg_dynapi_entity_data(t,"width_factor"),f=e.dwg_dynapi_entity_data(t,"oblique_angle"),_=e.dwg_entity_text_get_style_name(t),p=e.dwg_dynapi_entity_data(t,"generation"),g=e.dwg_dynapi_entity_data(t,"horiz_alignment"),x=e.dwg_dynapi_entity_data(t,"vert_alignment"),v=e.dwg_dynapi_entity_data(t,"elevation"),M=e.dwg_dynapi_entity_data(t,"extrusion");return{text:n,thickness:r,startPoint:s,endPoint:a,textHeight:d,rotation:c,xScale:h,obliqueAngle:f,styleName:_,generationFlag:p,halign:g,valign:x,elevation:v,extrusionDirection:M}}convertText(t,e){return{type:"TEXT",...e,...this.convertTextBase(t)}}convertTolerance(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_value"),a=n.dwg_dynapi_entity_data(t,"x_direction"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_entity_get_dimstyle_name(t);return{type:"TOLERANCE",...e,styleName:d,insertionPoint:r,text:s,extrusionDirection:c,xAxisDirection:a}}convertViewport(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"width"),a=n.dwg_dynapi_entity_data(t,"height"),c=n.dwg_dynapi_entity_data(t,"on_off"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),h=n.dwg_dynapi_entity_data(t,"SNAPBASE"),f=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),_=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),p=n.dwg_dynapi_entity_data(t,"VIEWDIR"),g=n.dwg_dynapi_entity_data(t,"view_target"),x=n.dwg_dynapi_entity_data(t,"lens_length"),v=n.dwg_dynapi_entity_data(t,"front_clip_z"),M=n.dwg_dynapi_entity_data(t,"back_clip_z"),T=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),b=n.dwg_dynapi_entity_data(t,"SNAPANG"),S=n.dwg_dynapi_entity_data(t,"twist_angle"),C=n.dwg_dynapi_entity_data(t,"circle_zoom"),P=n.dwg_dynapi_entity_data(t,"num_frozen_layers"),U;if(P>0){let O=n.dwg_dynapi_entity_data(t,"frozen_layers");O&&(U=n.dwg_ptr_to_object_ref_ptr_array(O,P).map(Z=>n.dwg_ref_get_id(Z)).filter(Z=>!!Z))}let F=n.dwg_dynapi_entity_data(t,"status_flag"),L=n.dwg_dynapi_entity_data(t,"clip_boundary"),V=n.dwg_ref_get_id(L),j=n.dwg_dynapi_entity_data(t,"style_sheet"),G=n.dwg_dynapi_entity_data(t,"render_mode"),q=n.dwg_dynapi_entity_data(t,"UCSVP"),K=n.dwg_dynapi_entity_data(t,"ucsorg"),B=n.dwg_dynapi_entity_data(t,"ucsxdir"),st=n.dwg_dynapi_entity_data(t,"ucsydir"),dt=n.dwg_dynapi_entity_data(t,"named_ucs"),at=n.dwg_ref_get_id(dt),pt=n.dwg_dynapi_entity_data(t,"base_ucs"),lt=n.dwg_ref_get_id(pt),_t=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),gt=n.dwg_dynapi_entity_data(t,"ucs_elevation"),Nt=n.dwg_dynapi_entity_data(t,"shadeplot_mode"),Gt=n.dwg_dynapi_entity_data(t,"use_default_lights"),Rt=n.dwg_dynapi_entity_data(t,"default_lighting_type"),it=n.dwg_dynapi_entity_data(t,"brightness"),W=n.dwg_dynapi_entity_data(t,"contrast"),J=n.dwg_dynapi_entity_data(t,"grid_major"),N=n.dwg_dynapi_entity_data(t,"background"),Q=n.dwg_ref_get_id(N),ot=n.dwg_dynapi_entity_data(t,"shadeplot"),H=n.dwg_ref_get_id(ot),yt=n.dwg_dynapi_entity_data(t,"visualstyle"),vt=n.dwg_ref_get_id(yt),ht=n.dwg_dynapi_entity_data(t,"sun"),I=n.dwg_ref_get_id(ht);return{type:"VIEWPORT",...e,viewportCenter:r,width:s,height:a,status:c,viewportId:0,displayCenter:d,snapBase:h,snapSpacing:f,gridSpacing:_,viewDirection:p,targetPoint:g,perspectiveLensLength:x,frontClipZ:v,backClipZ:M,viewHeight:T,snapAngle:b,viewTwistAngle:S,circleZoomPercent:C,frozenLayerIds:U,statusBitFlags:F,clippingBoundaryId:V,sheetName:j,renderMode:G,ucsPerViewport:q,ucsOrigin:K,ucsXAxis:B,ucsYAxis:st,ucsId:at??"",ucsBaseId:lt??"",orthographicType:_t,elevation:gt,shadePlotMode:Nt,majorGridFrequency:J,backgroundId:Q??"",shadePlotId:H??"",visualStyleId:vt??"",isDefaultLighting:!!Gt,defaultLightingType:Rt,brightness:it,contrast:W,sunId:I??""}}convertWipeout(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),a=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),h=n.dwg_dynapi_entity_data(t,"display_props"),f=n.dwg_dynapi_entity_data(t,"clipping"),_=n.dwg_dynapi_entity_data(t,"brightness"),p=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),v=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),T=n.dwg_dynapi_entity_data(t,"clip_verts"),b=n.dwg_ptr_to_point2d_array(T,M),S=n.dwg_dynapi_entity_data(t,"imagedef"),C=n.dwg_ref_get_absref(S)??0,P=n.dwg_dynapi_entity_data(t,"imagedefreactor"),U=n.dwg_ref_get_absref(P)??0;return{type:"WIPEOUT",...e,version:r,position:s,uPixel:a,vPixel:c,imageSize:d,imageDefHandle:C,flags:h,clipping:f,brightness:_,contrast:p,fade:g,imageDefReactorHandle:U,clippingBoundaryType:v,countBoundaryPoints:M,clippingBoundaryPath:b,clipMode:x}}convertXline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"XLINE",...e,firstPoint:r,unitDirection:s}}getDimensionCommonAttrs(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"class_version"),r=e.dwg_entity_get_block_name(t,"block"),s=e.dwg_dynapi_entity_data(t,"def_pt"),a=e.dwg_dynapi_entity_data(t,"text_midpt"),c=e.dwg_dynapi_entity_data(t,"attachmentPoint"),d=e.dwg_dynapi_entity_data(t,"flag"),h=e.dwg_dynapi_entity_data(t,"lspace_factor"),f=e.dwg_dynapi_entity_data(t,"lspace_factor"),_=e.dwg_dynapi_entity_data(t,"act_measurement"),p=e.dwg_dynapi_entity_data(t,"user_text"),g=e.dwg_dynapi_entity_data(t,"text_rotation"),x=e.dwg_dynapi_entity_data(t,"ins_rotation"),v=e.dwg_dynapi_entity_data(t,"extrusion"),M=e.dwg_entity_get_dimstyle_name(t);return{type:"DIMENSION",version:n,name:r,definitionPoint:s,textPoint:a,dimensionType:d,attachmentPoint:c,textLineSpacingStyle:h,textLineSpacingFactor:f||1,measurement:_,text:p,textRotation:g,ocsRotation:x,extrusionDirection:v,styleName:M}}getCommonAttrs(t){let e=this.libredwg,n=e.dwg_object_entity_get_color_object(t),r=n.method,s=n.index,a;(r==194||(n.rgb>>>24&255)===194)&&(a=n.rgb&16777215);let c=this.getLayerName(t),d=e.dwg_object_entity_get_handle_object(t),h=e.dwg_object_entity_get_ownerhandle_object(t),f=e.dwg_object_entity_get_xdicobjhandle_object(t),_=this.getLtypeName(t),p=e.dwg_object_entity_get_line_weight(t),g=e.dwg_object_entity_get_ltype_scale(t),x=!e.dwg_object_entity_get_invisible(t),v=e.dwg_object_entity_get_xdata(t);return{handle:xe(d.value),ownerDictionaryHardId:xe(f.absolute_ref),ownerBlockRecordSoftId:xe(h.absolute_ref),layer:c,color:a,colorIndex:s,colorName:n.name,lineType:_,lineweight:p,lineTypeScale:g,isVisible:x,transparency:n.alpha,transparencyType:n.alpha_type,xdata:v}}getLayerName(t){let n=this.libredwg.dwg_object_entity_get_layer_object_ref(t);return this.layers.get(xe(n.handleref.value))??"0"}getLtypeName(t){let n=this.libredwg.dwg_object_entity_get_ltype_object_ref(t);return this.ltypes.get(xe(n.handleref.value))??""}};Dt(oo,"ACIS_SURFACE_DXF_NAMES",new Set(["SURFACE","PLANESURFACE","EXTRUDEDSURFACE","LOFTEDSURFACE","REVOLVEDSURFACE","SWEPTSURFACE","NURBSURFACE"]));var Gc=oo,Pi=class{constructor(t){Dt(this,"libredwg"),Dt(this,"entityConverter"),Dt(this,"orphanEntitiesByBlock",null),Dt(this,"ownerlessOrphanIndices",null),Dt(this,"orphanIndexDataPtr",null),Dt(this,"layerPlotFlagSupported",!0),this.libredwg=t,this.entityConverter=new Gc(t)}convert(t){var e;this.entityConverter.clear(),this.orphanEntitiesByBlock=null,this.ownerlessOrphanIndices=null,this.orphanIndexDataPtr=t,this.layerPlotFlagSupported=!0;let n={tables:{APPID:{entries:[]},BLOCK_RECORD:{entries:[]},DIMSTYLE:{entries:[]},LAYER:{entries:[]},LTYPE:{entries:[]},STYLE:{entries:[]},VPORT:{entries:[]}},objects:{ASSOCNETWORK:[],ASSOCACTION:[],ASSOCDEPENDENCY:[],ASSOCARRAYACTIONBODY:[],ASSOCVERTEXACTIONPARAM:[],ASSOCEDGEACTIONPARAM:[],DICTIONARY:[],GROUP:[],IMAGEDEF:[],LAYER_FILTER:[],LAYER_INDEX:[],LAYOUT:[],MLEADERSTYLE:[],SPATIAL_FILTER:[],XRECORD:[]},header:{},entities:[],classes:[]},r=this.libredwg;this.convertHeader(t,n.header),this.layerPlotFlagSupported=r.dwg_get_version_type(t).version>=22,this.convertClasses(t,n.classes),this.entityConverter.setClasses(n.classes);let s=r.dwg_get_num_objects(t);for(let d=0;d<s;d++){let h=r.dwg_get_object(t,d);if(h){let f=this.safeObjectTio(h);if(f)switch(r.dwg_object_get_fixedtype(h)){case X.DWG_TYPE_LAYER:{let p=this.convertLayer(f,h);n.tables.LAYER.entries.push(p),this.entityConverter.layers.set(p.handle,p.name)}break;case X.DWG_TYPE_LTYPE:{let p=this.convertLineType(f,h);n.tables.LTYPE.entries.push(p),this.entityConverter.ltypes.set(p.handle,p.name)}break}}}for(let d=0;d<s;d++){let h=r.dwg_get_object(t,d);if(h){let f=this.safeObjectTio(h);if(f)switch(r.dwg_object_get_fixedtype(h)){case X.DWG_TYPE_APPID:n.tables.APPID.entries.push(this.convertAppId(f));break;case X.DWG_TYPE_BLOCK_HEADER:{let p=this.convertBlockRecord(f,h);n.tables.BLOCK_RECORD.entries.push(p),(Ir(p.name)||Uc(p.name))&&p.entities.forEach(g=>{n.entities.push(g),g.type==="INSERT"&&g.attribs.forEach(x=>{n.entities.push(x)})})}break;case X.DWG_TYPE_DIMSTYLE:n.tables.DIMSTYLE.entries.push(this.convertDimStyle(f,h));break;case X.DWG_TYPE_STYLE:n.tables.STYLE.entries.push(this.convertStyle(f,h));break;case X.DWG_TYPE_VPORT:n.tables.VPORT.entries.push(this.convertViewport(f,h));break;case X.DWG_TYPE_DICTIONARY:n.objects.DICTIONARY.push(this.convertDictionary(f,h));break;case X.DWG_TYPE_GROUP:n.objects.GROUP.push(this.convertGroup(f,h));break;case X.DWG_TYPE_IMAGEDEF:n.objects.IMAGEDEF.push(this.convertImageDef(f,h));break;case X.DWG_TYPE_LAYERFILTER:n.objects.LAYER_FILTER.push(this.convertLayerFilter(f,h));break;case X.DWG_TYPE_LAYER_INDEX:n.objects.LAYER_INDEX.push(this.convertLayerIndex(f,h));break;case X.DWG_TYPE_LAYOUT:n.objects.LAYOUT.push(this.convertLayout(f,h));break;case X.DWG_TYPE_MLEADERSTYLE:n.objects.MLEADERSTYLE.push(this.convertMLeaderStyle(f,h));break;case X.DWG_TYPE_SPATIAL_FILTER:n.objects.SPATIAL_FILTER.push(this.convertSpatialFilter(f,h));break;case X.DWG_TYPE_XRECORD:n.objects.XRECORD.push(this.convertXRecord(f,h));break;case X.DWG_TYPE_ASSOCNETWORK:n.objects.ASSOCNETWORK.push(this.convertAssocNetwork(f,h));break;case X.DWG_TYPE_ASSOCACTION:n.objects.ASSOCACTION.push(this.convertAssocAction(f,h));break;case X.DWG_TYPE_ASSOCDEPENDENCY:n.objects.ASSOCDEPENDENCY.push(this.convertAssocDependency(f,h));break;case X.DWG_TYPE_ASSOCARRAYACTIONBODY:n.objects.ASSOCARRAYACTIONBODY.push(this.convertAssocArrayActionBody(f,h));break;case X.DWG_TYPE_ASSOCVERTEXACTIONPARAM:n.objects.ASSOCVERTEXACTIONPARAM.push(this.convertAssocVertexActionParam(f,h));break;case X.DWG_TYPE_ASSOCEDGEACTIONPARAM:n.objects.ASSOCEDGEACTIONPARAM.push(this.convertAssocEdgeActionParam(f,h));break}}}let a=n.entities.filter(d=>d.type==="VIEWPORT");a.sort((d,h)=>{let f=parseInt(d.handle,16),_=parseInt(h.handle,16);return f-_}),a.forEach((d,h)=>{d.viewportId=h+1});let c=r.dwg_bmp(t);return(e=c?.data)!=null&&e.length&&(n.thumbnailImage=c.data),n}getConversionStats(){return{unknownEntityCount:this.entityConverter.unknownEntityCount,invalidMeshCount:this.entityConverter.invalidMeshCount}}safeObjectTio(t){let e=this.libredwg;try{if(e.dwg_object_get_supertype(t)!=wr.DWG_SUPERTYPE_OBJECT)return null;let n=e.dwg_object_to_object_tio(t);return n||null}catch{return null}}convertHeader(t,e){let n=this.libredwg;Ic.forEach(r=>{let s=r;(r=="DIMBLK"||r=="DIMBLK1"||r=="DIMBLK2")&&(s=s+"_T");let a=n.dwg_dynapi_header_data(t,s);r=="CELTYPE"||r=="CLAYER"||r=="CLAYER"||r=="DIMSTYLE"||r=="DIMTXSTY"||r=="TEXTSTYLE"?a=a?n.dwg_ref_get_object_name(a):"":r=="DRAGVS"&&(a=a?n.dwg_ref_get_absref(a)??2:2),e[r]=a})}convertClasses(t,e){let n=this.libredwg,r=n.dwg_get_num_classes(t);for(let s=0;s<r;s++){let a=n.dwg_get_class(t,s);e.push({dxfName:a.dxfname,cppName:a.cppname,appName:a.appname,capabilitiesFlag:a.proxyflag,instanceCount:a.num_instances,wasAProxyFlag:a.s_zombie,isAnEntityFlag:a.item_class_id===498})}}convertAppId(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"name"),r=e.dwg_dynapi_entity_data(t,"flag");return{name:n,standardFlag:r}}convertBlockRecord(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_entity_block_header_get_block(t);s.name&&(r.name=s.name);let a=n.dwg_dynapi_entity_data(t,"num_owned"),c=n.dwg_dynapi_entity_data(t,"flag"),d=n.dwg_dynapi_entity_data(t,"description"),h=n.dwg_dynapi_entity_data(t,"base_pt"),f=n.dwg_dynapi_entity_data(t,"insert_units"),_=n.dwg_dynapi_entity_data(t,"explodable"),p=n.dwg_dynapi_entity_data(t,"block_scaling"),g=n.dwg_dynapi_entity_data(t,"layout"),x=n.dwg_ref_get_id(g)??"",v,M=n.dwg_entity_block_header_get_preview(t);M&&M.length>0&&(v=ti(M));let T=this.convertEntities(e,r.handle);if(!T||T.length==0){T=[];let b=n.dwg_dynapi_entity_data(t,"entities");if(b){let S=n.dwg_ptr_to_object_ref_ptr_array(b,a),C=this.entityConverter;for(let P=0;P<a;P++){let U=n.dwg_ref_get_object(S[P]),F=C.convert(U);F&&(F.ownerBlockRecordSoftId=r.handle,T.push(F))}}}if(this.orphanIndexDataPtr!=null){let b=this.convertOrphanOwnedEntities(this.orphanIndexDataPtr,e,r.handle,Ir(r.name)===!0);if(b.length)if(T.length===0)T=b;else{let S=new Set(T.map(C=>C.handle));for(let C of b)S.has(C.handle)||T.push(C)}}return{...r,flags:c,description:d,basePoint:h,layout:x,insertionUnits:f,explodability:_,scalability:p,bmpPreview:v,entities:T}}convertEntities(t,e){let n=this.libredwg,r=this.entityConverter,s=[],a=n.get_first_owned_entity(t);for(;a;){let c=r.convert(a);c&&(c.ownerBlockRecordSoftId=e,s.push(c)),a=n.get_next_owned_entity(t,a)}return s}convertOrphanOwnedEntities(t,e,n,r){this.ensureOrphanEntityIndex(t);let a=(this.orphanEntitiesByBlock??new Map).get(e)??[],c=r&&this.ownerlessOrphanIndices?this.ownerlessOrphanIndices:[],d=a.length&&c.length?a.concat(c):a.length?a:c;if(d.length===0)return[];let h=this.libredwg,f=this.entityConverter,_=[];for(let p of d){let g=h.dwg_get_object(t,p),x=f.convert(g);x&&(x.ownerBlockRecordSoftId=n,_.push(x))}return _}isOwnedByMissingBlock(t,e){if(!e)return!1;let n=this.libredwg;try{let r=n.dwg_dynapi_common_value(e,"entmode");if(!r.success||Number(r.data)!==0)return!1;let s=n.dwg_dynapi_common_value(e,"ownerhandle");if(!s.success||!s.data)return!1;let a=n.dwg_ref_get_absref(s.data);return a==null?!1:!n.dwg_resolve_handle_silent(t,BigInt(a))}catch{return!1}}ensureOrphanEntityIndex(t){if(this.orphanEntitiesByBlock)return;let e=this.libredwg,n=e.dwg_get_num_objects(t),r=new Map,s=[],a=[],c=new Map;for(let _=0;_<n;_++){let p=e.dwg_get_object(t,_);if(p){if(e.dwg_object_get_supertype(p)===wr.DWG_SUPERTYPE_ENTITY)s.push(_),r.set(p,_);else if(e.dwg_object_get_fixedtype(p)===X.DWG_TYPE_BLOCK_HEADER){a.push(p);let g=e.dwg_object_to_object_tio(p);g&&c.set(g,p)}}}let d=new Set;for(let _ of a){let p=e.get_first_owned_entity(_),g=0;for(;p&&g++<=s.length;){let x=r.get(p);if(x===void 0||d.has(x))break;d.add(x),p=e.get_next_owned_entity(_,p)}}let h=new Map,f=[];for(let _ of s){if(d.has(_))continue;let p=e.dwg_get_object(t,_),g=p?e.dwg_object_to_entity_tio(p):0,x=g?e.dwg_entity_owner(g):0,v=x?c.get(x)??0:0;if(v){let M=h.get(v);M?M.push(_):h.set(v,[_])}else this.isOwnedByMissingBlock(t,g)||f.push(_)}this.orphanEntitiesByBlock=h,this.ownerlessOrphanIndices=f}convertDimStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"DIMTOL"),a=n.dwg_dynapi_entity_data(t,"DIMLIM"),c=n.dwg_dynapi_entity_data(t,"DIMTIH"),d=n.dwg_dynapi_entity_data(t,"DIMTOH"),h=n.dwg_dynapi_entity_data(t,"DIMSE1"),f=n.dwg_dynapi_entity_data(t,"DIMSE2"),_=n.dwg_dynapi_entity_data(t,"DIMALT"),p=n.dwg_dynapi_entity_data(t,"DIMTOFL"),g=n.dwg_dynapi_entity_data(t,"DIMSAH"),x=n.dwg_dynapi_entity_data(t,"DIMTIX"),v=n.dwg_dynapi_entity_data(t,"DIMSOXD"),M=n.dwg_dynapi_entity_data(t,"DIMALTD"),T=n.dwg_dynapi_entity_data(t,"DIMZIN"),b=n.dwg_dynapi_entity_data(t,"DIMSD1"),S=n.dwg_dynapi_entity_data(t,"DIMSD2"),C=n.dwg_dynapi_entity_data(t,"DIMTOLJ"),P=n.dwg_dynapi_entity_data(t,"DIMJUST"),U=n.dwg_dynapi_entity_data(t,"DIMFIT"),F=n.dwg_dynapi_entity_data(t,"DIMUPT"),L=n.dwg_dynapi_entity_data(t,"DIMTZIN"),V=n.dwg_dynapi_entity_data(t,"DIMALTZ"),j=n.dwg_dynapi_entity_data(t,"DIMALTTZ"),G=n.dwg_dynapi_entity_data(t,"DIMTAD"),q=n.dwg_dynapi_entity_data(t,"DIMUNIT"),K=n.dwg_dynapi_entity_data(t,"DIMAUNIT"),B=n.dwg_dynapi_entity_data(t,"DIMDEC"),st=n.dwg_dynapi_entity_data(t,"DIMTDEC"),dt=n.dwg_dynapi_entity_data(t,"DIMALTU"),at=n.dwg_dynapi_entity_data(t,"DIMALTTD"),pt=n.dwg_dynapi_entity_data(t,"DIMSCALE"),lt=n.dwg_dynapi_entity_data(t,"DIMASZ"),_t=n.dwg_dynapi_entity_data(t,"DIMEXO"),gt=n.dwg_dynapi_entity_data(t,"DIMDLI"),Nt=n.dwg_dynapi_entity_data(t,"DIMEXE"),Gt=n.dwg_dynapi_entity_data(t,"DIMRND"),Rt=n.dwg_dynapi_entity_data(t,"DIMDLE"),it=n.dwg_dynapi_entity_data(t,"DIMTP"),W=n.dwg_dynapi_entity_data(t,"DIMTM"),J=n.dwg_dynapi_entity_data(t,"DIMFXL"),N=n.dwg_dynapi_entity_data(t,"DIMJOGANG"),Q=n.dwg_dynapi_entity_data(t,"DIMTFILL"),ot=n.dwg_dynapi_entity_data(t,"DIMTFILLCLR"),H=n.dwg_dynapi_entity_data(t,"DIMAZIN"),yt=n.dwg_dynapi_entity_data(t,"DIMARCSYM"),vt=n.dwg_dynapi_entity_data(t,"DIMTXT"),ht=n.dwg_dynapi_entity_data(t,"DIMCEN"),I=n.dwg_dynapi_entity_data(t,"DIMTSZ"),O=n.dwg_dynapi_entity_data(t,"DIMALTF"),k=n.dwg_dynapi_entity_data(t,"DIMLFAC"),Z=n.dwg_dynapi_entity_data(t,"DIMTVP"),nt=n.dwg_dynapi_entity_data(t,"DIMTFAC"),Mt=n.dwg_dynapi_entity_data(t,"DIMGAP"),ct=n.dwg_dynapi_entity_data(t,"DIMPOST"),Tt=n.dwg_dynapi_entity_data(t,"DIMAPOST"),Zt=n.dwg_dynapi_entity_data(t,"DIMBLK_T"),$t=n.dwg_dynapi_entity_data(t,"DIMBLK1_T"),Wt=n.dwg_dynapi_entity_data(t,"DIMBLK2_T"),zt=n.dwg_dynapi_entity_data(t,"DIMALTRND"),ne=n.dwg_dynapi_entity_data(t,"DIMCLRD_N"),he=n.dwg_dynapi_entity_data(t,"DIMCLRE_N"),Jt=n.dwg_dynapi_entity_data(t,"DIMCLRT_N"),Qt=n.dwg_dynapi_entity_data(t,"DIMCLRD"),xt=n.dwg_dynapi_entity_data(t,"DIMCLRE"),ge=n.dwg_dynapi_entity_data(t,"DIMCLRT"),te=n.dwg_dynapi_entity_data(t,"DIMADEC"),Se=n.dwg_dynapi_entity_data(t,"DIMFRAC"),Ie=n.dwg_dynapi_entity_data(t,"DIMLUNIT"),Ve=n.dwg_dynapi_entity_data(t,"DIMDSEP"),ye=n.dwg_dynapi_entity_data(t,"DIMTMOVE"),Ue=n.dwg_dynapi_entity_data(t,"DIMATFIT"),Te=n.dwg_dynapi_entity_data(t,"DIMFXLON"),Et=n.dwg_dynapi_entity_data(t,"DIMTXTDIRECTION"),It=n.dwg_dynapi_entity_data(t,"DIMALTMZF"),ue=n.dwg_dynapi_entity_data(t,"DIMALTMZS"),Vt=n.dwg_dynapi_entity_data(t,"DIMMZF"),be=n.dwg_dynapi_entity_data(t,"DIMMZS"),ut=n.dwg_dynapi_entity_data(t,"DIMLWD"),Ut=n.dwg_dynapi_entity_data(t,"DIMLWE"),Lt=n.dwg_dynapi_entity_data(t,"DIMTXSTY"),Ht=n.dwg_ref_get_absref(Lt)??void 0,ie=n.dwg_dynapi_entity_data(t,"DIMLDRBLK"),re=n.dwg_ref_get_absref(ie)??void 0;return{...r,DIMPOST:ct,DIMAPOST:Tt,DIMBLK:Zt,DIMBLK1:$t,DIMBLK2:Wt,DIMSCALE:pt,DIMASZ:lt,DIMEXO:_t,DIMDLI:gt,DIMEXE:Nt,DIMRND:Gt,DIMDLE:Rt,DIMTP:it,DIMTM:W,DIMTXT:vt,DIMCEN:ht,DIMTSZ:I,DIMALTF:O,DIMLFAC:k,DIMTVP:Z,DIMTFAC:nt,DIMGAP:Mt,DIMALTRND:zt,DIMTOL:s,DIMLIM:a,DIMTIH:c,DIMTOH:d,DIMSE1:h,DIMSE2:f,DIMTAD:G,DIMZIN:T,DIMAZIN:H,DIMALT:_,DIMALTD:M,DIMTOFL:p,DIMSAH:g,DIMTIX:x,DIMSOXD:v,DIMCLRD:Qt,DIMCLRE:xt,DIMCLRT:ge,DIMADEC:te,DIMUNIT:q,DIMDEC:B,DIMTDEC:st,DIMALTU:dt,DIMALTTD:at,DIMAUNIT:K,DIMFRAC:Se,DIMLUNIT:Ie,DIMDSEP:String.fromCharCode(Ve),DIMTMOVE:ye,DIMJUST:P,DIMSD1:b,DIMSD2:S,DIMTOLJ:C,DIMTZIN:L,DIMALTZ:V,DIMALTTZ:j,DIMFIT:U,DIMUPT:F,DIMATFIT:Ue,DIMTXSTY:Ht,DIMLDRBLK:re,DIMLWD:ut,DIMLWE:Ut,DIMFXL:J,DIMJOGANG:N,DIMTFILL:Q,DIMTFILLCLR:ot,DIMARCSYM:yt,DIMCLRD_N:ne,DIMCLRE_N:he,DIMCLRT_N:Jt,DIMFXLON:Te,DIMTXTDIRECTION:Et,DIMALTMZF:It,DIMALTMZS:ue,DIMMZF:Vt,DIMMZS:be}}convertLayer(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"frozen"),c=n.dwg_dynapi_entity_data(t,"off"),d=n.dwg_dynapi_entity_data(t,"frozen_in_new"),h=n.dwg_dynapi_entity_data(t,"locked"),f=n.dwg_dynapi_entity_data(t,"plotflag");this.layerPlotFlagSupported||(f=1);let _=n.dwg_dynapi_entity_data(t,"linewt"),p=n.dwg_dynapi_entity_data(t,"color"),g=n.dwg_dynapi_entity_data(t,"ltype"),x="Continuous";if(g)try{x=n.dwg_ref_get_object_name(g)}catch{}let v=p.method,M=256,T=16777215;return v===195||(p.rgb>>>24&255)===195?M=p.rgb&255:v==194||(p.rgb>>>24&255)===194?T=p.rgb&16777215:p.index>=1&&p.index<=255&&(M=p.index),{...r,standardFlag:s,colorIndex:M,color:T,colorName:p.name,transparency:p.alpha,lineType:x,frozen:a!=0,off:c!=0,frozenInNew:d!=0,locked:h!=0,plotFlag:f,lineweight:_,plotStyleNameObjectId:"",materialObjectId:""}}convertLineType(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"description"),c=n.dwg_dynapi_entity_data(t,"numdashes"),d=n.dwg_dynapi_entity_data(t,"pattern_len"),h=n.dwg_dynapi_entity_data(t,"dashes"),f=h?n.dwg_ptr_to_ltype_dash_array(h,c):[];return{...r,description:a,standardFlag:s,numberOfLineTypes:c,totalPatternLength:d,pattern:this.convertLineTypePattern(f)}}convertLineTypePattern(t){let e=[];return t.forEach(n=>{e.push({elementLength:n.length||0,elementTypeFlag:n.shape_flag||0,shapeNumber:n.complex_shapecode,scale:n.scale,rotation:n.rotation,offsetX:n.x_offset,offsetY:n.y_offset,text:n.text})}),e}convertStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"width_factor"),c=n.dwg_dynapi_entity_data(t,"oblique_angle"),d=n.dwg_dynapi_entity_data(t,"generation"),h=n.dwg_dynapi_entity_data(t,"last_height"),f=n.dwg_dynapi_entity_data(t,"font_file"),_=n.dwg_dynapi_entity_data(t,"bigfont_file");return{...r,standardFlag:s,fixedTextHeight:0,widthFactor:a,obliqueAngle:c,textGenerationFlag:d,lastHeight:h,font:f,bigFont:_}}convertViewport(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),c=n.dwg_dynapi_entity_data(t,"aspect_ratio"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),h=n.dwg_dynapi_entity_data(t,"view_target"),f=n.dwg_dynapi_entity_data(t,"VIEWDIR"),_=n.dwg_dynapi_entity_data(t,"view_twist"),p=n.dwg_dynapi_entity_data(t,"lens_length"),g=n.dwg_dynapi_entity_data(t,"front_clip_z"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),v=n.dwg_dynapi_entity_data(t,"VIEWMODE"),M=n.dwg_dynapi_entity_data(t,"render_mode"),T=n.dwg_dynapi_entity_data(t,"use_default_lights")!=0,b=n.dwg_dynapi_entity_data(t,"default_lightning_type"),S=n.dwg_dynapi_entity_data(t,"brightness"),C=n.dwg_dynapi_entity_data(t,"contrast"),P=n.dwg_dynapi_entity_data(t,"ambient_color"),U=n.dwg_dynapi_entity_data(t,"lower_left"),F=n.dwg_dynapi_entity_data(t,"upper_right"),L=n.dwg_dynapi_entity_data(t,"circle_zoom"),V=n.dwg_dynapi_entity_data(t,"UCSICON"),j=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),G=n.dwg_dynapi_entity_data(t,"SNAPANG"),q=n.dwg_dynapi_entity_data(t,"SNAPBASE"),K=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),B=n.dwg_dynapi_entity_data(t,"ucsorg"),st=n.dwg_dynapi_entity_data(t,"ucsxdir"),dt=n.dwg_dynapi_entity_data(t,"ucsydir"),at=n.dwg_dynapi_entity_data(t,"ucs_elevation"),pt=n.dwg_dynapi_entity_data(t,"grid_major"),lt=n.dwg_dynapi_entity_data(t,"background"),_t=lt?n.dwg_ref_get_id(lt)??"":void 0,gt=n.dwg_dynapi_entity_data(t,"visualstyle"),Nt=gt?n.dwg_ref_get_id(gt)??"":void 0;return{...r,standardFlag:s,lowerLeftCorner:U,upperRightCorner:F,center:d,snapBasePoint:q,snapSpacing:K,gridSpacing:j,viewDirectionFromTarget:f,viewTarget:h,lensLength:p,frontClippingPlane:g,backClippingPlane:x,viewHeight:a,aspectRatio:c,snapRotationAngle:G,viewTwistAngle:_,circleSides:L,frozenLayers:[],styleSheet:"",renderMode:M,viewMode:v,ucsIconSetting:V,ucsOrigin:B,ucsXAxis:st,ucsYAxis:dt,orthographicType:0,elevation:at,shadePlotSetting:0,majorGridLines:pt,backgroundObjectId:_t,visualStyleObjectId:Nt,isDefaultLightingOn:T,defaultLightingType:b,brightness:S,contrast:C,ambientColor:P.index}}getCommonTableEntryAttrs(t,e){let n=this.libredwg,r=n.dwg_object_get_tio(e),s=n.dwg_object_object_get_ownerhandle_object(r),a=n.dwg_object_get_handle_object(e);return{handle:xe(a.value),ownerHandle:xe(s.absolute_ref),name:n.dwg_dynapi_entity_data(t,"name")}}convertDictionary(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"is_hardowner"),a=n.dwg_dynapi_entity_data(t,"cloning"),c=n.dwg_dynapi_entity_data(t,"numitems"),d=n.dwg_dynapi_entity_data(t,"itemhandles"),h=n.dwg_ptr_to_object_ref_array(d,c),f=n.dwg_object_dictionary_get_texts(e),_={};return h.forEach((p,g)=>_[f[g]]=xe(p.absolute_ref)),{...r,isHardOwner:!!s,cloningFlag:a,entries:_}}convertImageDef(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"image_size"),a=n.dwg_dynapi_entity_data(t,"file_path"),c=n.dwg_dynapi_entity_data(t,"is_loaded"),d=n.dwg_dynapi_entity_data(t,"pixel_size"),h=n.dwg_dynapi_entity_data(t,"resunits");return{...r,fileName:a,size:s,sizeOfOnePixel:d,isLoaded:c,resolutionUnits:h}}convertLayerFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"num_names")??0,a=n.dwg_dynapi_entity_data(t,"names"),c=a&&s>0?n.dwg_ptr_to_wchar_string_array(a,s).filter(d=>d!=null&&d!==""):[];return{...r,...c.length?{layerNames:c}:{}}}convertLayerIndex(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"last_updated"),a=n.dwg_dynapi_entity_data(t,"num_entries")??0,c=n.dwg_dynapi_entity_data(t,"entries"),d=n.dwg_dynapi_subclass_size("LAYER_entry"),h=[],f=[],_=[];if(c&&d>0)for(let p=0;p<a;p++){let g=c+p*d,x=n.dwg_dynapi_subclass_data(g,"LAYER_entry","name");h.push(x??"");let v=n.dwg_dynapi_subclass_data(g,"LAYER_entry","handle");f.push(v?n.dwg_ref_get_id(v)??"":""),_.push(n.dwg_dynapi_subclass_data(g,"LAYER_entry","numlayers")??0)}return{...r,...s!=null?{timeStamp:s}:{},...h.length?{layerNames:h}:{},...f.length?{idBufferIds:f}:{},..._.length?{idBufferEntryCounts:_}:{}}}convertLayout(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"layout_name"),a=n.dwg_dynapi_entity_data(t,"tab_order"),c=n.dwg_dynapi_entity_data(t,"layout_flags"),d=n.dwg_dynapi_entity_data(t,"INSBASE"),h=n.dwg_dynapi_entity_data(t,"LIMMIN"),f=n.dwg_dynapi_entity_data(t,"LIMMAX"),_=n.dwg_dynapi_entity_data(t,"UCSORG"),p=n.dwg_dynapi_entity_data(t,"UCSXDIR"),g=n.dwg_dynapi_entity_data(t,"UCSYDIR"),x=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),v=n.dwg_dynapi_entity_data(t,"EXTMIN"),M=n.dwg_dynapi_entity_data(t,"EXTMAX"),T=n.dwg_dynapi_entity_data(t,"ucs_elevation"),b=n.dwg_dynapi_entity_data(t,"block_header"),S=n.dwg_ref_get_id(b)??"",C=n.dwg_dynapi_entity_data(t,"active_viewport"),P=n.dwg_ref_get_id(C)??"",U=n.dwg_dynapi_entity_data(t,"named_ucs"),F=U?n.dwg_ref_get_id(U)??"":void 0,L=this.convertLayoutPlotSettings(t);return{...r,layoutName:s,controlFlag:c,tabOrder:a,minLimit:h,maxLimit:f,insertionPoint:d,minExtent:v,maxExtent:M,elevation:T,ucsOrigin:_,ucsXAxis:p,ucsYAxis:g,orthographicType:x,paperSpaceTableId:S,viewportId:P,namedUcsId:F,shadePlotId:L?.shadePlotId??"",...L?{plotSettings:L}:{}}}convertLayoutPlotSettings(t){let e=this.libredwg,n=e.dwg_dynapi_entity_field_offset(t,"plotsettings");if(!(n>0))return;let r=t+n,s=x=>e.dwg_dynapi_subclass_data(r,"Dwg_Object_PLOTSETTINGS",x),a=s("paper_width")??0,c=s("paper_height")??0,d=s("plot_origin"),h=s("plot_window_ll"),f=s("plot_window_ur"),_=s("paper_image_origin"),p=s("shadeplot"),g=s("plot_rotation_mode")??0;return{pageSetupName:s("printer_cfg_file")??"",configName:s("paper_size")??"",paperSize:s("canonical_media_name")??"",plotViewName:s("plotview_name")??"",marginLeft:s("left_margin")??0,marginBottom:s("bottom_margin")??0,marginRight:s("right_margin")??0,marginTop:s("top_margin")??0,paperWidth:a,paperHeight:c,plotOriginX:d?.x??0,plotOriginY:d?.y??0,windowAreaXMin:h?.x??0,windowAreaYMin:h?.y??0,windowAreaXMax:f?.x??0,windowAreaYMax:f?.y??0,printScaleNominator:s("paper_units")??1,printScaleDenominator:s("drawing_units")??1,layoutFlag:s("plot_flags")??0,plotPaperUnit:s("plot_paper_unit")??1,plotRotation:g,plotType:s("plot_type")??5,currentStyleSheet:s("stylesheet")??"",standardScaleType:s("std_scale_type")??0,shadePlotMode:s("shadeplot_type")??0,shadePlotResolution:s("shadeplot_reslevel")??0,shadePlotCustomDPI:s("shadeplot_customdpi")??void 0,scaleFactor:s("std_scale_factor")??1,imageOriginX:_?.x??0,imageOriginY:_?.y??0,shadePlotId:p?e.dwg_ref_get_id(p)??"":""}}convertMLeaderStyle(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=h=>n.dwg_dynapi_entity_data(t,h),a=h=>n.dwg_ref_get_id(h),c=h=>h>0,d=h=>h!=null?so(h):void 0;return{...r,subclassMarker:"AcDbMLeaderStyle",unknown1:s("class_version"),contentType:s("content_type"),drawMLeaderOrderType:s("mleader_order"),drawLeaderOrderType:s("leader_order"),maxLeaderSegmentPoints:s("max_points"),firstSegmentAngleConstraint:s("first_seg_angle"),secondSegmentAngleConstraint:s("second_seg_angle"),leaderLineType:s("type"),leaderLineColor:d(s("line_color")),leaderLineTypeId:a(s("line_type")),leaderLineWeight:s("linewt"),landingEnabled:c(s("has_landing")),landingGap:s("landing_gap"),doglegEnabled:c(s("has_dogleg")),doglegLength:s("landing_dist"),description:s("description"),arrowheadId:a(s("arrow_head")),arrowheadSize:s("arrow_head_size"),defaultMTextContents:s("text_default"),textStyleId:a(s("text_style")),textLeftAttachmentType:s("attach_left"),textAngleType:s("text_angle_type"),textAlignmentType:s("text_align_type"),textRightAttachmentType:s("attach_right"),textColor:d(s("text_color")),textHeight:s("text_height"),textFrameEnabled:c(s("has_text_frame")),textAlignAlwaysLeft:c(s("text_always_left")),alignSpace:s("align_space"),blockContentId:a(s("block")),blockContentColor:d(s("block_color")),blockContentScale:s("block_scale"),blockContentScaleEnabled:c(s("use_block_scale")),blockContentRotation:s("block_rotation"),blockContentRotationEnabled:c(s("use_block_rotation")),blockContentConnectionType:s("block_connection"),scale:s("scale"),overwritePropertyValue:c(s("is_changed")),annotative:c(s("is_annotative")),breakGapSize:s("break_size"),textAttachmentDirection:s("attach_dir"),bottomTextAttachmentDirection:s("attach_bottom"),topTextAttachmentDirection:s("attach_top"),unknown2:c(s("text_extended"))}}convertSpatialFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"origin"),a=n.dwg_dynapi_entity_data(t,"num_clip_verts"),c=n.dwg_dynapi_entity_data(t,"clip_verts"),d=n.dwg_ptr_to_point2d_array(c,a),h=n.dwg_dynapi_entity_data(t,"extrusion"),f=n.dwg_dynapi_entity_data(t,"display_boundary_on"),_=n.dwg_dynapi_entity_data(t,"front_clip_on"),p=n.dwg_dynapi_entity_data(t,"front_clip_z"),g=n.dwg_dynapi_entity_data(t,"back_clip_on"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),v=n.dwg_dynapi_entity_data(t,"transform"),M=n.dwg_ptr_to_double_array(v,12),T=n.dwg_dynapi_entity_data(t,"inverse_transform"),b=n.dwg_ptr_to_double_array(T,12);return{...r,origin:s,numberOfPointsOnClipBoundary:a,vertices:d,extrusionDirection:h,clipBoundaryVisible:!!f,frontClippingPlaneFlag:!!_,frontClippingPlaneDistance:p,backClippingPlaneFlag:!!g,backClippingPlaneDistance:x,matrix:M,invertBlockMatrix:b}}convertGroup(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"name")??"",a=!!n.dwg_dynapi_entity_data(t,"unnamed"),c=n.dwg_dynapi_entity_data(t,"selectable"),d=c!=null?!!c:!0,h=n.dwg_dynapi_entity_data(t,"num_groups")??0,f=n.dwg_dynapi_entity_data(t,"groups")??0,p=(h>0&&f?n.dwg_ptr_to_object_ref_array(f,h):[]).map(g=>xe(g.absolute_ref));return{...r,description:s,unnamed:a,selectable:d,objectHandles:p}}convertXRecord(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"cloning"),a=n.dwg_object_xrecord_get_xdata(t)??[],c=n.dwg_object_get_tio(e),d=c?n.dwg_object_object_get_xdicobjhandle_object(c):null,h=d&&d.absolute_ref?xe(d.absolute_ref):void 0;return{...r,...s!=null?{cloning:s}:{},...h?{extensionDictionary:h}:{},data:a}}refId(t){return t?this.libredwg.dwg_ref_get_id(t)??"0":"0"}refIds(t,e){return!t||e<=0?[]:this.libredwg.dwg_ptr_to_object_ref_array(t,e).map(n=>xe(n.absolute_ref))}assocHandleRefs(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("ASSOCACTION_Deps"),s=[];if(!t||r<=0)return s;for(let a=0;a<e;a++){let c=t+a*r;s.push({handle:this.refId(n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","dep")),isOwned:!!n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","is_owned")})}return s}assocVariant(t){let e=this.libredwg,n=e.dwg_dynapi_subclass_data(t,"EvalVariant","code")??0,r=c=>e.dwg_dynapi_subclass_data(t,"EvalVariant",c),s=(c,d)=>n>=c&&n<=d,a=null;return s(38,59)||s(140,149)||s(460,469)||s(1040,1042)?a=r("u.bd"):s(90,99)||s(420,429)||s(440,459)||n===1071?a=r("u.bl")|0:s(60,79)||s(170,179)||s(270,279)||s(370,389)||s(400,409)||n===1070?a=r("u.bs")<<16>>16:s(280,289)?a=r("u.rc"):(s(1,4)||s(6,9)||s(100,102)||s(300,309)||s(410,419)||s(430,439)||s(470,479)||n===999||s(1e3,1009))&&(a=null),{code:n,value:a}}assocValueParams(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("VALUEPARAM"),s=n.dwg_dynapi_subclass_size("VALUEPARAM_vars"),a=[];if(!t||r<=0)return a;for(let c=0;c<e;c++){let d=t+c*r,h=g=>n.dwg_dynapi_subclass_data(d,"VALUEPARAM",g),f=h("num_vars")??0,_=h("vars"),p=[];for(let g=0;_&&s>0&&g<f;g++){let x=_+g*s;p.push({...this.assocVariant(x),variableHandle:this.refId(n.dwg_dynapi_subclass_data(x,"VALUEPARAM_vars","handle"))})}a.push({classVersion:h("class_version")??0,name:h("name")??"",unitType:h("unit_type")??0,values:p,controlledObjectDependencyHandle:this.refId(h("controlled_objdep"))})}return a}convertAssocAction(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("geometry_status")??0,owningNetworkHandle:this.refId(r("owningnetwork")),actionBodyHandle:this.refId(r("actionbody")),actionIndex:r("action_index")??0,maxDependencyIndex:r("max_assoc_dep_index")??0,dependencies:this.assocHandleRefs(r("deps"),r("num_deps")??0),ownedParamHandles:this.refIds(r("owned_params"),r("num_owned_params")??0),valueParams:this.assocValueParams(r("values"),r("num_values")??0)}}convertAssocNetwork(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocAction(t,e),networkVersion:r("network_version")??0,maxActionIndex:r("network_action_index")??0,actions:this.assocHandleRefs(r("actions"),r("num_actions")??0),ownedActionHandles:this.refIds(r("owned_actions"),r("num_owned_actions")??0)}}convertAssocDependency(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("status")??0,isReadDependency:!!r("is_read_dep"),isWriteDependency:!!r("is_write_dep"),isAttachedToObject:!!r("is_attached_to_object"),isDelegatingToOwningAction:!!r("is_delegating_to_owning_action"),order:(r("order")??0)|0,name:r("has_name")?r("name")??"":"",dependentOnHandle:this.refId(r("dep_on")),prevDependencyHandle:this.refId(r("readdep")),nextDependencyHandle:this.refId(r("node")),dependencyBodyHandle:this.refId(r("dep_body")),dependencyIndex:(r("depbodyid")??0)|0}}convertAssocArrayActionBody(t,e){let n=this.libredwg,r=f=>n.dwg_dynapi_entity_data(t,f),s=f=>f?n.dwg_ptr_to_double_array(f,16):[],a=[],c=r("num_arrayitems")??0,d=r("arrayitems"),h=n.dwg_dynapi_subclass_size("ASSOCARRAYITEM");for(let f=0;d&&h>0&&f<c;f++){let _=d+f*h,p=(M,T=_)=>n.dwg_dynapi_subclass_data(T,"ASSOCARRAYITEM",M),g=p("flags")??0,x;if(g&4)x=s(p("transmatrix"));else{let M=p("x_dir")??{x:0,y:0,z:0};x=[1,0,0,M.x,0,1,0,M.y,0,0,1,M.z,0,0,0,1]}let v=g&2?s(p("rel_transform")):void 0;a.push({...v?{relativeMatrix:v}:{},...g&16?{secondaryEntityHandle:this.refId(p("h2"))}:{},classVersion:p("class_version")??0,itemIndex:p("itemloc")??0,rowIndex:p("itemloc",_+4)??0,levelIndex:p("itemloc",_+8)??0,flags:g,matrix:x,entityHandle:this.refId(p("h1"))})}return{...this.getCommonObjectAttrs(e),actionBodyVersion:r("aab_version")??0,classVersion:r("aaab_version")??0,parametersClassName:r("paramblock")??"",parametersVersion:r("aap_version")??0,items:a,arrayTransform:s(r("transmatrix"))}}convertAssocActionParamBase(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("is_r2013")??0,paramVersion:r("aap_version")??0,name:r("name")??"",singleDependencyVersion:r("asdap_class_version")??0,dependencyHandle:this.refId(r("dep"))}}convertAssocVertexActionParam(t,e){let n=this.libredwg;return{...this.convertAssocActionParamBase(t,e),vertexVersion:n.dwg_dynapi_entity_data(t,"class_version")??0,point:n.dwg_dynapi_entity_data(t,"pt")??{x:0,y:0,z:0}}}convertAssocEdgeActionParam(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocActionParamBase(t,e),edgeVersion:r("class_version")??0,hasCachedCurve:!!r("has_action"),curveType:r("action_type")??0}}getCommonObjectAttrs(t){let e=this.libredwg,n=e.dwg_object_get_tio(t),r=e.dwg_object_object_get_ownerhandle_object(n),s=e.dwg_object_get_handle_object(t);return{handle:xe(s.value),ownerHandle:xe(r.absolute_ref)}}},Re=class i{constructor(){Dt(this,"min"),Dt(this,"max"),Dt(this,"valid"),this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}expandByPoint(t){return this.min.x=Math.min(this.min.x,t.x),this.min.y=Math.min(this.min.y,t.y),this.max.x=Math.max(this.max.x,t.x),this.max.y=Math.max(this.max.y,t.y),this.valid=!0,this}transform(t,e){let n=this.getCorners().map(r=>({x:r.x*t.x+e.x,y:r.y*t.y+e.y}));this.reset();for(let r of n)this.expandByPoint(r);return this}rotate(t,e){let n=Math.cos(t),r=Math.sin(t),s=this.getCorners().map(a=>{let c=a.x-e.x,d=a.y-e.y;return{x:e.x+c*n-d*r,y:e.y+c*r+d*n}});this.reset();for(let a of s)this.expandByPoint(a);return this}clone(){let t=new i;return t.min={x:this.min.x,y:this.min.y},t.max={x:this.max.x,y:this.max.y},t.valid=this.valid,t}reset(){this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}getCorners(){return[{x:this.min.x,y:this.min.y},{x:this.min.x,y:this.max.y},{x:this.max.x,y:this.min.y},{x:this.max.x,y:this.max.y}]}};function kc(i,t,e,n,r){let s=e.length;if(s===0)throw new Error("points must not be empty");let a=e[0].length;if(i<0||i>1)throw new Error(`t out of bounds [0,1]: ${i}`);if(t<1)throw new Error("degree must be at least 1 (linear)");if(t>s-1)throw new Error("degree must be less than or equal to point count - 1");let c=r??new Array(s).fill(1),d=n??(()=>{let v=[];for(let M=0;M<s+t+1;M++)v.push(M);return v})();if(d.length!==s+t+1)throw new Error("bad knot vector length");let h=[t,d.length-1-t],f=d[h[0]],_=d[h[1]];i=i*(_-f)+f,i=Math.max(i,f),i=Math.min(i,_);let p=h[0];for(;p<h[1]&&!(i>=d[p]&&i<=d[p+1]);p++);let g=new Array(s);for(let v=0;v<s;v++){g[v]=new Array(a+1);for(let M=0;M<a;M++)g[v][M]=e[v][M]*c[v];g[v][a]=c[v]}for(let v=1;v<=t+1;v++)for(let M=p;M>p-t-1+v;M--){let T=d[M+t+1-v]-d[M],b=T===0?0:(i-d[M])/T;for(let S=0;S<a+1;S++)g[M][S]=(1-b)*g[M-1][S]+b*g[M][S]}let x=new Array(a);for(let v=0;v<a;v++)x[v]=Wc(g[p][v]/g[p][a],-9);return x}function Wc(i,t){if(isNaN(i)||!Number.isInteger(t))return NaN;let[e,n="0"]=i.toString().split("e"),r=Math.round(+`${e}e${+n-t}`),[s,a="0"]=r.toString().split("e");return+`${s}e${+a+t}`}var Ii={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215,0];function Jn(i,t,e){return Math.max(t,Math.min(e,i))}var lo=class co{constructor(){Dt(this,"_colorIndex"),Dt(this,"_color"),Dt(this,"_colorName"),this._colorIndex=256,this._color=null,this._colorName=null}get color(){return this._color}set color(t){t==null?this._color=null:(this._color=Math.round(Jn(t,0,256*256*256-1)),this._colorIndex=this.getColorIndexByValue(this._color),this._colorName=this.getColorNameByValue(this._color))}get hexColor(){if(this._color&&this._color>0&&this._color<=16777215){let t=this._color.toString(16).toUpperCase();for(;t.length<6;)t="0"+t;return`0x${t}`}return""}get cssColor(){return`rgb(${this.red},${this.green},${this.blue})`}get red(){return this.color!=null?this.color>>16&255:null}get green(){return this.color!=null?this.color>>8&255:null}get blue(){return this.color!=null?this.color&255:null}get colorIndex(){return this._colorIndex}set colorIndex(t){t==null?this._colorIndex=null:(this._colorIndex=Jn(t,0,256),this._color=Mr[t],this._colorName=this.getColorNameByValue(this._color))}get colorName(){return this._colorName}set colorName(t){if(t){let e=Ii[t.toLowerCase()];e!==void 0?(this._colorName=t,this._color=e,this._colorIndex=this.getColorIndexByValue(this._color)):console.warn("Unknown color: "+t)}else this._colorName=null}get hasColorName(){return this._colorName==null}get hasColorIndex(){return this._colorIndex==null}get isByLayer(){return this.colorIndex==256}setByLayer(){return this.colorIndex=256,this}get isByBlock(){return this.colorIndex==0}setByBlock(){return this.colorIndex=0,this}setScalar(t){return this.setRGB(t,t,t),this}setRGB(t,e,n){let r=Math.round(Jn(t,0,255)),s=Math.round(Jn(e,0,255)),a=Math.round(Jn(n,0,255));return this.color=(r<<16)+(s<<8)+a,this}setColorName(t){let e=Ii[t.toLowerCase()];return e!==void 0?this.color=e:console.warn("Unknown color "+t),this}clone(){let t=new co;return t.colorIndex=this.colorIndex,t.color=this.color,t._colorName=this._colorName,this}copy(t){return this.colorIndex=t.colorIndex,this.color=t.color,this._colorName=t._colorName,this}equals(t){return t.color==this.color&&t.colorIndex==this.colorIndex&&t._colorName==this._colorName}toString(){return this.isByLayer?"ByLayer":this.isByBlock?"ByBlock":this.colorName?this.colorName:this.hexColor}getColorNameByValue(t){for(let[e,n]of Object.entries(Ii))if(n===t)return e;return null}getColorIndexByValue(t){let e=Mr.length-1;for(let n=1;n<e;++n)if(Mr[n]===t)return n;return null}};Dt(lo,"NAMES",Ii);var zc=lo,on=class i{constructor(t,e){Dt(this,"x"),Dt(this,"y"),this.x=t,this.y=e}add(t){return new i(this.x+t.x,this.y+t.y)}sub(t){return new i(this.x-t.x,this.y-t.y)}multiply(t){return new i(this.x*t,this.y*t)}length(){return Math.sqrt(this.x**2+this.y**2)}norm(){let t=this.length();return t===0?new i(0,0):new i(this.x/t,this.y/t)}};function Yc(i,t,e,n=5){let r,s,a;e<0?(r=Math.atan(-e)*4,s=new on(i.x,i.y),a=new on(t.x,t.y)):(r=Math.atan(e)*4,s=new on(t.x,t.y),a=new on(i.x,i.y));let c=a.sub(s),d=c.length(),h=s.add(c.multiply(.5)),f=Math.abs(d/2/Math.tan(r/2)),_=c.norm(),p=new on(_.x*Math.cos(Math.PI/2)-_.y*Math.sin(Math.PI/2),_.y*Math.cos(Math.PI/2)+_.x*Math.sin(Math.PI/2)),g=r<Math.PI?h.add(p.multiply(-f)):h.add(p.multiply(f)),x=Math.atan2(a.y-g.y,a.x-g.x)/Math.PI*180,v=Math.atan2(s.y-g.y,s.x-g.x)/Math.PI*180;v<x&&(v+=360);let M=a.sub(g).length(),T=Math.floor(x/n)*n+n,b=Math.ceil(v/n)*n-n,S=[];for(let C=T;C<=b;C+=n){let P=C/180*Math.PI,U=g.add(new on(Math.cos(P)*M,Math.sin(P)*M));S.push(U)}return e<0&&S.reverse(),S}function Vc(i,t=!1){let e=[],n=i.vertices.map(r=>({x:r.x,y:r.y,bulge:r.bulge}));t&&n.push(n[0]);for(let r=0,s=n.length;r<s-1;++r){let a=n[r],c=n[r+1];e.push(a),n[r].bulge&&(e=e.concat(Yc(a,c,i.vertices[r].bulge))),r===s-2&&e.push(c)}return e}var Pr=class{constructor(){Dt(this,"blockMap",new Map)}rotate(t,e){let n=Math.cos(e),r=Math.sin(e);return{x:t.x*n-t.y*r,y:t.x*r+t.y*n}}interpolateBSpline(t,e,n,r=25,s){let a=[],c=t.map(f=>[f.x,f.y]),d=[n[e]],h=[n[e],n[n.length-1-e]];for(let f=e+1;f<n.length-e;++f)d[d.length-1]!==n[f]&&d.push(n[f]);for(let f=1;f<d.length;++f){let _=d[f-1],p=d[f];for(let g=0;g<=r;++g){let v=(g/r*(p-_)+_-h[0])/(h[1]-h[0]);v=Math.max(0,Math.min(1,v));let M=kc(v,e,c,n,s);a.push({x:M[0],y:M[1]})}}return a}addFlipXIfApplicable(t,{bbox:e,element:n}){return"extrusionDirection"in t&&t.extrusionDirection.z===-1?{bbox:new Re().expandByPoint({x:-e.min.x,y:e.min.y}).expandByPoint({x:-e.max.x,y:e.max.y}),element:`<g transform="matrix(-1 0 0 1 0 0)">${n}</g>`}:{bbox:e,element:n}}line(t){let e=new Re().expandByPoint({x:t.startPoint.x,y:t.startPoint.y}).expandByPoint({x:t.endPoint.x,y:t.endPoint.y}),n=`<line x1="${t.startPoint.x}" y1="${t.startPoint.y}" x2="${t.endPoint.x}" y2="${t.endPoint.y}" />`;return{bbox:e,element:n}}ray(t){let n=t.firstPoint,r={x:n.x+t.unitDirection.x*1e4,y:n.y+t.unitDirection.y*1e4},s=new Re().expandByPoint(n).expandByPoint(r),a=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:a}}xline(t){let n={x:t.firstPoint.x-t.unitDirection.x*1e4,y:t.firstPoint.y-t.unitDirection.y*1e4},r={x:t.firstPoint.x+t.unitDirection.x*1e4,y:t.firstPoint.y+t.unitDirection.y*1e4},s=new Re().expandByPoint(n).expandByPoint(r),a=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:a}}extractMTextLines(t){return t.replace(/\\U\+([0-9A-Fa-f]{4})/g,(e,n)=>String.fromCharCode(parseInt(n,16))).replace(/\\P/g,`
`).replace(/\\[LOlo]/g,"").replace(/\\[Ff][^;\\]*?(?:\|[^;\\]*)*;/g,"").replace(/\\[KkCcHhWwTtAa][^;\\]*;?/g,"").replace(/\\[a-zA-Z]+;?/g,"").replace(/%%(d|p|c|%)/gi,"").replace(/\\\\/g,"\\").replace(/\\~/g,"\xA0").replace(/[{}]/g,"").split(`
`).map(e=>e.trim()).filter(e=>e.length>0)}lines(t,e,n,r,s="start"){let a=new Re().expandByPoint({x:n.x,y:n.y}).expandByPoint({x:n.x+r,y:n.y-t.length*e*1.5}),c=t.map((d,h)=>{let f=n.x,_=n.y-h*e*1.5,p=`translate(${f},${_}) scale(1,-1) translate(${-f},${-_})`;return`<text x="${f}" y="${_}" font-size="${e}" text-anchor="${s}" transform="${p}">${d}</text>`});return{bbox:a,element:c.join(`
`)}}mtext(t){let e=t.textHeight,n=t.insertionPoint,r=this.extractMTextLines(t.text),s=t.attachmentPoint,a="start";return s==_n.BottomCenter||s==_n.MiddleCenter||s==_n.TopCenter?a="middle":(s==_n.BottomRight||s==_n.MiddleRight||s==_n.TopRight)&&(a="end"),this.lines(r,e,n,t.extentsWidth,a)}table(t){let{rowCount:e,columnCount:n,rowHeightArr:r,columnWidthArr:s,startPoint:a,cells:c}=t,d=a.x,h=a.y,f=[];for(let M=0,T=h;M<e;M++){let b=r[M],S=d;for(let C=0;C<n;C++){let P=M*n+C,U=c[P],F=s[C];f.push({x:S,y:T,width:F,height:b,cell:U,row:M,col:C}),S+=F}T+=b}let _=f.map(({x:M,y:T,width:b,height:S,cell:C})=>{let P=[];C.topBorderVisibility&&P.push(`<line x1="${M}" y1="${T}" x2="${M+b}" y2="${T}" stroke="black" />`),C.bottomBorderVisibility&&P.push(`<line x1="${M}" y1="${T+S}" x2="${M+b}" y2="${T+S}" stroke="black" />`),C.leftBorderVisibility&&P.push(`<line x1="${M}" y1="${T}" x2="${M}" y2="${T+S}" stroke="black" />`),C.rightBorderVisibility&&P.push(`<line x1="${M+b}" y1="${T}" x2="${M+b}" y2="${T+S}" stroke="black" />`);let U=M+b/2,F=T+S/2+C.textHeight/3,L=`<text x="${U}" y="${F}" font-size="${C.textHeight}" text-anchor="middle" dominant-baseline="middle">${C.text}</text>`;return[...P,L].join(`
`)}).join(`
`),p=s.reduce((M,T)=>M+T,0),g=r.reduce((M,T)=>M+T,0),x=new Re().expandByPoint({x:d,y:h}).expandByPoint({x:d+p,y:h+g}),v=`
  <svg xmlns="http://www.w3.org/2000/svg" width="${p}" height="${g}" viewBox="${d} ${h} ${p} ${g}">
  ${_}
  </svg>
    `.trim();return{bbox:x,element:v}}text(t){let e=t.textHeight,n=t.startPoint,r=[t.text],s=t.endPoint.x-t.endPoint.x;t.halign==0&&(s=t.text.length*e+t.startPoint.x);let a="start";return t.halign==br.CENTER?a="middle":t.halign==br.RIGHT&&(a="end"),this.lines(r,e,n,s,a)}vertices(t,e=!1){let n=t.reduce((s,a)=>s.expandByPoint(a),new Re),r=t.reduce((s,a,c)=>(s+=c===0?"M":"L",s+=a.x+","+a.y,s),"");return e&&(r+="Z"),{bbox:n,element:`<path d="${r}" />`}}circle(t){let e=new Re().expandByPoint({x:t.center.x+t.radius,y:t.center.y+t.radius}).expandByPoint({x:t.center.x-t.radius,y:t.center.y-t.radius}),n=`<circle cx="${t.center.x}" cy="${t.center.y}" r="${t.radius}" />`;return{bbox:e,element:n}}ellipseOrArc(t,e,n,r,s,a,c){let d=Math.sqrt(n*n+r*r),h=s*d,f=-Math.atan2(-r,n),_=this.bboxEllipseOrArc(t,e,n,r,s,a,c);if(Math.abs(a-c)<1e-9||Math.abs(a-c+Math.PI*2)<1e-9){let p=`<g transform="rotate(${f/Math.PI*180} ${t}, ${e})"><ellipse cx="${t}" cy="${e}" rx="${d}" ry="${h}" /></g>`;return{bbox:_,element:p}}else{let p=this.rotate({x:Math.cos(a)*d,y:Math.sin(a)*h},f),g={x:t+p.x,y:e+p.y},x=this.rotate({x:Math.cos(c)*d,y:Math.sin(c)*h},f),v={x:t+x.x,y:e+x.y},T=(c<a?c+Math.PI*2:c)-a<Math.PI?0:1,S=`<path d="${`M ${g.x} ${g.y} A ${d} ${h} ${f/Math.PI*180} ${T} 1 ${v.x} ${v.y}`}" />`;return{bbox:_,element:S}}}bboxEllipseOrArc(t,e,n,r,s,a,c){for(;a<0;)a+=Math.PI*2;for(;c<=a;)c+=Math.PI*2;let d=[];if(Math.abs(n)<1e-12||Math.abs(r)<1e-12)for(let g=0;g<4;g++)d.push(g/2*Math.PI);else d[0]=Math.atan(-r*s/n)-Math.PI,d[1]=Math.atan(n*s/r)-Math.PI,d[2]=d[0]-Math.PI,d[3]=d[1]-Math.PI;for(let g=4;g>=0;g--){for(;d[g]<a;)d[g]+=Math.PI*2;d[g]>c&&d.splice(g,1)}d.push(a),d.push(c);let h=d.map(g=>({x:Math.cos(g),y:Math.sin(g)})),f=[[n,-r*s],[r,n*s]];return h.map(g=>({x:g.x*f[0][0]+g.y*f[0][1]+t,y:g.x*f[1][0]+g.y*f[1][1]+e})).reduce((g,x)=>(g.expandByPoint(x),g),new Re)}ellipse(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.majorAxisEndPoint.x,t.majorAxisEndPoint.y,t.axisRatio,t.startAngle,t.endAngle);return{bbox:e,element:n}}arc(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.radius,0,1,t.startAngle,t.endAngle);return{bbox:e,element:n}}dimension(t){let e=this.blockMap.get(t.name);return e?{bbox:e.bbox,element:`<use href="#${t.name}" />`}:null}insert(t){let e=this.blockMap.get(t.name);if(e){let n=t.insertionPoint,r=t.rotation*(180/Math.PI),s=`translate(${n.x},${n.y}) rotate(${r}) scale(${t.xScale},${t.yScale})`;return{bbox:e.bbox.clone().transform({x:t.xScale,y:t.yScale},{x:n.x,y:n.y}).rotate(t.rotation,n),element:`<use href="#${t.name}" transform="${s}" />`}}return null}block(t,e){let n=t.entities,{bbox:r,elements:s}=n.reduce((a,c)=>{let d=this.entityToBoundsAndElement(c);if(d){let{bbox:h,element:f}=d;h.valid&&(a.bbox.expandByPoint(h.min),a.bbox.expandByPoint(h.max));let _=this.getEntityColor(e.tables.LAYER.entries,c),p=c.type=="TEXT"||c.type=="MTEXT"?_.cssColor:"none";_.isByBlock?a.elements.push(`<g id="${c.handle}">${f}</g>`):a.elements.push(`<g id="${c.handle}" stroke="${_.cssColor}" fill="${p}">${f}</g>`)}return a},{bbox:new Re,elements:[]});return r.valid?{bbox:r,element:`<g id="${t.name}">${s.join(`
`)}</g>`}:null}entityToBoundsAndElement(t){let e=null;switch(t.type){case"ARC":e=this.arc(t);break;case"CIRCLE":e=this.circle(t);break;case"DIMENSION":e=this.dimension(t);break;case"ELLIPSE":e=this.ellipse(t);break;case"INSERT":e=this.insert(t);break;case"LINE":e=this.line(t);break;case"LWPOLYLINE":{let n=t,r=!!(n.flag&512),s=Vc(n,r);e=this.vertices(s,r);break}case"MTEXT":e=this.mtext(t);break;case"SPLINE":{let n=t;e=this.vertices(this.interpolateBSpline(n.controlPoints,n.degree,n.knots,25,n.weights));break}case"POLYLINE":break;case"RAY":e=this.ray(t);break;case"TABLE":case"ACAD_TABLE":e=this.table(t);break;case"TEXT":e=this.text(t);break;case"XLINE":e=this.xline(t);break;default:e=null;break}return e?this.addFlipXIfApplicable(t,e):null}getEntityColor(t,e){let n=new zc;if(e.colorIndex!=null?n.colorIndex=e.colorIndex:e.colorName?n.colorName=e.colorName:e.color!=null&&(n.color=e.color),n.colorIndex==7&&(n.colorIndex=256),n.isByLayer){let r=t.find(s=>s.name===e.layer);r!=null&&(n.colorIndex=r.colorIndex)}return n.color==null&&(n.color=16777215),n}convert(t){let e=null;this.blockMap.clear();let n="";t.tables.BLOCK_RECORD.entries.forEach(a=>{if(Ir(a.name))e=a;else{let c=this.block(a,t);c&&(n+=c.element,this.blockMap.set(a.name,c))}});let r=this.block(e,t),s=r&&r.bbox.valid?{x:r.bbox.min.x,y:-r.bbox.max.y,width:r.bbox.max.x-r.bbox.min.x,height:r.bbox.max.y-r.bbox.min.y}:{x:0,y:0,width:0,height:0};return`<?xml version="1.0"?>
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
</svg>`}},no=ro.findIndex(i=>i.type==="r2007");var Lr=class Rr{constructor(t){return Dt(this,"wasmInstance"),Dt(this,"decoder"),Dt(this,"activeDwg",0),this.wasmInstance=t,new Proxy(this,{get:(e,n,r)=>n in e?Reflect.get(e,n,r):Reflect.get(e.wasmInstance,n,r)})}dwg_read_data(t,e){let n=typeof t=="string"?new TextEncoder().encode(t):new Uint8Array(t);if(e==Tn.DWG){let r="tmp.dwg";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dwg_read_file(r);if(s.error&Cr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DWG: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dwg file with error code:",s.error),s.data}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}else if(e==Tn.DXF){let r="tmp.dxf";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dxf_read_file(r);if(s.error&Cr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DXF: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dxf file with error code:",s.error),s.data?s.data:void 0}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}}dwg_write_dxf(t){let e="tmp.dwg",n="tmp.dxf";try{this.wasmInstance.FS.writeFile(e,new Uint8Array(t));let r=this.wasmInstance.dwg_write_dxf(e,n);return r!=0?(console.log("Convert dwg to dxf with error code: ",r),null):this.wasmInstance.FS.readFile(n)}finally{this.wasmInstance.FS.analyzePath(e,!1).exists&&this.wasmInstance.FS.unlink(e),this.wasmInstance.FS.analyzePath(n,!1).exists&&this.wasmInstance.FS.unlink(n)}}dwg_get_version_type(t){let e=this.wasmInstance.dwg_get_version_type(t);return ro[e]}dwg_get_codepage(t){return this.wasmInstance.dwg_get_codepage(t)}dwg_bmp(t){return this.wasmInstance.dwg_bmp(t)}dwg_get_num_classes(t){return this.wasmInstance.dwg_get_num_classes(t)}dwg_get_class(t,e){return this.wasmInstance.dwg_get_class(t,e)}convert(t){return this.prepareStringDecoder(t),new Pi(this).convert(t)}convertEx(t){this.prepareStringDecoder(t);let e=new Pi(this);return{database:e.convert(t),stats:e.getConversionStats()}}prepareStringDecoder(t){this.activeDwg=t;let e=this.wasmInstance.dwg_get_version_type(t),n=no>=0&&e>=no?"utf-8":Cc(this.dwg_get_codepage(t));this.decoder=new TextDecoder(n||"utf-8")}dwg_to_svg(t){return new Pr().convert(t)}dwg_free(t){if(t){t===this.activeDwg&&(this.activeDwg=0,this.decoder=void 0);try{this.wasmInstance.dwg_free(t)}catch{try{this.wasmInstance.dwg_abandon(t)}catch{}}}}dwg_free_object(t){this.wasmInstance.dwg_free_object(t)}dwg_ref_object(t,e){return this.wasmInstance.dwg_ref_object(t,e)}dwg_ref_object_silent(t,e){return this.wasmInstance.dwg_ref_object_silent(t,e)}dwg_ref_object_relative(t,e,n){return this.wasmInstance.dwg_ref_object_relative(t,e,n)}dwg_resolve_handle(t,e){return this.wasmInstance.dwg_resolve_handle(t,e)}dwg_resolve_handle_silent(t,e){return this.wasmInstance.dwg_resolve_handle_silent(t,e)}dwg_resolve_handleref(t,e){return this.wasmInstance.dwg_resolve_handleref(t,e)}dwg_ref_get_absref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_absref(t);return e===0?null:e}dwg_ref_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_value(t);return e===0n?null:e}dwg_ref_get_handle_absolute_ref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_absolute_ref(t);return e===0n?null:e}dwg_obj_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_obj_get_handle_value(t);return e===0n?null:e}dwg_ref_get_id(t){let e=this.dwg_ref_get_absref(t);return e?.toString(16).toUpperCase()}dwg_ref_get_object_name(t){let e=this.wasmInstance,n=e.dwg_ref_get_object(t),r=e.dwg_object_to_object_tio(n);return this.dwg_dynapi_entity_data(r,"name")}dwg_obj_obj_to_object(t){return this.wasmInstance.dwg_obj_obj_to_object(t)}dwg_obj_generic_to_object(t){return this.wasmInstance.dwg_obj_generic_to_object(t)}dwg_object_to_object(t){return this.wasmInstance.dwg_object_to_object(t)}dwg_object_to_object_tio(t){return this.wasmInstance.dwg_object_to_object_tio(t)}dwg_object_to_entity(t){return this.wasmInstance.dwg_object_to_entity(t)}dwg_object_to_entity_tio(t){return this.wasmInstance.dwg_object_to_entity_tio(t)}dwg_getall_entities_in_model_space(t){let e=this.wasmInstance,n=e.dwg_model_space_object(t),r=[],s=e.get_first_owned_entity(n);for(;s;)r.push(s),s=e.get_next_owned_entity(n,s);return r}dwg_getall_object_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let a=0;a<r;a++){let c=n.dwg_get_object(t,a),d=n.dwg_object_to_object_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_entity_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let a=0;a<r;a++){let c=n.dwg_get_object(t,a),d=n.dwg_object_to_entity_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_LAYER(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_LAYER)}dwg_getall_LTYPE(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_LTYPE)}dwg_getall_STYLE(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_STYLE)}dwg_getall_DIMSTYLE(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_DIMSTYLE)}dwg_getall_VPORT(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_VPORT)}dwg_getall_LAYOUT(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_LAYOUT)}dwg_getall_BLOCK(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_BLOCK)}dwg_getall_BLOCK_HEADER(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_BLOCK_HEADER)}dwg_getall_IMAGEDEF(t){return this.dwg_getall_object_by_type(t,X.DWG_TYPE_IMAGEDEF)}dwg_getall_VERTEX_2D(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_VERTEX_2D)}dwg_getall_VERTEX_3D(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_VERTEX_3D)}dwg_getall_POLYLINE_2D(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_POLYLINE_2D)}dwg_getall_POLYLINE_3D(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_POLYLINE_3D)}dwg_getall_IMAGE(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_IMAGE)}dwg_getall_LWPOLYLINE(t){return this.dwg_getall_entity_by_type(t,X.DWG_TYPE_LWPOLYLINE)}dwg_ptr_to_object_ref_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_array(t,e)}dwg_ptr_to_object_ref_ptr_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_ptr_array(t,e)}dwg_ptr_to_wchar_string_array(t,e){return this.wasmInstance.dwg_ptr_to_wchar_string_array(t,e)}dwg_ptr_to_unsigned_char_array(t,e){return this.wasmInstance.dwg_ptr_to_unsigned_char_array(t,e)}dwg_ptr_to_signed_char_array(t,e){return this.wasmInstance.dwg_ptr_to_signed_char_array(t,e)}dwg_ptr_to_uint16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint16_t_array(t,e)}dwg_ptr_to_int16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int16_t_array(t,e)}dwg_ptr_to_uint32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint32_t_array(t,e)}dwg_ptr_to_int32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int32_t_array(t,e)}dwg_ptr_to_uint64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint64_t_array(t,e)}dwg_ptr_to_int64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int64_t_array(t,e)}dwg_ptr_to_double_array(t,e){return this.wasmInstance.dwg_ptr_to_double_array(t,e)}dwg_ptr_to_point2d_array(t,e){return this.wasmInstance.dwg_ptr_to_point2d_array(t,e)}dwg_ptr_to_point3d_array(t,e){return this.wasmInstance.dwg_ptr_to_point3d_array(t,e)}dwg_ptr_to_point4d_array(t,e){return this.wasmInstance.dwg_ptr_to_point4d_array(t,e)}dwg_ptr_to_ltype_dash_array(t,e){return this.wasmInstance.dwg_ptr_to_ltype_dash_array(t,e)}dwg_ptr_to_table_cell_array(t,e){return this.wasmInstance.dwg_ptr_to_table_cell_array(t,e)}dwg_ptr_to_hatch_defline_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_defline_array(t,e)}dwg_ptr_to_hatch_path_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_path_array(t,e)}dwg_ptr_to_hatch_gradient_color_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_gradient_color_array(t,e)}dwg_ptr_to_mline_vertex_array(t,e){return this.wasmInstance.dwg_ptr_to_mline_vertex_array(t,e)}dwg_dynapi_entity_value(t,e){let n=this.wasmInstance.dwg_dynapi_entity_value(t,e);return n.bin&&this.decoder&&(n.data=this.decoder.decode(n.bin)),typeof n.data=="string"&&(n.data=Qs(n.data)),n}dwg_dynapi_entity_data(t,e){return this.dwg_dynapi_entity_value(t,e).data}dwg_copy_bytes_from_heap(t,e){if(!Number.isSafeInteger(t)||t<=0||!Number.isSafeInteger(e)||e<=0)throw new RangeError("Invalid WASM heap byte range");if(e>Rr.MAX_SAB_BYTES)throw new RangeError("WASM heap byte range exceeds maximum size");let n=this.dwg_ptr_to_unsigned_char_array(t,e);if(!Array.isArray(n)||n.length!==e)throw new RangeError("WASM heap byte range is out of bounds");return Uint8Array.from(n)}dwg_dynapi_header_value(t,e){return this.wasmInstance.dwg_dynapi_header_value(t,e)}dwg_dynapi_header_data(t,e){return this.dwg_dynapi_header_value(t,e).data}dwg_dynapi_common_value(t,e){return this.wasmInstance.dwg_dynapi_common_value(t,e)}dwg_dynapi_common_data(t,e){return this.dwg_dynapi_common_value(t,e).data}dwg_dynapi_subclass_value(t,e,n){let r=this.wasmInstance.dwg_dynapi_subclass_value(t,e,n,this.activeDwg);return r.bin&&this.decoder&&(r.data=this.decoder.decode(r.bin)),typeof r.data=="string"&&(r.data=Qs(r.data)),r}dwg_dynapi_subclass_data(t,e,n){return this.dwg_dynapi_subclass_value(t,e,n).data}dwg_dynapi_subclass_size(t){return this.wasmInstance.dwg_dynapi_subclass_size(t)}dwg_dynapi_entity_field_offset(t,e){return this.wasmInstance.dwg_dynapi_entity_field_offset(t,e)}dwg_dynapi_subclass_field_offset(t,e){return this.wasmInstance.dwg_dynapi_subclass_field_offset(t,e)}dwg_object_get_handle_object(t){return this.wasmInstance.dwg_object_get_handle_object(t)}dwg_object_object_get_handle_object(t){return this.wasmInstance.dwg_object_object_get_handle_object(t)}dwg_object_object_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_object_get_ownerhandle_object(t)}dwg_object_entity_get_handle_object(t){return this.wasmInstance.dwg_object_entity_get_handle_object(t)}dwg_object_entity_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_entity_get_ownerhandle_object(t)}dwg_object_entity_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_entity_get_xdicobjhandle_object(t)}dwg_object_entity_get_layer_object_ref(t){return this.wasmInstance.dwg_object_entity_get_layer_object_ref(t)}dwg_object_entity_get_ltype_object_ref(t){return this.wasmInstance.dwg_object_entity_get_ltype_object_ref(t)}dwg_object_entity_get_color_object(t){return this.wasmInstance.dwg_object_entity_get_color_object(t)}dwg_object_entity_get_xdata(t){return this.wasmInstance.dwg_object_entity_get_xdata(t)}dwg_object_object_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_object_get_xdicobjhandle_object(t)}dwg_object_xrecord_get_xdata(t){return this.wasmInstance.dwg_object_xrecord_get_xdata(t)??[]}dwg_entity_owner(t){return this.wasmInstance.dwg_entity_owner(t)}dwg_entity_get_block_name(t,e){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),a=n.dwg_object_to_object_tio(s);return this.dwg_entity_block_header_get_block(a).name}dwg_entity_get_dimstyle_name(t,e="dimstyle"){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),a=n.dwg_object_to_object_tio(s);return this.dwg_dynapi_entity_data(a,"name")}dwg_entity_block_header_get_block(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"block_entity"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_entity_tio(r),a=this.dwg_dynapi_entity_data(s,"name"),c=this.dwg_dynapi_entity_data(s,"base_pt");return{name:a,base_pt:c}}dwg_entity_block_header_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_block_header_get_preview!="function")return null;let n=e.dwg_entity_block_header_get_preview(t);return n?.data??null}dwg_entity_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_get_preview!="function")return null;let n=e.dwg_entity_get_preview(t);return n?.data??null}dwg_entity_proxy_entity_get_entity_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_proxy_entity_get_entity_data!="function")return null;let n=e.dwg_entity_proxy_entity_get_entity_data(t);return n?.data??null}dwg_entity_ole2frame_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_ole2frame_get_data!="function")return null;let n=e.dwg_entity_ole2frame_get_data(t);return n?.data??null}dwg_entity_oleframe_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_oleframe_get_data!="function")return null;let n=e.dwg_entity_oleframe_get_data(t);return n?.data??null}get_first_owned_entity(t){return this.wasmInstance.get_first_owned_entity(t)}get_next_owned_entity(t,e){return this.wasmInstance.get_next_owned_entity(t,e)}dwg_entity_mtext_get_style_name(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"style"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_object_tio(r);return this.dwg_dynapi_entity_data(s,"name")}dwg_entity_text_get_style_name(t){return this.dwg_entity_mtext_get_style_name(t)}dwg_entity_polyline_2d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_2d_get_numpoints(t).data}dwg_entity_polyline_2d_get_points(t){return this.wasmInstance.dwg_entity_polyline_2d_get_points(t).data}dwg_entity_polyline_2d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_2d_get_vertices(t).data}dwg_object_get_acds_sab(t){let e=this.wasmInstance.dwg_object_get_acds_sab(t);return e?this.dwg_copy_bytes_from_heap(e.pointer,e.size):null}dwg_entity_mesh_get_data(t){let n=this.wasmInstance.dwg_entity_mesh_get_data(t);return{success:n.success===!0,subdivisionLevel:n.subdivisionLevel??0,vertices:n.vertices??new Float64Array(0),faces:n.faces??new Uint32Array(0)}}dwg_entity_polyline_pface_get_mesh(t){let n=this.wasmInstance.dwg_entity_polyline_pface_get_mesh(t);return{success:n.success===!0,points:n.points??new Float64Array(0),faces:n.faces??new Int32Array(0)}}dwg_entity_polyline_3d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_3d_get_numpoints(t).data}dwg_entity_polyline_3d_get_points(t){return this.wasmInstance.dwg_entity_polyline_3d_get_points(t).data}dwg_entity_polyline_3d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_3d_get_vertices(t).data}dwg_entity_insert_get_attribs(t){return this.wasmInstance.dwg_entity_insert_get_attribs(t).data}dwg_object_dictionary_get_texts(t){return this.wasmInstance.dwg_object_dictionary_get_texts(t).data}static createByWasmInstance(t){return this.instance==null?new Rr(t):this.instance}static async create(t){let e=t==null?await Ci():await Ci({locateFile:n=>`${t}/${n}`});return this.createByWasmInstance(e)}};Dt(Lr,"instance");Dt(Lr,"MAX_SAB_BYTES",64*1024*1024);var ho=Lr;var an=Math.PI*2;function Li(i,t,e,n,r,s){return[i,t,e,n,r,s]}var Hc=Li(1,0,0,1,0,0);function Dr(i,t){return[i[0]*t[0]+i[2]*t[1],i[1]*t[0]+i[3]*t[1],i[0]*t[2]+i[2]*t[3],i[1]*t[2]+i[3]*t[3],i[0]*t[4]+i[2]*t[5]+i[4],i[1]*t[4]+i[3]*t[5]+i[5]]}function Nr(i,t,e){return[i[0]*t+i[2]*e+i[4],i[1]*t+i[3]*e+i[5]]}var Xc=Li(-1,0,0,1,0,0);function Ri(i,t,e,n,r,s,a){for(;r<=n;)r+=an;let c=r-n,d=Math.max(2,Math.min(96,Math.ceil(c/an*64)));for(let h=0;h<=d;h++){let f=n+c*h/d;s.push(i+e*Math.cos(f),t+e*Math.sin(f))}return s}function uo(i,t,e,n,r,s){if(!r||Math.abs(r)<1e-9){s.push(e,n);return}let a=4*Math.atan(r),c=e-i,d=n-t,h=Math.hypot(c,d);if(h<1e-12){s.push(e,n);return}let f=h/(2*Math.sin(a/2)),_=(i+e)/2,p=(t+n)/2,g=f*Math.cos(a/2),x=-d/h,v=c/h,M=_+x*g,T=p+v*g,b=Math.atan2(t-T,i-M),S=Math.max(2,Math.min(48,Math.ceil(Math.abs(a)/an*48)));for(let P=1;P<=S;P++){let U=b+a*P/S;s.push(M+Math.abs(f)*Math.cos(U)*Math.sign(f)*Math.sign(f),T+Math.abs(f)*Math.sin(U))}s.length-=S*2;let C=Math.hypot(i-M,t-T);for(let P=1;P<=S;P++){let U=b+a*P/S;s.push(M+C*Math.cos(U),T+C*Math.sin(U))}}function fo(i){return i?i.replace(/\\P/g," ").replace(/\\[ACFHQTWfhpqtwc][^;]*;/g,"").replace(/\\S([^;]*);/g,"$1").replace(/\\[LlOoKkX]/g,"").replace(/[{}]/g,"").replace(/%%[cC]/g,"\xD8").replace(/%%[dD]/g,"\xB0").replace(/%%[pP]/g,"\xB1").replace(/\\~/g," ").replace(/\s+/g," ").trim():""}function po(i,t={}){let e=new Map;for(let b of i.tables.BLOCK_RECORD.entries)e.set(b.name,b);let n=new Map;for(let b of i.tables.LAYER.entries)n.set(b.name,b);let r=i.tables.BLOCK_RECORD.entries.find(b=>/^\*model_space$/i.test(b.name)),s=i.entities;if(r){let b=s.filter(S=>S.ownerBlockRecordSoftId===r.handle);b.length&&(s=b)}let a=[],c=[],d=[],h={skipped:{},mline:0},f=0,_=t.maxPrims||2e6;function p(b,S,C,P,U,F){if(C.length<4||a.length>_)return;let L={L:b,k:S,pts:C,c:P,g:U};F&&Object.assign(L,F),a.push(L)}function g(b,S){let C=new Array(S.length);for(let P=0;P<S.length;P+=2){let U=Nr(b,S[P],S[P+1]);C[P]=U[0],C[P+1]=U[1]}return C}function x(b,S){return b.extrusionDirection&&b.extrusionDirection.z<-.5?Dr(S,Xc):S}function v(b,S,C,P,U,F){for(let L of b){if(L.isVisible===!1)continue;let V=L.layer;(V==="0"||!V)&&C&&(V=C);let j=n.get(V);if(!(j&&(j.off||j.frozen)))try{switch(L.type){case"LINE":{p(V,"p",g(S,[L.startPoint.x,L.startPoint.y,L.endPoint.x,L.endPoint.y]),!1,P);break}case"LWPOLYLINE":case"POLYLINE2D":case"POLYLINE3D":{let G=L.vertices||[];if(G.length<2)break;let q=!!(L.flag&1)||L.closed===!0,K=[G[0].x,G[0].y],B=G.length;for(let dt=0;dt<(q?B:B-1);dt++){let at=G[dt],pt=G[(dt+1)%B];uo(at.x,at.y,pt.x,pt.y,L.type==="POLYLINE3D"?0:at.bulge||0,K)}let st=L.type==="POLYLINE3D"?S:x(L,S);p(V,"p",g(st,K),q,P),q&&t.fillPolyLayers&&t.fillPolyLayers.has(V)&&p(V,"f",g(st,K),!0,P);break}case"ARC":{let G=Ri(L.center.x,L.center.y,L.radius,L.startAngle,L.endAngle,[]),q=x(L,S),K=Nr(q,L.center.x,L.center.y),B=Math.sqrt(Math.abs(q[0]*q[3]-q[1]*q[2]));p(V,"p",g(q,G),!1,P,{arc:{cx:K[0],cy:K[1],r:L.radius*B}});break}case"CIRCLE":{let G=Ri(L.center.x,L.center.y,L.radius,0,an,[]);p(V,"p",g(x(L,S),G),!0,P);break}case"ELLIPSE":{let G=L.center,q=L.majorAxisEndPoint,K=L.axisRatio,B=L.startAngle??0,st=L.endAngle??an;for(;st<=B;)st+=an;let dt=48,at=[];for(let pt=0;pt<=dt;pt++){let lt=B+(st-B)*pt/dt,_t=Math.cos(lt),gt=Math.sin(lt);at.push(G.x+q.x*_t-q.y*K*gt,G.y+q.y*_t+q.x*K*gt)}p(V,"p",g(S,at),Math.abs(st-B-an)<1e-6,P);break}case"SPLINE":{let G=L.fitPoints&&L.fitPoints.length>1?L.fitPoints:L.controlPoints;if(G&&G.length>1){let q=[];for(let K of G)q.push(K.x,K.y);p(V,"p",g(S,q),!1,P)}break}case"SOLID":case"TRACE":{let G=L.corner1&&[L.corner1,L.corner2,L.corner4||L.corner3,L.corner3];if(G&&G.every(Boolean)){let q=[G[0].x,G[0].y,G[1].x,G[1].y,G[2].x,G[2].y,G[3].x,G[3].y];p(V,"f",g(x(L,S),q),!0,P)}break}case"HATCH":{let G=x(L,S);for(let q of L.boundaryPaths||[]){let K=[];if(q.vertices){let B=q.vertices;if(B.length<3)continue;K.push(B[0].x,B[0].y);for(let st=0;st<B.length;st++){let dt=B[st],at=B[(st+1)%B.length];uo(dt.x,dt.y,at.x,at.y,q.hasBulge&&dt.bulge||0,K)}}else if(q.edges){for(let B of q.edges)if(B.type===1||B.start&&B.end)K.length||K.push(B.start.x,B.start.y),K.push(B.end.x,B.end.y);else if(B.type===2||B.radius!=null){let st=B.startAngle,dt=B.endAngle;(Math.abs(st)>7||Math.abs(dt)>7)&&(st*=Math.PI/180,dt*=Math.PI/180);let at=[];if(B.isCCW===!1){Ri(B.center.x,B.center.y,B.radius,-dt,-st,at);let pt=[];for(let lt=at.length-2;lt>=0;lt-=2)pt.push(at[lt],at[lt+1]);at=pt}else Ri(B.center.x,B.center.y,B.radius,st,dt,at);for(let pt of at)K.push(pt)}else if(B.controlPoints)for(let st of B.controlPoints)K.push(st.x,st.y);else if(B.center&&B.end){let st=B.startAngle,dt=B.endAngle;for((Math.abs(st)>7||Math.abs(dt)>7)&&(st*=Math.PI/180,dt*=Math.PI/180);dt<=st;)dt+=an;let at=B.lengthOfMinorAxis;for(let pt=0;pt<=24;pt++){let lt=st+(dt-st)*pt/24,_t=Math.cos(lt),gt=Math.sin(lt);K.push(B.center.x+B.end.x*_t-B.end.y*at*gt,B.center.y+B.end.y*_t+B.end.x*at*gt)}}}K.length>=6&&p(V,"f",g(G,K),!0,P,{pat:L.solidFill?"SOLID":L.patternName||"SOLID"})}break}case"TEXT":case"MTEXT":case"ATTRIB":{let G=(L.type==="MTEXT",fo(L.text));if(!G)break;let q=L.insertionPoint||L.startPoint;if(!q)break;L.type==="TEXT"&&(L.halign||L.valign)&&L.endPoint&&(L.endPoint.x||L.endPoint.y)&&(q=L.endPoint);let K=Nr(L.type==="MTEXT"?S:x(L,S),q.x,q.y),B=Math.sqrt(Math.abs(S[0]*S[3]-S[1]*S[2])),st=K[0],dt=K[1];if(L.type==="MTEXT"&&L.extentsWidth){let at=L.attachmentPoint||1,pt=L.extentsWidth*B,lt=(L.extentsHeight||L.textHeight)*B,_t=(at-1)%3,gt=Math.floor((at-1)/3);st+=(1-_t)*pt/2*1,dt+=(gt-1)*lt/2*-1*-1,dt+=gt===0?-lt/2:gt===2?lt/2:0}c.push({L:V,s:G,x:st,y:dt,h:(L.textHeight||1)*B,g:P});break}case"INSERT":{let G=e.get(L.name);if(!G||U>10)break;let q=G.basePoint||{x:0,y:0},K=L.rotation||0,B=L.xScale??1,st=L.yScale??1,dt=Math.cos(K),at=Math.sin(K),pt=Math.max(1,L.columnCount||1),lt=Math.max(1,L.rowCount||1),_t=U===0?++f:P;U===0&&d.push({g:_t,name:L.name,L:V});for(let gt=0;gt<pt;gt++)for(let Nt=0;Nt<lt;Nt++){let Gt=gt*(L.columnSpacing||0),Rt=Nt*(L.rowSpacing||0),it=Li(dt*B,at*B,-at*st,dt*st,L.insertionPoint.x+dt*Gt-at*Rt,L.insertionPoint.y+at*Gt+dt*Rt);it=Dr(it,Li(1,0,0,1,-q.x,-q.y));let W=Dr(x(L,S),it);v(G.entities||[],W,V,_t,U+1,L.name)}L.attribs&&v(L.attribs,S,V,_t,U+1,L.name);break}case"MLINE":h.mline++;{let G=L.vertices;if(G&&G.length>1){let q=[];for(let K of G){let B=K.vertex||K;q.push(B.x,B.y)}p(V,"p",g(S,q),!1,P,{mline:!0})}break}default:h.skipped[L.type]=(h.skipped[L.type]||0)+1}}catch{h.skipped["ERR_"+L.type]=(h.skipped["ERR_"+L.type]||0)+1}}}v(s,Hc,null,0,0,null);let M=new Map,T=(b,S)=>{let C=M.get(b);if(!C){let P=n.get(b);C={name:b,color:P?P.colorIndex:7,rgb:P?P.color:null,n:0,fills:0,texts:0,inserts:0},M.set(b,C)}C[S]++};for(let b of a)T(b.L,b.k==="f"?"fills":"n");for(let b of c)T(b.L,"texts");for(let b of d)T(b.L,"inserts");return{prims:a,texts:c,inserts:d,layers:[...M.values()],stats:h,header:i.header}}var $c=/(רחצה|מקלחת|שירותים|שרותים|שירות|wc|toilet|bath|shower|כביסה|laundry|מטבח|kitchen)/i,qc=/(ממ"ד|ממ״ד|ממד|ממ'ד|מרחב מוגן|מקלט|ממ"ק|ממ״ק|ממ"מ|shelter|safe room|mamad)/i,Kc=/(מרפסת|balcon|terrace|גג)/i,Zc=/(חניה|חנייה|חניון|parking|רמפה|ramp)/i,_o=/(סלון|מטבח|חדר|שינה|רחצה|ממ"ד|ממד|מרפסת|שירותים|שרותים|כביסה|מבואה|פרוזדור|מסדרון|הורים|ארונות|אוכל|מחסן|לובי|משרד|חניה|חניון|מעלית|מדרגות|room|kitchen|bath|bed|living|lobby|office|storage|corridor|parking|wc|toilet|stair|elev)/i;var Jc={mm:.001,cm:.01,dm:.1,m:1,in:.0254,ft:.3048};function Qc(i,t){let e=1/0,n=1/0,r=-1/0,s=-1/0;for(let a of i){if(t&&!t(a))continue;let c=a.pts;for(let d=0;d<c.length;d+=2){let h=c[d],f=c[d+1];h<e&&(e=h),h>r&&(r=h),f<n&&(n=f),f>s&&(s=f)}}return e===1/0?null:[e,n,r,s]}var Ur=new WeakMap;function Br(i,t){if(!t&&Ur.has(i)){let r=Ur.get(i);return r&&r.slice()}let e=0;for(let r of i)t&&!t(r)||(e+=r.pts.length>>1);let n=null;if(e){let r=new Float64Array(e),s=new Float64Array(e),a=0;for(let x of i){if(t&&!t(x))continue;let v=x.pts;for(let M=0;M+1<v.length;M+=2)r[a]=v[M],s[a++]=v[M+1]}r.sort(),s.sort();let c=(x,v)=>x[Math.min(x.length-1,Math.max(0,Math.floor(v*(x.length-1))))],d=c(r,.01),h=c(r,.99),f=c(s,.01),_=c(s,.99),p=(h-d)*.08,g=(_-f)*.08;n=[Math.max(r[0],d-p),Math.max(s[0],f-g),Math.min(r[e-1],h+p),Math.min(s[e-1],_+g)]}return t||Ur.set(i,n),n&&n.slice()}function jc(i){if(!i)return null;let t=i.match(/(?:^|[^\d])(\d{2,3})\s*[_xX×\/]\s*(\d{2,3})(?:\s*[_xX×\/]\s*(\d{3}))?(?!\d)/);if(!t)return null;let e=+t[1],n=+t[2],r=t[3]?+t[3]:null,s=r||n;return s>=180&&s<=600?{w:r?e+n:e,h:s}:null}function Di(i,t,e,n,r,s){let{W:a,H:c,r:d,ox:h,oy:f,a:_}=i,p=(t-h)/d,g=(e-f)/d,x=(n-h)/d,v=(r-f)/d,M=Math.hypot(x-p,v-g),T=Math.max(1,Math.ceil(M*2)),b=M>0?(x-p)/M*.6:0,S=M>0?(v-g)/M*.6:0;p-=b,g-=S,x+=b,v+=S;let C=-1,P=-1;for(let U=0;U<=T+2;U++){let F=U/(T+2),L=Math.floor(p+(x-p)*F),V=Math.floor(g+(v-g)*F);L===C&&V===P||(C>=0&&L!==C&&V!==P&&C>=0&&C<a&&V>=0&&V<c&&(_[V*a+C]=s),L>=0&&L<a&&V>=0&&V<c&&(_[V*a+L]=s),C=L,P=V)}}function Or(i,t,e,n){let{W:r,H:s,r:a,ox:c,oy:d}=i,h=n||i.a,f=1/0,_=-1/0;for(let v of t)for(let M=1;M<v.length;M+=2)v[M]<f&&(f=v[M]),v[M]>_&&(_=v[M]);let p=Math.max(0,Math.floor((f-d)/a)),g=Math.min(s-1,Math.ceil((_-d)/a)),x=[];for(let v=p;v<=g;v++){let M=d+(v+.5)*a;x.length=0;for(let T of t){let b=T.length/2;for(let S=0;S<b;S++){let C=T[2*S],P=T[2*S+1],U=T[(2*S+2)%(2*b)],F=T[(2*S+3)%(2*b)];(P<=M&&F>M||F<=M&&P>M)&&x.push(C+(M-P)/(F-P)*(U-C))}}x.sort((T,b)=>T-b);for(let T=0;T+1<x.length;T+=2){let b=Math.max(0,Math.round((x[T]-c)/a)),S=Math.min(r-1,Math.round((x[T+1]-c)/a)-1);for(let C=b;C<=S;C++)h[v*r+C]=e}}}function mo(i){let t=0,e=i.length/2;for(let n=0;n<e;n++){let r=(n+1)%e;t+=i[2*n]*i[2*r+1]-i[2*r]*i[2*n+1]}return t/2}function td(i,t=!0){let e=0,n=i.length/2;for(let r=0;r<(t?n:n-1);r++){let s=(r+1)%n;e+=Math.hypot(i[2*s]-i[2*r],i[2*s+1]-i[2*r+1])}return e}function Ni(i,t,e){let n=new Float32Array(t*e),r=1e9;for(let a=0;a<t*e;a++)n[a]=i[a]?0:r;let s=1.4142;for(let a=0;a<e;a++){let c=a*t;for(let d=0;d<t;d++){let h=c+d,f=n[h];if(!f)continue;let _;d>0&&(_=n[h-1]+1)<f&&(f=_),a>0&&((_=n[h-t]+1)<f&&(f=_),d>0&&(_=n[h-t-1]+s)<f&&(f=_),d<t-1&&(_=n[h-t+1]+s)<f&&(f=_)),n[h]=f}}for(let a=e-1;a>=0;a--){let c=a*t;for(let d=t-1;d>=0;d--){let h=c+d,f=n[h];if(!f)continue;let _;d<t-1&&(_=n[h+1]+1)<f&&(f=_),a<e-1&&((_=n[h+t]+1)<f&&(f=_),d<t-1&&(_=n[h+t+1]+s)<f&&(f=_),d>0&&(_=n[h+t-1]+s)<f&&(f=_)),n[h]=f}}return n}function Fr(i,t,e){let n=i*t,r=new Int32Array(n),s=new Int32Array(1024),a=1,c=f=>{let _=f;for(;s[_]!==_;)_=s[_];for(;s[f]!==_;){let p=s[f];s[f]=_,f=p}return _};for(let f=0,_=0;f<t;f++)for(let p=0;p<i;p++,_++){if(!e[_])continue;let g=p>0?r[_-1]:0,x=f>0?r[_-i]:0;if(!g&&!x){if(a>=s.length){let v=new Int32Array(s.length*2);v.set(s),s=v}s[a]=a,r[_]=a++}else if(!x)r[_]=g;else if(!g)r[_]=x;else{let v=c(g),M=c(x);v!==M&&(v<M?s[M]=v:s[v]=M),r[_]=v<M?v:M}}let d=new Int32Array(a),h=[null];for(let f=0,_=0;f<t;f++)for(let p=0;p<i;p++,_++){let g=r[_];if(!g)continue;let x=c(g),v=d[x],M;v?M=h[v]:(v=d[x]=h.length,M={id:v,n:0,i0:1e9,j0:1e9,i1:-1,j1:-1,border:!1,seed:_,sx:0,sy:0},h.push(M)),r[_]=v,M.n++,M.sx+=p,M.sy+=f,p<M.i0&&(M.i0=p),p>M.i1&&(M.i1=p),f<M.j0&&(M.j0=f),f>M.j1&&(M.j1=f),(p===0||f===0||p===i-1||f===t-1)&&(M.border=!0)}return{lab:r,comps:h}}var go=(i,t)=>{let e=new Uint8Array(i);for(let n=0;n<i;n++)t(n)&&(e[n]=1);return e};function yo(i,t,e,n=()=>{}){let r=Jc[e.unit]||1,s=e.region,a=I=>{if(!s)return!0;let O=I.pts;for(let k=0;k<O.length;k+=2)if(O[k]>=s[0]&&O[k]<=s[2]&&O[k+1]>=s[1]&&O[k+1]<=s[3])return!0;return!1},c=I=>{let O=t.get(I.L)||"ignore";if(I.g&&e.blockRole){let k=e.blockRole.get(I.g);k&&(O==="lines"||O==="ignore"||O==="wall"||O==="column")&&(O=k)}return O},d=[];for(let I of i.prims){if(!a(I))continue;let O=c(I);if(O==="ignore")continue;let k=new Float64Array(I.pts.length);for(let Z=0;Z<k.length;Z++)k[Z]=I.pts[Z]*r;d.push({role:O,k:I.k,pts:k,c:I.c,g:I.g,pat:I.pat,arc:I.arc?{cx:I.arc.cx*r,cy:I.arc.cy*r,r:I.arc.r*r}:null,L:I.L})}let h=[];for(let I of i.texts)(t.get(I.L)||"ignore")==="text"&&(s&&!(I.x>=s[0]&&I.x<=s[2]&&I.y>=s[1]&&I.y<=s[3])||h.push({s:I.s,x:I.x*r,y:I.y*r,h:I.h*r}));let f=d.filter(I=>I.role==="wall"||I.role==="column");if(!f.length)return{error:'\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E1\u05DE\u05DF \u05DC\u05E4\u05D7\u05D5\u05EA \u05E9\u05DB\u05D1\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8 "\u05E7\u05D9\u05E8\u05D5\u05EA".'};let _=d.filter(I=>I.role==="wall"||I.role==="column"||I.role==="railing"),p=Br(_),g=Qc(_);p=[Math.max(g[0],p[0]),Math.max(g[1],p[1]),Math.min(g[2],p[2]),Math.min(g[3],p[3])];let x=1;p=[p[0]-x,p[1]-x,p[2]+x,p[3]+x];let v=(p[2]-p[0])*(p[3]-p[1]),M=e.maxCells||14e6,T=Math.max(e.res||.025,Math.sqrt(v/M));T=Math.ceil(T*1e3)/1e3;let b=Math.ceil((p[2]-p[0])/T),S=Math.ceil((p[3]-p[1])/T),C=b*S;n(`\u05E8\u05E9\u05EA ${b}\xD7${S} \u05D1\u05E8\u05D6\u05D5\u05DC\u05D5\u05E6\u05D9\u05D4 ${Math.round(T*1e3)/10} \u05E1"\u05DE`);let P={W:b,H:S,r:T,ox:p[0],oy:p[1],a:null},U=new Uint8Array(C);P.a=U;let F=new Uint8Array(C),L=new Map,V=["","concrete","block","diaphragm","gypsum","plain"],j=e.maxWall||.6,G=0;for(let I of f)if(I.k==="f"){let O=Math.abs(mo(I.pts)),k=td(I.pts),Z=k>0?2*O/k:0;if(I.role==="wall"&&Z>Math.max(j*2,1.2)){G++;continue}Or(P,[I.pts],1);let nt=I.role==="column"?"concrete":e.patMat&&e.patMat.get(I.pat)||"plain",Mt=V.indexOf(nt);Mt>0&&Or(P,[I.pts],Mt,F)}else{let O=I.pts,k=O.length/2;for(let Z=0;Z<k-1;Z++)Di(P,O[2*Z],O[2*Z+1],O[2*Z+2],O[2*Z+3],1);I.c&&k>2&&Di(P,O[2*k-2],O[2*k-1],O[0],O[1],1),I.role==="column"&&I.c&&k>2&&Math.abs(mo(I.pts))<25&&Or(P,[I.pts],1)}{let I=Ni(U,b,S),{lab:O,comps:k}=Fr(b,S,go(C,ct=>!U[ct])),Z=j/T/2+.75,nt=new Float32Array(k.length);for(let ct=0;ct<C;ct++){let Tt=O[ct];Tt&&I[ct]>nt[Tt]&&(nt[Tt]=I[ct])}let Mt=0;for(let ct=0;ct<C;ct++){let Tt=O[ct];Tt&&!k[Tt].border&&nt[Tt]<=Z&&(U[ct]=1,Mt++)}n(`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA \u05DB\u05E4\u05D5\u05DC\u05D9\u05DD: ${Mt} \u05EA\u05D0\u05D9\u05DD`)}for(let I=0;I<3;I++)for(let O=0;O<C;O++){if(!U[O]||F[O])continue;let k=O%b,Z=k>0&&F[O-1]||k<b-1&&F[O+1]||O>=b&&F[O-b]||O+b<C&&F[O+b];Z&&(F[O]=Z)}let q=new Uint8Array(C);P.a=q;for(let I of d)if(I.role==="railing"){let O=I.pts,k=O.length/2;for(let Z=0;Z<k-1;Z++)Di(P,O[2*Z],O[2*Z+1],O[2*Z+2],O[2*Z+3],1);I.c&&Di(P,O[2*k-2],O[2*k-1],O[0],O[1],1)}for(let I=0;I<C;I++)U[I]&&(q[I]=0);let K=new Map,B=new Map(i.inserts.map(I=>[I.g,I.name])),st=0;for(let I of d){if(I.role!=="door"&&I.role!=="window")continue;let O=I.g?"g"+I.g+I.role:"l"+st+++I.role,k=K.get(O);k||(k={type:I.role,prims:[],box:[1/0,1/0,-1/0,-1/0],name:I.g?B.get(I.g):null},K.set(O,k)),k.prims.push(I);let Z=I.pts;for(let nt=0;nt<Z.length;nt+=2)k.box[0]=Math.min(k.box[0],Z[nt]),k.box[1]=Math.min(k.box[1],Z[nt+1]),k.box[2]=Math.max(k.box[2],Z[nt]),k.box[3]=Math.max(k.box[3],Z[nt+1])}let dt=[],at=[];for(let[I,O]of K)(I[0]==="l"?at:dt).push(O);at.sort((I,O)=>I.box[0]-O.box[0]);let pt=new Uint8Array(at.length);for(let I=0;I<at.length;I++){if(pt[I])continue;let O=at[I];pt[I]=1;let k=!0;for(;k;){k=!1;for(let Z=I+1;Z<at.length;Z++){if(pt[Z])continue;let nt=at[Z];if(nt.type===O.type){if(nt.box[0]>O.box[2]+.05)break;nt.box[0]<=O.box[2]+.05&&nt.box[2]>=O.box[0]-.05&&nt.box[1]<=O.box[3]+.05&&nt.box[3]>=O.box[1]-.05&&(pt[Z]=1,O.prims.push(...nt.prims),O.box=[Math.min(O.box[0],nt.box[0]),Math.min(O.box[1],nt.box[1]),Math.max(O.box[2],nt.box[2]),Math.max(O.box[3],nt.box[3])],k=!0)}}}dt.push(O)}let lt=new Int32Array(C),_t=[],gt=[[1,0,1],[0,1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2]],Nt=e.maxOpening||3.2;for(let I of dt){let O=I.box[2]-I.box[0],k=I.box[3]-I.box[1];if(Math.max(O,k)<.25||Math.max(O,k)>12)continue;let Z=I.prims.filter(Et=>Et.arc&&Et.arc.r>.25&&Et.arc.r<2).map(Et=>Et.arc.r),nt=Math.max(O,k);I.type==="door"&&Z.length&&(Z.sort((Et,It)=>It-Et),nt=Z.length>=2&&Z[1]>.25?Z[0]+Z[1]:Z[0]);let Mt=Math.min(Nt,nt+.12),ct=.3,Tt=Math.max(0,Math.floor((I.box[0]-ct-P.ox)/T)),Zt=Math.min(b-1,Math.ceil((I.box[2]+ct-P.ox)/T)),$t=Math.max(0,Math.floor((I.box[1]-ct-P.oy)/T)),Wt=Math.min(S-1,Math.ceil((I.box[3]+ct-P.oy)/T)),zt=_t.length+1,ne=0,he=1e9,Jt=1e9,Qt=-1,xt=-1,ge=Mt/T,te=Zt-Tt+1,Se=Wt-$t+1,Ie=new Uint8Array(te*Se),Ve=(j+.1)/T;for(let[Et,It,ue]of gt){if(Et&&It){let Ut=!1;for(let Lt=$t;Lt<=Wt&&!Ut;Lt++)for(let Ht=Tt;Ht<=Zt;Ht++)if(lt[Lt*b+Ht]===-zt){Ut=!0;break}if(Ut)continue}let Vt=Math.ceil(ge/ue);Ie.fill(0);for(let Ut=$t;Ut<=Wt;Ut++)for(let Lt=Tt;Lt<=Zt;Lt++){let Ht=Ut*b+Lt;if(U[Ht]||lt[Ht])continue;let ie=0,re=0,se=!1,oe=!1;for(let Ft=1;Ft<=Vt;Ft++){let Oe=Lt+Et*Ft,Fe=Ut+It*Ft;if(Oe<0||Fe<0||Oe>=b||Fe>=S)break;if(U[Fe*b+Oe]){se=!0,ie=Ft;break}}if(se){for(let Ft=1;Ft<=Vt-ie+1;Ft++){let Oe=Lt-Et*Ft,Fe=Ut-It*Ft;if(Oe<0||Fe<0||Oe>=b||Fe>=S)break;if(U[Fe*b+Oe]){oe=!0,re=Ft;break}}!oe||(ie+re-1)*ue>ge||(Ie[(Ut-$t)*te+(Lt-Tt)]=1)}}let be=-It,ut=Et;for(let Ut=$t;Ut<=Wt;Ut++)for(let Lt=Tt;Lt<=Zt;Lt++){if(!Ie[(Ut-$t)*te+(Lt-Tt)])continue;let Ht=1;for(let ie of[1,-1]){let re=Lt+be*ie,se=Ut+ut*ie;for(;re>=Tt&&se>=$t&&re<=Zt&&se<=Wt&&Ie[(se-$t)*te+(re-Tt)]&&(Ht++,re+=be*ie,se+=ut*ie,!(Ht>Ve*2)););}Ht*ue<=Ve&&(lt[Ut*b+Lt]=-zt)}}for(let Et=$t;Et<=Wt;Et++)for(let It=Tt;It<=Zt;It++){let ue=Et*b+It;lt[ue]===-zt&&(lt[ue]=zt,ne++,It<he&&(he=It),It>Qt&&(Qt=It),Et<Jt&&(Jt=Et),Et>xt&&(xt=Et))}let ye=jc(I.name),Ue=null;ye&&(Ue=ye.h*.01);let Te=[];if(I.type==="door")for(let Et of I.prims){if(!Et.arc||Et.arc.r<.3||Et.arc.r>1.8)continue;let It=Et.pts,ue=It.length/2,Vt=[[It[0],It[1]],[It[2*ue-2],It[2*ue-1]]],be=([Ht,ie])=>{let re=0;for(let se=.2;se<=.8;se+=.2){let oe=Math.floor((Et.arc.cx+(Ht-Et.arc.cx)*se-P.ox)/T),Ft=Math.floor((Et.arc.cy+(ie-Et.arc.cy)*se-P.oy)/T);oe>=0&&Ft>=0&&oe<b&&Ft<S&&lt[Ft*b+oe]===zt&&re++}return re},ut=be(Vt[0]),Ut=be(Vt[1]),Lt=ut>Ut?Vt[1]:Ut>ut?Vt[0]:null;Lt&&Te.push([Et.arc.cx,Et.arc.cy,Lt[0],Lt[1]])}_t.push({type:I.type,n:ne,name:I.name,h:Ue,w:ne?Math.max(Qt-he+1,xt-Jt+1)*T:0,leaves:Te,cx:(I.box[0]+I.box[2])/2,cy:(I.box[1]+I.box[3])/2})}n(`\u05E4\u05EA\u05D7\u05D9\u05DD: ${_t.filter(I=>I.type==="door"&&I.n).length} \u05D3\u05DC\u05EA\u05D5\u05EA, ${_t.filter(I=>I.type==="window"&&I.n).length} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA`);let Gt=new Uint8Array(C),Rt=new Uint8Array(C);for(let I=0;I<C;I++)U[I]||lt[I]>0||q[I]?Gt[I]=1:Rt[I]=1;let it=Fr(b,S,Rt),W=.6/(T*T),J=0,N=0,Q=[];for(let I of it.comps)I&&(I.border?N+=I.n:J+=I.n);let ot=it.lab,H=new Int32Array(it.comps.length).fill(-1);for(let I of it.comps)!I||I.border||I.n<W||(H[I.id]=Q.length,Q.push({id:Q.length,comp:I.id,n:I.n,area:I.n*T*T,cx:P.ox+(I.sx/I.n+.5)*T,cy:P.oy+(I.sy/I.n+.5)*T,texts:[],name:"",ceil:null,box:[I.i0,I.j0,I.i1,I.j1]}));for(let I of h){let O=Math.floor((I.x-P.ox)/T),k=Math.floor((I.y-P.oy)/T);if(O<0||k<0||O>=b||k>=S)continue;let Z=H[ot[k*b+O]];Z>=0&&Q[Z].texts.push(I)}for(let I of Q){let O=I.texts.filter(k=>k.s.trim().length>=2&&/[a-zA-Z֐-׿]/.test(k.s)&&!/^\s*[\d.,]+\s*(m2|מ"ר|מ״ר|sqm)?\s*$/i.test(k.s)&&!/^(a|s|f)\s?=/i.test(k.s));if(O.sort((k,Z)=>_o.test(Z.s)-_o.test(k.s)||/[\u0590-\u05FF]/.test(Z.s)-/[\u0590-\u05FF]/.test(k.s)||Z.h-k.h),I.name=O.length?O[0].s.slice(0,40):"",I.texts.length){let k=O[0]||I.texts[0];I.lx=k.x,I.ly=k.y}I.kind=qc.test(I.name)?"mamad":$c.test(I.name)?"wet":Kc.test(I.name)?"balc":Zc.test(I.name)?"park":"dry"}let yt=new Uint8Array(C),vt=!1;{let I=Ni(Gt,b,S),O=(e.closeR??2)/T,k=Fr(b,S,go(C,ct=>I[ct]>O)),Z=new Uint8Array(C);for(let ct=0;ct<C;ct++){let Tt=k.lab[ct];Tt&&k.comps[Tt].border&&(Z[ct]=1)}let nt=Ni(Z,b,S);for(let ct=0;ct<C;ct++)yt[ct]=nt[ct]>O+.5||ot[ct]&&!it.comps[ot[ct]].border?1:0;let Mt=0;for(let ct=0;ct<C;ct++)Mt+=yt[ct];Mt<50&&(vt=!0,yt.fill(1))}let ht={};{let I=new Uint8Array(C);for(let k=0;k<C;k++)I[k]=U[k]?0:1;let O=Ni(I,b,S);for(let k=1;k<S-1;k++)for(let Z=1;Z<b-1;Z++){let nt=k*b+Z,Mt=O[nt];if(Mt&&(Mt>=O[nt-1]&&Mt>=O[nt+1]&&Mt>O[nt-1]-.01&&(O[nt-1]<Mt||O[nt+1]<Mt)||Mt>=O[nt-b]&&Mt>=O[nt+b]&&(O[nt-b]<Mt||O[nt+b]<Mt))){let ct=Math.round((2*Mt-1)*T*100/5)*5;ct>0&&ct<=100&&(ht[ct]=(ht[ct]||0)+1)}}for(let k of Q){if(k.kind!=="mamad")continue;let Z=k.comp,nt=[],Mt=0,[ct,Tt,Zt,$t]=k.box;for(let Wt=Math.max(1,Tt-1);Wt<=Math.min(S-2,$t+1);Wt++)for(let zt=Math.max(1,ct-1);zt<=Math.min(b-2,Zt+1);zt++){let ne=Wt*b+zt;if(ot[ne]===Z)for(let[he,Jt]of[[1,0],[-1,0],[0,1],[0,-1]]){let Qt=ne+he+Jt*b;if(!U[Qt])continue;let xt=0,ge=zt+he,te=Wt+Jt;for(;ge>=0&&te>=0&&ge<b&&te<S&&U[te*b+ge]&&xt<200;)xt++,ge+=he,te+=Jt;nt.push(xt*T),Mt++}}nt.sort((Wt,zt)=>Wt-zt),k.wallMin=nt.length?nt[Math.floor(nt.length*.1)]:null}}return{G:{W:b,H:S,r:T,ox:P.ox,oy:P.oy},wall:U,wmat:F,MATS:V,rail:q,open:lt,ops:_t,rooms:Q,roomLab:ot,roomOf:H,floor:yt,fallback:vt,thick:ht,hatchSkipped:G,texts:h,prims:d,box:p}}var vo=0,xo=1,Eo=2,Mo=3,Ao=4,So=5,To=6,bo=7;var jo=300;var wo=1e3,Ui=1001,Co=1002;var ed=1006;var nd=1008;var id=1009;var rd=1015;var sd=1023;var Zi=2300,is=2301,Gr=2302,Io=2400,Po=2401,Ro=2402;var ta="",We="srgb",ea="srgb-linear",na="linear",rs="srgb";var Lo=35044;var Oi=2e3,Do=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var od=Math.PI/180,rp=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[i&255]+fe[i>>8&255]+fe[i>>16&255]+fe[i>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function kr(i,t,e){return(1-e)*i+e*t}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var de=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class i{constructor(t,e,n,r,s,a,c,d,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,c,d,h)}set(t,e,n,r,s,a,c,d,h){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=e,f[4]=s,f[5]=d,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],c=n[3],d=n[6],h=n[1],f=n[4],_=n[7],p=n[2],g=n[5],x=n[8],v=r[0],M=r[3],T=r[6],b=r[1],S=r[4],C=r[7],P=r[2],U=r[5],F=r[8];return s[0]=a*v+c*b+d*P,s[3]=a*M+c*S+d*U,s[6]=a*T+c*C+d*F,s[1]=h*v+f*b+_*P,s[4]=h*M+f*S+_*U,s[7]=h*T+f*C+_*F,s[2]=p*v+g*b+x*P,s[5]=p*M+g*S+x*U,s[8]=p*T+g*C+x*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],h=t[7],f=t[8];return e*a*f-e*c*h-n*s*f+n*c*d+r*s*h-r*a*d}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],h=t[7],f=t[8],_=f*a-c*h,p=c*d-f*s,g=h*s-a*d,x=e*_+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=_*v,t[1]=(r*h-f*n)*v,t[2]=(c*n-r*a)*v,t[3]=p*v,t[4]=(f*e-r*d)*v,t[5]=(r*s-c*e)*v,t[6]=g*v,t[7]=(n*d-h*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,c){let d=Math.cos(s),h=Math.sin(s);return this.set(n*d,n*h,-n*(d*a+h*c)+a+t,-r*h,r*d,-r*(-h*a+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Wr.makeScale(t,e)),this}rotate(t){return this.premultiply(Wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wr=new St;function ld(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ne={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===rs&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===rs&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ta?na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uo=[.64,.33,.3,.6,.15,.06],Oo=[.2126,.7152,.0722],Fo=[.3127,.329],Bo=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne.define({[ea]:{primaries:Uo,whitePoint:Fo,transfer:na,toXYZ:Bo,fromXYZ:Go,luminanceCoefficients:Oo,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Uo,whitePoint:Fo,transfer:rs,toXYZ:Bo,fromXYZ:Go,luminanceCoefficients:Oo,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var bn,ss=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bn===void 0&&(bn=No("canvas")),bn.width=t.width,bn.height=t.height;let n=bn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=No("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=tn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(tn(e[n]/255)*255):e[n]=tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cd=0,os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?s.push(zr(r[a].image)):s.push(zr(r[a]))}else s=zr(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ss.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dd=0,ai=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,r=Ui,s=ed,a=nd,c=sd,d=id,h=i.DEFAULT_ANISOTROPY,f=ta){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=nr(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=d,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wo:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wo:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=jo;ai.DEFAULT_ANISOTROPY=1;var li=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,d=t.elements,h=d[0],f=d[4],_=d[8],p=d[1],g=d[5],x=d[9],v=d[2],M=d[6],T=d[10];if(Math.abs(f-p)<.01&&Math.abs(_-v)<.01&&Math.abs(x-M)<.01){if(Math.abs(f+p)<.1&&Math.abs(_+v)<.1&&Math.abs(x+M)<.1&&Math.abs(h+g+T-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,C=(g+1)/2,P=(T+1)/2,U=(f+p)/4,F=(_+v)/4,L=(x+M)/4;return S>C&&S>P?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=U/n,s=F/n):C>P?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=U/r,s=L/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=F/s,r=L/s),this.set(n,r,s,e),this}let b=Math.sqrt((M-x)*(M-x)+(_-v)*(_-v)+(p-f)*(p-f));return Math.abs(b)<.001&&(b=1),this.x=(M-x)/b,this.y=(_-v)/b,this.z=(p-f)/b,this.w=Math.acos((h+g+T-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var un=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,c){let d=n[r+0],h=n[r+1],f=n[r+2],_=n[r+3],p=s[a+0],g=s[a+1],x=s[a+2],v=s[a+3];if(c===0){t[e+0]=d,t[e+1]=h,t[e+2]=f,t[e+3]=_;return}if(c===1){t[e+0]=p,t[e+1]=g,t[e+2]=x,t[e+3]=v;return}if(_!==v||d!==p||h!==g||f!==x){let M=1-c,T=d*p+h*g+f*x+_*v,b=T>=0?1:-1,S=1-T*T;if(S>Number.EPSILON){let P=Math.sqrt(S),U=Math.atan2(P,T*b);M=Math.sin(M*U)/P,c=Math.sin(c*U)/P}let C=c*b;if(d=d*M+p*C,h=h*M+g*C,f=f*M+x*C,_=_*M+v*C,M===1-c){let P=1/Math.sqrt(d*d+h*h+f*f+_*_);d*=P,h*=P,f*=P,_*=P}}t[e]=d,t[e+1]=h,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,r,s,a){let c=n[r],d=n[r+1],h=n[r+2],f=n[r+3],_=s[a],p=s[a+1],g=s[a+2],x=s[a+3];return t[e]=c*x+f*_+d*g-h*p,t[e+1]=d*x+f*p+h*_-c*g,t[e+2]=h*x+f*g+c*p-d*_,t[e+3]=f*x-c*_-d*p-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,c=Math.cos,d=Math.sin,h=c(n/2),f=c(r/2),_=c(s/2),p=d(n/2),g=d(r/2),x=d(s/2);switch(a){case"XYZ":this._x=p*f*_+h*g*x,this._y=h*g*_-p*f*x,this._z=h*f*x+p*g*_,this._w=h*f*_-p*g*x;break;case"YXZ":this._x=p*f*_+h*g*x,this._y=h*g*_-p*f*x,this._z=h*f*x-p*g*_,this._w=h*f*_+p*g*x;break;case"ZXY":this._x=p*f*_-h*g*x,this._y=h*g*_+p*f*x,this._z=h*f*x+p*g*_,this._w=h*f*_-p*g*x;break;case"ZYX":this._x=p*f*_-h*g*x,this._y=h*g*_+p*f*x,this._z=h*f*x-p*g*_,this._w=h*f*_+p*g*x;break;case"YZX":this._x=p*f*_+h*g*x,this._y=h*g*_+p*f*x,this._z=h*f*x-p*g*_,this._w=h*f*_-p*g*x;break;case"XZY":this._x=p*f*_-h*g*x,this._y=h*g*_-p*f*x,this._z=h*f*x+p*g*_,this._w=h*f*_+p*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],c=e[5],d=e[9],h=e[2],f=e[6],_=e[10],p=n+c+_;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(f-d)*g,this._y=(s-h)*g,this._z=(a-r)*g}else if(n>c&&n>_){let g=2*Math.sqrt(1+n-c-_);this._w=(f-d)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+h)/g}else if(c>_){let g=2*Math.sqrt(1+c-n-_);this._w=(s-h)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(d+f)/g}else{let g=2*Math.sqrt(1+_-n-c);this._w=(a-r)/g,this._x=(s+h)/g,this._y=(d+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,c=e._x,d=e._y,h=e._z,f=e._w;return this._x=n*f+a*c+r*h-s*d,this._y=r*f+a*d+s*c-n*h,this._z=s*f+a*h+n*d-r*c,this._w=a*f-n*c-r*d-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,c=a*t._w+n*t._x+r*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let d=1-c*c;if(d<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*r+e*this._y,this._z=g*s+e*this._z,this.normalize(),this}let h=Math.sqrt(d),f=Math.atan2(h,c),_=Math.sin((1-e)*f)/h,p=Math.sin(e*f)/h;return this._w=a*_+this._w*p,this._x=n*_+this._x*p,this._y=r*_+this._y*p,this._z=s*_+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ko.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,c=t.z,d=t.w,h=2*(a*r-c*n),f=2*(c*e-s*r),_=2*(s*n-a*e);return this.x=e+d*h+a*_-c*f,this.y=n+d*f+c*h-s*_,this.z=r+d*_+s*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,c=e.y,d=e.z;return this.x=r*d-s*c,this.y=s*a-n*d,this.z=n*c-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yr=new Y,ko=new un,vn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Be):Be.fromBufferAttribute(s,a),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fi.copy(n.boundingBox)),Fi.applyMatrix4(t.matrixWorld),this.union(Fi)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ni),Bi.subVectors(this.max,ni),wn.subVectors(t.a,ni),Cn.subVectors(t.b,ni),In.subVectors(t.c,ni),ln.subVectors(Cn,wn),cn.subVectors(In,Cn),mn.subVectors(wn,In);let e=[0,-ln.z,ln.y,0,-cn.z,cn.y,0,-mn.z,mn.y,ln.z,0,-ln.x,cn.z,0,-cn.x,mn.z,0,-mn.x,-ln.y,ln.x,0,-cn.y,cn.x,0,-mn.y,mn.x,0];return!Vr(e,wn,Cn,In,Bi)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,wn,Cn,In,Bi))?!1:(Gi.crossVectors(ln,cn),e=[Gi.x,Gi.y,Gi.z],Vr(e,wn,Cn,In,Bi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ze[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ze[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ze[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ze[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ze[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ze[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ze[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ze[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ze),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ze=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Be=new Y,Fi=new vn,wn=new Y,Cn=new Y,In=new Y,ln=new Y,cn=new Y,mn=new Y,ni=new Y,Bi=new Y,Gi=new Y,gn=new Y;function Vr(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){gn.fromArray(i,s);let c=r.x*Math.abs(gn.x)+r.y*Math.abs(gn.y)+r.z*Math.abs(gn.z),d=t.dot(gn),h=e.dot(gn),f=n.dot(gn);if(Math.max(-Math.max(d,h,f),Math.min(d,h,f))>c)return!1}return!0}var hd=new vn,ii=new Y,Hr=new Y,as=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ii.subVectors(t,this.center);let e=ii.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ii,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ii.copy(t.center).add(Hr)),this.expandByPoint(ii.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var en=class i{constructor(t,e,n,r,s,a,c,d,h,f,_,p,g,x,v,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,c,d,h,f,_,p,g,x,v,M)}set(t,e,n,r,s,a,c,d,h,f,_,p,g,x,v,M){let T=this.elements;return T[0]=t,T[4]=e,T[8]=n,T[12]=r,T[1]=s,T[5]=a,T[9]=c,T[13]=d,T[2]=h,T[6]=f,T[10]=_,T[14]=p,T[3]=g,T[7]=x,T[11]=v,T[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Pn.setFromMatrixColumn(t,0).length(),s=1/Pn.setFromMatrixColumn(t,1).length(),a=1/Pn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),c=Math.sin(n),d=Math.cos(r),h=Math.sin(r),f=Math.cos(s),_=Math.sin(s);if(t.order==="XYZ"){let p=a*f,g=a*_,x=c*f,v=c*_;e[0]=d*f,e[4]=-d*_,e[8]=h,e[1]=g+x*h,e[5]=p-v*h,e[9]=-c*d,e[2]=v-p*h,e[6]=x+g*h,e[10]=a*d}else if(t.order==="YXZ"){let p=d*f,g=d*_,x=h*f,v=h*_;e[0]=p+v*c,e[4]=x*c-g,e[8]=a*h,e[1]=a*_,e[5]=a*f,e[9]=-c,e[2]=g*c-x,e[6]=v+p*c,e[10]=a*d}else if(t.order==="ZXY"){let p=d*f,g=d*_,x=h*f,v=h*_;e[0]=p-v*c,e[4]=-a*_,e[8]=x+g*c,e[1]=g+x*c,e[5]=a*f,e[9]=v-p*c,e[2]=-a*h,e[6]=c,e[10]=a*d}else if(t.order==="ZYX"){let p=a*f,g=a*_,x=c*f,v=c*_;e[0]=d*f,e[4]=x*h-g,e[8]=p*h+v,e[1]=d*_,e[5]=v*h+p,e[9]=g*h-x,e[2]=-h,e[6]=c*d,e[10]=a*d}else if(t.order==="YZX"){let p=a*d,g=a*h,x=c*d,v=c*h;e[0]=d*f,e[4]=v-p*_,e[8]=x*_+g,e[1]=_,e[5]=a*f,e[9]=-c*f,e[2]=-h*f,e[6]=g*_+x,e[10]=p-v*_}else if(t.order==="XZY"){let p=a*d,g=a*h,x=c*d,v=c*h;e[0]=d*f,e[4]=-_,e[8]=h*f,e[1]=p*_+v,e[5]=a*f,e[9]=g*_-x,e[2]=x*_-g,e[6]=c*f,e[10]=v*_+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,fd)}lookAt(t,e,n){let r=this.elements;return we.subVectors(t,e),we.lengthSq()===0&&(we.z=1),we.normalize(),dn.crossVectors(n,we),dn.lengthSq()===0&&(Math.abs(n.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),dn.crossVectors(n,we)),dn.normalize(),ki.crossVectors(we,dn),r[0]=dn.x,r[4]=ki.x,r[8]=we.x,r[1]=dn.y,r[5]=ki.y,r[9]=we.y,r[2]=dn.z,r[6]=ki.z,r[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],c=n[4],d=n[8],h=n[12],f=n[1],_=n[5],p=n[9],g=n[13],x=n[2],v=n[6],M=n[10],T=n[14],b=n[3],S=n[7],C=n[11],P=n[15],U=r[0],F=r[4],L=r[8],V=r[12],j=r[1],G=r[5],q=r[9],K=r[13],B=r[2],st=r[6],dt=r[10],at=r[14],pt=r[3],lt=r[7],_t=r[11],gt=r[15];return s[0]=a*U+c*j+d*B+h*pt,s[4]=a*F+c*G+d*st+h*lt,s[8]=a*L+c*q+d*dt+h*_t,s[12]=a*V+c*K+d*at+h*gt,s[1]=f*U+_*j+p*B+g*pt,s[5]=f*F+_*G+p*st+g*lt,s[9]=f*L+_*q+p*dt+g*_t,s[13]=f*V+_*K+p*at+g*gt,s[2]=x*U+v*j+M*B+T*pt,s[6]=x*F+v*G+M*st+T*lt,s[10]=x*L+v*q+M*dt+T*_t,s[14]=x*V+v*K+M*at+T*gt,s[3]=b*U+S*j+C*B+P*pt,s[7]=b*F+S*G+C*st+P*lt,s[11]=b*L+S*q+C*dt+P*_t,s[15]=b*V+S*K+C*at+P*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],c=t[5],d=t[9],h=t[13],f=t[2],_=t[6],p=t[10],g=t[14],x=t[3],v=t[7],M=t[11],T=t[15];return x*(+s*d*_-r*h*_-s*c*p+n*h*p+r*c*g-n*d*g)+v*(+e*d*g-e*h*p+s*a*p-r*a*g+r*h*f-s*d*f)+M*(+e*h*_-e*c*g-s*a*_+n*a*g+s*c*f-n*h*f)+T*(-r*c*f-e*d*_+e*c*p+r*a*_-n*a*p+n*d*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],h=t[7],f=t[8],_=t[9],p=t[10],g=t[11],x=t[12],v=t[13],M=t[14],T=t[15],b=_*M*h-v*p*h+v*d*g-c*M*g-_*d*T+c*p*T,S=x*p*h-f*M*h-x*d*g+a*M*g+f*d*T-a*p*T,C=f*v*h-x*_*h+x*c*g-a*v*g-f*c*T+a*_*T,P=x*_*d-f*v*d-x*c*p+a*v*p+f*c*M-a*_*M,U=e*b+n*S+r*C+s*P;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/U;return t[0]=b*F,t[1]=(v*p*s-_*M*s-v*r*g+n*M*g+_*r*T-n*p*T)*F,t[2]=(c*M*s-v*d*s+v*r*h-n*M*h-c*r*T+n*d*T)*F,t[3]=(_*d*s-c*p*s-_*r*h+n*p*h+c*r*g-n*d*g)*F,t[4]=S*F,t[5]=(f*M*s-x*p*s+x*r*g-e*M*g-f*r*T+e*p*T)*F,t[6]=(x*d*s-a*M*s-x*r*h+e*M*h+a*r*T-e*d*T)*F,t[7]=(a*p*s-f*d*s+f*r*h-e*p*h-a*r*g+e*d*g)*F,t[8]=C*F,t[9]=(x*_*s-f*v*s-x*n*g+e*v*g+f*n*T-e*_*T)*F,t[10]=(a*v*s-x*c*s+x*n*h-e*v*h-a*n*T+e*c*T)*F,t[11]=(f*c*s-a*_*s-f*n*h+e*_*h+a*n*g-e*c*g)*F,t[12]=P*F,t[13]=(f*v*r-x*_*r+x*n*p-e*v*p-f*n*M+e*_*M)*F,t[14]=(x*c*r-a*v*r-x*n*d+e*v*d+a*n*M-e*c*M)*F,t[15]=(a*_*r-f*c*r+f*n*d-e*_*d-a*n*p+e*c*p)*F,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,c=t.y,d=t.z,h=s*a,f=s*c;return this.set(h*a+n,h*c-r*d,h*d+r*c,0,h*c+r*d,f*c+n,f*d-r*a,0,h*d-r*c,f*d+r*a,s*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,c=e._z,d=e._w,h=s+s,f=a+a,_=c+c,p=s*h,g=s*f,x=s*_,v=a*f,M=a*_,T=c*_,b=d*h,S=d*f,C=d*_,P=n.x,U=n.y,F=n.z;return r[0]=(1-(v+T))*P,r[1]=(g+C)*P,r[2]=(x-S)*P,r[3]=0,r[4]=(g-C)*U,r[5]=(1-(p+T))*U,r[6]=(M+b)*U,r[7]=0,r[8]=(x+S)*F,r[9]=(M-b)*F,r[10]=(1-(p+v))*F,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Pn.set(r[0],r[1],r[2]).length(),a=Pn.set(r[4],r[5],r[6]).length(),c=Pn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ge.copy(this);let h=1/s,f=1/a,_=1/c;return Ge.elements[0]*=h,Ge.elements[1]*=h,Ge.elements[2]*=h,Ge.elements[4]*=f,Ge.elements[5]*=f,Ge.elements[6]*=f,Ge.elements[8]*=_,Ge.elements[9]*=_,Ge.elements[10]*=_,e.setFromRotationMatrix(Ge),n.x=s,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,a,c=Oi){let d=this.elements,h=2*s/(e-t),f=2*s/(n-r),_=(e+t)/(e-t),p=(n+r)/(n-r),g,x;if(c===Oi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(c===Do)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=h,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=f,d[9]=p,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=x,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,s,a,c=Oi){let d=this.elements,h=1/(e-t),f=1/(n-r),_=1/(a-s),p=(e+t)*h,g=(n+r)*f,x,v;if(c===Oi)x=(a+s)*_,v=-2*_;else if(c===Do)x=s*_,v=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-p,d[1]=0,d[5]=2*f,d[9]=0,d[13]=-g,d[2]=0,d[6]=0,d[10]=v,d[14]=-x,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pn=new Y,Ge=new en,ud=new Y(0,0,0),fd=new Y(1,1,1),dn=new Y,ki=new Y,we=new Y,Wo=new en,zo=new un,Ji=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],c=r[8],d=r[1],h=r[5],f=r[9],_=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Ae(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-_,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zo.setFromEuler(this),this.setFromQuaternion(zo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,Yo=new Y,Rn=new un,Je=new en,Wi=new Y,ri=new Y,_d=new Y,md=new un,Vo=new Y(1,0,0),Ho=new Y(0,1,0),Xo=new Y(0,0,1),$o={type:"added"},gd={type:"removed"},Ln={type:"childadded",child:null},Xr={type:"childremoved",child:null},Gn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Ji,n=new un,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new en},normalMatrix:{value:new St}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(Vo,t)}rotateY(t){return this.rotateOnAxis(Ho,t)}rotateZ(t){return this.rotateOnAxis(Xo,t)}translateOnAxis(t,e){return Yo.copy(t).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vo,t)}translateY(t){return this.translateOnAxis(Ho,t)}translateZ(t){return this.translateOnAxis(Xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wi.copy(t):Wi.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(ri,Wi,this.up):Je.lookAt(Wi,ri,this.up),this.quaternion.setFromRotationMatrix(Je),r&&(Je.extractRotation(r.matrixWorld),Rn.setFromRotationMatrix(Je),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($o),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($o),Ln.child=t,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let h=0,f=d.length;h<f;h++){let _=d[h];s(t.shapes,_)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,h=this.material.length;d<h;d++)c.push(s(t.materials,this.material[d]));r.material=c}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];r.animations.push(s(t.animations,d))}}if(e){let c=a(t.geometries),d=a(t.materials),h=a(t.textures),f=a(t.images),_=a(t.shapes),p=a(t.skeletons),g=a(t.animations),x=a(t.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(c){let d=[];for(let h in c){let f=c[h];delete f.metadata,d.push(f)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Gn.DEFAULT_UP=new Y(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=new Y,Qe=new Y,$r=new Y,je=new Y,Dn=new Y,Nn=new Y,qo=new Y,qr=new Y,Kr=new Y,Zr=new Y,Jr=new li,Qr=new li,jr=new li,cs=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ke.subVectors(t,e),r.cross(ke);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){ke.subVectors(r,e),Qe.subVectors(n,e),$r.subVectors(t,e);let a=ke.dot(ke),c=ke.dot(Qe),d=ke.dot($r),h=Qe.dot(Qe),f=Qe.dot($r),_=a*h-c*c;if(_===0)return s.set(0,0,0),null;let p=1/_,g=(h*d-c*f)*p,x=(a*f-c*d)*p;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getInterpolation(t,e,n,r,s,a,c,d){return this.getBarycoord(t,e,n,r,je)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,je.x),d.addScaledVector(a,je.y),d.addScaledVector(c,je.z),d)}static getInterpolatedAttribute(t,e,n,r,s,a){return Jr.setScalar(0),Qr.setScalar(0),jr.setScalar(0),Jr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),jr.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Jr,s.x),a.addScaledVector(Qr,s.y),a.addScaledVector(jr,s.z),a}static isFrontFacing(t,e,n,r){return ke.subVectors(n,e),Qe.subVectors(t,e),ke.cross(Qe).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),Qe.subVectors(this.a,this.b),ke.cross(Qe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,c;Dn.subVectors(r,n),Nn.subVectors(s,n),qr.subVectors(t,n);let d=Dn.dot(qr),h=Nn.dot(qr);if(d<=0&&h<=0)return e.copy(n);Kr.subVectors(t,r);let f=Dn.dot(Kr),_=Nn.dot(Kr);if(f>=0&&_<=f)return e.copy(r);let p=d*_-f*h;if(p<=0&&d>=0&&f<=0)return a=d/(d-f),e.copy(n).addScaledVector(Dn,a);Zr.subVectors(t,s);let g=Dn.dot(Zr),x=Nn.dot(Zr);if(x>=0&&g<=x)return e.copy(s);let v=g*h-d*x;if(v<=0&&h>=0&&x<=0)return c=h/(h-x),e.copy(n).addScaledVector(Nn,c);let M=f*x-g*_;if(M<=0&&_-f>=0&&g-x>=0)return qo.subVectors(s,r),c=(_-f)/(_-f+(g-x)),e.copy(r).addScaledVector(qo,c);let T=1/(M+v+p);return a=v*T,c=p*T,e.copy(n).addScaledVector(Dn,a).addScaledVector(Nn,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ia={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function ts(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Ne.workingColorSpace){if(t=ad(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ts(a,s,t+1/3),this.g=ts(a,s,t),this.b=ts(a,s,t-1/3)}return Ne.toWorkingColorSpace(this,r),this}setStyle(t,e=We){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=ia[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tn(t.r),this.g=tn(t.g),this.b=tn(t.b),this}copyLinearToSRGB(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Ne.fromWorkingColorSpace(pe.copy(this),t),Math.round(Ae(pe.r*255,0,255))*65536+Math.round(Ae(pe.g*255,0,255))*256+Math.round(Ae(pe.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.fromWorkingColorSpace(pe.copy(this),e);let n=pe.r,r=pe.g,s=pe.b,a=Math.max(n,r,s),c=Math.min(n,r,s),d,h,f=(c+a)/2;if(c===a)d=0,h=0;else{let _=a-c;switch(h=f<=.5?_/(a+c):_/(2-a-c),a){case n:d=(r-s)/_+(r<s?6:0);break;case r:d=(s-n)/_+2;break;case s:d=(n-r)/_+4;break}d/=6}return t.h=d,t.s=h,t.l=f,t}getRGB(t,e=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=We){Ne.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,n=pe.g,r=pe.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(zi);let n=kr(hn.h,zi.h,e),r=kr(hn.s,zi.s,e),s=kr(hn.l,zi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new ce;ce.NAMES=ia;var Kt=new Y,Yi=new de,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this.updateRanges=[],this.gpuType=rd,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yi.fromBufferAttribute(this,e),Yi.applyMatrix3(t),this.setXY(e,Yi.x,Yi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),r=Ee(r,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}};var ds=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hs=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},yd=0,De=new en,es=new Gn,Un=new Y,Ce=new vn,si=new vn,ee=new Y,nn=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?hs:ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new St().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return De.makeRotationFromQuaternion(t),this.applyMatrix4(De),this}rotateX(t){return De.makeRotationX(t),this.applyMatrix4(De),this}rotateY(t){return De.makeRotationY(t),this.applyMatrix4(De),this}rotateZ(t){return De.makeRotationZ(t),this.applyMatrix4(De),this}translate(t,e,n){return De.makeTranslation(t,e,n),this.applyMatrix4(De),this}scale(t,e,n){return De.makeScale(t,e,n),this.applyMatrix4(De),this}lookAt(t){return es.lookAt(t),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Un).negate(),this.translate(Un.x,Un.y,Un.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{for(let n=0,r=e.count;n<r;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ce.setFromBufferAttribute(s),this.morphTargetsRelative?(ee.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(ee),ee.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(ee)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let c=e[s];si.setFromBufferAttribute(c),this.morphTargetsRelative?(ee.addVectors(Ce.min,si.min),Ce.expandByPoint(ee),ee.addVectors(Ce.max,si.max),Ce.expandByPoint(ee)):(Ce.expandByPoint(si.min),Ce.expandByPoint(si.max))}Ce.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)ee.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ee));if(e)for(let s=0,a=e.length;s<a;s++){let c=e[s],d=this.morphTargetsRelative;for(let h=0,f=c.count;h<f;h++)ee.fromBufferAttribute(c,h),d&&(Un.fromBufferAttribute(t,h),ee.add(Un)),r=Math.max(r,n.distanceToSquared(ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),c=[],d=[];for(let L=0;L<n.count;L++)c[L]=new Y,d[L]=new Y;let h=new Y,f=new Y,_=new Y,p=new de,g=new de,x=new de,v=new Y,M=new Y;function T(L,V,j){h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,V),_.fromBufferAttribute(n,j),p.fromBufferAttribute(s,L),g.fromBufferAttribute(s,V),x.fromBufferAttribute(s,j),f.sub(h),_.sub(h),g.sub(p),x.sub(p);let G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(v.copy(f).multiplyScalar(x.y).addScaledVector(_,-g.y).multiplyScalar(G),M.copy(_).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(G),c[L].add(v),c[V].add(v),c[j].add(v),d[L].add(M),d[V].add(M),d[j].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,V=b.length;L<V;++L){let j=b[L],G=j.start,q=j.count;for(let K=G,B=G+q;K<B;K+=3)T(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let S=new Y,C=new Y,P=new Y,U=new Y;function F(L){P.fromBufferAttribute(r,L),U.copy(P);let V=c[L];S.copy(V),S.sub(P.multiplyScalar(P.dot(V))).normalize(),C.crossVectors(U,V);let G=C.dot(d[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,G)}for(let L=0,V=b.length;L<V;++L){let j=b[L],G=j.start,q=j.count;for(let K=G,B=G+q;K<B;K+=3)F(t.getX(K+0)),F(t.getX(K+1)),F(t.getX(K+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new Y,s=new Y,a=new Y,c=new Y,d=new Y,h=new Y,f=new Y,_=new Y;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),v=t.getX(p+1),M=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,M),f.subVectors(a,s),_.subVectors(r,s),f.cross(_),c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),c.add(f),d.add(f),h.add(f),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(v,d.x,d.y,d.z),n.setXYZ(M,h.x,h.y,h.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),f.subVectors(a,s),_.subVectors(r,s),f.cross(_),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ee.fromBufferAttribute(t,e),ee.normalize(),t.setXYZ(e,ee.x,ee.y,ee.z)}toNonIndexed(){function t(c,d){let h=c.array,f=c.itemSize,_=c.normalized,p=new h.constructor(d.length*f),g=0,x=0;for(let v=0,M=d.length;v<M;v++){c.isInterleavedBufferAttribute?g=d[v]*c.data.stride+c.offset:g=d[v]*f;for(let T=0;T<f;T++)p[x++]=h[g++]}return new ze(p,f,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let c in r){let d=r[c],h=t(d,n);e.setAttribute(c,h)}let s=this.morphAttributes;for(let c in s){let d=[],h=s[c];for(let f=0,_=h.length;f<_;f++){let p=h[f],g=t(p,n);d.push(g)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(t[h]=d[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let h=n[d];t.data.attributes[d]=h.toJSON(t.data)}let r={},s=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],f=[];for(let _=0,p=h.length;_<p;_++){let g=h[_];f.push(g.toJSON(t.data))}f.length>0&&(r[d]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(e))}let s=t.morphAttributes;for(let h in s){let f=[],_=s[h];for(let p=0,g=_.length;p<g;p++)f.push(_[p].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let _=a[h];this.addGroup(_.start,_.count,_.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qi=class i extends nn{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let c=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let d=[],h=[],f=[],_=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(d),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(_,2));function x(v,M,T,b,S,C,P,U,F,L,V){let j=C/F,G=P/L,q=C/2,K=P/2,B=U/2,st=F+1,dt=L+1,at=0,pt=0,lt=new Y;for(let _t=0;_t<dt;_t++){let gt=_t*G-K;for(let Nt=0;Nt<st;Nt++){let Gt=Nt*j-q;lt[v]=Gt*b,lt[M]=gt*S,lt[T]=B,h.push(lt.x,lt.y,lt.z),lt[v]=0,lt[M]=0,lt[T]=U>0?1:-1,f.push(lt.x,lt.y,lt.z),_.push(Nt/F),_.push(1-_t/L),at+=1}}for(let _t=0;_t<L;_t++)for(let gt=0;gt<F;gt++){let Nt=p+gt+st*_t,Gt=p+gt+st*(_t+1),Rt=p+(gt+1)+st*(_t+1),it=p+(gt+1)+st*_t;d.push(Nt,Gt,it),d.push(Gt,Rt,it),pt+=6}c.addGroup(g,pt,V),g+=pt,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vd(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=vd(i[e]);for(let r in n)t[r]=n[r]}return t}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,Vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,th=`#ifdef USE_ENVMAP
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
#endif`,eh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nh=`#ifdef USE_ENVMAP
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
#endif`,ih=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ah=`#ifdef USE_GRADIENTMAP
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
}`,lh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ch=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hh=`uniform bool receiveShadow;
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
#endif`,uh=`#ifdef USE_ENVMAP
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
#endif`,fh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ph=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gh=`PhysicalMaterial material;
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
#endif`,yh=`struct PhysicalMaterial {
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
}`,vh=`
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
#endif`,xh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ah=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Th=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ch=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ih=`#if defined( USE_POINTS_UV )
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
#endif`,Ph=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uh=`#ifdef USE_MORPHTARGETS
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
#endif`,Oh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zh=`#ifdef USE_NORMALMAP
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
#endif`,Yh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$h=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ru=`float getShadowMask() {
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
}`,su=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ou=`#ifdef USE_SKINNING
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
#endif`,au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lu=`#ifdef USE_SKINNING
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
#endif`,cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,du=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fu=`#ifdef USE_TRANSMISSION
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
#endif`,pu=`#ifdef USE_TRANSMISSION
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xu=`uniform sampler2D t2D;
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
}`,Eu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Au=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Su=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tu=`#include <common>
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
}`,bu=`#if DEPTH_PACKING == 3200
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
}`,wu=`#define DISTANCE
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
}`,Cu=`#define DISTANCE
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
}`,Iu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ru=`uniform float scale;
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
}`,Lu=`uniform vec3 diffuse;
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
}`,Du=`#include <common>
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Uu=`#define LAMBERT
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
}`,Ou=`#define LAMBERT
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
}`,Fu=`#define MATCAP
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
}`,Bu=`#define MATCAP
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
}`,Gu=`#define NORMAL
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
}`,ku=`#define NORMAL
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
}`,Wu=`#define PHONG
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
}`,zu=`#define PHONG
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
}`,Yu=`#define STANDARD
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
}`,Vu=`#define STANDARD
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
}`,Hu=`#define TOON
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
}`,Xu=`#define TOON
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
}`,$u=`uniform float size;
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
}`,qu=`uniform vec3 diffuse;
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
}`,Ku=`#include <common>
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
}`,Zu=`uniform vec3 color;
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
}`,Ju=`uniform float rotation;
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
}`,Qu=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:xd,alphahash_pars_fragment:Ed,alphamap_fragment:Md,alphamap_pars_fragment:Ad,alphatest_fragment:Sd,alphatest_pars_fragment:Td,aomap_fragment:bd,aomap_pars_fragment:wd,batching_pars_vertex:Cd,batching_vertex:Id,begin_vertex:Pd,beginnormal_vertex:Rd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:Bd,color_fragment:Gd,color_pars_fragment:kd,color_pars_vertex:Wd,color_vertex:zd,common:Yd,cube_uv_reflection_fragment:Vd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Xd,displacementmap_vertex:$d,emissivemap_fragment:qd,emissivemap_pars_fragment:Kd,colorspace_fragment:Zd,colorspace_pars_fragment:Jd,envmap_fragment:Qd,envmap_common_pars_fragment:jd,envmap_pars_fragment:th,envmap_pars_vertex:eh,envmap_physical_pars_fragment:uh,envmap_vertex:nh,fog_vertex:ih,fog_pars_vertex:rh,fog_fragment:sh,fog_pars_fragment:oh,gradientmap_pars_fragment:ah,lightmap_pars_fragment:lh,lights_lambert_fragment:ch,lights_lambert_pars_fragment:dh,lights_pars_begin:hh,lights_toon_fragment:fh,lights_toon_pars_fragment:ph,lights_phong_fragment:_h,lights_phong_pars_fragment:mh,lights_physical_fragment:gh,lights_physical_pars_fragment:yh,lights_fragment_begin:vh,lights_fragment_maps:xh,lights_fragment_end:Eh,logdepthbuf_fragment:Mh,logdepthbuf_pars_fragment:Ah,logdepthbuf_pars_vertex:Sh,logdepthbuf_vertex:Th,map_fragment:bh,map_pars_fragment:wh,map_particle_fragment:Ch,map_particle_pars_fragment:Ih,metalnessmap_fragment:Ph,metalnessmap_pars_fragment:Rh,morphinstance_vertex:Lh,morphcolor_vertex:Dh,morphnormal_vertex:Nh,morphtarget_pars_vertex:Uh,morphtarget_vertex:Oh,normal_fragment_begin:Fh,normal_fragment_maps:Bh,normal_pars_fragment:Gh,normal_pars_vertex:kh,normal_vertex:Wh,normalmap_pars_fragment:zh,clearcoat_normal_fragment_begin:Yh,clearcoat_normal_fragment_maps:Vh,clearcoat_pars_fragment:Hh,iridescence_pars_fragment:Xh,opaque_fragment:$h,packing:qh,premultiplied_alpha_fragment:Kh,project_vertex:Zh,dithering_fragment:Jh,dithering_pars_fragment:Qh,roughnessmap_fragment:jh,roughnessmap_pars_fragment:tu,shadowmap_pars_fragment:eu,shadowmap_pars_vertex:nu,shadowmap_vertex:iu,shadowmask_pars_fragment:ru,skinbase_vertex:su,skinning_pars_vertex:ou,skinning_vertex:au,skinnormal_vertex:lu,specularmap_fragment:cu,specularmap_pars_fragment:du,tonemapping_fragment:hu,tonemapping_pars_fragment:uu,transmission_fragment:fu,transmission_pars_fragment:pu,uv_pars_fragment:_u,uv_pars_vertex:mu,uv_vertex:gu,worldpos_vertex:yu,background_vert:vu,background_frag:xu,backgroundCube_vert:Eu,backgroundCube_frag:Mu,cube_vert:Au,cube_frag:Su,depth_vert:Tu,depth_frag:bu,distanceRGBA_vert:wu,distanceRGBA_frag:Cu,equirect_vert:Iu,equirect_frag:Pu,linedashed_vert:Ru,linedashed_frag:Lu,meshbasic_vert:Du,meshbasic_frag:Nu,meshlambert_vert:Uu,meshlambert_frag:Ou,meshmatcap_vert:Fu,meshmatcap_frag:Bu,meshnormal_vert:Gu,meshnormal_frag:ku,meshphong_vert:Wu,meshphong_frag:zu,meshphysical_vert:Yu,meshphysical_frag:Vu,meshtoon_vert:Hu,meshtoon_frag:Xu,points_vert:$u,points_frag:qu,shadow_vert:Ku,shadow_frag:Zu,sprite_vert:Ju,sprite_frag:Qu},et={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ko={basic:{uniforms:Me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ce(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Me([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Me([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new ce(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Me([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Me([et.points,et.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Me([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Me([et.common,et.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Me([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Me([et.sprite,et.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Me([et.common,et.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Me([et.lights,et.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ko.physical={uniforms:Me([Ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var yn=(1+Math.sqrt(5))/2,On=1/yn,sp=[new Y(-yn,On,0),new Y(yn,On,0),new Y(-On,0,yn),new Y(On,0,yn),new Y(0,yn,-On),new Y(0,yn,On),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];var op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);var cp={[vo]:xo,[Eo]:To,[Ao]:bo,[Mo]:So,[xo]:vo,[To]:Eo,[bo]:Ao,[So]:Mo};var Vi=new Y,Hi=new Y,ns=new Y,Xi=new cs,ji=class extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(od*e),a=t.getIndex(),c=t.getAttribute("position"),d=a?a.count:c.count,h=[0,0,0],f=["a","b","c"],_=new Array(3),p={},g=[];for(let x=0;x<d;x+=3){a?(h[0]=a.getX(x),h[1]=a.getX(x+1),h[2]=a.getX(x+2)):(h[0]=x,h[1]=x+1,h[2]=x+2);let{a:v,b:M,c:T}=Xi;if(v.fromBufferAttribute(c,h[0]),M.fromBufferAttribute(c,h[1]),T.fromBufferAttribute(c,h[2]),Xi.getNormal(ns),_[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,_[1]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,_[2]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let b=0;b<3;b++){let S=(b+1)%3,C=_[b],P=_[S],U=Xi[f[b]],F=Xi[f[S]],L=`${C}_${P}`,V=`${P}_${C}`;V in p&&p[V]?(ns.dot(p[V].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(F.x,F.y,F.z)),p[V]=null):L in p||(p[L]={index0:h[b],index1:h[S],normal:ns.clone()})}}for(let x in p)if(p[x]){let{index0:v,index1:M}=p[x];Vi.fromBufferAttribute(c,v),Hi.fromBufferAttribute(c,M),g.push(Vi.x,Vi.y,Vi.z),g.push(Hi.x,Hi.y,Hi.z)}this.setAttribute("position",new _e(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var ju={triangulate:function(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=ra(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let c,d,h,f,_,p,g;if(n&&(s=sf(i,t,s,e)),i.length>80*e){c=h=i[0],d=f=i[1];for(let x=e;x<r;x+=e)_=i[x],p=i[x+1],_<c&&(c=_),p<d&&(d=p),_>h&&(h=_),p>f&&(f=p);g=Math.max(h-c,f-d),g=g!==0?32767/g:0}return ci(s,a,e,c,d,g,0),a}};function ra(i,t,e,n,r){let s,a;if(r===mf(i,t,e,n)>0)for(s=t;s<e;s+=n)a=Zo(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=Zo(s,i[s],i[s+1],a);return a&&ir(a,a.next)&&(hi(a),a=a.next),a}function xn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||kt(e.prev,e,e.next)===0)){if(hi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ci(i,t,e,n,r,s,a){if(!i)return;!a&&s&&df(i,n,r,s);let c=i,d,h;for(;i.prev!==i.next;){if(d=i.prev,h=i.next,s?ef(i,n,r,s):tf(i)){t.push(d.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),hi(i),i=h.next,c=h.next;continue}if(i=h,i===c){a?a===1?(i=nf(xn(i),t,e),ci(i,t,e,n,r,s,2)):a===2&&rf(i,t,e,n,r,s):ci(xn(i),t,e,n,r,s,1);break}}}function tf(i){let t=i.prev,e=i,n=i.next;if(kt(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,c=t.y,d=e.y,h=n.y,f=r<s?r<a?r:a:s<a?s:a,_=c<d?c<h?c:h:d<h?d:h,p=r>s?r>a?r:a:s>a?s:a,g=c>d?c>h?c:h:d>h?d:h,x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=p&&x.y>=_&&x.y<=g&&Fn(r,c,s,d,a,h,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ef(i,t,e,n){let r=i.prev,s=i,a=i.next;if(kt(r,s,a)>=0)return!1;let c=r.x,d=s.x,h=a.x,f=r.y,_=s.y,p=a.y,g=c<d?c<h?c:h:d<h?d:h,x=f<_?f<p?f:p:_<p?_:p,v=c>d?c>h?c:h:d>h?d:h,M=f>_?f>p?f:p:_>p?_:p,T=us(g,x,t,e,n),b=us(v,M,t,e,n),S=i.prevZ,C=i.nextZ;for(;S&&S.z>=T&&C&&C.z<=b;){if(S.x>=g&&S.x<=v&&S.y>=x&&S.y<=M&&S!==r&&S!==a&&Fn(c,f,d,_,h,p,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,C.x>=g&&C.x<=v&&C.y>=x&&C.y<=M&&C!==r&&C!==a&&Fn(c,f,d,_,h,p,C.x,C.y)&&kt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;S&&S.z>=T;){if(S.x>=g&&S.x<=v&&S.y>=x&&S.y<=M&&S!==r&&S!==a&&Fn(c,f,d,_,h,p,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;C&&C.z<=b;){if(C.x>=g&&C.x<=v&&C.y>=x&&C.y<=M&&C!==r&&C!==a&&Fn(c,f,d,_,h,p,C.x,C.y)&&kt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function nf(i,t,e){let n=i;do{let r=n.prev,s=n.next.next;!ir(r,s)&&sa(r,n,n.next,s)&&di(r,s)&&di(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),hi(n),hi(n.next),n=i=s),n=n.next}while(n!==i);return xn(n)}function rf(i,t,e,n,r,s){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&ff(a,c)){let d=oa(a,c);a=xn(a,a.next),d=xn(d,d.next),ci(a,t,e,n,r,s,0),ci(d,t,e,n,r,s,0);return}c=c.next}a=a.next}while(a!==i)}function sf(i,t,e,n){let r=[],s,a,c,d,h;for(s=0,a=t.length;s<a;s++)c=t[s]*n,d=s<a-1?t[s+1]*n:i.length,h=ra(i,c,d,n,!1),h===h.next&&(h.steiner=!0),r.push(uf(h));for(r.sort(of),s=0;s<r.length;s++)e=af(r[s],e);return e}function of(i,t){return i.x-t.x}function af(i,t){let e=lf(i,t);if(!e)return t;let n=oa(e,i);return xn(n,n.next),xn(e,e.next)}function lf(i,t){let e=t,n=-1/0,r,s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=s&&p>n&&(n=p,r=e.x<e.next.x?e:e.next,p===s))return r}e=e.next}while(e!==t);if(!r)return null;let c=r,d=r.x,h=r.y,f=1/0,_;e=r;do s>=e.x&&e.x>=d&&s!==e.x&&Fn(a<h?s:n,a,d,h,a<h?n:s,a,e.x,e.y)&&(_=Math.abs(a-e.y)/(s-e.x),di(e,i)&&(_<f||_===f&&(e.x>r.x||e.x===r.x&&cf(r,e)))&&(r=e,f=_)),e=e.next;while(e!==c);return r}function cf(i,t){return kt(i.prev,i,t.prev)<0&&kt(t.next,i,i.next)<0}function df(i,t,e,n){let r=i;do r.z===0&&(r.z=us(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,hf(r)}function hf(i){let t,e,n,r,s,a,c,d,h=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,c=0,t=0;t<h&&(c++,n=n.nextZ,!!n);t++);for(d=h;c>0||d>0&&n;)c!==0&&(d===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,c--):(r=n,n=n.nextZ,d--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,h*=2}while(a>1);return i}function us(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function uf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fn(i,t,e,n,r,s,a,c){return(r-a)*(t-c)>=(i-a)*(s-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(s-c)>=(r-a)*(n-c)}function ff(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pf(i,t)&&(di(i,t)&&di(t,i)&&_f(i,t)&&(kt(i.prev,i,t.prev)||kt(i,t.prev,t))||ir(i,t)&&kt(i.prev,i,i.next)>0&&kt(t.prev,t,t.next)>0)}function kt(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ir(i,t){return i.x===t.x&&i.y===t.y}function sa(i,t,e,n){let r=qi(kt(i,t,e)),s=qi(kt(i,t,n)),a=qi(kt(e,n,i)),c=qi(kt(e,n,t));return!!(r!==s&&a!==c||r===0&&$i(i,e,t)||s===0&&$i(i,n,t)||a===0&&$i(e,i,n)||c===0&&$i(e,t,n))}function $i(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qi(i){return i>0?1:i<0?-1:0}function pf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sa(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function di(i,t){return kt(i.prev,i,i.next)<0?kt(i,t,i.next)>=0&&kt(i,i.prev,t)>=0:kt(i,t,i.prev)<0||kt(i,i.next,t)<0}function _f(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function oa(i,t){let e=new fs(i.i,i.x,i.y),n=new fs(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Zo(i,t,e,n){let r=new fs(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function hi(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fs(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mf(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var tr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Jo(t),Qo(n,t);let a=t.length;e.forEach(Jo);for(let d=0;d<e.length;d++)r.push(a),a+=e[d].length,Qo(n,e[d]);let c=ju.triangulate(n,r);for(let d=0;d<c.length;d+=3)s.push(c.slice(d,d+3));return s}};function Jo(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qo(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ki(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var kn=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<r)){for(let c=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=e[++n],t<r)break e}a=e.length;break n}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let d=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(r=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){let c=n+a>>>1;t<e[c]?a=c:n=c+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ps=class extends kn{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Io,endingEnd:Io}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,c=r[s],d=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case Po:s=t,c=2*e-n;break;case Ro:s=r.length-2,c=e+r[s]-r[s+1];break;default:s=t,c=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Po:a=t,d=2*n-e;break;case Ro:a=1,d=n+r[1]-r[0];break;default:a=t-1,d=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-c),this._weightNext=h/(d-n),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=t*c,h=d-c,f=this._offsetPrev,_=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),v=x*x,M=v*x,T=-p*M+2*p*v-p*x,b=(1+p)*M+(-1.5-2*p)*v+(-.5+p)*x+1,S=(-1-g)*M+(1.5+g)*v+.5*x,C=g*M-g*v;for(let P=0;P!==c;++P)s[P]=T*a[f+P]+b*a[h+P]+S*a[d+P]+C*a[_+P];return s}},_s=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=t*c,h=d-c,f=(n-e)/(r-e),_=1-f;for(let p=0;p!==c;++p)s[p]=a[h+p]*_+a[d+p]*f;return s}},ms=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ye=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ki(e,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ki(t.times,Array),values:Ki(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ms(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _s(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ps(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case is:e=this.InterpolantFactoryMethodLinear;break;case Gr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return Gr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==s;c++){let d=n[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),t=!1;break}if(a!==null&&a>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,a),t=!1;break}a=d}if(r!==void 0&&gf(r))for(let c=0,d=r.length;c!==d;++c){let h=r[c];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gr,s=t.length-1,a=1;for(let c=1;c<s;++c){let d=!1,h=t[c],f=t[c+1];if(h!==f&&(c!==1||h!==t[0]))if(r)d=!0;else{let _=c*n,p=_-n,g=_+n;for(let x=0;x!==n;++x){let v=e[_+x];if(v!==e[p+x]||v!==e[g+x]){d=!0;break}}}if(d){if(c!==a){t[a]=t[c];let _=c*n,p=a*n;for(let g=0;g!==n;++g)e[p+g]=e[_+g]}++a}}if(s>0){t[a]=t[s];for(let c=s*n,d=a*n,h=0;h!==n;++h)e[d+h]=e[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=is;var En=class extends Ye{constructor(t,e,n){super(t,e,n)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=Zi;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ye{};gs.prototype.ValueTypeName="color";var ys=class extends Ye{};ys.prototype.ValueTypeName="number";var vs=class extends kn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=(n-e)/(r-e),h=t*c;for(let f=h+c;h!==f;h+=4)un.slerpFlat(s,0,a,h-c,a,h,d);return s}},er=class extends Ye{InterpolantFactoryMethodLinear(t){return new vs(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var Mn=class extends Ye{constructor(t,e,n){super(t,e,n)}};Mn.prototype.ValueTypeName="string";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Zi;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Ye{};xs.prototype.ValueTypeName="vector";var Es=class{constructor(t,e,n){let r=this,s=!1,a=0,c=0,d,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){c++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,c),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,c),a===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return d?d(f):f},this.setURLModifier=function(f){return d=f,this},this.addHandler=function(f,_){return h.push(f,_),this},this.removeHandler=function(f){let _=h.indexOf(f);return _!==-1&&h.splice(_,2),this},this.getHandler=function(f){for(let _=0,p=h.length;_<p;_+=2){let g=h[_],x=h[_+1];if(g.global&&(g.lastIndex=0),g.test(f))return x}return null}}},yf=new Es,Ms=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss="\\[\\]\\.:\\/",vf=new RegExp("["+Ss+"]","g"),Ts="[^"+Ss+"]",xf="[^"+Ss.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",Ts),Mf=/(WCOD+)?/.source.replace("WCOD",xf),Af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ts),Sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ts),Tf=new RegExp("^"+Ef+Mf+Af+Sf+"$"),bf=["material","materials","bones","map"],As=class{constructor(t,e,n){let r=n||Bt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Bt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(t){let e=Tf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);bf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let c=s[a];if(c.name===e||c.uuid===e)return c;let d=n(c.children);if(d)return d}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=As;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Wn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},c=i[0].morphTargetsRelative,d=new nn,h=0;for(let f=0;f<i.length;++f){let _=i[f],p=0;if(e!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in _.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(_.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in _.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(_.morphAttributes[g])}if(t){let g;if(e)g=_.index.count;else if(_.attributes.position!==void 0)g=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;d.addGroup(h,g,f),h+=g}}if(e){let f=0,_=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)_.push(g.getX(x)+f);f+=i[p].attributes.position.count}d.setIndex(_)}for(let f in s){let _=aa(s[f]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;d.setAttribute(f,_)}for(let f in a){let _=a[f][0].length;if(_===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[f]=[];for(let p=0;p<_;++p){let g=[];for(let v=0;v<a[f].length;++v)g.push(a[f][v][p]);let x=aa(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;d.morphAttributes[f].push(x)}}return d}function aa(i){let t,e,n,r=-1,s=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*e}let a=new t(s),c=new ze(a,e,n),d=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let _=d/e;for(let p=0,g=f.count;p<g;p++)for(let x=0;x<e;x++){let v=f.getComponent(p,x);c.setComponent(p+_,x,v)}}else a.set(f.array,d);d+=f.count*e}return r!==void 0&&(c.gpuType=r),c}function sr(i,t,e,n,r,s){let a=i+1,c=new Map,d=new Map,h=(v,M)=>{c.has(v)?d.set(v,M):c.set(v,M)},f=(v,M)=>v>=0&&M>=0&&v<i&&M<t&&e(M*i+v);for(let v=0;v<t;v++)for(let M=0;M<i;M++)e(v*i+M)&&(f(M,v-1)||h(v*a+M,v*a+M+1),f(M+1,v)||h(v*a+M+1,(v+1)*a+M+1),f(M,v+1)||h((v+1)*a+M+1,(v+1)*a+M),f(M-1,v)||h((v+1)*a+M,v*a+M));let _=[],p=(v,M)=>{let T=c.get(v),b=d.get(v),S;if(b===void 0)S=T,c.delete(v);else{let C=v%a,P=(v-C)/a,U=M%a,F=(M-U)/a,L=C-U,V=P-F;(G=>{let q=G%a,K=(G-q)/a;return L*(K-P)-V*(q-C)})(T)>0?(S=T,c.set(v,b),d.delete(v)):(S=b,d.delete(v))}return S};for(let v of[...c.keys()])for(;c.has(v);){let M=[v],T=v,b=p(v,v-1),S=0;for(;b!==v&&b!==void 0&&S++<5e6;){M.push(b);let C=p(b,T);T=b,b=C}M.length>=4&&_.push(M)}let g=[];for(let v of _){let M=[];for(let b of v){let S=b%a,C=(b-S)/a;M.push([S,C])}if(M=Pf(M),M=Rf(M,.7),M.length<3)continue;let T=Cf(M);Math.abs(T)<1.5||g.push({pts:M.map(([b,S])=>[r+b*n,s+S*n]),a:T*n*n})}let x=g.filter(v=>v.a>0).map(v=>({...v,holes:[],bb:la(v.pts)}));x.sort((v,M)=>v.a-M.a);for(let v of g){if(v.a>0)continue;let[M,T]=v.pts[0],b=la(v.pts);for(let S of x)if(!(b[0]<S.bb[0]-1e-6||b[1]<S.bb[1]-1e-6||b[2]>S.bb[2]+1e-6||b[3]>S.bb[3]+1e-6)&&!(S.a<-v.a)&&If(S.pts,(v.pts[0][0]+v.pts[1][0])/2,(v.pts[0][1]+v.pts[1][1])/2)){S.holes.push(v.pts);break}}return x}function la(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(let[s,a]of i)s<t&&(t=s),a<e&&(e=a),s>n&&(n=s),a>r&&(r=a);return[t,e,n,r]}function Cf(i){let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2}function If(i,t,e){let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){let[a,c]=i[r],[d,h]=i[s];c>e!=h>e&&t<(d-a)*(e-c)/(h-c)+a&&(n=!n)}return n}function Pf(i){let t=[];for(let e=0;e<i.length;e++){let n=i[(e-1+i.length)%i.length],r=i[e],s=i[(e+1)%i.length];(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0])!==0&&t.push(r)}return t}function rr(i,t,e,n,r){let s=0,a=-1,[c,d]=i[e],[h,f]=i[n],_=h-c,p=f-d,g=Math.hypot(_,p)||1e-9;for(let x=e+1;x<n;x++){let v=Math.abs((i[x][0]-c)*p-(i[x][1]-d)*_)/g;v>s&&(s=v,a=x)}s>t&&(r[a]=1,rr(i,t,e,a,r),rr(i,t,a,n,r))}function Rf(i,t){if(i.length<5)return i;let e=0,n=-1;for(let c=1;c<i.length;c++){let d=(i[c][0]-i[0][0])**2+(i[c][1]-i[0][1])**2;d>n&&(n=d,e=c)}let r=i.concat([i[0]]),s=new Uint8Array(r.length);s[0]=1,s[e]=1,s[r.length-1]=1,rr(r,t,0,e,s),rr(r,t,e,r.length-1,s);let a=[];for(let c=0;c<r.length-1;c++)s[c]&&a.push(r[c]);return a}var Lf=/STRS.*R(A)?ISER/i,Df=/STRS.*CUTMARK/i,ca=/ABV/i;function da(i,t){let e=i.prims||[],n=[];for(let d of e){if(!Lf.test(d.L||""))continue;let h=d.pts,f=ca.test(d.L);for(let _=0;_+3<h.length;_+=2){let p=Math.hypot(h[_+2]-h[_],h[_+3]-h[_+1]);p>.6&&p<2.2&&n.push({ax:h[_],ay:h[_+1],bx:h[_+2],by:h[_+3],L:p,abv:f,mx:(h[_]+h[_+2])/2,my:(h[_+1]+h[_+3])/2})}}let r=[];for(let d of e)if(Df.test(d.L||"")&&!ca.test(d.L)){let h=d.pts;for(let f=0;f+1<h.length;f+=2)r.push([h[f],h[f+1]])}let s=new Int32Array(n.length).fill(-1),a=[];for(let d=0;d<n.length;d++){if(s[d]>=0)continue;let h=[d];s[d]=a.length;for(let f=0;f<h.length;f++){let _=n[h[f]];for(let p=0;p<n.length;p++)s[p]<0&&Math.hypot(_.mx-n[p].mx,_.my-n[p].my)<1.6&&(s[p]=a.length,h.push(p))}a.push(h.map(f=>n[f]))}let c=[];for(let d of a){let h=Nf(d,r,i,t);h&&c.push(h)}return c}function Nf(i,t,e,n){if(i.length<6)return null;let r=new Map;for(let W of i){let J=Math.round((Math.atan2(W.by-W.ay,W.bx-W.ax)*180/Math.PI%180+180)%180/3)%60;r.set(J,(r.get(J)||0)+W.L)}let s=[...r].sort((W,J)=>J[1]-W[1])[0][0]*3*Math.PI/180,a=Math.cos(s),c=Math.sin(s),d=i.filter(W=>Math.abs(((W.bx-W.ax)*a+(W.by-W.ay)*c)/W.L)>.97);if(d.length<6)return null;let h=0,f=0;for(let W of d){let J=W.bx-W.ax,N=W.by-W.ay;J*a+N*c<0&&(J=-J,N=-N),h+=J,f+=N}let _=Math.hypot(h,f);a=h/_,c=f/_,(a<-1e-6||Math.abs(a)<=1e-6&&c<0)&&(a=-a,c=-c);let p=c,g=-a,x=d[0].mx,v=d[0].my,M=d.map(W=>{let J=(W.ax-x)*a+(W.ay-v)*c,N=(W.bx-x)*a+(W.by-v)*c;return{u:(W.mx-x)*p+(W.my-v)*g,v0:Math.min(J,N),v1:Math.max(J,N),abv:W.abv}});M.sort((W,J)=>W.v0+W.v1-(J.v0+J.v1));let T=[];for(let W of M){let J=T.find(N=>Math.min(N.v1,W.v1)-Math.max(N.v0,W.v0)>.5*Math.min(N.v1-N.v0,W.v1-W.v0));J?(J.v0=Math.min(J.v0,W.v0),J.v1=Math.max(J.v1,W.v1),J.its.push(W)):T.push({v0:W.v0,v1:W.v1,its:[W]})}let b=T.map(W=>{let J=[...new Set(W.its.map(N=>Math.round(N.u*20)/20))].sort((N,Q)=>N-Q);return{...W,us:J,u0:J[0],u1:J[J.length-1],abv:W.its.filter(N=>N.abv).length}}).filter(W=>W.us.length>=5&&W.v1-W.v0>.75&&W.v1-W.v0<2.2&&W.u1-W.u0>1.2&&W.u1-W.u0<5.5);if(b.length<2)return null;b.sort((W,J)=>J.us.length-W.us.length);let[S,C]=b;if(S.v0>C.v0&&([S,C]=[C,S]),C.v0-S.v1>.8||C.v0-S.v1<-.1)return null;let P=Math.min(S.u0,C.u0),U=Math.max(S.u1,C.u1),F=S.v0,L=C.v1;if(Math.abs(S.u0-C.u0)>.6||Math.abs(S.u1-C.u1)>.6)return null;let V=U-P,j=L-F,G=[x+p*P+a*F,v+g*P+c*F],q={o:G,u:[p,g],v:[a,c],L:V,Wd:j,mid:(S.v1+C.v0)/2-F},{G:K,wall:B,rail:st}=e,dt=(W,J)=>{let N=Math.floor((W-K.ox)/K.r),Q=Math.floor((J-K.oy)/K.r);return N<0||Q<0||N>=K.W||Q>=K.H||B[Q*K.W+N]===1},at=(W,J)=>[G[0]+p*W+a*J,G[1]+g*W+c*J],pt=W=>{let J=3;for(let N of[.2,j*.3,j*.7,j-.2]){let Q=.05;for(;Q<3&&!dt(...at(W>0?V+Q:-Q,N));)Q+=.05;J=Math.min(J,Q)}return J},lt=pt(-1),_t=pt(1),gt=(W,J)=>(e.ops||[]).filter(N=>N.type==="door"&&N.n).filter(N=>{let Q=(N.cx-G[0])*p+(N.cy-G[1])*g,ot=(N.cx-G[0])*a+(N.cy-G[1])*c;return Q>W&&Q<J&&ot>-.6&&ot<j+.6}).length;q.d0=lt,q.d1=_t,q.doorEv=gt(V-.05,V+_t+.6)-gt(-lt-.6,.05);let Nt=([W,J])=>(W-G[0])*a+(J-G[1])*c,Gt=([W,J])=>(W-G[0])*p+(J-G[1])*g,Rt=0,it=0;for(let W of t){let J=Gt(W),N=Nt(W);J<-.2||J>V+.2||(N>-.1&&N<q.mid?Rt++:N>=q.mid&&N<j+.1&&it++)}return q.cutEv=it-Rt,q.aAtU0=q.doorEv<0,q.upLow=q.cutEv<0,Uf(q,n.floorH),q}function Uf(i,t){let e=Math.max(4,Math.round(t/.1733));i.H=t,i.n1=Math.ceil(e/2),i.n2=e-i.n1,i.r=t/e,i.hMid=i.n1*i.r,i.dB=Math.max(.8,Math.min(2.6,i.aAtU0?i.d1:i.d0))}function ha(i,t,e){let n=t-i.o[0],r=e-i.o[1],s=n*i.u[0]+r*i.u[1],a=n*i.v[0]+r*i.v[1];return a<0||a>i.Wd?-1:s>=0&&s<=i.L?1:s<0&&s>-i.d0?0:s>i.L&&s<i.L+i.d1?2:-1}function me(i,t,e,n,r,s={}){let a=[],c=[],d=[],h=(p,g,x)=>a.push(p-n,x,-(g-r)),f=(p,g)=>d.push(p,g);for(let p of i){let g=[p.pts,...p.holes];if(!s.noSides)for(let b of g)for(let S=0;S<b.length;S++){let[C,P]=b[S],[U,F]=b[(S+1)%b.length],L=U-C,V=F-P,j=Math.hypot(L,V);if(j<1e-9)continue;let G=V/j,q=L/j;h(C,P,t),h(U,F,t),h(U,F,e),h(C,P,t),h(U,F,e),h(C,P,e);let K=(C*L+P*V)/j,B=K+j;f(K,t),f(B,t),f(B,e),f(K,t),f(B,e),f(K,e);for(let st=0;st<6;st++)c.push(G,0,q)}let x=p.pts.map(([b,S])=>new de(b,S)),v=p.holes.map(b=>b.map(([S,C])=>new de(S,C))),M;try{M=tr.triangulateShape(x,v)}catch{continue}let T=x.concat(...v);for(let[b,S,C]of M){let P=T[b],U=T[S],F=T[C],L=(U.x-P.x)*(F.y-P.y)-(U.y-P.y)*(F.x-P.x)>0,[V,j,G]=L?[P,U,F]:[P,F,U];s.noTop||(h(V.x,V.y,e),h(j.x,j.y,e),h(G.x,G.y,e),c.push(0,1,0,0,1,0,0,1,0),f(V.x,V.y),f(j.x,j.y),f(G.x,G.y)),s.noBottom||(h(V.x,V.y,t),h(G.x,G.y,t),h(j.x,j.y,t),c.push(0,-1,0,0,-1,0,0,-1,0),f(V.x,V.y),f(G.x,G.y),f(j.x,j.y))}}let _=new nn;return _.setAttribute("position",new _e(a,3)),_.setAttribute("normal",new _e(c,3)),_.setAttribute("uv",new _e(d,2)),_}function Of(i){let t={a:{}};for(let e in i.attributes){let n=i.attributes[e];t.a[e]=[n.array instanceof Float32Array?n.array:new Float32Array(n.array),n.itemSize]}return i.index&&(t.i=i.index.array instanceof Uint32Array||i.index.array instanceof Uint16Array?i.index.array:new Uint32Array(i.index.array)),t}function ua(i,t=new Set){for(let e of i.items){for(let n in e.d.a)t.add(e.d.a[n][0].buffer);e.d.i&&t.add(e.d.i.buffer)}return t}var Ff={concrete:"m:concrete",diaphragm:"m:diaphragm",block:"wall",gypsum:"m:gypsum"};function Bf(i,t){let{cx:e,cy:n}=fa(i,t),r=t.floorH-t.slab,s=[];for(let a of i.rooms){if(!a.shapes)continue;let c=Math.min(r,a.ceil||r);s.push(me(a.shapes,c-.001,c,e,n,{noTop:!0,noSides:!0}))}return i.fallback&&i.floorShapes&&s.push(me(i.floorShapes,r,r+.001,e,n,{noTop:!0,noSides:!0})),s.length?Wn(s):null}var fa=(i,t)=>({cx:t.center?t.center[0]:(i.box[0]+i.box[2])/2,cy:t.center?t.center[1]:(i.box[1]+i.box[3])/2}),bs=/PRKG|PARK/i;function Gf(i,t,e){let n=i.insName||new Map,r=i.prims||[],s=[],a=new Set,c=(g,x,v,M)=>{let T=[g,x,v,M].map(b=>Math.round(b*50)).sort().join();a.has(T)||(a.add(T),s.push(g,x,v,M))};for(let g of r){if(!bs.test(g.L||""))continue;let x=g.g&&n.get(g.g)||"",v=g.pts,M=v.length/2;if(/arrow|חץ/i.test(x)){for(let S=0;S<M-1;S++)c(v[2*S],v[2*S+1],v[2*S+2],v[2*S+3]);continue}if(M!==2)continue;let T=Math.hypot(v[2]-v[0],v[3]-v[1]),b=x.match(/(\d{3})_(\d{3})/);if(b){let S=Math.max(+b[1],+b[2])/100;Math.abs(T-S)<S*.04&&c(v[0],v[1],v[2],v[3])}else!g.g&&T>1&&c(v[0],v[1],v[2],v[3])}if(!s.length)return null;let d=.06,h=[],f=[],_=[];for(let g=0;g<s.length;g+=4){let[x,v,M,T]=s.slice(g,g+4),b=Math.hypot(M-x,T-v);if(b<.02)continue;let S=-(T-v)/b*d,C=(M-x)/b*d,P=(M-x)/b*d,U=(T-v)/b*d,F=[[x-P+S,v-U+C],[M+P+S,T+U+C],[M+P-S,T+U-C],[x-P-S,v-U-C]];for(let L of[0,2,1,0,3,2])h.push(F[L][0]-t,.014,-(F[L][1]-e)),f.push(0,1,0),_.push(F[L][0],F[L][1])}let p=new nn;return p.setAttribute("position",new _e(h,3)),p.setAttribute("normal",new _e(f,3)),p.setAttribute("uv",new _e(_,2)),p}function pa(i,t){let{G:e,wall:n,rail:r,open:s,ops:a,rooms:c,roomLab:d,floor:h}=i,{W:f,H:_,r:p,ox:g,oy:x}=e,{cx:v,cy:M}=fa(i,t),T=N=>sr(f,_,N,p,g,x),b=[],S=(N,Q,ot,H)=>{!Q||!Q.attributes.position.count||b.push({name:N,mat:ot,d:Of(Q),...H||{}})},C=t.floorH-t.slab,P=t.noStairs?[]:da(i,t);i.stairs=P;let U=new Int16Array(f*_),F=new Uint8Array(f*_),L=[];P.forEach((N,Q)=>{let ot=[],H=[];for(let[ct,Tt]of[[-N.d0,0],[N.L+N.d1,0],[-N.d0,N.Wd],[N.L+N.d1,N.Wd]])ot.push(N.o[0]+N.u[0]*ct+N.v[0]*Tt),H.push(N.o[1]+N.u[1]*ct+N.v[1]*Tt);let yt=Math.max(0,Math.floor((Math.min(...ot)-g)/p)),vt=Math.min(f-1,Math.ceil((Math.max(...ot)-g)/p)),ht=Math.max(0,Math.floor((Math.min(...H)-x)/p)),I=Math.min(_-1,Math.ceil((Math.max(...H)-x)/p)),O=Math.ceil(.4/p),k=Math.max(0,yt-O),Z=Math.min(f-1,vt+O),nt=Math.max(0,ht-O),Mt=Math.min(_-1,I+O);for(let ct=nt;ct<=Mt;ct++)for(let Tt=k;Tt<=Z;Tt++){let Zt=ct*f+Tt,$t=g+(Tt+.5)*p,Wt=x+(ct+.5)*p,zt=$t-N.o[0],ne=Wt-N.o[1],he=zt*N.u[0]+ne*N.u[1],Jt=zt*N.v[0]+ne*N.v[1];if(he>-N.d0-.35&&he<N.L+N.d1+.35&&Jt>-.35&&Jt<N.Wd+.35&&(F[Zt]=1),n[Zt]||U[Zt])continue;let Qt=ha(N,$t,Wt);Qt>=0&&(U[Zt]=Q*3+Qt+1)}L.push([yt,ht,vt,I])});let V=(N,Q)=>{let[ot,H,yt,vt]=Q,ht=yt-ot+3,I=vt-H+3;return sr(ht,I,O=>{let k=O%ht+ot-1,Z=Math.floor(O/ht)+H-1;return k>=0&&Z>=0&&k<f&&Z<_&&N(Z*f+k)},p,g+(ot-1)*p,x+(H-1)*p)},j=i.wmat,G=i.MATS,q=T(N=>n[N]===1),K=me(q,0,C,v,M),B=new Set;for(let N=0;N<j.length;N++)n[N]&&j[N]&&B.add(j[N]);if(!B.size||B.size===1&&G[[...B][0]]==="plain")S("walls",K,"wall");else{S("walls",me(T(N=>n[N]===1&&(!j[N]||G[j[N]]==="plain")),0,C,v,M),"wall");for(let N of B)G[N]!=="plain"&&S("walls",me(T(Q=>n[Q]===1&&j[Q]===N),0,C,v,M),Ff[G[N]]||"wall")}S("edges",new ji(K,25),"edges",{line:!0});let st=t.sill,dt=t.head,at=new Map;a.forEach((N,Q)=>{if(!N.n)return;let ot;N.type==="door"?ot="d"+Math.min(C,t.useNameH&&N.h?N.h:t.doorH).toFixed(3):ot="w",at.has(ot)||at.set(ot,new Set),at.get(ot).add(Q+1)});let pt=[],lt=[],_t=[];for(let[N,Q]of at){let ot=T(H=>s[H]>0&&Q.has(s[H]));if(N==="w")dt<C&&pt.push(me(ot,dt,C,v,M)),st>0&&lt.push(me(ot,0,st,v,M)),_t.push(me(ot,st,dt,v,M,{noTop:!0,noBottom:!0}));else{let H=+N.slice(1);H<C-.01&&pt.push(me(ot,H,C,v,M))}}pt.length&&S("walls",Wn(pt),"wall"),lt.length&&S("walls",Wn(lt),"wall"),_t.length&&S("glass",Wn(_t),"glass",{renderOrder:3});let gt=[];a.forEach(N=>{if(N.type!=="door"||!N.n)return;let Q=Math.min(C,t.useNameH&&N.h?N.h:t.doorH)-.01;for(let[ot,H,yt,vt]of N.leaves){let ht=Math.hypot(yt-ot,vt-H);if(ht<.2)continue;let I=new Qi(ht,Q,.04);I.translate(ht/2,Q/2,0),I.rotateY(Math.atan2(vt-H,yt-ot)),I.translate(ot-v,.005,-(H-M)),gt.push(I)}}),gt.length&&S("leaves",Wn(gt),"leaf");let Nt=T(N=>r[N]===1&&!F[N]);Nt.length&&S("rail",me(Nt,0,t.railH,v,M),"rail");let Gt=T(N=>h[N]===1&&!U[N]);S("slab",me(Gt,-t.slab,-.001,v,M),"slab"),P.forEach((N,Q)=>{for(let ot=0;ot<3;ot++){let H=Q*3+ot+1;S("slab",me(V(yt=>h[yt]===1&&U[yt]===H,L[Q]),-t.slab,-.001,v,M),"slab",{stair:[Q,ot]})}}),i.fallback&&(i.floorShapes=Gt);for(let N of c){let Q=N.comp,[ot,H,yt,vt]=N.box,ht=yt-ot+3,I=vt-H+3,O=sr(ht,I,k=>{let Z=k%ht+ot-1,nt=Math.floor(k/ht)+H-1;return Z>=0&&nt>=0&&Z<f&&nt<_&&d[nt*f+Z]===Q&&!n[nt*f+Z]&&!U[nt*f+Z]},p,g+(ot-1)*p,x+(H-1)*p);N.shapes=O,S("finish",me(O,0,.012,v,M,{noBottom:!0}),"finish",{room:N.id})}let Rt=new Map(c.map(N=>[N.comp,N]));P.forEach((N,Q)=>{for(let ot=0;ot<3;ot++){let H=Q*3+ot+1,yt=new Map,[vt,ht,I,O]=L[Q];for(let nt=ht;nt<=O;nt++)for(let Mt=vt;Mt<=I;Mt++){let ct=nt*f+Mt;U[ct]===H&&d[ct]&&yt.set(d[ct],(yt.get(d[ct])||0)+1)}let k=[...yt].sort((nt,Mt)=>Mt[1]-nt[1])[0]?.[0],Z=Rt.get(k);S("finish",me(V(nt=>U[nt]===H&&d[nt]>0,L[Q]),0,.012,v,M,{noBottom:!0}),"finish",{room:Z?Z.id:null,stair:[Q,ot]})}});let it=Gf(i,v,M);it&&S("paint",it,"paint",{renderOrder:1}),S("ceil",Bf(i,t),"ceil"),S("ceilSlab",me(Gt,C,t.floorH,v,M),"slab");let W=i.prims||[],J=0;for(let N of W){if(N.role!=="lines"&&N.role!=="door"&&N.role!=="window"||bs.test(N.L||""))continue;let Q=N.pts.length/2;J+=Q-1+(N.c&&Q>2?1:0)}if(J>0){let N=new Float32Array(J*6),Q=0,ot=(H,yt,vt,ht)=>{N[Q++]=H-v,N[Q++]=.016,N[Q++]=-(yt-M),N[Q++]=vt-v,N[Q++]=.016,N[Q++]=-(ht-M)};for(let H of W){if(H.role!=="lines"&&H.role!=="door"&&H.role!=="window"||bs.test(H.L||""))continue;let yt=H.pts,vt=yt.length/2;if(P.length){let ht=(yt[0]+yt[yt.length-2])/2,I=(yt[1]+yt[yt.length-1])/2,O=Math.floor((ht-g)/p),k=Math.floor((I-x)/p);if(O>=0&&k>=0&&O<f&&k<_&&F[k*f+O])continue}for(let ht=0;ht<vt-1;ht++)ot(yt[2*ht],yt[2*ht+1],yt[2*ht+2],yt[2*ht+3]);H.c&&vt>2&&ot(yt[2*vt-2],yt[2*vt-1],yt[0],yt[1])}b.push({name:"planlines",mat:"lines",line:!0,d:{a:{position:[N.slice(0,Q),3]}}})}return{items:b,cx:v,cy:M,wallTop:C}}function kf(i){let t=new Uint8Array(i);if(t[0]!==70||t[1]!==76||t[2]!==84||t[3]!==49)throw new Error("bad flat pack");let e=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),r=8+e+(4-(8+e)%4)%4,s=new Float32Array(t.buffer.slice(t.byteOffset+r)),a=0;for(let c of n.prims){let d=c.n;delete c.n;let h=new Array(d);for(let f=0;f<d;f++)h[f]=s[a+f];a+=d,c.pts=h}return n}async function ws(i){let t=atob(i.trim()),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);let n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return kf(n)}var _a=null,zn=new Map,Wf=async()=>_a||(_a=await ho.create("."));function zf(i,t){let e=new TextDecoder().decode(new Uint8Array(t,0,Math.min(6,t.byteLength))),n;if(/^AC10\d\d/.test(e))n=i.dwg_read_data(t,Tn.DWG);else{let a=new TextDecoder("utf-8",{fatal:!1}).decode(t);/\uFFFD/.test(a.slice(0,2e5))&&(a=new TextDecoder("windows-1255").decode(t)),n=i.dwg_read_data(a,Tn.DXF)}if(!n)throw new Error("read failed");let r=i.convert(n);try{i.dwg_free(n)}catch{}let s=po(r);if(!s.prims.length)throw new Error("empty");return s}function ma(i){let t=0,e=0;for(let n=0;n<i.length;n++){let r=i[n];r<t?t=r:r>e&&(e=r)}return t>=0&&e<256?Uint8Array.from(i):t>=0&&e<65536?Uint16Array.from(i):t>-32768&&e<32768?Int16Array.from(i):i}function Yf(i){delete i.wmat,i.open=ma(i.open),i.roomLab=ma(i.roomLab)}function Vf(i){let t=e=>/GRID/i.test(e.L);return{lite:!0,header:i.header,layers:i.layers,box:Br(i.prims),prims:i.prims.filter(t),texts:(i.texts||[]).filter(t)}}function Hf(i,t,e,n=()=>{}){let r=[],s=performance.now(),a=yo(i,t,e,h=>r.push(h)),c=performance.now();if(a.error)return{plan:a,logs:r};n("\u05D9\u05D5\u05E6\u05E8 \u05D2\u05D9\u05D0\u05D5\u05DE\u05D8\u05E8\u05D9\u05D4"),a.insName=new Map((i.inserts||[]).map(h=>[h.g,h.name]));let d=pa(a,e);return delete a.insName,r.push(`ms plan ${Math.round(c-s)} geo ${Math.round(performance.now()-c)}`),{plan:a,geo:d,logs:r}}typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=async i=>{let{id:t,op:e}=i.data,n=r=>self.postMessage({id:t,progress:r});try{if(e==="ping")return self.postMessage({id:t,res:"pong"});if(e==="parse"){n("\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05E0\u05D5\u05E2 \u05E7\u05E8\u05D9\u05D0\u05EA \u05D4-DWG");let r=await Wf();n("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8");let s=zf(r,i.data.buf);return zn.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="packed"){let r=await fetch(i.data.url);if(!r.ok)throw new Error("HTTP "+r.status);let s=await ws(await r.text());return zn.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="packedLite"){let r=await fetch(i.data.url);if(!r.ok)throw new Error("HTTP "+r.status);let s=await ws(await r.text());return zn.set(i.data.key,s),self.postMessage({id:t,res:Vf(s)})}if(e==="setFlat")return zn.set(i.data.key,i.data.flat),self.postMessage({id:t,res:!0});if(e==="drop")return zn.delete(i.data.key),self.postMessage({id:t,res:!0});if(e==="build"){let r=zn.get(i.data.key);if(!r)throw new Error("no-flat");let s=Hf(r,i.data.roles,i.data.S,n),{plan:a}=s;delete a.prims;let c=new Set;if(!a.error){Yf(a);for(let d of["wall","rail","open","roomLab","roomOf","floor"])c.add(a[d].buffer);ua(s.geo,c)}return self.postMessage({id:t,res:s},[...c])}throw new Error("unknown op "+e)}catch(r){self.postMessage({id:t,err:String(r&&r.message||r)})}});export{Hf as buildAll,Vf as liteOf,zf as parseBuf};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
