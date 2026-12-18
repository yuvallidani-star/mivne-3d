async function $c(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:o}=await import("node:module");var a=o(import.meta.url)}var c=[],d="./this.program",u=(o,l)=>{throw l},h=import.meta.url,p="";function _(o){return e.locateFile?e.locateFile(o,p):p+o}var g,x;if(s){var v=a("node:fs");h.startsWith("file:")&&(p=a("node:path").dirname(a("node:url").fileURLToPath(h))+"/"),x=o=>{o=w(o)?new URL(o):o;var l=v.readFileSync(o);return l},g=async(o,l=!0)=>{o=w(o)?new URL(o):o;var f=v.readFileSync(o,l?void 0:"utf8");return f},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(o,l)=>{throw process.exitCode=o,l}}else if(n||r){try{p=new URL(".",h).href}catch{}r&&(x=o=>{var l=new XMLHttpRequest;return l.open("GET",o,!1),l.responseType="arraybuffer",l.send(null),new Uint8Array(l.response)}),g=async o=>{if(w(o))return new Promise((f,m)=>{var E=new XMLHttpRequest;E.open("GET",o,!0),E.responseType="arraybuffer",E.onload=()=>{if(E.status==200||E.status==0&&E.response){f(E.response);return}m(E.status)},E.onerror=m,E.send(null)});var l=await fetch(o,{credentials:"same-origin"});if(l.ok)return l.arrayBuffer();throw new Error(l.status+" : "+l.url)}}var M=console.log.bind(console),b=console.error.bind(console),C,A=!1,w=o=>o.startsWith("file://");class L{}class U extends L{}var W,Z,S=!1;function z(){var o=Ii.buffer;$=new Int8Array(o),At=new Int16Array(o),xt=new Uint8Array(o),ft=new Uint16Array(o),j=new Int32Array(o),Q=new Uint32Array(o),D=new Float32Array(o),ot=new Float64Array(o),G=new BigInt64Array(o),yt=new BigUint64Array(o)}function H(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)k(e.preRun.shift());_t(P)}function F(){S=!0,!e.noFSInit&&!y.initialized&&y.init(),Dt.init(),mn.__wasm_call_ctors(),y.ignorePermissions=!1}function Y(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)St(e.postRun.shift());_t(ct)}function q(o){e.onAbort?.(o),o=`Aborted(${o})`,b(o),A=!0,o+=". Build with -sASSERTIONS for more info.";var l=new WebAssembly.RuntimeError(o);throw Z?.(l),l}var X;function O(){return e.locateFile?_("libredwg-web.wasm"):new URL("libredwg-web.wasm",import.meta.url).href}function B(o){if(o==X&&C)return new Uint8Array(C);if(x)return x(o);throw"both async and sync fetching of the wasm failed"}async function V(o){if(!C)try{var l=await g(o);return new Uint8Array(l)}catch{}return B(o)}async function J(o,l){try{var f=await V(o),m=await WebAssembly.instantiate(f,l);return m}catch(E){b(`failed to asynchronously prepare wasm: ${E}`),q(E)}}async function nt(o,l,f){if(!o&&!w(l)&&!s)try{var m=fetch(l,{credentials:"same-origin"}),E=await WebAssembly.instantiateStreaming(m,f);return E}catch(T){b(`wasm streaming compile failed: ${T}`),b("falling back to ArrayBuffer instantiation")}return J(l,f)}function at(){var o={env:oo,wasi_snapshot_preview1:oo};return o}async function gt(){function o(T,I){return mn=T.exports,mn=Xc(mn),Hc(mn),z(),mn}function l(T){return o(T.instance)}var f=at();if(e.instantiateWasm)return new Promise((T,I)=>{e.instantiateWasm(f,(R,N)=>{T(o(R,N))})});X??=O();var m=await nt(C,X,f),E=l(m);return E}class Tt{name="ExitStatus";constructor(l){this.message=`Program terminated with exit(${l})`,this.status=l}}var At,j,G,$,D,ot,ft,Q,yt,xt,_t=o=>{for(;o.length>0;)o.shift()(e)},ct=[],St=o=>ct.push(o),P=[],k=o=>P.push(o),K=!0;function st(o,l,f="i8"){switch(f.endsWith("*")&&(f="*"),f){case"i1":$[o>>>0]=l;break;case"i8":$[o>>>0]=l;break;case"i16":At[o>>>1>>>0]=l;break;case"i32":j[o>>>2>>>0]=l;break;case"i64":G[o>>>3>>>0]=BigInt(l);break;case"float":D[o>>>2>>>0]=l;break;case"double":ot[o>>>3>>>0]=l;break;case"*":Q[o>>>2>>>0]=l;break;default:q(`invalid type for setValue: ${f}`)}}var dt=o=>no(o),lt=()=>ro();class pt{constructor(l){this.excPtr=l,this.ptr=l-24}set_type(l){Q[this.ptr+4>>>2>>>0]=l}get_type(){return Q[this.ptr+4>>>2>>>0]}set_destructor(l){Q[this.ptr+8>>>2>>>0]=l}get_destructor(){return Q[this.ptr+8>>>2>>>0]}set_caught(l){l=l?1:0,$[this.ptr+12>>>0]=l}get_caught(){return $[this.ptr+12>>>0]!=0}set_rethrown(l){l=l?1:0,$[this.ptr+13>>>0]=l}get_rethrown(){return $[this.ptr+13>>>0]!=0}init(l,f){this.set_adjusted_ptr(0),this.set_type(l),this.set_destructor(f)}set_adjusted_ptr(l){Q[this.ptr+16>>>2>>>0]=l}get_adjusted_ptr(){return Q[this.ptr+16>>>2>>>0]}}var bt=0,Yt=9007199254740992,Bt=-9007199254740992,zt=o=>o<Bt||o>Yt?NaN:Number(o);function Xt(o,l,f){o>>>=0,l>>>=0,f>>>=0;var m=new pt(o);m.init(l,f),bt++,q()}var Nt=()=>{var o=j[+Ut.varargs>>>2>>>0];return Ut.varargs+=4,o},Lt=Nt,wt={isAbs:o=>o.charAt(0)==="/",splitPath:o=>{var l=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return l.exec(o).slice(1)},normalizeArray:(o,l)=>{for(var f=0,m=o.length-1;m>=0;m--){var E=o[m];E==="."?o.splice(m,1):E===".."?(o.splice(m,1),f++):f&&(o.splice(m,1),f--)}if(l)for(;f;f--)o.unshift("..");return o},normalize:o=>{var l=wt.isAbs(o),f=o.slice(-1)==="/";return o=wt.normalizeArray(o.split("/").filter(m=>!!m),!l).join("/"),!o&&!l&&(o="."),o&&f&&(o+="/"),(l?"/":"")+o},dirname:o=>{var l=wt.splitPath(o),f=l[0],m=l[1];return!f&&!m?".":(m&&(m=m.slice(0,-1)),f+m)},basename:o=>o&&o.match(/([^\/]+|\/)\/*$/)[1],join:(...o)=>wt.normalize(o.join("/")),join2:(o,l)=>wt.normalize(o+"/"+l)},$t=()=>{if(s){var o=a("node:crypto");return l=>o.randomFillSync(l)}return l=>(crypto.getRandomValues(l),0)},Vt=o=>(Vt=$t())(o),Zt={resolve:(...o)=>{for(var l="",f=!1,m=o.length-1;m>=-1&&!f;m--){var E=m>=0?o[m]:y.cwd();if(typeof E!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!E)return"";l=E+"/"+l,f=wt.isAbs(E)}return l=wt.normalizeArray(l.split("/").filter(T=>!!T),!f).join("/"),(f?"/":"")+l||"."},relative:(o,l)=>{o=Zt.resolve(o).slice(1),l=Zt.resolve(l).slice(1);function f(tt){for(var rt=0;rt<tt.length&&tt[rt]==="";rt++);for(var Et=tt.length-1;Et>=0&&tt[Et]==="";Et--);return rt>Et?[]:tt.slice(rt,Et-rt+1)}for(var m=f(o.split("/")),E=f(l.split("/")),T=Math.min(m.length,E.length),I=T,R=0;R<T;R++)if(m[R]!==E[R]){I=R;break}for(var N=[],R=I;R<m.length;R++)N.push("..");return N=N.concat(E.slice(I)),N.join("/")}},Qt=globalThis.TextDecoder&&new TextDecoder,fe=(o,l,f,m)=>{var E=l+f;if(m)return E;for(;o[l]&&!(l>=E);)++l;return l},pe=(o,l=0,f,m)=>{l>>>=0;var E=fe(o,l,f,m);if(E-l>16&&o.buffer&&Qt)return Qt.decode(o.subarray(l,E));for(var T="";l<E;){var I=o[l++];if(!(I&128)){T+=String.fromCharCode(I);continue}var R=o[l++]&63;if((I&224)==192){T+=String.fromCharCode((I&31)<<6|R);continue}var N=o[l++]&63;if((I&240)==224?I=(I&15)<<12|R<<6|N:I=(I&7)<<18|R<<12|N<<6|o[l++]&63,I<65536)T+=String.fromCharCode(I);else{var tt=I-65536;T+=String.fromCharCode(55296|tt>>10,56320|tt&1023)}}return T},Oe=[],Te=o=>{for(var l=0,f=0;f<o.length;++f){var m=o.charCodeAt(f);m<=127?l++:m<=2047?l+=2:m>=55296&&m<=57343?(l+=4,++f):l+=3}return l},He=(o,l,f,m)=>{if(f>>>=0,!(m>0))return 0;for(var E=f,T=f+m-1,I=0;I<o.length;++I){var R=o.codePointAt(I);if(R<=127){if(f>=T)break;l[f++>>>0]=R}else if(R<=2047){if(f+1>=T)break;l[f++>>>0]=192|R>>6,l[f++>>>0]=128|R&63}else if(R<=65535){if(f+2>=T)break;l[f++>>>0]=224|R>>12,l[f++>>>0]=128|R>>6&63,l[f++>>>0]=128|R&63}else{if(f+3>=T)break;l[f++>>>0]=240|R>>18,l[f++>>>0]=128|R>>12&63,l[f++>>>0]=128|R>>6&63,l[f++>>>0]=128|R&63,I++}}return l[f>>>0]=0,f-E},Fe=(o,l,f)=>{var m=f>0?f:Te(o)+1,E=new Array(m),T=He(o,E,0,E.length);return l&&(E.length=T),E},Ct=()=>{if(!Oe.length){var o=null;if(s){var l=256,f=Buffer.alloc(l),m=0,E=process.stdin.fd;try{m=v.readSync(E,f,0,l)}catch(T){if(T.toString().includes("EOF"))m=0;else throw T}m>0&&(o=f.slice(0,m).toString("utf-8"))}else globalThis.window?.prompt&&(o=window.prompt("Input: "),o!==null&&(o+=`
`));if(!o)return null;Oe=Fe(o,!0)}return Oe.shift()},Dt={ttys:[],init(){},shutdown(){},register(o,l){Dt.ttys[o]={input:[],output:[],ops:l},y.registerDevice(o,Dt.stream_ops)},stream_ops:{open(o){var l=Dt.ttys[o.node.rdev];if(!l)throw new y.ErrnoError(43);o.tty=l,o.seekable=!1},close(o){o.tty.ops.fsync(o.tty)},fsync(o){o.tty.ops.fsync(o.tty)},read(o,l,f,m,E){if(!o.tty||!o.tty.ops.get_char)throw new y.ErrnoError(60);for(var T=0,I=0;I<m;I++){var R;try{R=o.tty.ops.get_char(o.tty)}catch{throw new y.ErrnoError(29)}if(R===void 0&&T===0)throw new y.ErrnoError(6);if(R==null)break;T++,l[f+I]=R}return T&&(o.node.atime=Date.now()),T},write(o,l,f,m,E){if(!o.tty||!o.tty.ops.put_char)throw new y.ErrnoError(60);try{for(var T=0;T<m;T++)o.tty.ops.put_char(o.tty,l[f+T])}catch{throw new y.ErrnoError(29)}return m&&(o.node.mtime=o.node.ctime=Date.now()),T}},default_tty_ops:{get_char(o){return Ct()},put_char(o,l){l===null||l===10?(M(pe(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(M(pe(o.output)),o.output=[])},ioctl_tcgets(o){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(o,l,f){return 0},ioctl_tiocgwinsz(o){return[24,80]}},default_tty1_ops:{put_char(o,l){l===null||l===10?(b(pe(o.output)),o.output=[]):l!=0&&o.output.push(l)},fsync(o){o.output?.length>0&&(b(pe(o.output)),o.output=[])}}},le=o=>{q()},vt={ops_table:null,mount(o){return vt.createNode(null,"/",16895,0)},createNode(o,l,f,m){if(y.isBlkdev(f)||y.isFIFO(f))throw new y.ErrnoError(63);vt.ops_table||={dir:{node:{getattr:vt.node_ops.getattr,setattr:vt.node_ops.setattr,lookup:vt.node_ops.lookup,mknod:vt.node_ops.mknod,rename:vt.node_ops.rename,unlink:vt.node_ops.unlink,rmdir:vt.node_ops.rmdir,readdir:vt.node_ops.readdir,symlink:vt.node_ops.symlink},stream:{llseek:vt.stream_ops.llseek}},file:{node:{getattr:vt.node_ops.getattr,setattr:vt.node_ops.setattr},stream:{llseek:vt.stream_ops.llseek,read:vt.stream_ops.read,write:vt.stream_ops.write,mmap:vt.stream_ops.mmap,msync:vt.stream_ops.msync}},link:{node:{getattr:vt.node_ops.getattr,setattr:vt.node_ops.setattr,readlink:vt.node_ops.readlink},stream:{}},chrdev:{node:{getattr:vt.node_ops.getattr,setattr:vt.node_ops.setattr},stream:y.chrdev_stream_ops}};var E=y.createNode(o,l,f,m);return y.isDir(E.mode)?(E.node_ops=vt.ops_table.dir.node,E.stream_ops=vt.ops_table.dir.stream,E.contents={}):y.isFile(E.mode)?(E.node_ops=vt.ops_table.file.node,E.stream_ops=vt.ops_table.file.stream,E.usedBytes=0,E.contents=vt.emptyFileContents??=new Uint8Array(0)):y.isLink(E.mode)?(E.node_ops=vt.ops_table.link.node,E.stream_ops=vt.ops_table.link.stream):y.isChrdev(E.mode)&&(E.node_ops=vt.ops_table.chrdev.node,E.stream_ops=vt.ops_table.chrdev.stream),E.atime=E.mtime=E.ctime=Date.now(),o&&(o.contents[l]=E,o.atime=o.mtime=o.ctime=E.atime),E},getFileDataAsTypedArray(o){return o.contents.subarray(0,o.usedBytes)},expandFileStorage(o,l){var f=o.contents.length;if(!(f>=l)){var m=1024*1024;l=Math.max(l,f*(f<m?2:1.125)>>>0),f&&(l=Math.max(l,256));var E=vt.getFileDataAsTypedArray(o);o.contents=new Uint8Array(l),o.contents.set(E)}},resizeFileStorage(o,l){if(o.usedBytes!=l){var f=o.contents;o.contents=new Uint8Array(l),o.contents.set(f.subarray(0,Math.min(l,o.usedBytes))),o.usedBytes=l}},node_ops:{getattr(o){var l={};return l.dev=y.isChrdev(o.mode)?o.id:1,l.ino=o.id,l.mode=o.mode,l.nlink=1,l.uid=0,l.gid=0,l.rdev=o.rdev,y.isDir(o.mode)?l.size=4096:y.isFile(o.mode)?l.size=o.usedBytes:y.isLink(o.mode)?l.size=o.link.length:l.size=0,l.atime=new Date(o.atime),l.mtime=new Date(o.mtime),l.ctime=new Date(o.ctime),l.blksize=4096,l.blocks=Math.ceil(l.size/l.blksize),l},setattr(o,l){for(let f of["mode","atime","mtime","ctime"])l[f]!=null&&(o[f]=l[f]);l.size!==void 0&&vt.resizeFileStorage(o,l.size)},lookup(o,l){throw vt.doesNotExistError||(vt.doesNotExistError=new y.ErrnoError(44),vt.doesNotExistError.stack="<generic error, no stack>"),vt.doesNotExistError},mknod(o,l,f,m){return vt.createNode(o,l,f,m)},rename(o,l,f){var m;try{m=y.lookupNode(l,f)}catch{}if(m){if(y.isDir(o.mode))for(var E in m.contents)throw new y.ErrnoError(55);y.hashRemoveNode(m)}delete o.parent.contents[o.name],l.contents[f]=o,o.name=f,l.ctime=l.mtime=o.parent.ctime=o.parent.mtime=Date.now()},unlink(o,l){delete o.contents[l],o.ctime=o.mtime=Date.now()},rmdir(o,l){var f=y.lookupNode(o,l);for(var m in f.contents)throw new y.ErrnoError(55);delete o.contents[l],o.ctime=o.mtime=Date.now()},readdir(o){return[".","..",...Object.keys(o.contents)]},symlink(o,l,f){var m=vt.createNode(o,l,41471,0);return m.link=f,m},readlink(o){if(!y.isLink(o.mode))throw new y.ErrnoError(28);return o.link}},stream_ops:{read(o,l,f,m,E){var T=o.node.contents;if(E>=o.node.usedBytes)return 0;var I=Math.min(o.node.usedBytes-E,m);return l.set(T.subarray(E,E+I),f),I},write(o,l,f,m,E,T){if(l.buffer===$.buffer&&(T=!1),!m)return 0;var I=o.node;return I.mtime=I.ctime=Date.now(),T?(I.contents=l.subarray(f,f+m),I.usedBytes=m):I.usedBytes===0&&E===0?(I.contents=l.slice(f,f+m),I.usedBytes=m):(vt.expandFileStorage(I,E+m),I.contents.set(l.subarray(f,f+m),E),I.usedBytes=Math.max(I.usedBytes,E+m)),m},llseek(o,l,f){var m=l;if(f===1?m+=o.position:f===2&&y.isFile(o.node.mode)&&(m+=o.node.usedBytes),m<0)throw new y.ErrnoError(28);return m},mmap(o,l,f,m,E){if(!y.isFile(o.node.mode))throw new y.ErrnoError(43);var T,I,R=o.node.contents;if(!(E&2)&&R.buffer===$.buffer)I=!1,T=R.byteOffset;else{if(I=!0,T=le(l),!T)throw new y.ErrnoError(48);R&&((f>0||f+l<R.length)&&(R.subarray?R=R.subarray(f,f+l):R=Array.prototype.slice.call(R,f,f+l)),$.set(R,T>>>0))}return{ptr:T,allocated:I}},msync(o,l,f,m,E){return vt.stream_ops.write(o,l,0,m,f,!1),0}}},Ie=o=>{if(typeof o!="string")return o;var l={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},f=l[o];if(typeof f>"u")throw new Error(`Unknown file open mode: ${o}`);return f},be=o=>(typeof o=="string"&&(o=Fe(o,!0)),o.subarray||(o=new Uint8Array(o)),o),Gt=(o,l)=>{var f=0;return o&&(f|=365),l&&(f|=146),f},Wt=async o=>{var l=await g(o);return new Uint8Array(l)},re=(...o)=>y.createDataFile(...o),ge=o=>o,jt=0,te=null,Xe=o=>{if(jt--,e.monitorRunDependencies?.(jt),jt==0&&te){var l=te;te=null,l()}},se=o=>{jt++,e.monitorRunDependencies?.(jt)},Pe=[],Be=async(o,l)=>{typeof Browser<"u"&&Browser.init();for(var f of Pe)if(f.canHandle(l))return f.handle(o,l);return o},Hn=async(o,l,f,m,E,T,I,R)=>{var N=l?Zt.resolve(wt.join2(o,l)):o,tt=ge(`cp ${N}`);se(tt);try{var rt=f;typeof f=="string"&&(rt=await Wt(f)),rt=await Be(rt,N),R?.(),T||re(o,l,rt,m,E,I)}finally{Xe(tt)}},Xn=(o,l,f,m,E,T,I,R,N,tt)=>{Hn(o,l,f,m,E,R,N,tt).then(T).catch(I)},y={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(o){this.errno=o}},FSStream:class{shared={};get object(){return this.node}set object(o){this.node=o}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(o){this.shared.flags=o}get position(){return this.shared.position}set position(o){this.shared.position=o}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(o,l,f,m){o||(o=this),this.parent=o,this.mount=o.mount,this.id=y.nextInode++,this.name=l,this.mode=f,this.rdev=m,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(o){o?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(o){o?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return y.isDir(this.mode)}get isDevice(){return y.isChrdev(this.mode)}},lookupPath(o,l={}){if(!o)throw new y.ErrnoError(44);l.follow_mount??=!0,wt.isAbs(o)||(o=y.cwd()+"/"+o);t:for(var f=0;f<40;f++){for(var m=o.split("/").filter(tt=>!!tt),E=y.root,T="/",I=0;I<m.length;I++){var R=I===m.length-1;if(R&&l.parent)break;if(m[I]!=="."){if(m[I]===".."){if(T=wt.dirname(T),y.isRoot(E)){o=T+"/"+m.slice(I+1).join("/"),f--;continue t}else E=E.parent;continue}T=wt.join2(T,m[I]);try{E=y.lookupNode(E,m[I])}catch(tt){if(tt?.errno===44&&R&&l.noent_okay)return{path:T};throw tt}if(y.isMountpoint(E)&&(!R||l.follow_mount)&&(E=E.mounted.root),y.isLink(E.mode)&&(!R||l.follow)){if(!E.node_ops.readlink)throw new y.ErrnoError(52);var N=E.node_ops.readlink(E);wt.isAbs(N)||(N=wt.dirname(T)+"/"+N),o=N+"/"+m.slice(I+1).join("/");continue t}}}return{path:T,node:E}}throw new y.ErrnoError(32)},getPath(o){for(var l;;){if(y.isRoot(o)){var f=o.mount.mountpoint;return l?f[f.length-1]!=="/"?`${f}/${l}`:f+l:f}l=l?`${o.name}/${l}`:o.name,o=o.parent}},hashName(o,l){for(var f=0,m=0;m<l.length;m++)f=(f<<5)-f+l.charCodeAt(m)|0;return(o+f>>>0)%y.nameTable.length},hashAddNode(o){var l=y.hashName(o.parent.id,o.name);o.name_next=y.nameTable[l],y.nameTable[l]=o},hashRemoveNode(o){var l=y.hashName(o.parent.id,o.name);if(y.nameTable[l]===o)y.nameTable[l]=o.name_next;else for(var f=y.nameTable[l];f;){if(f.name_next===o){f.name_next=o.name_next;break}f=f.name_next}},lookupNode(o,l){var f=y.mayLookup(o);if(f)throw new y.ErrnoError(f);for(var m=y.hashName(o.id,l),E=y.nameTable[m];E;E=E.name_next){var T=E.name;if(E.parent.id===o.id&&T===l)return E}return y.lookup(o,l)},createNode(o,l,f,m){var E=new y.FSNode(o,l,f,m);return y.hashAddNode(E),E},destroyNode(o){y.hashRemoveNode(o)},isRoot(o){return o===o.parent},isMountpoint(o){return!!o.mounted},isFile(o){return(o&61440)===32768},isDir(o){return(o&61440)===16384},isLink(o){return(o&61440)===40960},isChrdev(o){return(o&61440)===8192},isBlkdev(o){return(o&61440)===24576},isFIFO(o){return(o&61440)===4096},isSocket(o){return(o&49152)===49152},flagsToPermissionString(o){var l=["r","w","rw"][o&3];return o&512&&(l+="w"),l},nodePermissions(o,l){return y.ignorePermissions?0:l.includes("r")&&!(o.mode&292)||l.includes("w")&&!(o.mode&146)||l.includes("x")&&!(o.mode&73)?2:0},mayLookup(o){if(!y.isDir(o.mode))return 54;var l=y.nodePermissions(o,"x");return l||(o.node_ops.lookup?0:2)},mayCreate(o,l){if(!y.isDir(o.mode))return 54;try{var f=y.lookupNode(o,l);return 20}catch{}return y.nodePermissions(o,"wx")},mayDelete(o,l,f){var m;try{m=y.lookupNode(o,l)}catch(T){return T.errno}var E=y.nodePermissions(o,"wx");if(E)return E;if(f){if(!y.isDir(m.mode))return 54;if(y.isRoot(m)||y.getPath(m)===y.cwd())return 10}else if(y.isDir(m.mode))return 31;return 0},mayOpen(o,l){if(!o)return 44;if(y.isLink(o.mode))return 32;var f=y.flagsToPermissionString(l);return y.isDir(o.mode)&&(f!=="r"||l&576)?31:y.nodePermissions(o,f)},checkOpExists(o,l){if(!o)throw new y.ErrnoError(l);return o},MAX_OPEN_FDS:4096,nextfd(){for(var o=0;o<=y.MAX_OPEN_FDS;o++)if(!y.streams[o])return o;throw new y.ErrnoError(33)},getStreamChecked(o){var l=y.getStream(o);if(!l)throw new y.ErrnoError(8);return l},getStream:o=>y.streams[o],createStream(o,l=-1){return o=Object.assign(new y.FSStream,o),l==-1&&(l=y.nextfd()),o.fd=l,y.streams[l]=o,o},closeStream(o){y.streams[o]=null},dupStream(o,l=-1){var f=y.createStream(o,l);return f.stream_ops?.dup?.(f),f},doSetAttr(o,l,f){var m=o?.stream_ops.setattr,E=m?o:l;m??=l.node_ops.setattr,y.checkOpExists(m,63);try{m(E,f)}catch(T){throw T instanceof RangeError?new y.ErrnoError(22):T}},chrdev_stream_ops:{open(o){var l=y.getDevice(o.node.rdev);o.stream_ops=l.stream_ops,o.stream_ops.open?.(o)},llseek(){throw new y.ErrnoError(70)}},major:o=>o>>8,minor:o=>o&255,makedev:(o,l)=>o<<8|l,registerDevice(o,l){y.devices[o]={stream_ops:l}},getDevice:o=>y.devices[o],getMounts(o){for(var l=[],f=[o];f.length;){var m=f.pop();l.push(m),f.push(...m.mounts)}return l},syncfs(o,l){typeof o=="function"&&(l=o,o=!1),y.syncFSRequests++,y.syncFSRequests>1&&b(`warning: ${y.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var f=y.getMounts(y.root.mount),m=0;function E(R){return y.syncFSRequests--,l(R)}function T(R){if(R)return T.errored?void 0:(T.errored=!0,E(R));++m>=f.length&&E(null)}for(var I of f)I.type.syncfs?I.type.syncfs(I,o,T):T(null)},mount(o,l,f){var m=f==="/",E=!f,T;if(m&&y.root)throw new y.ErrnoError(10);if(!m&&!E){var I=y.lookupPath(f,{follow_mount:!1});if(f=I.path,T=I.node,y.isMountpoint(T))throw new y.ErrnoError(10);if(!y.isDir(T.mode))throw new y.ErrnoError(54)}var R={type:o,opts:l,mountpoint:f,mounts:[]},N=o.mount(R);return N.mount=R,R.root=N,m?y.root=N:T&&(T.mounted=R,T.mount&&T.mount.mounts.push(R)),N},unmount(o){var l=y.lookupPath(o,{follow_mount:!1});if(!y.isMountpoint(l.node))throw new y.ErrnoError(28);var f=l.node,m=f.mounted,E=y.getMounts(m);for(var[T,I]of Object.entries(y.nameTable))for(;I;){var R=I.name_next;E.includes(I.mount)&&y.destroyNode(I),I=R}f.mounted=null;var N=f.mount.mounts.indexOf(m);f.mount.mounts.splice(N,1)},lookup(o,l){return o.node_ops.lookup(o,l)},mknod(o,l,f){var m=y.lookupPath(o,{parent:!0}),E=m.node,T=wt.basename(o);if(!T)throw new y.ErrnoError(28);if(T==="."||T==="..")throw new y.ErrnoError(20);var I=y.mayCreate(E,T);if(I)throw new y.ErrnoError(I);if(!E.node_ops.mknod)throw new y.ErrnoError(63);return E.node_ops.mknod(E,T,l,f)},statfs(o){return y.statfsNode(y.lookupPath(o,{follow:!0}).node)},statfsStream(o){return y.statfsNode(o.node)},statfsNode(o){var l={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:y.nextInode,ffree:y.nextInode-1,fsid:42,flags:2,namelen:255};return o.node_ops.statfs&&Object.assign(l,o.node_ops.statfs(o.mount.opts.root)),l},create(o,l=438){return l&=4095,l|=32768,y.mknod(o,l,0)},mkdir(o,l=511){return l&=1023,l|=16384,y.mknod(o,l,0)},mkdirTree(o,l){var f=o.split("/"),m="";for(var E of f)if(E){(m||wt.isAbs(o))&&(m+="/"),m+=E;try{y.mkdir(m,l)}catch(T){if(T.errno!=20)throw T}}},mkdev(o,l,f){return typeof f>"u"&&(f=l,l=438),l|=8192,y.mknod(o,l,f)},symlink(o,l){if(!Zt.resolve(o))throw new y.ErrnoError(44);var f=y.lookupPath(l,{parent:!0}),m=f.node;if(!m)throw new y.ErrnoError(44);var E=wt.basename(l),T=y.mayCreate(m,E);if(T)throw new y.ErrnoError(T);if(!m.node_ops.symlink)throw new y.ErrnoError(63);return m.node_ops.symlink(m,E,o)},rename(o,l){var f=wt.dirname(o),m=wt.dirname(l),E=wt.basename(o),T=wt.basename(l),I,R,N;if(I=y.lookupPath(o,{parent:!0}),R=I.node,I=y.lookupPath(l,{parent:!0}),N=I.node,!R||!N)throw new y.ErrnoError(44);if(R.mount!==N.mount)throw new y.ErrnoError(75);var tt=y.lookupNode(R,E),rt=Zt.relative(o,m);if(rt.charAt(0)!==".")throw new y.ErrnoError(28);if(rt=Zt.relative(l,f),rt.charAt(0)!==".")throw new y.ErrnoError(55);var Et;try{Et=y.lookupNode(N,T)}catch{}if(tt!==Et){var mt=y.isDir(tt.mode),ut=y.mayDelete(R,E,mt);if(ut)throw new y.ErrnoError(ut);if(ut=Et?y.mayDelete(N,T,mt):y.mayCreate(N,T),ut)throw new y.ErrnoError(ut);if(!R.node_ops.rename)throw new y.ErrnoError(63);if(y.isMountpoint(tt)||Et&&y.isMountpoint(Et))throw new y.ErrnoError(10);if(N!==R&&(ut=y.nodePermissions(R,"w"),ut))throw new y.ErrnoError(ut);y.hashRemoveNode(tt);try{R.node_ops.rename(tt,N,T),tt.parent=N}catch(Mt){throw Mt}finally{y.hashAddNode(tt)}}},rmdir(o){var l=y.lookupPath(o,{parent:!0}),f=l.node,m=wt.basename(o),E=y.lookupNode(f,m),T=y.mayDelete(f,m,!0);if(T)throw new y.ErrnoError(T);if(!f.node_ops.rmdir)throw new y.ErrnoError(63);if(y.isMountpoint(E))throw new y.ErrnoError(10);f.node_ops.rmdir(f,m),y.destroyNode(E)},readdir(o){var l=y.lookupPath(o,{follow:!0}),f=l.node,m=y.checkOpExists(f.node_ops.readdir,54);return m(f)},unlink(o){var l=y.lookupPath(o,{parent:!0}),f=l.node;if(!f)throw new y.ErrnoError(44);var m=wt.basename(o),E=y.lookupNode(f,m),T=y.mayDelete(f,m,!1);if(T)throw new y.ErrnoError(T);if(!f.node_ops.unlink)throw new y.ErrnoError(63);if(y.isMountpoint(E))throw new y.ErrnoError(10);f.node_ops.unlink(f,m),y.destroyNode(E)},readlink(o){var l=y.lookupPath(o),f=l.node;if(!f)throw new y.ErrnoError(44);if(!f.node_ops.readlink)throw new y.ErrnoError(28);return f.node_ops.readlink(f)},stat(o,l){var f=y.lookupPath(o,{follow:!l}),m=f.node,E=y.checkOpExists(m.node_ops.getattr,63);return E(m)},fstat(o){var l=y.getStreamChecked(o),f=l.node,m=l.stream_ops.getattr,E=m?l:f;return m??=f.node_ops.getattr,y.checkOpExists(m,63),m(E)},lstat(o){return y.stat(o,!0)},doChmod(o,l,f,m){y.doSetAttr(o,l,{mode:f&4095|l.mode&-4096,ctime:Date.now(),dontFollow:m})},chmod(o,l,f){var m;if(typeof o=="string"){var E=y.lookupPath(o,{follow:!f});m=E.node}else m=o;y.doChmod(null,m,l,f)},lchmod(o,l){y.chmod(o,l,!0)},fchmod(o,l){var f=y.getStreamChecked(o);y.doChmod(f,f.node,l,!1)},doChown(o,l,f){y.doSetAttr(o,l,{timestamp:Date.now(),dontFollow:f})},chown(o,l,f,m){var E;if(typeof o=="string"){var T=y.lookupPath(o,{follow:!m});E=T.node}else E=o;y.doChown(null,E,m)},lchown(o,l,f){y.chown(o,l,f,!0)},fchown(o,l,f){var m=y.getStreamChecked(o);y.doChown(m,m.node,!1)},doTruncate(o,l,f){if(y.isDir(l.mode))throw new y.ErrnoError(31);if(!y.isFile(l.mode))throw new y.ErrnoError(28);var m=y.nodePermissions(l,"w");if(m)throw new y.ErrnoError(m);y.doSetAttr(o,l,{size:f,timestamp:Date.now()})},truncate(o,l){if(l<0)throw new y.ErrnoError(28);var f;if(typeof o=="string"){var m=y.lookupPath(o,{follow:!0});f=m.node}else f=o;y.doTruncate(null,f,l)},ftruncate(o,l){var f=y.getStreamChecked(o);if(l<0||(f.flags&2097155)===0)throw new y.ErrnoError(28);y.doTruncate(f,f.node,l)},utime(o,l,f){var m=y.lookupPath(o,{follow:!0}),E=m.node,T=y.checkOpExists(E.node_ops.setattr,63);T(E,{atime:l,mtime:f})},open(o,l,f=438){if(o==="")throw new y.ErrnoError(44);l=Ie(l),l&64?f=f&4095|32768:f=0;var m,E;if(typeof o=="object")m=o;else{E=o.endsWith("/");var T=y.lookupPath(o,{follow:!(l&131072),noent_okay:!0});m=T.node,o=T.path}var I=!1;if(l&64)if(m){if(l&128)throw new y.ErrnoError(20)}else{if(E)throw new y.ErrnoError(31);m=y.mknod(o,f|511,0),I=!0}if(!m)throw new y.ErrnoError(44);if(y.isChrdev(m.mode)&&(l&=-513),l&65536&&!y.isDir(m.mode))throw new y.ErrnoError(54);if(!I){var R=y.mayOpen(m,l);if(R)throw new y.ErrnoError(R)}l&512&&!I&&y.truncate(m,0),l&=-131713;var N=y.createStream({node:m,path:y.getPath(m),flags:l,seekable:!0,position:0,stream_ops:m.stream_ops,ungotten:[],error:!1});return N.stream_ops.open&&N.stream_ops.open(N),I&&y.chmod(m,f&511),N},close(o){if(y.isClosed(o))throw new y.ErrnoError(8);o.getdents&&(o.getdents=null);try{o.stream_ops.close&&o.stream_ops.close(o)}catch(l){throw l}finally{y.closeStream(o.fd)}o.fd=null},isClosed(o){return o.fd===null},llseek(o,l,f){if(y.isClosed(o))throw new y.ErrnoError(8);if(!o.seekable||!o.stream_ops.llseek)throw new y.ErrnoError(70);if(f!=0&&f!=1&&f!=2)throw new y.ErrnoError(28);return o.position=o.stream_ops.llseek(o,l,f),o.ungotten=[],o.position},read(o,l,f,m,E){if(m<0||E<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===1)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.read)throw new y.ErrnoError(28);var T=typeof E<"u";if(!T)E=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var I=o.stream_ops.read(o,l,f,m,E);return T||(o.position+=I),I},write(o,l,f,m,E,T){if(m<0||E<0)throw new y.ErrnoError(28);if(y.isClosed(o))throw new y.ErrnoError(8);if((o.flags&2097155)===0)throw new y.ErrnoError(8);if(y.isDir(o.node.mode))throw new y.ErrnoError(31);if(!o.stream_ops.write)throw new y.ErrnoError(28);o.seekable&&o.flags&1024&&y.llseek(o,0,2);var I=typeof E<"u";if(!I)E=o.position;else if(!o.seekable)throw new y.ErrnoError(70);var R=o.stream_ops.write(o,l,f,m,E,T);return I||(o.position+=R),R},mmap(o,l,f,m,E){if((m&2)!==0&&(E&2)===0&&(o.flags&2097155)!==2)throw new y.ErrnoError(2);if((o.flags&2097155)===1)throw new y.ErrnoError(2);if(!o.stream_ops.mmap)throw new y.ErrnoError(43);if(!l)throw new y.ErrnoError(28);return o.stream_ops.mmap(o,l,f,m,E)},msync(o,l,f,m,E){return o.stream_ops.msync?o.stream_ops.msync(o,l,f,m,E):0},ioctl(o,l,f){if(!o.stream_ops.ioctl)throw new y.ErrnoError(59);return o.stream_ops.ioctl(o,l,f)},readFile(o,l={}){l.flags=l.flags??0,l.encoding=l.encoding??"binary",l.encoding!=="utf8"&&l.encoding!=="binary"&&q(`Invalid encoding type "${l.encoding}"`);var f=y.open(o,l.flags),m=y.stat(o),E=m.size,T=new Uint8Array(E);return y.read(f,T,0,E,0),l.encoding==="utf8"&&(T=pe(T)),y.close(f),T},writeFile(o,l,f={}){f.flags=f.flags??577;var m=y.open(o,f.flags,f.mode);l=be(l),y.write(m,l,0,l.byteLength,void 0,f.canOwn),y.close(m)},cwd:()=>y.currentPath,chdir(o){var l=y.lookupPath(o,{follow:!0});if(l.node===null)throw new y.ErrnoError(44);if(!y.isDir(l.node.mode))throw new y.ErrnoError(54);var f=y.nodePermissions(l.node,"x");if(f)throw new y.ErrnoError(f);y.currentPath=l.path},createDefaultDirectories(){y.mkdir("/tmp"),y.mkdir("/home"),y.mkdir("/home/web_user")},createDefaultDevices(){y.mkdir("/dev"),y.registerDevice(y.makedev(1,3),{read:()=>0,write:(m,E,T,I,R)=>I,llseek:()=>0}),y.mkdev("/dev/null",y.makedev(1,3)),Dt.register(y.makedev(5,0),Dt.default_tty_ops),Dt.register(y.makedev(6,0),Dt.default_tty1_ops),y.mkdev("/dev/tty",y.makedev(5,0)),y.mkdev("/dev/tty1",y.makedev(6,0));var o=new Uint8Array(1024),l=0,f=()=>(l===0&&(Vt(o),l=o.byteLength),o[--l]);y.createDevice("/dev","random",f),y.createDevice("/dev","urandom",f),y.mkdir("/dev/shm"),y.mkdir("/dev/shm/tmp")},createSpecialDirectories(){y.mkdir("/proc");var o=y.mkdir("/proc/self");y.mkdir("/proc/self/fd"),y.mount({mount(){var l=y.createNode(o,"fd",16895,73);return l.stream_ops={llseek:vt.stream_ops.llseek},l.node_ops={lookup(f,m){var E=+m,T=y.getStreamChecked(E),I={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>T.path},id:E+1};return I.parent=I,I},readdir(){return Array.from(y.streams.entries()).filter(([f,m])=>m).map(([f,m])=>f.toString())}},l}},{},"/proc/self/fd")},createStandardStreams(o,l,f){o?y.createDevice("/dev","stdin",o):y.symlink("/dev/tty","/dev/stdin"),l?y.createDevice("/dev","stdout",null,l):y.symlink("/dev/tty","/dev/stdout"),f?y.createDevice("/dev","stderr",null,f):y.symlink("/dev/tty1","/dev/stderr");var m=y.open("/dev/stdin",0),E=y.open("/dev/stdout",1),T=y.open("/dev/stderr",1)},staticInit(){y.nameTable=new Array(4096),y.mount(vt,{},"/"),y.createDefaultDirectories(),y.createDefaultDevices(),y.createSpecialDirectories(),y.filesystems={MEMFS:vt}},init(o,l,f){y.initialized=!0,o??=e.stdin,l??=e.stdout,f??=e.stderr,y.createStandardStreams(o,l,f)},quit(){y.initialized=!1;for(var o of y.streams)o&&y.close(o)},findObject(o,l){var f=y.analyzePath(o,l);return f.exists?f.object:null},analyzePath(o,l){try{var f=y.lookupPath(o,{follow:!l});o=f.path}catch{}var m={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var f=y.lookupPath(o,{parent:!0});m.parentExists=!0,m.parentPath=f.path,m.parentObject=f.node,m.name=wt.basename(o),f=y.lookupPath(o,{follow:!l}),m.exists=!0,m.path=f.path,m.object=f.node,m.name=f.node.name,m.isRoot=f.path==="/"}catch(E){m.error=E.errno}return m},createPath(o,l,f,m){o=typeof o=="string"?o:y.getPath(o);for(var E=l.split("/").reverse();E.length;){var T=E.pop();if(T){var I=wt.join2(o,T);try{y.mkdir(I)}catch(R){if(R.errno!=20)throw R}o=I}}return I},createFile(o,l,f,m,E){var T=wt.join2(typeof o=="string"?o:y.getPath(o),l),I=Gt(m,E);return y.create(T,I)},createDataFile(o,l,f,m,E,T){var I=l;o&&(o=typeof o=="string"?o:y.getPath(o),I=l?wt.join2(o,l):o);var R=Gt(m,E),N=y.create(I,R);if(f){f=be(f),y.chmod(N,R|146);var tt=y.open(N,577);y.write(tt,f,0,f.length,0,T),y.close(tt),y.chmod(N,R)}},createDevice(o,l,f,m){var E=wt.join2(typeof o=="string"?o:y.getPath(o),l),T=Gt(!!f,!!m);y.createDevice.major??=64;var I=y.makedev(y.createDevice.major++,0);return y.registerDevice(I,{open(R){R.seekable=!1},close(R){m?.buffer?.length&&m(10)},read(R,N,tt,rt,Et){for(var mt=0,ut=0;ut<rt;ut++){var Mt;try{Mt=f()}catch{throw new y.ErrnoError(29)}if(Mt===void 0&&mt===0)throw new y.ErrnoError(6);if(Mt==null)break;mt++,N[tt+ut]=Mt}return mt&&(R.node.atime=Date.now()),mt},write(R,N,tt,rt,Et){for(var mt=0;mt<rt;mt++)try{m(N[tt+mt])}catch{throw new y.ErrnoError(29)}return rt&&(R.node.mtime=R.node.ctime=Date.now()),mt}}),y.mkdev(E,T,I)},forceLoadFile(o){if(o.isDevice||o.isFolder||o.link||o.contents)return!0;if(globalThis.XMLHttpRequest)q("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");else try{o.contents=x(o.url)}catch{throw new y.ErrnoError(29)}},createLazyFile(o,l,f,m,E){class T{lengthKnown=!1;chunks=[];get(mt){if(!(mt>this.length-1||mt<0)){var ut=mt%this.chunkSize,Mt=mt/this.chunkSize|0;return this.getter(Mt)[ut]}}setDataGetter(mt){this.getter=mt}cacheLength(){var mt=new XMLHttpRequest;mt.open("HEAD",f,!1),mt.send(null),mt.status>=200&&mt.status<300||mt.status===304||q("Couldn't load "+f+". Status: "+mt.status);var ut=Number(mt.getResponseHeader("Content-length")),Mt,Ot=(Mt=mt.getResponseHeader("Accept-Ranges"))&&Mt==="bytes",ee=(Mt=mt.getResponseHeader("Content-Encoding"))&&Mt==="gzip",Jt=1024*1024;Ot||(Jt=ut);var de=(Re,Je)=>{Re>Je&&q(`invalid range (${Re}, ${Je}) or no bytes requested!`),Je>ut-1&&q(`only ${ut} bytes available! programmer error!`);var ne=new XMLHttpRequest;return ne.open("GET",f,!1),ut!==Jt&&ne.setRequestHeader("Range","bytes="+Re+"-"+Je),ne.responseType="arraybuffer",ne.overrideMimeType&&ne.overrideMimeType("text/plain; charset=x-user-defined"),ne.send(null),ne.status>=200&&ne.status<300||ne.status===304||q("Couldn't load "+f+". Status: "+ne.status),ne.response!==void 0?new Uint8Array(ne.response||[]):Fe(ne.responseText??"",!0)},oe=this;oe.setDataGetter(Re=>{var Je=Re*Jt,ne=(Re+1)*Jt-1;return ne=Math.min(ne,ut-1),typeof oe.chunks[Re]>"u"&&(oe.chunks[Re]=de(Je,ne)),typeof oe.chunks[Re]>"u"&&q("doXHR failed!"),oe.chunks[Re]}),(ee||!ut)&&(Jt=ut=1,ut=this.getter(0).length,Jt=ut,M("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ut,this._chunkSize=Jt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(globalThis.XMLHttpRequest){r||q("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var I=new T,R={isDevice:!1,contents:I}}else var R={isDevice:!1,url:f};var N=y.createFile(o,l,R,m,E);R.contents?N.contents=R.contents:R.url&&(N.contents=null,N.url=R.url),Object.defineProperties(N,{usedBytes:{get:function(){return this.contents.length}}});var tt={};for(let[Et,mt]of Object.entries(N.stream_ops))tt[Et]=(...ut)=>(y.forceLoadFile(N),mt(...ut));function rt(Et,mt,ut,Mt,Ot){var ee=Et.node.contents;if(Ot>=ee.length)return 0;var Jt=Math.min(ee.length-Ot,Mt);if(ee.slice)for(var de=0;de<Jt;de++)mt[ut+de]=ee[Ot+de];else for(var de=0;de<Jt;de++)mt[ut+de]=ee.get(Ot+de);return Jt}return tt.read=(Et,mt,ut,Mt,Ot)=>(y.forceLoadFile(N),rt(Et,mt,ut,Mt,Ot)),tt.mmap=(Et,mt,ut,Mt,Ot)=>{y.forceLoadFile(N);var ee=le(mt);if(!ee)throw new y.ErrnoError(48);return rt(Et,$,ee,mt,ut),{ptr:ee,allocated:!0}},N.stream_ops=tt,N}},Ft=(o,l,f)=>(o>>>=0,o?pe(xt,o,l,f):""),Ut={currentUmask:18,calculateAt(o,l,f){if(wt.isAbs(l))return l;var m;if(o===-100)m=y.cwd();else{var E=Ut.getStreamFromFD(o);m=E.path}if(l.length==0){if(!f)throw new y.ErrnoError(44);return m}return m+"/"+l},writeStat(o,l){Q[o>>>2>>>0]=l.dev,Q[o+4>>>2>>>0]=l.mode,Q[o+8>>>2>>>0]=l.nlink,Q[o+12>>>2>>>0]=l.uid,Q[o+16>>>2>>>0]=l.gid,Q[o+20>>>2>>>0]=l.rdev,G[o+24>>>3>>>0]=BigInt(l.size),j[o+32>>>2>>>0]=4096,j[o+36>>>2>>>0]=l.blocks;var f=l.atime.getTime(),m=l.mtime.getTime(),E=l.ctime.getTime();return G[o+40>>>3>>>0]=BigInt(Math.floor(f/1e3)),Q[o+48>>>2>>>0]=f%1e3*1e3*1e3,G[o+56>>>3>>>0]=BigInt(Math.floor(m/1e3)),Q[o+64>>>2>>>0]=m%1e3*1e3*1e3,G[o+72>>>3>>>0]=BigInt(Math.floor(E/1e3)),Q[o+80>>>2>>>0]=E%1e3*1e3*1e3,G[o+88>>>3>>>0]=BigInt(l.ino),0},writeStatFs(o,l){Q[o+4>>>2>>>0]=l.bsize,Q[o+60>>>2>>>0]=l.bsize,G[o+8>>>3>>>0]=BigInt(l.blocks),G[o+16>>>3>>>0]=BigInt(l.bfree),G[o+24>>>3>>>0]=BigInt(l.bavail),G[o+32>>>3>>>0]=BigInt(l.files),G[o+40>>>3>>>0]=BigInt(l.ffree),Q[o+48>>>2>>>0]=l.fsid,Q[o+64>>>2>>>0]=l.flags,Q[o+56>>>2>>>0]=l.namelen},doMsync(o,l,f,m,E){if(!y.isFile(l.node.mode))throw new y.ErrnoError(43);if(m&2)return 0;var T=xt.slice(o,o+f);y.msync(l,T,E,f,m)},getStreamFromFD(o){var l=y.getStreamChecked(o);return l},varargs:void 0,getStr(o){var l=Ft(o);return l}};function _i(o,l,f){f>>>=0,Ut.varargs=f;try{var m=Ut.getStreamFromFD(o);switch(l){case 0:{var E=Nt();if(E<0)return-28;for(;y.streams[E];)E++;var T;return T=y.dupStream(m,E),T.fd}case 1:case 2:return 0;case 3:return m.flags;case 4:{var E=Nt(),I=289792;return m.flags=m.flags&~I|E&I,0}case 12:{var E=Lt(),R=0;return At[E+R>>>1>>>0]=2,0}case 13:case 14:return 0}return-28}catch(N){if(typeof y>"u"||N.name!=="ErrnoError")throw N;return-N.errno}}function ur(o,l){l>>>=0;try{return Ut.writeStat(l,y.fstat(o))}catch(f){if(typeof y>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}function hr(o,l,f){f>>>=0,Ut.varargs=f;try{var m=Ut.getStreamFromFD(o);switch(l){case 21509:return m.tty?0:-59;case 21505:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tcgets){var E=m.tty.ops.ioctl_tcgets(m),T=Lt();j[T>>>2>>>0]=E.c_iflag||0,j[T+4>>>2>>>0]=E.c_oflag||0,j[T+8>>>2>>>0]=E.c_cflag||0,j[T+12>>>2>>>0]=E.c_lflag||0;for(var I=0;I<32;I++)$[T+I+17>>>0]=E.c_cc[I]||0;return 0}return 0}case 21510:case 21511:case 21512:return m.tty?0:-59;case 21506:case 21507:case 21508:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tcsets){for(var T=Lt(),R=j[T>>>2>>>0],N=j[T+4>>>2>>>0],tt=j[T+8>>>2>>>0],rt=j[T+12>>>2>>>0],Et=[],I=0;I<32;I++)Et.push($[T+I+17>>>0]);return m.tty.ops.ioctl_tcsets(m.tty,l,{c_iflag:R,c_oflag:N,c_cflag:tt,c_lflag:rt,c_cc:Et})}return 0}case 21519:{if(!m.tty)return-59;var T=Lt();return j[T>>>2>>>0]=0,0}case 21520:return m.tty?-28:-59;case 21537:case 21531:{var T=Lt();return y.ioctl(m,l,T)}case 21523:{if(!m.tty)return-59;if(m.tty.ops.ioctl_tiocgwinsz){var mt=m.tty.ops.ioctl_tiocgwinsz(m.tty),T=Lt();At[T>>>1>>>0]=mt[0],At[T+2>>>1>>>0]=mt[1]}return 0}case 21524:return m.tty?0:-59;case 21515:return m.tty?0:-59;default:return-28}}catch(ut){if(typeof y>"u"||ut.name!=="ErrnoError")throw ut;return-ut.errno}}function $n(o,l){o>>>=0,l>>>=0;try{return o=Ut.getStr(o),Ut.writeStat(l,y.lstat(o))}catch(f){if(typeof y>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}function fr(o,l,f,m){l>>>=0,f>>>=0;try{l=Ut.getStr(l);var E=m&256,T=m&4096;return m=m&-6401,l=Ut.calculateAt(o,l,T),Ut.writeStat(f,E?y.lstat(l):y.stat(l))}catch(I){if(typeof y>"u"||I.name!=="ErrnoError")throw I;return-I.errno}}function pr(o,l,f,m){l>>>=0,m>>>=0,Ut.varargs=m;try{l=Ut.getStr(l),l=Ut.calculateAt(o,l);var E=m?Nt():0;return f&64&&(E&=~Ut.currentUmask),y.open(l,f,E).fd}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function mi(o,l){o>>>=0,l>>>=0;try{return o=Ut.getStr(o),Ut.writeStat(l,y.stat(o))}catch(f){if(typeof y>"u"||f.name!=="ErrnoError")throw f;return-f.errno}}var $e=()=>q(""),Ht=o=>{o>>>=0;for(var l="";;){var f=xt[o++>>>0];if(!f)return l;l+=String.fromCharCode(f)}},qe={},Ke={},Tn={},bn=class extends Error{constructor(l){super(l),this.name="BindingError"}},It=o=>{throw new bn(o)};function qn(o,l,f={}){var m=l.name;if(o||It(`type "${m}" must have a positive integer typeid pointer`),Ke.hasOwnProperty(o)){if(f.ignoreDuplicateRegistrations)return;It(`Cannot register type '${m}' twice`)}if(Ke[o]=l,delete Tn[o],qe.hasOwnProperty(o)){var E=qe[o];delete qe[o],E.forEach(T=>T())}}function ce(o,l,f={}){return qn(o,l,f)}var Kn=(o,l,f)=>{switch(l){case 1:return f?m=>$[m>>>0]:m=>xt[m>>>0];case 2:return f?m=>At[m>>>1>>>0]:m=>ft[m>>>1>>>0];case 4:return f?m=>j[m>>>2>>>0]:m=>Q[m>>>2>>>0];case 8:return f?m=>G[m>>>3>>>0]:m=>yt[m>>>3>>>0];default:throw new TypeError(`invalid integer width (${l}): ${o}`)}},ka=function(o,l,f,m,E){o>>>=0,l>>>=0,f>>>=0,l=Ht(l);let T=m===0n,I=R=>R;if(T){let R=f*8;I=N=>BigInt.asUintN(R,N),E=I(E)}ce(o,{name:l,fromWireType:I,toWireType:(R,N)=>(typeof N=="number"&&(N=BigInt(N)),N),readValueFromPointer:Kn(l,f,!T),destructorFunction:null})};function Wa(o,l,f,m){o>>>=0,l>>>=0,l=Ht(l),ce(o,{name:l,fromWireType:function(E){return!!E},toWireType:function(E,T){return T?f:m},readValueFromPointer:function(E){return this.fromWireType(xt[E>>>0])},destructorFunction:null})}var za=o=>({count:o.count,deleteScheduled:o.deleteScheduled,preservePointerOnDelete:o.preservePointerOnDelete,ptr:o.ptr,ptrType:o.ptrType,smartPtr:o.smartPtr,smartPtrType:o.smartPtrType}),_r=o=>{function l(f){return f.$$.ptrType.registeredClass.name}It(l(o)+" instance already deleted")},mr=!1,Bs=o=>{},Ya=o=>{o.smartPtr?o.smartPtrType.rawDestructor(o.smartPtr):o.ptrType.registeredClass.rawDestructor(o.ptr)},Gs=o=>{o.count.value-=1;var l=o.count.value===0;l&&Ya(o)},Zn=o=>globalThis.FinalizationRegistry?(mr=new FinalizationRegistry(l=>{Gs(l.$$)}),Zn=l=>{var f=l.$$,m=!!f.smartPtr;if(m){var E={$$:f};mr.register(l,E,l)}return l},Bs=l=>mr.unregister(l),Zn(o)):(Zn=l=>l,o),gi=[],Va=()=>{for(;gi.length;){var o=gi.pop();o.$$.deleteScheduled=!1,o.delete()}},ks,Ha=()=>{let o=yi.prototype;Object.assign(o,{isAliasOf(f){if(!(this instanceof yi)||!(f instanceof yi))return!1;var m=this.$$.ptrType.registeredClass,E=this.$$.ptr;f.$$=f.$$;for(var T=f.$$.ptrType.registeredClass,I=f.$$.ptr;m.baseClass;)E=m.upcast(E),m=m.baseClass;for(;T.baseClass;)I=T.upcast(I),T=T.baseClass;return m===T&&E===I},clone(){if(this.$$.ptr||_r(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var f=Zn(Object.create(Object.getPrototypeOf(this),{$$:{value:za(this.$$)}}));return f.$$.count.value+=1,f.$$.deleteScheduled=!1,f},delete(){this.$$.ptr||_r(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),Bs(this),Gs(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||_r(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&It("Object already scheduled for deletion"),gi.push(this),gi.length===1&&ks&&ks(Va),this.$$.deleteScheduled=!0,this}});let l=Symbol.dispose;l&&(o[l]=o.delete)};function yi(){}var vi=(o,l)=>Object.defineProperty(l,"name",{value:o}),Ws={},Xa=(o,l,f)=>{if(o[l].overloadTable===void 0){var m=o[l];o[l]=function(...E){return o[l].overloadTable.hasOwnProperty(E.length)||It(`Function '${f}' called with an invalid number of arguments (${E.length}) - expects one of (${o[l].overloadTable})!`),o[l].overloadTable[E.length].apply(this,E)},o[l].overloadTable=[],o[l].overloadTable[m.argCount]=m}},Jn=(o,l,f)=>{e.hasOwnProperty(o)?((f===void 0||e[o].overloadTable!==void 0&&e[o].overloadTable[f]!==void 0)&&It(`Cannot register public name '${o}' twice`),Xa(e,o,o),e[o].overloadTable.hasOwnProperty(f)&&It(`Cannot register multiple overloads of a function with the same number of arguments (${f})!`),e[o].overloadTable[f]=l):(e[o]=l,e[o].argCount=f)},$a=48,qa=57,Ka=o=>{o=o.replace(/[^a-zA-Z0-9_]/g,"$");var l=o.charCodeAt(0);return l>=$a&&l<=qa?`_${o}`:o};function Za(o,l,f,m,E,T,I,R){this.name=o,this.constructor=l,this.instancePrototype=f,this.rawDestructor=m,this.baseClass=E,this.getActualType=T,this.upcast=I,this.downcast=R,this.pureVirtualFunctions=[]}var xi=(o,l,f)=>{for(;l!==f;)l.upcast||It(`Expected null or instance of ${f.name}, got an instance of ${l.name}`),o=l.upcast(o),l=l.baseClass;return o},gr=o=>{if(o===null)return"null";var l=typeof o;return l==="object"||l==="array"||l==="function"?o.toString():""+o};function Ja(o,l){if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;l.$$||It(`Cannot pass "${gr(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`);var f=l.$$.ptrType.registeredClass,m=xi(l.$$.ptr,f,this.registeredClass);return m}function Qa(o,l){var f;if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),this.isSmartPointer?(f=this.rawConstructor(),o!==null&&o.push(this.rawDestructor,f),f):0;(!l||!l.$$)&&It(`Cannot pass "${gr(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&l.$$.ptrType.isConst&&It(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);var m=l.$$.ptrType.registeredClass;if(f=xi(l.$$.ptr,m,this.registeredClass),this.isSmartPointer)switch(l.$$.smartPtr===void 0&&It("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:l.$$.smartPtrType===this?f=l.$$.smartPtr:It(`Cannot convert argument of type ${l.$$.smartPtrType?l.$$.smartPtrType.name:l.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:f=l.$$.smartPtr;break;case 2:if(l.$$.smartPtrType===this)f=l.$$.smartPtr;else{var E=l.clone();f=this.rawShare(f,xe.toHandle(()=>E.delete())),o!==null&&o.push(this.rawDestructor,f)}break;default:It("Unsupported sharing policy")}return f}function ja(o,l){if(l===null)return this.isReference&&It(`null is not a valid ${this.name}`),0;l.$$||It(`Cannot pass "${gr(l)}" as a ${this.name}`),l.$$.ptr||It(`Cannot pass deleted object as a pointer of type ${this.name}`),l.$$.ptrType.isConst&&It(`Cannot convert argument of type ${l.$$.ptrType.name} to parameter type ${this.name}`);var f=l.$$.ptrType.registeredClass,m=xi(l.$$.ptr,f,this.registeredClass);return m}function Ei(o){return this.fromWireType(Q[o>>>2>>>0])}var zs=(o,l,f)=>{if(l===f)return o;if(f.baseClass===void 0)return null;var m=zs(o,l,f.baseClass);return m===null?null:f.downcast(m)},tl={},el=(o,l)=>{for(l===void 0&&It("ptr should not be undefined");o.baseClass;)l=o.upcast(l),o=o.baseClass;return l},nl=(o,l)=>(l=el(o,l),tl[l]),il=class extends Error{constructor(l){super(l),this.name="InternalError"}},Mi=o=>{throw new il(o)},Ai=(o,l)=>{(!l.ptrType||!l.ptr)&&Mi("makeClassHandle requires ptr and ptrType");var f=!!l.smartPtrType,m=!!l.smartPtr;return f!==m&&Mi("Both smartPtrType and smartPtr must be specified"),l.count={value:1},Zn(Object.create(o,{$$:{value:l,writable:!0}}))};function rl(o){var l=this.getPointee(o);if(!l)return this.destructor(o),null;var f=nl(this.registeredClass,l);if(f!==void 0){if(f.$$.count.value===0)return f.$$.ptr=l,f.$$.smartPtr=o,f.clone();var m=f.clone();return this.destructor(o),m}function E(){return this.isSmartPointer?Ai(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:l,smartPtrType:this,smartPtr:o}):Ai(this.registeredClass.instancePrototype,{ptrType:this,ptr:o})}var T=this.registeredClass.getActualType(l),I=Ws[T];if(!I)return E.call(this);var R;this.isConst?R=I.constPointerType:R=I.pointerType;var N=zs(l,this.registeredClass,R.registeredClass);return N===null?E.call(this):this.isSmartPointer?Ai(R.registeredClass.instancePrototype,{ptrType:R,ptr:N,smartPtrType:this,smartPtr:o}):Ai(R.registeredClass.instancePrototype,{ptrType:R,ptr:N})}var sl=()=>{Object.assign(Si.prototype,{getPointee(o){return this.rawGetPointee&&(o=this.rawGetPointee(o)),o},destructor(o){this.rawDestructor?.(o)},readValueFromPointer:Ei,fromWireType:rl})};function Si(o,l,f,m,E,T,I,R,N,tt,rt){this.name=o,this.registeredClass=l,this.isReference=f,this.isConst=m,this.isSmartPointer=E,this.pointeeType=T,this.sharingPolicy=I,this.rawGetPointee=R,this.rawConstructor=N,this.rawShare=tt,this.rawDestructor=rt,!E&&l.baseClass===void 0?m?(this.toWireType=Ja,this.destructorFunction=null):(this.toWireType=ja,this.destructorFunction=null):this.toWireType=Qa}var Ys=(o,l,f)=>{e.hasOwnProperty(o)||Mi("Replacing nonexistent public symbol"),e[o].overloadTable!==void 0&&f!==void 0?e[o].overloadTable[f]=l:(e[o]=l,e[o].argCount=f)},Vs=[],Hs=o=>{var l=Vs[o];return l||(Vs[o]=l=so.get(o)),l},ol=(o,l,f=[],m=!1)=>{var E=Hs(l),T=E(...f);function I(R){return o[0]=="p"?R>>>0:R}return I(T)},al=(o,l,f=!1)=>(...m)=>ol(o,l,m,f),_n=(o,l,f=!1)=>{o=Ht(o);function m(){if(o.includes("p"))return al(o,l,f);var T=Hs(l);return T}var E=m();return typeof E!="function"&&It(`unknown function pointer with signature ${o}: ${l}`),E};class ll extends Error{}var Xs=o=>{var l=eo(o),f=Ht(l);return Ze(l),f},Ti=(o,l)=>{var f=[],m={};function E(T){if(!m[T]&&!Ke[T]){if(Tn[T]){Tn[T].forEach(E);return}f.push(T),m[T]=!0}}throw l.forEach(E),new ll(`${o}: `+f.map(Xs).join([", "]))},bi=(o,l,f)=>{o.forEach(R=>Tn[R]=l);function m(R){var N=f(R);N.length!==o.length&&Mi("Mismatched type converter count");for(var tt=0;tt<o.length;++tt)ce(o[tt],N[tt])}var E=new Array(l.length),T=[],I=0;for(let[R,N]of l.entries())Ke.hasOwnProperty(N)?E[R]=Ke[N]:(T.push(N),qe.hasOwnProperty(N)||(qe[N]=[]),qe[N].push(()=>{E[R]=Ke[N],++I,I===T.length&&m(E)}));T.length===0&&m(E)};function cl(o,l,f,m,E,T,I,R,N,tt,rt,Et,mt){o>>>=0,l>>>=0,f>>>=0,m>>>=0,E>>>=0,T>>>=0,I>>>=0,R>>>=0,N>>>=0,tt>>>=0,rt>>>=0,Et>>>=0,mt>>>=0,rt=Ht(rt),T=_n(E,T),R&&=_n(I,R),tt&&=_n(N,tt),mt=_n(Et,mt);var ut=Ka(rt);Jn(ut,function(){Ti(`Cannot construct ${rt} due to unbound types`,[m])}),bi([o,l,f],m?[m]:[],Mt=>{Mt=Mt[0];var Ot,ee;m?(Ot=Mt.registeredClass,ee=Ot.instancePrototype):ee=yi.prototype;var Jt=vi(rt,function(...Sr){if(Object.getPrototypeOf(this)!==de)throw new bn(`Use 'new' to construct ${rt}`);if(oe.constructor_body===void 0)throw new bn(`${rt} has no accessible constructor`);var ao=oe.constructor_body[Sr.length];if(ao===void 0)throw new bn(`Tried to invoke ctor of ${rt} with invalid number of parameters (${Sr.length}) - expected (${Object.keys(oe.constructor_body).toString()}) parameters instead!`);return ao.apply(this,Sr)}),de=Object.create(ee,{constructor:{value:Jt}});Jt.prototype=de;var oe=new Za(rt,Jt,de,mt,Ot,T,R,tt);oe.baseClass&&(oe.baseClass.__derivedClasses??=[],oe.baseClass.__derivedClasses.push(oe));var Re=new Si(rt,oe,!0,!1,!1),Je=new Si(rt+"*",oe,!1,!1,!1),ne=new Si(rt+" const*",oe,!1,!0,!1);return Ws[o]={pointerType:Je,constPointerType:ne},Ys(ut,Jt),[Re,Je,ne]})}var yr=o=>{for(;o.length;){var l=o.pop(),f=o.pop();f(l)}},$s=(o,l,f)=>(o instanceof Object||It(`${f} with invalid "this": ${o}`),o instanceof l.registeredClass.constructor||It(`${f} incompatible with "this" of type ${o.constructor.name}`),o.$$.ptr||It(`cannot call emscripten binding method ${f} on deleted object`),xi(o.$$.ptr,o.$$.ptrType.registeredClass,l.registeredClass)),dl=function(o,l,f,m,E,T,I,R,N,tt){o>>>=0,l>>>=0,f>>>=0,m>>>=0,E>>>=0,T>>>=0,I>>>=0,R>>>=0,N>>>=0,tt>>>=0,l=Ht(l),E=_n(m,E),bi([],[o],rt=>{rt=rt[0];var Et=`${rt.name}.${l}`,mt={get(){Ti(`Cannot access ${Et} due to unbound types`,[f,I])},enumerable:!0,configurable:!0};return N?mt.set=()=>Ti(`Cannot access ${Et} due to unbound types`,[f,I]):mt.set=ut=>It(Et+" is a read-only property"),Object.defineProperty(rt.registeredClass.instancePrototype,l,mt),bi([],N?[f,I]:[f],ut=>{var Mt=ut[0],Ot={get(){var Jt=$s(this,rt,Et+" getter");return Mt.fromWireType(E(T,Jt))},enumerable:!0};if(N){N=_n(R,N);var ee=ut[1];Ot.set=function(Jt){var de=$s(this,rt,Et+" setter"),oe=[];N(tt,de,ee.toWireType(oe,Jt)),yr(oe)}}return Object.defineProperty(rt.registeredClass.instancePrototype,l,Ot),[]}),[]})},qs=[],on=[0,1,,1,null,1,!0,1,!1,1];function vr(o){if(o>>>=0,o>9&&--on[o+1]===0){var l=on[o];on[o]=void 0,qs.push(o)}}var xe={toValue:o=>(o||It(`Cannot use deleted val. handle = ${o}`),on[o]),toHandle:o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let l=qs.pop()||on.length;return on[l]=o,on[l+1]=1,l}}}},ul={name:"emscripten::val",fromWireType:o=>{var l=xe.toValue(o);return vr(o),l},toWireType:(o,l)=>xe.toHandle(l),readValueFromPointer:Ei,destructorFunction:null};function hl(o){return o>>>=0,ce(o,ul)}var xr=(o,l,f)=>{switch(l){case 1:return f?function(m){return this.fromWireType($[m>>>0])}:function(m){return this.fromWireType(xt[m>>>0])};case 2:return f?function(m){return this.fromWireType(At[m>>>1>>>0])}:function(m){return this.fromWireType(ft[m>>>1>>>0])};case 4:return f?function(m){return this.fromWireType(j[m>>>2>>>0])}:function(m){return this.fromWireType(Q[m>>>2>>>0])};default:throw new TypeError(`invalid integer width (${l}): ${o}`)}};function fl(o){return o===0?"object":o===1?"number":"string"}function pl(o,l,f,m,E){o>>>=0,l>>>=0,f>>>=0,l=Ht(l);let T=fl(E);switch(T){case"object":{let tt=function(){};tt.values={},ce(o,{name:l,constructor:tt,valueType:T,fromWireType:function(rt){return this.constructor.values[rt]},toWireType:(rt,Et)=>Et.value,readValueFromPointer:xr(l,f,m),destructorFunction:null}),Jn(l,tt);break}case"number":{var I={};ce(o,{name:l,keysMap:I,valueType:T,fromWireType:tt=>tt,toWireType:(tt,rt)=>rt,readValueFromPointer:xr(l,f,m),destructorFunction:null}),Jn(l,I),delete e[l].argCount;break}case"string":{var R={},N={},I={};ce(o,{name:l,valuesMap:R,reverseMap:N,keysMap:I,valueType:T,fromWireType:function(rt){return this.reverseMap[rt]},toWireType:function(rt,Et){return this.valuesMap[Et]},readValueFromPointer:xr(l,f,m),destructorFunction:null}),Jn(l,I),delete e[l].argCount;break}}}var Ks=(o,l)=>{var f=Ke[o];return f===void 0&&It(`${l} has unknown type ${Xs(o)}`),f};function _l(o,l,f){o>>>=0,l>>>=0;var m=Ks(o,"enum");switch(l=Ht(l),m.valueType){case"object":{var E=m.constructor,T=Object.create(m.constructor.prototype,{value:{value:f},constructor:{value:vi(`${m.name}_${l}`,function(){})}});E.values[f]=T,E[l]=T;break}case"number":{m.keysMap[l]=f;break}case"string":{m.valuesMap[l]=f,m.reverseMap[f]=l,m.keysMap[l]=l;break}}}var ml=(o,l)=>{switch(l){case 4:return function(f){return this.fromWireType(D[f>>>2>>>0])};case 8:return function(f){return this.fromWireType(ot[f>>>3>>>0])};default:throw new TypeError(`invalid float width (${l}): ${o}`)}},gl=function(o,l,f){o>>>=0,l>>>=0,f>>>=0,l=Ht(l),ce(o,{name:l,fromWireType:m=>m,toWireType:(m,E)=>E,readValueFromPointer:ml(l,f),destructorFunction:null})};function Zs(o){for(var l=1;l<o.length;++l)if(o[l]!==null&&o[l].destructorFunction===void 0)return!0;return!1}function yl(o,l,f,m){var E=Zs(o),T=o.length-2,I=[],R=["fn"];l&&R.push("thisWired");for(var N=0;N<T;++N)I.push(`arg${N}`),R.push(`arg${N}Wired`);I=I.join(","),R=R.join(",");var tt=`return function (${I}) {
`;E&&(tt+=`var destructors = [];
`);var rt=E?"destructors":"null",Et=["humanName","throwBindingError","invoker","fn","runDestructors","fromRetWire","toClassParamWire"];l&&(tt+=`var thisWired = toClassParamWire(${rt}, this);
`);for(var N=0;N<T;++N){var mt=`toArg${N}Wire`;tt+=`var arg${N}Wired = ${mt}(${rt}, arg${N});
`,Et.push(mt)}if(tt+=(f||m?"var rv = ":"")+`invoker(${R});
`,E)tt+=`runDestructors(destructors);
`;else for(var N=l?1:2;N<o.length;++N){var ut=N===1?"thisWired":"arg"+(N-2)+"Wired";o[N].destructorFunction!==null&&(tt+=`${ut}_dtor(${ut});
`,Et.push(`${ut}_dtor`))}return f&&(tt+=`var ret = fromRetWire(rv);
return ret;
`),tt+=`}
`,new Function(Et,tt)}function vl(o,l,f,m,E,T){var I=l.length;I<2&&It("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var R=l[1]!==null&&f!==null,N=Zs(l),tt=!l[0].isVoid,rt=l[0],Et=l[1],mt=[o,It,m,E,yr,rt.fromWireType.bind(rt),Et?.toWireType.bind(Et)],ut=2;ut<I;++ut){var Mt=l[ut];mt.push(Mt.toWireType.bind(Mt))}if(!N)for(var ut=R?1:2;ut<l.length;++ut)l[ut].destructorFunction!==null&&mt.push(l[ut].destructorFunction);var ee=yl(l,R,tt,T)(...mt);return vi(o,ee)}var xl=(o,l)=>{for(var f=[],m=0;m<o;m++)f.push(Q[l+m*4>>>2>>>0]);return f},El=o=>{o=o.trim();let l=o.indexOf("(");return l===-1?o:o.slice(0,l)};function Ml(o,l,f,m,E,T,I,R){o>>>=0,f>>>=0,m>>>=0,E>>>=0,T>>>=0;var N=xl(l,f);o=Ht(o),o=El(o),E=_n(m,E,I),Jn(o,function(){Ti(`Cannot call ${o} due to unbound types`,N)},l-1),bi([],N,tt=>{var rt=[tt[0],null].concat(tt.slice(1));return Ys(o,vl(o,rt,null,E,T,I),l-1),[]})}var Al=function(o,l,f,m,E){o>>>=0,l>>>=0,f>>>=0,l=Ht(l);let T=m===0,I=N=>N;if(T){var R=32-8*f;I=N=>N<<R>>>R,E=I(E)}ce(o,{name:l,fromWireType:I,toWireType:(N,tt)=>tt,readValueFromPointer:Kn(l,f,m!==0),destructorFunction:null})};function Sl(o,l,f){o>>>=0,f>>>=0;var m=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],E=m[l];function T(I){var R=Q[I>>>2>>>0],N=Q[I+4>>>2>>>0];return new E($.buffer,N,R)}f=Ht(f),ce(o,{name:f,fromWireType:T,readValueFromPointer:T},{ignoreDuplicateRegistrations:!0})}var an=(o,l,f)=>He(o,xt,l,f);function Tl(o,l){o>>>=0,l>>>=0,l=Ht(l);var f=!0;ce(o,{name:l,fromWireType(m){var E=Q[m>>>2>>>0],T=m+4,I;if(f)I=Ft(T,E,!0);else{I="";for(var R=0;R<E;++R)I+=String.fromCharCode(xt[T+R>>>0])}return Ze(m),I},toWireType(m,E){E instanceof ArrayBuffer&&(E=new Uint8Array(E));var T,I=typeof E=="string";I||ArrayBuffer.isView(E)&&E.BYTES_PER_ELEMENT==1||It("Cannot pass non-string to std::string"),f&&I?T=Te(E):T=E.length;var R=Ci(4+T+1),N=R+4;if(Q[R>>>2>>>0]=T,I)if(f)an(E,N,T+1);else for(var tt=0;tt<T;++tt){var rt=E.charCodeAt(tt);rt>255&&(Ze(R),It("String has UTF-16 code units that do not fit in 8 bits")),xt[N+tt>>>0]=rt}else xt.set(E,N>>>0);return m!==null&&m.push(Ze,R),R},readValueFromPointer:Ei,destructorFunction(m){Ze(m)}})}var Js=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,bl=(o,l,f)=>{var m=o>>>1,E=fe(ft,m,l/2,f);if(E-m>16&&Js)return Js.decode(ft.subarray(m>>>0,E>>>0));for(var T="",I=m;I<E;++I){var R=ft[I>>>0];T+=String.fromCharCode(R)}return T},wl=(o,l,f)=>{if(f??=2147483647,f<2)return 0;f-=2;for(var m=l,E=f<o.length*2?f/2:o.length,T=0;T<E;++T){var I=o.charCodeAt(T);At[l>>>1>>>0]=I,l+=2}return At[l>>>1>>>0]=0,l-m},Cl=o=>o.length*2,Il=(o,l,f)=>{for(var m="",E=o>>>2,T=0;!(T>=l/4);T++){var I=Q[E+T>>>0];if(!I&&!f)break;m+=String.fromCodePoint(I)}return m},Pl=(o,l,f)=>{if(l>>>=0,f??=2147483647,f<4)return 0;for(var m=l,E=m+f-4,T=0;T<o.length;++T){var I=o.codePointAt(T);if(I>65535&&T++,j[l>>>2>>>0]=I,l+=4,l+4>E)break}return j[l>>>2>>>0]=0,l-m},Rl=o=>{for(var l=0,f=0;f<o.length;++f){var m=o.codePointAt(f);m>65535&&f++,l+=4}return l};function Ll(o,l,f){o>>>=0,l>>>=0,f>>>=0,f=Ht(f);var m,E,T;l===2?(m=bl,E=wl,T=Cl):(m=Il,E=Pl,T=Rl),ce(o,{name:f,fromWireType:I=>{var R=Q[I>>>2>>>0],N=m(I+4,R*l,!0);return Ze(I),N},toWireType:(I,R)=>{typeof R!="string"&&It(`Cannot pass non-string to C++ string type ${f}`);var N=T(R),tt=Ci(4+N+l);return Q[tt>>>2>>>0]=N/l,E(R,tt+4,N+l),I!==null&&I.push(Ze,tt),tt},readValueFromPointer:Ei,destructorFunction(I){Ze(I)}})}var Dl=function(o,l){o>>>=0,l>>>=0,l=Ht(l),ce(o,{isVoid:!0,name:l,fromWireType:()=>{},toWireType:(f,m)=>{}})},Er=[],Nl=o=>{var l=Er.length;return Er.push(o),l},Ul=(o,l)=>{for(var f=new Array(o),m=0;m<o;++m)f[m]=Ks(Q[l+m*4>>>2>>>0],`parameter ${m}`);return f},Ol=(o,l,f)=>{var m=[],E=o(m,f);return m.length&&(Q[l>>>2>>>0]=xe.toHandle(m)),E},Fl={},Mr=o=>{var l=Fl[o];return l===void 0?Ht(o):l},Bl=function(o,l,f){l>>>=0;var m=8,[E,...T]=Ul(o,l),I=E.toWireType.bind(E),R=T.map(ut=>ut.readValueFromPointer.bind(ut));o--;var N={toValue:xe.toValue},tt=R.map((ut,Mt)=>{var Ot=`argFromPtr${Mt}`;return N[Ot]=ut,`${Ot}(args${Mt?"+"+Mt*m:""})`}),rt;switch(f){case 0:rt="toValue(handle)";break;case 2:rt="new (toValue(handle))";break;case 3:rt="";break;case 1:N.getStringOrSymbol=Mr,rt="toValue(handle)[getStringOrSymbol(methodName)]";break}rt+=`(${tt})`,E.isVoid||(N.toReturnWire=I,N.emval_returnValue=Ol,rt=`return emval_returnValue(toReturnWire, destructorsRef, ${rt})`),rt=`return function (handle, methodName, destructorsRef, args) {
${rt}
}`;var Et=new Function(Object.keys(N),rt)(...Object.values(N)),mt=`methodCaller<(${T.map(ut=>ut.name)}) => ${E.name}>`;return Nl(vi(mt,Et))};function Gl(o){return o>>>=0,o?(o=Mr(o),xe.toHandle(globalThis[o])):xe.toHandle(globalThis)}function kl(o){o>>>=0,o>9&&(on[o+1]+=1)}function Wl(o,l,f,m,E){return o>>>=0,l>>>=0,f>>>=0,m>>>=0,E>>>=0,Er[o](l,f,m,E)}function zl(){return xe.toHandle([])}function Yl(o){return o>>>=0,xe.toHandle(Mr(o))}function Vl(){return xe.toHandle({})}function Hl(o){o>>>=0;var l=xe.toValue(o);yr(l),vr(o)}function Xl(o,l,f){o>>>=0,l>>>=0,f>>>=0,o=xe.toValue(o),l=xe.toValue(l),f=xe.toValue(f),o[l]=f}function $l(o,l){o=zt(o),l>>>=0;var f=new Date(o*1e3);j[l>>>2>>>0]=f.getUTCSeconds(),j[l+4>>>2>>>0]=f.getUTCMinutes(),j[l+8>>>2>>>0]=f.getUTCHours(),j[l+12>>>2>>>0]=f.getUTCDate(),j[l+16>>>2>>>0]=f.getUTCMonth(),j[l+20>>>2>>>0]=f.getUTCFullYear()-1900,j[l+24>>>2>>>0]=f.getUTCDay();var m=Date.UTC(f.getUTCFullYear(),0,1,0,0,0,0),E=(f.getTime()-m)/(1e3*60*60*24)|0;j[l+28>>>2>>>0]=E}var ql=o=>o%4===0&&(o%100!==0||o%400===0),Kl=[0,31,60,91,121,152,182,213,244,274,305,335],Zl=[0,31,59,90,120,151,181,212,243,273,304,334],Jl=o=>{var l=ql(o.getFullYear()),f=l?Kl:Zl,m=f[o.getMonth()]+o.getDate()-1;return m},Ql=function(o){o>>>=0;var l=(()=>{var f=new Date(j[o+20>>>2>>>0]+1900,j[o+16>>>2>>>0],j[o+12>>>2>>>0],j[o+8>>>2>>>0],j[o+4>>>2>>>0],j[o>>>2>>>0],0);if(isNaN(f.getTime()))return-1;var m=j[o+32>>>2>>>0],E=f.getTimezoneOffset(),T=new Date(f.getFullYear(),0,1),I=new Date(f.getFullYear(),6,1).getTimezoneOffset(),R=T.getTimezoneOffset(),N=Math.min(R,I);if(m<0)j[o+32>>>2>>>0]=+(I!=R&&N==E);else if(m>0!=(N==E)){var tt=Math.max(R,I),rt=m>0?N:tt;f.setTime(f.getTime()+(rt-E)*6e4)}j[o+24>>>2>>>0]=f.getDay();var Et=Jl(f)|0;return j[o+28>>>2>>>0]=Et,j[o>>>2>>>0]=f.getSeconds(),j[o+4>>>2>>>0]=f.getMinutes(),j[o+8>>>2>>>0]=f.getHours(),j[o+12>>>2>>>0]=f.getDate(),j[o+16>>>2>>>0]=f.getMonth(),j[o+20>>>2>>>0]=f.getYear(),f.getTime()/1e3})();return BigInt(l)},jl=function(o,l,f,m){o>>>=0,l>>>=0,f>>>=0,m>>>=0;var E=new Date().getFullYear(),T=new Date(E,0,1),I=new Date(E,6,1),R=T.getTimezoneOffset(),N=I.getTimezoneOffset(),tt=Math.max(R,N);Q[o>>>2>>>0]=tt*60,j[l>>>2>>>0]=+(R!=N);var rt=ut=>{var Mt=ut>=0?"-":"+",Ot=Math.abs(ut),ee=String(Math.floor(Ot/60)).padStart(2,"0"),Jt=String(Ot%60).padStart(2,"0");return`UTC${Mt}${ee}${Jt}`},Et=rt(R),mt=rt(N);N<R?(an(Et,f,17),an(mt,m,17)):(an(Et,m,17),an(mt,f,17))},tc=()=>Date.now();function ec(o){return o>>>=0,b(Ft(o))}var nc=()=>performance.now(),ic=()=>4294901760,rc=(o,l)=>Math.ceil(o/l)*l,sc=o=>{var l=Ii.buffer.byteLength,f=(o-l+65535)/65536|0;try{return Ii.grow(f),z(),1}catch{}};function oc(o){o>>>=0;var l=xt.length,f=ic();if(o>f)return!1;for(var m=1;m<=4;m*=2){var E=l*(1+.2/m);E=Math.min(E,o+100663296);var T=Math.min(f,rc(Math.max(o,E),65536)),I=sc(T);if(I)return!0}return!1}var wi={},ac=()=>d,Qn=()=>{if(!Qn.strings){var o=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8",l={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:o,_:ac()};for(var f in wi)wi[f]===void 0?delete l[f]:l[f]=wi[f];var m=[];for(var f in l)m.push(`${f}=${l[f]}`);Qn.strings=m}return Qn.strings};function lc(o,l){o>>>=0,l>>>=0;var f=0,m=0;for(var E of Qn()){var T=l+f;Q[o+m>>>2>>>0]=T,f+=an(E,T,1/0)+1,m+=4}return 0}function cc(o,l){o>>>=0,l>>>=0;var f=Qn();Q[o>>>2>>>0]=f.length;var m=0;for(var E of f)m+=Te(E)+1;return Q[l>>>2>>>0]=m,0}function dc(o){try{var l=Ut.getStreamFromFD(o);return y.close(l),0}catch(f){if(typeof y>"u"||f.name!=="ErrnoError")throw f;return f.errno}}var uc=(o,l,f,m)=>{for(var E=0,T=0;T<f;T++){var I=Q[l>>>2>>>0],R=Q[l+4>>>2>>>0];l+=8;var N=y.read(o,$,I,R,m);if(N<0)return-1;if(E+=N,N<R)break;typeof m<"u"&&(m+=N)}return E};function hc(o,l,f,m){l>>>=0,f>>>=0,m>>>=0;try{var E=Ut.getStreamFromFD(o),T=uc(E,l,f);return Q[m>>>2>>>0]=T,0}catch(I){if(typeof y>"u"||I.name!=="ErrnoError")throw I;return I.errno}}function fc(o,l,f,m){l=zt(l),m>>>=0;try{if(isNaN(l))return 22;var E=Ut.getStreamFromFD(o);return y.llseek(E,l,f),G[m>>>3>>>0]=BigInt(E.position),E.getdents&&l===0&&f===0&&(E.getdents=null),0}catch(T){if(typeof y>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var pc=(o,l,f,m)=>{for(var E=0,T=0;T<f;T++){var I=Q[l>>>2>>>0],R=Q[l+4>>>2>>>0];l+=8;var N=y.write(o,$,I,R,m);if(N<0)return-1;if(E+=N,N<R)break;typeof m<"u"&&(m+=N)}return E};function _c(o,l,f,m){l>>>=0,f>>>=0,m>>>=0;try{var E=Ut.getStreamFromFD(o),T=pc(E,l,f);return Q[m>>>2>>>0]=T,0}catch(I){if(typeof y>"u"||I.name!=="ErrnoError")throw I;return I.errno}}function mc(o,l){return o>>>=0,l>>>=0,Vt(xt.subarray(o>>>0,o+l>>>0))}var Qs=o=>{var l=e["_"+o];return l},gc=(o,l)=>{$.set(o,l>>>0)},js=o=>io(o),yc=o=>{var l=Te(o)+1,f=js(l);return an(o,f,l),f},to=(o,l,f,m,E)=>{var T={string:Mt=>{var Ot=0;return Mt!=null&&Mt!==0&&(Ot=yc(Mt)),Ot},array:Mt=>{var Ot=js(Mt.length);return gc(Mt,Ot),Ot}};function I(Mt){return l==="string"?Ft(Mt):l==="pointer"?Mt>>>0:l==="boolean"?!!Mt:Mt}var R=Qs(o),N=[],tt=0;if(m)for(var rt=0;rt<m.length;rt++){var Et=T[f[rt]];Et?(tt===0&&(tt=lt()),N[rt]=Et(m[rt])):N[rt]=m[rt]}var mt=R(...N);function ut(Mt){return tt!==0&&dt(tt),I(Mt)}return mt=ut(mt),mt},vc=(o,l,f,m)=>{var E=!f||f.every(I=>I==="number"||I==="boolean"),T=l!=="string";return T&&E&&!m?Qs(o):(...I)=>to(o,l,f,I,m)},xc=o=>{var l=Te(o)+1,f=Ci(l);return f&&an(o,f,l),f};if(y.createPreloadedFile=Xn,y.preloadFile=Hn,y.staticInit(),Ha(),sl(),e.noExitRuntime&&(K=e.noExitRuntime),e.preloadPlugins&&(Pe=e.preloadPlugins),e.print&&(M=e.print),e.printErr&&(b=e.printErr),e.wasmBinary&&(C=e.wasmBinary),e.arguments&&(c=e.arguments),e.thisProgram&&(d=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.ENV=wi,e.ccall=to,e.cwrap=vc,e.setValue=st,e.UTF8ToString=Ft,e.stringToNewUTF8=xc,e.FS=y;var Ec,Mc,Ze,Ci,Ac,Sc,eo,Tc,bc,wc,Cc,Ic,Pc,Rc,Lc,Dc,Nc,Uc,Oc,Fc,Bc,Gc,kc,Wc,zc,no,io,ro,Yc,Vc,Ii,so;function Hc(o){Ec=e.__Znwm=o._Znwm,Mc=e.__ZdlPvm=o._ZdlPvm,Ze=o.free,Ci=o.malloc,Ac=o.realloc,Sc=o.calloc,eo=o.__getTypeName,Tc=e._strndup=o.strndup,bc=e.__ZdaPv=o._ZdaPv,wc=e.__ZdaPvm=o._ZdaPvm,Cc=e.__ZdlPv=o._ZdlPv,Ic=e._emscripten_builtin_malloc=o.emscripten_builtin_malloc,Pc=e.__Znam=o._Znam,Rc=e.__ZnamSt11align_val_t=o._ZnamSt11align_val_t,Lc=e.__ZnwmSt11align_val_t=o._ZnwmSt11align_val_t,Dc=e.___libc_calloc=o.__libc_calloc,Nc=e.___libc_free=o.__libc_free,Uc=e.___libc_malloc=o.__libc_malloc,Oc=e.___libc_realloc=o.__libc_realloc,Fc=e._emscripten_builtin_calloc=o.emscripten_builtin_calloc,Bc=e._emscripten_builtin_free=o.emscripten_builtin_free,Gc=e._emscripten_builtin_realloc=o.emscripten_builtin_realloc,kc=e._malloc_size=o.malloc_size,Wc=e._malloc_usable_size=o.malloc_usable_size,zc=e._reallocf=o.reallocf,no=o._emscripten_stack_restore,io=o._emscripten_stack_alloc,ro=o.emscripten_stack_get_current,Yc=Ii=o.memory,Vc=so=o.__indirect_function_table}var oo={__cxa_throw:Xt,__syscall_fcntl64:_i,__syscall_fstat64:ur,__syscall_ioctl:hr,__syscall_lstat64:$n,__syscall_newfstatat:fr,__syscall_openat:pr,__syscall_stat64:mi,_abort_js:$e,_embind_register_bigint:ka,_embind_register_bool:Wa,_embind_register_class:cl,_embind_register_class_property:dl,_embind_register_emval:hl,_embind_register_enum:pl,_embind_register_enum_value:_l,_embind_register_float:gl,_embind_register_function:Ml,_embind_register_integer:Al,_embind_register_memory_view:Sl,_embind_register_std_string:Tl,_embind_register_std_wstring:Ll,_embind_register_void:Dl,_emval_create_invoker:Bl,_emval_decref:vr,_emval_get_global:Gl,_emval_incref:kl,_emval_invoke:Wl,_emval_new_array:zl,_emval_new_cstring:Yl,_emval_new_object:Vl,_emval_run_destructors:Hl,_emval_set_property:Xl,_gmtime_js:$l,_mktime_js:Ql,_tzset_js:jl,emscripten_date_now:tc,emscripten_err:ec,emscripten_get_now:nc,emscripten_resize_heap:oc,environ_get:lc,environ_sizes_get:cc,fd_close:dc,fd_read:hc,fd_seek:fc,fd_write:_c,random_get:mc};function Xc(o){o=Object.assign({},o);var l=E=>T=>E(T)>>>0,f=E=>(T,I)=>E(T,I)>>>0,m=E=>()=>E()>>>0;return o.malloc=l(o.malloc),o.realloc=f(o.realloc),o.calloc=f(o.calloc),o.__getTypeName=l(o.__getTypeName),o.emscripten_builtin_malloc=l(o.emscripten_builtin_malloc),o.emscripten_builtin_calloc=f(o.emscripten_builtin_calloc),o._emscripten_stack_alloc=l(o._emscripten_stack_alloc),o.emscripten_stack_get_current=m(o.emscripten_stack_get_current),o}function Ar(){if(jt>0){te=Ar;return}if(H(),jt>0){te=Ar;return}function o(){e.calledRun=!0,!A&&(F(),W?.(e),e.onRuntimeInitialized?.(),Y())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),o()},1)):o()}var mn;return mn=await gt(),Ar(),S?t=e:t=new Promise((o,l)=>{W=o,Z=l}),t}var Pi=$c;var qc=Object.defineProperty,Kc=(i,t,e)=>t in i?qc(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,kt=(i,t,e)=>Kc(i,typeof t!="symbol"?t+"":t,e);var Zc=["utf-8","utf-8","iso-8859-1","iso-8859-2","iso-8859-3","iso-8859-4","iso-8859-5","iso-8859-6","iso-8859-7","iso-8859-8","iso-8859-9","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","utf-8","shift-jis","macintosh","big5","euc-kr","utf-8","ibm866","windows-1250","windows-1251","windows-1252","gbk","windows-1253","windows-1254","windows-1255","windows-1256","windows-1257","windows-874","shift-jis","gbk","euc-kr","big5","utf-8","utf-16le","windows-1258"],Jc=i=>Zc[i];var gn=(i=>(i[i.TopLeft=1]="TopLeft",i[i.TopCenter=2]="TopCenter",i[i.TopRight=3]="TopRight",i[i.MiddleLeft=4]="MiddleLeft",i[i.MiddleCenter=5]="MiddleCenter",i[i.MiddleRight=6]="MiddleRight",i[i.BottomLeft=7]="BottomLeft",i[i.BottomCenter=8]="BottomCenter",i[i.BottomRight=9]="BottomRight",i))(gn||{});var wr=(i=>(i[i.PatternFill=0]="PatternFill",i[i.SolidFill=1]="SolidFill",i))(wr||{}),Cr=(i=>(i[i.NonAssociative=0]="NonAssociative",i[i.Associative=1]="Associative",i))(Cr||{});var po=(i=>(i[i.Solid=0]="Solid",i[i.Gradient=1]="Gradient",i))(po||{}),Ir=(i=>(i[i.TwoColor=0]="TwoColor",i[i.OneColor=1]="OneColor",i))(Ir||{});var ti=(i=>(i[i.Line=1]="Line",i[i.Circular=2]="Circular",i[i.Elliptic=3]="Elliptic",i[i.Spline=4]="Spline",i))(ti||{});var Pr=(i=>(i[i.LEFT=0]="LEFT",i[i.CENTER=1]="CENTER",i[i.RIGHT=2]="RIGHT",i[i.ALIGNED=3]="ALIGNED",i[i.MIDDLE=4]="MIDDLE",i[i.FIT=5]="FIT",i))(Pr||{});var Qc=Object.freeze(["ACADMAINTVER","ACADVER","ANGBASE","ANGDIR","ATTMODE","AUNITS","AUPREC","CECOLOR","CELTSCALE","CELTYPE","CELWEIGHT","CEPSNID","CEPSNTYPE","CHAMFERA","CHAMFERB","CHAMFERC","CHAMFERD","CLAYER","CMLJUST","CMLSCALE","CMLSTYLE","CSHADOW","DIMADEC","DIMALT","DIMALTD","DIMALTF","DIMALTRND","DIMALTTD","DIMALTTZ","DIMALTU","DIMALTZ","DIMAPOST","DIMASO","DIMASSOC","DIMASZ","DIMATFIT","DIMAUNIT","DIMAZIN","DIMBLK","DIMBLK1","DIMBLK2","DIMCEN","DIMCLRD","DIMCLRE","DIMCLRT","DIMDEC","DIMDLE","DIMDLI","DIMDSEP","DIMEXE","DIMEXO","DIMFAC","DIMGAP","DIMJUST","DIMLDRBLK","DIMLFAC","DIMLIM","DIMLUNIT","DIMLWD","DIMLWE","DIMPOST","DIMRND","DIMSAH","DIMSCALE","DIMSD1","DIMSD2","DIMSE1","DIMSE2","DIMSHO","DIMSOXD","DIMSTYLE","DIMTAD","DIMTDEC","DIMTFAC","DIMTIH","DIMTIX","DIMTM","DIMTMOVE","DIMTOFL","DIMTOH","DIMTOL","DIMTOLJ","DIMTP","DIMTSZ","DIMTVP","DIMTXSTY","DIMTXT","DIMTZIN","DIMUPT","DIMZIN","DISPSILH","DRAGVS","DWGCODEPAGE","ELEVATION","ENDCAPS","EXTMAX","EXTMIN","EXTNAMES","FILLETRAD","FILLMODE","FINGERPRINTGUID","HALOGAP","HANDSEED","HIDETEXT","HYPERLINKBASE","INDEXCTL","INSBASE","INSUNITS","INTERFERECOLOR","INTERFEREOBJVS","INTERFEREVPVS","INTERSECTIONCOLOR","INTERSECTIONDISPLAY","JOINSTYLE","LIMCHECK","LIMMAX","LIMMIN","LTSCALE","LUNITS","LUPREC","LWDISPLAY","MAXACTVP","MEASUREMENT","MENU","MIRRTEXT","OBSCOLOR","OBSLTYPE","ORTHOMODE","PDMODE","PDSIZE","PELEVATION","PEXTMAX","PEXTMIN","PINSBASE","PLIMCHECK","PLIMMAX","PLIMMIN","PLINEGEN","PLINEWID","PROJECTNAME","PROXYGRAPHICS","PSLTSCALE","PSTYLEMODE","PSVPSCALE","PUCSBASE","PUCSNAME","PUCSORG","PUCSORGBACK","PUCSORGBOTTOM","PUCSORGFRONT","PUCSORGLEFT","PUCSORGRIGHT","PUCSORGTOP","PUCSORTHOREF","PUCSORTHOVIEW","PUCSXDIR","PUCSYDIR","QTEXTMODE","REGENMODE","SHADEDGE","SHADEDIF","SHADOWPLANELOCATION","SKETCHINC","SKPOLY","SORTENTS","SPLINESEGS","SPLINETYPE","SURFTAB1","SURFTAB2","SURFTYPE","SURFU","SURFV","TDCREATE","TDINDWG","TDUCREATE","TDUPDATE","TDUSRTIMER","TDUUPDATE","TEXTSIZE","TEXTSTYLE","THICKNESS","TILEMODE","TRACEWID","TREEDEPTH","UCSBASE","UCSNAME","UCSORG","UCSORGBACK","UCSORGBOTTOM","UCSORGFRONT","UCSORGLEFT","UCSORGRIGHT","UCSORGTOP","UCSORTHOREF","UCSORTHOVIEW","UCSXDIR","UCSYDIR","UNITMODE","USERI1","USERI2","USERI3","USERI4","USERI5","USERR1","USERR2","USERR3","USERR4","USERR5","USRTIMER","VERSIONGUID","VISRETAIN","WORLDVIEW","XCLIPFRAME","XEDIT"]);var jc=/\\U\+([0-9A-Fa-f]{4})/g;function lo(i){return!i||!i.includes("\\U+")?i:i.replace(jc,(t,e)=>String.fromCharCode(parseInt(e,16)))}var _o=[{type:"invalid",hdr:"INVALI",description:"No DWG",version:0},{type:"r1.1",hdr:"MC0.0",description:"MicroCAD Release 1.1",version:0},{type:"r1.2",hdr:"AC1.2",description:"AutoCAD Release 1.2",version:0},{type:"r1.3",hdr:"AC1.3",description:"AutoCAD Release 1.3",version:1},{type:"r1.4",hdr:"AC1.40",description:"AutoCAD Release 1.4",version:2},{type:"r2.0b",hdr:"AC1.50",description:"AutoCAD 2.0 beta",version:3},{type:"r2.0",hdr:"AC1.50",description:"AutoCAD Release 2.0",version:4},{type:"r2.10",hdr:"AC2.10",description:"AutoCAD Release 2.10",version:5},{type:"r2.21",hdr:"AC2.21",description:"AutoCAD Release 2.21",version:6},{type:"r2.22",hdr:"AC2.22",description:"AutoCAD Release 2.22",version:7},{type:"r2.4",hdr:"AC1001",description:"AutoCAD Release 2.4",version:8},{type:"r2.5",hdr:"AC1002",description:"AutoCAD Release 2.5",version:9},{type:"r2.6",hdr:"AC1003",description:"AutoCAD Release 2.6",version:10},{type:"r9",hdr:"AC1004",description:"AutoCAD Release 9",version:11},{type:"r9c1",hdr:"AC1005",description:"AutoCAD Release 9c1",version:12},{type:"r10",hdr:"AC1006",description:"AutoCAD Release 10",version:13},{type:"r11b1",hdr:"AC1007",description:"AutoCAD 11 beta 1",version:14},{type:"r11b2",hdr:"AC1008",description:"AutoCAD 11 beta 2",version:15},{type:"r11",hdr:"AC1009",description:"AutoCAD Release 11/12 (LT R1/R2)",version:16},{type:"r13b1",hdr:"AC1010",description:"AutoCAD pre-R13 a",version:17},{type:"r13b2",hdr:"AC1011",description:"AutoCAD pre-R13 b",version:18},{type:"r13",hdr:"AC1012",description:"AutoCAD Release 13",version:19},{type:"r13c3",hdr:"AC1013",description:"AutoCAD Release 13c3",version:20},{type:"r14",hdr:"AC1014",description:"AutoCAD Release 14",version:21},{type:"r2000b",hdr:"AC1500",description:"AutoCAD 2000 beta",version:22},{type:"r2000",hdr:"AC1015",description:"AutoCAD Release 2000",version:23},{type:"r2000i",hdr:"AC1016",description:"AutoCAD Release 2000i",version:23},{type:"r2002",hdr:"AC1017",description:"AutoCAD Release 2002",version:23},{type:"r2004a",hdr:"AC402a",description:"AutoCAD 2004 alpha a",version:24},{type:"r2004b",hdr:"AC402b",description:"AutoCAD 2004 alpha b",version:24},{type:"r2004c",hdr:"AC1018",description:"AutoCAD 2004 beta",version:24},{type:"r2004",hdr:"AC1018",description:"AutoCAD Release 2004",version:25},{type:"r2007a",hdr:"AC701a",description:"AutoCAD 2007 alpha",version:26},{type:"r2007b",hdr:"AC1021",description:"AutoCAD 2007 beta",version:26},{type:"r2007",hdr:"AC1021",description:"AutoCAD Release 2007",version:27},{type:"r2010b",hdr:"AC1024",description:"AutoCAD 2010 beta",version:28},{type:"r2010",hdr:"AC1024",description:"AutoCAD Release 2010",version:29},{type:"r2013b",hdr:"AC1027",description:"AutoCAD 2013 beta",version:30},{type:"r2013",hdr:"AC1027",description:"AutoCAD Release 2013",version:31},{type:"r2018b",hdr:"AC1032",description:"AutoCAD 2018 beta",version:32},{type:"r2018",hdr:"AC1032",description:"AutoCAD Release 2018",version:33},{type:"r2022b",hdr:"AC103-4",description:"AutoCAD 2022 beta",version:36},{type:"r>2022",hdr:"",description:"AutoCAD Release >2022",version:0}],Rr=(i=>(i[i.DWG_SUPERTYPE_ENTITY=0]="DWG_SUPERTYPE_ENTITY",i[i.DWG_SUPERTYPE_OBJECT=1]="DWG_SUPERTYPE_OBJECT",i))(Rr||{}),Lr=(i=>(i[i.WRONGCRC=1]="WRONGCRC",i[i.NOTYETSUPPORTED=2]="NOTYETSUPPORTED",i[i.UNHANDLEDCLASS=4]="UNHANDLEDCLASS",i[i.INVALIDTYPE=8]="INVALIDTYPE",i[i.INVALIDHANDLE=16]="INVALIDHANDLE",i[i.INVALIDEED=32]="INVALIDEED",i[i.VALUEOUTOFBOUNDS=64]="VALUEOUTOFBOUNDS",i[i.CLASSESNOTFOUND=128]="CLASSESNOTFOUND",i[i.SECTIONNOTFOUND=256]="SECTIONNOTFOUND",i[i.PAGENOTFOUND=512]="PAGENOTFOUND",i[i.INTERNALERROR=1024]="INTERNALERROR",i[i.INVALIDDWG=2048]="INVALIDDWG",i[i.IOERROR=4096]="IOERROR",i[i.OUTOFMEM=8192]="OUTOFMEM",i))(Lr||{}),it=(i=>(i[i.DWG_TYPE_UNUSED=0]="DWG_TYPE_UNUSED",i[i.DWG_TYPE_TEXT=1]="DWG_TYPE_TEXT",i[i.DWG_TYPE_ATTRIB=2]="DWG_TYPE_ATTRIB",i[i.DWG_TYPE_ATTDEF=3]="DWG_TYPE_ATTDEF",i[i.DWG_TYPE_BLOCK=4]="DWG_TYPE_BLOCK",i[i.DWG_TYPE_ENDBLK=5]="DWG_TYPE_ENDBLK",i[i.DWG_TYPE_SEQEND=6]="DWG_TYPE_SEQEND",i[i.DWG_TYPE_INSERT=7]="DWG_TYPE_INSERT",i[i.DWG_TYPE_MINSERT=8]="DWG_TYPE_MINSERT",i[i.DWG_TYPE_VERTEX_2D=10]="DWG_TYPE_VERTEX_2D",i[i.DWG_TYPE_VERTEX_3D=11]="DWG_TYPE_VERTEX_3D",i[i.DWG_TYPE_VERTEX_MESH=12]="DWG_TYPE_VERTEX_MESH",i[i.DWG_TYPE_VERTEX_PFACE=13]="DWG_TYPE_VERTEX_PFACE",i[i.DWG_TYPE_VERTEX_PFACE_FACE=14]="DWG_TYPE_VERTEX_PFACE_FACE",i[i.DWG_TYPE_POLYLINE_2D=15]="DWG_TYPE_POLYLINE_2D",i[i.DWG_TYPE_POLYLINE_3D=16]="DWG_TYPE_POLYLINE_3D",i[i.DWG_TYPE_ARC=17]="DWG_TYPE_ARC",i[i.DWG_TYPE_CIRCLE=18]="DWG_TYPE_CIRCLE",i[i.DWG_TYPE_LINE=19]="DWG_TYPE_LINE",i[i.DWG_TYPE_DIMENSION_ORDINATE=20]="DWG_TYPE_DIMENSION_ORDINATE",i[i.DWG_TYPE_DIMENSION_LINEAR=21]="DWG_TYPE_DIMENSION_LINEAR",i[i.DWG_TYPE_DIMENSION_ALIGNED=22]="DWG_TYPE_DIMENSION_ALIGNED",i[i.DWG_TYPE_DIMENSION_ANG3PT=23]="DWG_TYPE_DIMENSION_ANG3PT",i[i.DWG_TYPE_DIMENSION_ANG2LN=24]="DWG_TYPE_DIMENSION_ANG2LN",i[i.DWG_TYPE_DIMENSION_RADIUS=25]="DWG_TYPE_DIMENSION_RADIUS",i[i.DWG_TYPE_DIMENSION_DIAMETER=26]="DWG_TYPE_DIMENSION_DIAMETER",i[i.DWG_TYPE_POINT=27]="DWG_TYPE_POINT",i[i.DWG_TYPE_3DFACE=28]="DWG_TYPE_3DFACE",i[i.DWG_TYPE_POLYLINE_PFACE=29]="DWG_TYPE_POLYLINE_PFACE",i[i.DWG_TYPE_POLYLINE_MESH=30]="DWG_TYPE_POLYLINE_MESH",i[i.DWG_TYPE_SOLID=31]="DWG_TYPE_SOLID",i[i.DWG_TYPE_TRACE=32]="DWG_TYPE_TRACE",i[i.DWG_TYPE_SHAPE=33]="DWG_TYPE_SHAPE",i[i.DWG_TYPE_VIEWPORT=34]="DWG_TYPE_VIEWPORT",i[i.DWG_TYPE_ELLIPSE=35]="DWG_TYPE_ELLIPSE",i[i.DWG_TYPE_SPLINE=36]="DWG_TYPE_SPLINE",i[i.DWG_TYPE_REGION=37]="DWG_TYPE_REGION",i[i.DWG_TYPE_3DSOLID=38]="DWG_TYPE_3DSOLID",i[i.DWG_TYPE_BODY=39]="DWG_TYPE_BODY",i[i.DWG_TYPE_RAY=40]="DWG_TYPE_RAY",i[i.DWG_TYPE_XLINE=41]="DWG_TYPE_XLINE",i[i.DWG_TYPE_DICTIONARY=42]="DWG_TYPE_DICTIONARY",i[i.DWG_TYPE_OLEFRAME=43]="DWG_TYPE_OLEFRAME",i[i.DWG_TYPE_MTEXT=44]="DWG_TYPE_MTEXT",i[i.DWG_TYPE_LEADER=45]="DWG_TYPE_LEADER",i[i.DWG_TYPE_TOLERANCE=46]="DWG_TYPE_TOLERANCE",i[i.DWG_TYPE_MLINE=47]="DWG_TYPE_MLINE",i[i.DWG_TYPE_BLOCK_CONTROL=48]="DWG_TYPE_BLOCK_CONTROL",i[i.DWG_TYPE_BLOCK_HEADER=49]="DWG_TYPE_BLOCK_HEADER",i[i.DWG_TYPE_LAYER_CONTROL=50]="DWG_TYPE_LAYER_CONTROL",i[i.DWG_TYPE_LAYER=51]="DWG_TYPE_LAYER",i[i.DWG_TYPE_STYLE_CONTROL=52]="DWG_TYPE_STYLE_CONTROL",i[i.DWG_TYPE_STYLE=53]="DWG_TYPE_STYLE",i[i.DWG_TYPE_LTYPE_CONTROL=56]="DWG_TYPE_LTYPE_CONTROL",i[i.DWG_TYPE_LTYPE=57]="DWG_TYPE_LTYPE",i[i.DWG_TYPE_VIEW_CONTROL=60]="DWG_TYPE_VIEW_CONTROL",i[i.DWG_TYPE_VIEW=61]="DWG_TYPE_VIEW",i[i.DWG_TYPE_UCS_CONTROL=62]="DWG_TYPE_UCS_CONTROL",i[i.DWG_TYPE_UCS=63]="DWG_TYPE_UCS",i[i.DWG_TYPE_VPORT_CONTROL=64]="DWG_TYPE_VPORT_CONTROL",i[i.DWG_TYPE_VPORT=65]="DWG_TYPE_VPORT",i[i.DWG_TYPE_APPID_CONTROL=66]="DWG_TYPE_APPID_CONTROL",i[i.DWG_TYPE_APPID=67]="DWG_TYPE_APPID",i[i.DWG_TYPE_DIMSTYLE_CONTROL=68]="DWG_TYPE_DIMSTYLE_CONTROL",i[i.DWG_TYPE_DIMSTYLE=69]="DWG_TYPE_DIMSTYLE",i[i.DWG_TYPE_VX_CONTROL=70]="DWG_TYPE_VX_CONTROL",i[i.DWG_TYPE_VX_TABLE_RECORD=71]="DWG_TYPE_VX_TABLE_RECORD",i[i.DWG_TYPE_GROUP=72]="DWG_TYPE_GROUP",i[i.DWG_TYPE_MLINESTYLE=73]="DWG_TYPE_MLINESTYLE",i[i.DWG_TYPE_OLE2FRAME=74]="DWG_TYPE_OLE2FRAME",i[i.DWG_TYPE_DUMMY=75]="DWG_TYPE_DUMMY",i[i.DWG_TYPE_LONG_TRANSACTION=76]="DWG_TYPE_LONG_TRANSACTION",i[i.DWG_TYPE_LWPOLYLINE=77]="DWG_TYPE_LWPOLYLINE",i[i.DWG_TYPE_HATCH=78]="DWG_TYPE_HATCH",i[i.DWG_TYPE_XRECORD=79]="DWG_TYPE_XRECORD",i[i.DWG_TYPE_PLACEHOLDER=80]="DWG_TYPE_PLACEHOLDER",i[i.DWG_TYPE_VBA_PROJECT=81]="DWG_TYPE_VBA_PROJECT",i[i.DWG_TYPE_LAYOUT=82]="DWG_TYPE_LAYOUT",i[i.DWG_TYPE_PROXY_ENTITY=498]="DWG_TYPE_PROXY_ENTITY",i[i.DWG_TYPE_PROXY_OBJECT=499]="DWG_TYPE_PROXY_OBJECT",i[i.DWG_TYPE_ACDSRECORD=500]="DWG_TYPE_ACDSRECORD",i[i.DWG_TYPE_ACDSSCHEMA=501]="DWG_TYPE_ACDSSCHEMA",i[i.DWG_TYPE_ACIDBLOCKREFERENCE=502]="DWG_TYPE_ACIDBLOCKREFERENCE",i[i.DWG_TYPE_ACMECOMMANDHISTORY=503]="DWG_TYPE_ACMECOMMANDHISTORY",i[i.DWG_TYPE_ACMESCOPE=504]="DWG_TYPE_ACMESCOPE",i[i.DWG_TYPE_ACMESTATEMGR=505]="DWG_TYPE_ACMESTATEMGR",i[i.DWG_TYPE_ACSH_BOOLEAN_CLASS=506]="DWG_TYPE_ACSH_BOOLEAN_CLASS",i[i.DWG_TYPE_ACSH_BOX_CLASS=507]="DWG_TYPE_ACSH_BOX_CLASS",i[i.DWG_TYPE_ACSH_BREP_CLASS=508]="DWG_TYPE_ACSH_BREP_CLASS",i[i.DWG_TYPE_ACSH_CHAMFER_CLASS=509]="DWG_TYPE_ACSH_CHAMFER_CLASS",i[i.DWG_TYPE_ACSH_CONE_CLASS=510]="DWG_TYPE_ACSH_CONE_CLASS",i[i.DWG_TYPE_ACSH_CYLINDER_CLASS=511]="DWG_TYPE_ACSH_CYLINDER_CLASS",i[i.DWG_TYPE_ACSH_EXTRUSION_CLASS=512]="DWG_TYPE_ACSH_EXTRUSION_CLASS",i[i.DWG_TYPE_ACSH_FILLET_CLASS=513]="DWG_TYPE_ACSH_FILLET_CLASS",i[i.DWG_TYPE_ACSH_HISTORY_CLASS=514]="DWG_TYPE_ACSH_HISTORY_CLASS",i[i.DWG_TYPE_ACSH_LOFT_CLASS=515]="DWG_TYPE_ACSH_LOFT_CLASS",i[i.DWG_TYPE_ACSH_PYRAMID_CLASS=516]="DWG_TYPE_ACSH_PYRAMID_CLASS",i[i.DWG_TYPE_ACSH_REVOLVE_CLASS=517]="DWG_TYPE_ACSH_REVOLVE_CLASS",i[i.DWG_TYPE_ACSH_SPHERE_CLASS=518]="DWG_TYPE_ACSH_SPHERE_CLASS",i[i.DWG_TYPE_ACSH_SWEEP_CLASS=519]="DWG_TYPE_ACSH_SWEEP_CLASS",i[i.DWG_TYPE_ACSH_TORUS_CLASS=520]="DWG_TYPE_ACSH_TORUS_CLASS",i[i.DWG_TYPE_ACSH_WEDGE_CLASS=521]="DWG_TYPE_ACSH_WEDGE_CLASS",i[i.DWG_TYPE_ALDIMOBJECTCONTEXTDATA=522]="DWG_TYPE_ALDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ALIGNMENTPARAMETERENTITY=523]="DWG_TYPE_ALIGNMENTPARAMETERENTITY",i[i.DWG_TYPE_ANGDIMOBJECTCONTEXTDATA=524]="DWG_TYPE_ANGDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA=525]="DWG_TYPE_ANNOTSCALEOBJECTCONTEXTDATA",i[i.DWG_TYPE_ARCALIGNEDTEXT=526]="DWG_TYPE_ARCALIGNEDTEXT",i[i.DWG_TYPE_ARC_DIMENSION=527]="DWG_TYPE_ARC_DIMENSION",i[i.DWG_TYPE_ASSOC2DCONSTRAINTGROUP=528]="DWG_TYPE_ASSOC2DCONSTRAINTGROUP",i[i.DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY=529]="DWG_TYPE_ASSOC3POINTANGULARDIMACTIONBODY",i[i.DWG_TYPE_ASSOCACTION=530]="DWG_TYPE_ASSOCACTION",i[i.DWG_TYPE_ASSOCACTIONPARAM=531]="DWG_TYPE_ASSOCACTIONPARAM",i[i.DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY=532]="DWG_TYPE_ASSOCALIGNEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYACTIONBODY=533]="DWG_TYPE_ASSOCARRAYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY=534]="DWG_TYPE_ASSOCARRAYMODIFYACTIONBODY",i[i.DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS=535]="DWG_TYPE_ASSOCARRAYMODIFYPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPATHPARAMETERS=536]="DWG_TYPE_ASSOCARRAYPATHPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYPOLARPARAMETERS=537]="DWG_TYPE_ASSOCARRAYPOLARPARAMETERS",i[i.DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS=538]="DWG_TYPE_ASSOCARRAYRECTANGULARPARAMETERS",i[i.DWG_TYPE_ASSOCASMBODYACTIONPARAM=539]="DWG_TYPE_ASSOCASMBODYACTIONPARAM",i[i.DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY=540]="DWG_TYPE_ASSOCBLENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM=541]="DWG_TYPE_ASSOCCOMPOUNDACTIONPARAM",i[i.DWG_TYPE_ASSOCDEPENDENCY=542]="DWG_TYPE_ASSOCDEPENDENCY",i[i.DWG_TYPE_ASSOCDIMDEPENDENCYBODY=543]="DWG_TYPE_ASSOCDIMDEPENDENCYBODY",i[i.DWG_TYPE_ASSOCEDGEACTIONPARAM=544]="DWG_TYPE_ASSOCEDGEACTIONPARAM",i[i.DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY=545]="DWG_TYPE_ASSOCEDGECHAMFERACTIONBODY",i[i.DWG_TYPE_ASSOCEDGEFILLETACTIONBODY=546]="DWG_TYPE_ASSOCEDGEFILLETACTIONBODY",i[i.DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY=547]="DWG_TYPE_ASSOCEXTENDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY=548]="DWG_TYPE_ASSOCEXTRUDEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCFACEACTIONPARAM=549]="DWG_TYPE_ASSOCFACEACTIONPARAM",i[i.DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY=550]="DWG_TYPE_ASSOCFILLETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCGEOMDEPENDENCY=551]="DWG_TYPE_ASSOCGEOMDEPENDENCY",i[i.DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY=552]="DWG_TYPE_ASSOCLOFTEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCMLEADERACTIONBODY=553]="DWG_TYPE_ASSOCMLEADERACTIONBODY",i[i.DWG_TYPE_ASSOCNETWORK=554]="DWG_TYPE_ASSOCNETWORK",i[i.DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY=555]="DWG_TYPE_ASSOCNETWORKSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCOBJECTACTIONPARAM=556]="DWG_TYPE_ASSOCOBJECTACTIONPARAM",i[i.DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY=557]="DWG_TYPE_ASSOCOFFSETSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCORDINATEDIMACTIONBODY=558]="DWG_TYPE_ASSOCORDINATEDIMACTIONBODY",i[i.DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM=559]="DWG_TYPE_ASSOCOSNAPPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY=560]="DWG_TYPE_ASSOCPATCHSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPATHACTIONPARAM=561]="DWG_TYPE_ASSOCPATHACTIONPARAM",i[i.DWG_TYPE_ASSOCPERSSUBENTMANAGER=562]="DWG_TYPE_ASSOCPERSSUBENTMANAGER",i[i.DWG_TYPE_ASSOCPLANESURFACEACTIONBODY=563]="DWG_TYPE_ASSOCPLANESURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCPOINTREFACTIONPARAM=564]="DWG_TYPE_ASSOCPOINTREFACTIONPARAM",i[i.DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY=565]="DWG_TYPE_ASSOCRESTOREENTITYSTATEACTIONBODY",i[i.DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY=566]="DWG_TYPE_ASSOCREVOLVEDSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCROTATEDDIMACTIONBODY=567]="DWG_TYPE_ASSOCROTATEDDIMACTIONBODY",i[i.DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY=568]="DWG_TYPE_ASSOCSWEPTSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY=569]="DWG_TYPE_ASSOCTRIMSURFACEACTIONBODY",i[i.DWG_TYPE_ASSOCVALUEDEPENDENCY=570]="DWG_TYPE_ASSOCVALUEDEPENDENCY",i[i.DWG_TYPE_ASSOCVARIABLE=571]="DWG_TYPE_ASSOCVARIABLE",i[i.DWG_TYPE_ASSOCVERTEXACTIONPARAM=572]="DWG_TYPE_ASSOCVERTEXACTIONPARAM",i[i.DWG_TYPE_BASEPOINTPARAMETERENTITY=573]="DWG_TYPE_BASEPOINTPARAMETERENTITY",i[i.DWG_TYPE_BLKREFOBJECTCONTEXTDATA=574]="DWG_TYPE_BLKREFOBJECTCONTEXTDATA",i[i.DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER=575]="DWG_TYPE_BLOCKALIGNEDCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKALIGNMENTGRIP=576]="DWG_TYPE_BLOCKALIGNMENTGRIP",i[i.DWG_TYPE_BLOCKALIGNMENTPARAMETER=577]="DWG_TYPE_BLOCKALIGNMENTPARAMETER",i[i.DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER=578]="DWG_TYPE_BLOCKANGULARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKARRAYACTION=579]="DWG_TYPE_BLOCKARRAYACTION",i[i.DWG_TYPE_BLOCKBASEPOINTPARAMETER=580]="DWG_TYPE_BLOCKBASEPOINTPARAMETER",i[i.DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER=581]="DWG_TYPE_BLOCKDIAMETRICCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKFLIPACTION=582]="DWG_TYPE_BLOCKFLIPACTION",i[i.DWG_TYPE_BLOCKFLIPGRIP=583]="DWG_TYPE_BLOCKFLIPGRIP",i[i.DWG_TYPE_BLOCKFLIPPARAMETER=584]="DWG_TYPE_BLOCKFLIPPARAMETER",i[i.DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT=585]="DWG_TYPE_BLOCKGRIPLOCATIONCOMPONENT",i[i.DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER=586]="DWG_TYPE_BLOCKHORIZONTALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER=587]="DWG_TYPE_BLOCKLINEARCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKLINEARGRIP=588]="DWG_TYPE_BLOCKLINEARGRIP",i[i.DWG_TYPE_BLOCKLINEARPARAMETER=589]="DWG_TYPE_BLOCKLINEARPARAMETER",i[i.DWG_TYPE_BLOCKLOOKUPACTION=590]="DWG_TYPE_BLOCKLOOKUPACTION",i[i.DWG_TYPE_BLOCKLOOKUPGRIP=591]="DWG_TYPE_BLOCKLOOKUPGRIP",i[i.DWG_TYPE_BLOCKLOOKUPPARAMETER=592]="DWG_TYPE_BLOCKLOOKUPPARAMETER",i[i.DWG_TYPE_BLOCKMOVEACTION=593]="DWG_TYPE_BLOCKMOVEACTION",i[i.DWG_TYPE_BLOCKPARAMDEPENDENCYBODY=594]="DWG_TYPE_BLOCKPARAMDEPENDENCYBODY",i[i.DWG_TYPE_BLOCKPOINTPARAMETER=595]="DWG_TYPE_BLOCKPOINTPARAMETER",i[i.DWG_TYPE_BLOCKPOLARGRIP=596]="DWG_TYPE_BLOCKPOLARGRIP",i[i.DWG_TYPE_BLOCKPOLARPARAMETER=597]="DWG_TYPE_BLOCKPOLARPARAMETER",i[i.DWG_TYPE_BLOCKPOLARSTRETCHACTION=598]="DWG_TYPE_BLOCKPOLARSTRETCHACTION",i[i.DWG_TYPE_BLOCKPROPERTIESTABLE=599]="DWG_TYPE_BLOCKPROPERTIESTABLE",i[i.DWG_TYPE_BLOCKPROPERTIESTABLEGRIP=600]="DWG_TYPE_BLOCKPROPERTIESTABLEGRIP",i[i.DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER=601]="DWG_TYPE_BLOCKRADIALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKREPRESENTATION=602]="DWG_TYPE_BLOCKREPRESENTATION",i[i.DWG_TYPE_BLOCKROTATEACTION=603]="DWG_TYPE_BLOCKROTATEACTION",i[i.DWG_TYPE_BLOCKROTATIONGRIP=604]="DWG_TYPE_BLOCKROTATIONGRIP",i[i.DWG_TYPE_BLOCKROTATIONPARAMETER=605]="DWG_TYPE_BLOCKROTATIONPARAMETER",i[i.DWG_TYPE_BLOCKSCALEACTION=606]="DWG_TYPE_BLOCKSCALEACTION",i[i.DWG_TYPE_BLOCKSTRETCHACTION=607]="DWG_TYPE_BLOCKSTRETCHACTION",i[i.DWG_TYPE_BLOCKUSERPARAMETER=608]="DWG_TYPE_BLOCKUSERPARAMETER",i[i.DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER=609]="DWG_TYPE_BLOCKVERTICALCONSTRAINTPARAMETER",i[i.DWG_TYPE_BLOCKVISIBILITYGRIP=610]="DWG_TYPE_BLOCKVISIBILITYGRIP",i[i.DWG_TYPE_BLOCKVISIBILITYPARAMETER=611]="DWG_TYPE_BLOCKVISIBILITYPARAMETER",i[i.DWG_TYPE_BLOCKXYGRIP=612]="DWG_TYPE_BLOCKXYGRIP",i[i.DWG_TYPE_BLOCKXYPARAMETER=613]="DWG_TYPE_BLOCKXYPARAMETER",i[i.DWG_TYPE_CAMERA=614]="DWG_TYPE_CAMERA",i[i.DWG_TYPE_CELLSTYLEMAP=615]="DWG_TYPE_CELLSTYLEMAP",i[i.DWG_TYPE_CONTEXTDATAMANAGER=616]="DWG_TYPE_CONTEXTDATAMANAGER",i[i.DWG_TYPE_CSACDOCUMENTOPTIONS=617]="DWG_TYPE_CSACDOCUMENTOPTIONS",i[i.DWG_TYPE_CURVEPATH=618]="DWG_TYPE_CURVEPATH",i[i.DWG_TYPE_DATALINK=619]="DWG_TYPE_DATALINK",i[i.DWG_TYPE_DATATABLE=620]="DWG_TYPE_DATATABLE",i[i.DWG_TYPE_DBCOLOR=621]="DWG_TYPE_DBCOLOR",i[i.DWG_TYPE_DETAILVIEWSTYLE=622]="DWG_TYPE_DETAILVIEWSTYLE",i[i.DWG_TYPE_DGNDEFINITION=623]="DWG_TYPE_DGNDEFINITION",i[i.DWG_TYPE_DGNUNDERLAY=624]="DWG_TYPE_DGNUNDERLAY",i[i.DWG_TYPE_DICTIONARYVAR=625]="DWG_TYPE_DICTIONARYVAR",i[i.DWG_TYPE_DICTIONARYWDFLT=626]="DWG_TYPE_DICTIONARYWDFLT",i[i.DWG_TYPE_DIMASSOC=627]="DWG_TYPE_DIMASSOC",i[i.DWG_TYPE_DMDIMOBJECTCONTEXTDATA=628]="DWG_TYPE_DMDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_DWFDEFINITION=629]="DWG_TYPE_DWFDEFINITION",i[i.DWG_TYPE_DWFUNDERLAY=630]="DWG_TYPE_DWFUNDERLAY",i[i.DWG_TYPE_DYNAMICBLOCKPROXYNODE=631]="DWG_TYPE_DYNAMICBLOCKPROXYNODE",i[i.DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER=632]="DWG_TYPE_DYNAMICBLOCKPURGEPREVENTER",i[i.DWG_TYPE_EVALUATION_GRAPH=633]="DWG_TYPE_EVALUATION_GRAPH",i[i.DWG_TYPE_EXTRUDEDSURFACE=634]="DWG_TYPE_EXTRUDEDSURFACE",i[i.DWG_TYPE_FCFOBJECTCONTEXTDATA=635]="DWG_TYPE_FCFOBJECTCONTEXTDATA",i[i.DWG_TYPE_FIELD=636]="DWG_TYPE_FIELD",i[i.DWG_TYPE_FIELDLIST=637]="DWG_TYPE_FIELDLIST",i[i.DWG_TYPE_FLIPPARAMETERENTITY=638]="DWG_TYPE_FLIPPARAMETERENTITY",i[i.DWG_TYPE_FLIPACTIONENTITY=639]="DWG_TYPE_FLIPACTIONENTITY",i[i.DWG_TYPE_GEODATA=640]="DWG_TYPE_GEODATA",i[i.DWG_TYPE_GEOMAPIMAGE=641]="DWG_TYPE_GEOMAPIMAGE",i[i.DWG_TYPE_GEOPOSITIONMARKER=642]="DWG_TYPE_GEOPOSITIONMARKER",i[i.DWG_TYPE_GRADIENT_BACKGROUND=643]="DWG_TYPE_GRADIENT_BACKGROUND",i[i.DWG_TYPE_GROUND_PLANE_BACKGROUND=644]="DWG_TYPE_GROUND_PLANE_BACKGROUND",i[i.DWG_TYPE_HELIX=645]="DWG_TYPE_HELIX",i[i.DWG_TYPE_IBL_BACKGROUND=646]="DWG_TYPE_IBL_BACKGROUND",i[i.DWG_TYPE_IDBUFFER=647]="DWG_TYPE_IDBUFFER",i[i.DWG_TYPE_IMAGE=648]="DWG_TYPE_IMAGE",i[i.DWG_TYPE_IMAGEDEF=649]="DWG_TYPE_IMAGEDEF",i[i.DWG_TYPE_IMAGEDEF_REACTOR=650]="DWG_TYPE_IMAGEDEF_REACTOR",i[i.DWG_TYPE_IMAGE_BACKGROUND=651]="DWG_TYPE_IMAGE_BACKGROUND",i[i.DWG_TYPE_INDEX=652]="DWG_TYPE_INDEX",i[i.DWG_TYPE_LARGE_RADIAL_DIMENSION=653]="DWG_TYPE_LARGE_RADIAL_DIMENSION",i[i.DWG_TYPE_LAYERFILTER=654]="DWG_TYPE_LAYERFILTER",i[i.DWG_TYPE_LAYER_INDEX=655]="DWG_TYPE_LAYER_INDEX",i[i.DWG_TYPE_LAYOUTPRINTCONFIG=656]="DWG_TYPE_LAYOUTPRINTCONFIG",i[i.DWG_TYPE_LEADEROBJECTCONTEXTDATA=657]="DWG_TYPE_LEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_LIGHT=658]="DWG_TYPE_LIGHT",i[i.DWG_TYPE_LIGHTLIST=659]="DWG_TYPE_LIGHTLIST",i[i.DWG_TYPE_LINEARPARAMETERENTITY=660]="DWG_TYPE_LINEARPARAMETERENTITY",i[i.DWG_TYPE_LOFTEDSURFACE=661]="DWG_TYPE_LOFTEDSURFACE",i[i.DWG_TYPE_MATERIAL=662]="DWG_TYPE_MATERIAL",i[i.DWG_TYPE_MENTALRAYRENDERSETTINGS=663]="DWG_TYPE_MENTALRAYRENDERSETTINGS",i[i.DWG_TYPE_MESH=664]="DWG_TYPE_MESH",i[i.DWG_TYPE_MLEADEROBJECTCONTEXTDATA=665]="DWG_TYPE_MLEADEROBJECTCONTEXTDATA",i[i.DWG_TYPE_MLEADERSTYLE=666]="DWG_TYPE_MLEADERSTYLE",i[i.DWG_TYPE_MOVEACTIONENTITY=667]="DWG_TYPE_MOVEACTIONENTITY",i[i.DWG_TYPE_MOTIONPATH=668]="DWG_TYPE_MOTIONPATH",i[i.DWG_TYPE_MPOLYGON=669]="DWG_TYPE_MPOLYGON",i[i.DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA=670]="DWG_TYPE_MTEXTATTRIBUTEOBJECTCONTEXTDATA",i[i.DWG_TYPE_MTEXTOBJECTCONTEXTDATA=671]="DWG_TYPE_MTEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_MULTILEADER=672]="DWG_TYPE_MULTILEADER",i[i.DWG_TYPE_NAVISWORKSMODEL=673]="DWG_TYPE_NAVISWORKSMODEL",i[i.DWG_TYPE_NAVISWORKSMODELDEF=674]="DWG_TYPE_NAVISWORKSMODELDEF",i[i.DWG_TYPE_NPOCOLLECTION=675]="DWG_TYPE_NPOCOLLECTION",i[i.DWG_TYPE_NURBSURFACE=676]="DWG_TYPE_NURBSURFACE",i[i.DWG_TYPE_OBJECT_PTR=677]="DWG_TYPE_OBJECT_PTR",i[i.DWG_TYPE_ORDDIMOBJECTCONTEXTDATA=678]="DWG_TYPE_ORDDIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_PARTIAL_VIEWING_INDEX=679]="DWG_TYPE_PARTIAL_VIEWING_INDEX",i[i.DWG_TYPE_PDFDEFINITION=680]="DWG_TYPE_PDFDEFINITION",i[i.DWG_TYPE_PDFUNDERLAY=681]="DWG_TYPE_PDFUNDERLAY",i[i.DWG_TYPE_PERSUBENTMGR=682]="DWG_TYPE_PERSUBENTMGR",i[i.DWG_TYPE_PLANESURFACE=683]="DWG_TYPE_PLANESURFACE",i[i.DWG_TYPE_PLOTSETTINGS=684]="DWG_TYPE_PLOTSETTINGS",i[i.DWG_TYPE_POINTCLOUD=685]="DWG_TYPE_POINTCLOUD",i[i.DWG_TYPE_POINTCLOUDCOLORMAP=686]="DWG_TYPE_POINTCLOUDCOLORMAP",i[i.DWG_TYPE_POINTCLOUDDEF=687]="DWG_TYPE_POINTCLOUDDEF",i[i.DWG_TYPE_POINTCLOUDDEFEX=688]="DWG_TYPE_POINTCLOUDDEFEX",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR=689]="DWG_TYPE_POINTCLOUDDEF_REACTOR",i[i.DWG_TYPE_POINTCLOUDDEF_REACTOR_EX=690]="DWG_TYPE_POINTCLOUDDEF_REACTOR_EX",i[i.DWG_TYPE_POINTCLOUDEX=691]="DWG_TYPE_POINTCLOUDEX",i[i.DWG_TYPE_POINTPARAMETERENTITY=692]="DWG_TYPE_POINTPARAMETERENTITY",i[i.DWG_TYPE_POINTPATH=693]="DWG_TYPE_POINTPATH",i[i.DWG_TYPE_POLARGRIPENTITY=694]="DWG_TYPE_POLARGRIPENTITY",i[i.DWG_TYPE_RADIMLGOBJECTCONTEXTDATA=695]="DWG_TYPE_RADIMLGOBJECTCONTEXTDATA",i[i.DWG_TYPE_RADIMOBJECTCONTEXTDATA=696]="DWG_TYPE_RADIMOBJECTCONTEXTDATA",i[i.DWG_TYPE_RAPIDRTRENDERSETTINGS=697]="DWG_TYPE_RAPIDRTRENDERSETTINGS",i[i.DWG_TYPE_RASTERVARIABLES=698]="DWG_TYPE_RASTERVARIABLES",i[i.DWG_TYPE_RENDERENTRY=699]="DWG_TYPE_RENDERENTRY",i[i.DWG_TYPE_RENDERENVIRONMENT=700]="DWG_TYPE_RENDERENVIRONMENT",i[i.DWG_TYPE_RENDERGLOBAL=701]="DWG_TYPE_RENDERGLOBAL",i[i.DWG_TYPE_RENDERSETTINGS=702]="DWG_TYPE_RENDERSETTINGS",i[i.DWG_TYPE_REVOLVEDSURFACE=703]="DWG_TYPE_REVOLVEDSURFACE",i[i.DWG_TYPE_ROTATIONPARAMETERENTITY=704]="DWG_TYPE_ROTATIONPARAMETERENTITY",i[i.DWG_TYPE_ROTATEACTIONENTITY=705]="DWG_TYPE_ROTATEACTIONENTITY",i[i.DWG_TYPE_RTEXT=706]="DWG_TYPE_RTEXT",i[i.DWG_TYPE_SCALE=707]="DWG_TYPE_SCALE",i[i.DWG_TYPE_SCALEACTIONENTITY=708]="DWG_TYPE_SCALEACTIONENTITY",i[i.DWG_TYPE_SECTIONOBJECT=709]="DWG_TYPE_SECTIONOBJECT",i[i.DWG_TYPE_SECTIONVIEWSTYLE=710]="DWG_TYPE_SECTIONVIEWSTYLE",i[i.DWG_TYPE_SECTION_MANAGER=711]="DWG_TYPE_SECTION_MANAGER",i[i.DWG_TYPE_SECTION_SETTINGS=712]="DWG_TYPE_SECTION_SETTINGS",i[i.DWG_TYPE_SKYLIGHT_BACKGROUND=713]="DWG_TYPE_SKYLIGHT_BACKGROUND",i[i.DWG_TYPE_SOLID_BACKGROUND=714]="DWG_TYPE_SOLID_BACKGROUND",i[i.DWG_TYPE_SORTENTSTABLE=715]="DWG_TYPE_SORTENTSTABLE",i[i.DWG_TYPE_SPATIAL_FILTER=716]="DWG_TYPE_SPATIAL_FILTER",i[i.DWG_TYPE_SPATIAL_INDEX=717]="DWG_TYPE_SPATIAL_INDEX",i[i.DWG_TYPE_STRETCHACTIONENTITY=718]="DWG_TYPE_STRETCHACTIONENTITY",i[i.DWG_TYPE_SUN=719]="DWG_TYPE_SUN",i[i.DWG_TYPE_SUNSTUDY=720]="DWG_TYPE_SUNSTUDY",i[i.DWG_TYPE_SWEPTSURFACE=721]="DWG_TYPE_SWEPTSURFACE",i[i.DWG_TYPE_TABLE=722]="DWG_TYPE_TABLE",i[i.DWG_TYPE_TABLECONTENT=723]="DWG_TYPE_TABLECONTENT",i[i.DWG_TYPE_TABLEGEOMETRY=724]="DWG_TYPE_TABLEGEOMETRY",i[i.DWG_TYPE_TABLESTYLE=725]="DWG_TYPE_TABLESTYLE",i[i.DWG_TYPE_TEXTOBJECTCONTEXTDATA=726]="DWG_TYPE_TEXTOBJECTCONTEXTDATA",i[i.DWG_TYPE_TVDEVICEPROPERTIES=727]="DWG_TYPE_TVDEVICEPROPERTIES",i[i.DWG_TYPE_VISIBILITYGRIPENTITY=728]="DWG_TYPE_VISIBILITYGRIPENTITY",i[i.DWG_TYPE_VISIBILITYPARAMETERENTITY=729]="DWG_TYPE_VISIBILITYPARAMETERENTITY",i[i.DWG_TYPE_VISUALSTYLE=730]="DWG_TYPE_VISUALSTYLE",i[i.DWG_TYPE_WIPEOUT=731]="DWG_TYPE_WIPEOUT",i[i.DWG_TYPE_WIPEOUTVARIABLES=732]="DWG_TYPE_WIPEOUTVARIABLES",i[i.DWG_TYPE_XREFPANELOBJECT=733]="DWG_TYPE_XREFPANELOBJECT",i[i.DWG_TYPE_XYPARAMETERENTITY=734]="DWG_TYPE_XYPARAMETERENTITY",i[i.DWG_TYPE_BREAKDATA=735]="DWG_TYPE_BREAKDATA",i[i.DWG_TYPE_BREAKPOINTREF=736]="DWG_TYPE_BREAKPOINTREF",i[i.DWG_TYPE_FLIPGRIPENTITY=737]="DWG_TYPE_FLIPGRIPENTITY",i[i.DWG_TYPE_LINEARGRIPENTITY=738]="DWG_TYPE_LINEARGRIPENTITY",i[i.DWG_TYPE_ROTATIONGRIPENTITY=739]="DWG_TYPE_ROTATIONGRIPENTITY",i[i.DWG_TYPE_XYGRIPENTITY=740]="DWG_TYPE_XYGRIPENTITY",i[i.DWG_TYPE__3DLINE=741]="DWG_TYPE__3DLINE",i[i.DWG_TYPE_REPEAT=742]="DWG_TYPE_REPEAT",i[i.DWG_TYPE_ENDREP=743]="DWG_TYPE_ENDREP",i[i.DWG_TYPE_JUMP=744]="DWG_TYPE_JUMP",i[i.DWG_TYPE_LOAD=745]="DWG_TYPE_LOAD",i[i.DWG_TYPE_FREED=65533]="DWG_TYPE_FREED",i[i.DWG_TYPE_UNKNOWN_ENT=65534]="DWG_TYPE_UNKNOWN_ENT",i[i.DWG_TYPE_UNKNOWN_OBJ=65535]="DWG_TYPE_UNKNOWN_OBJ",i))(it||{}),$p=Object.fromEntries(Object.entries(it).map(([i,t])=>[t,i])),wn=(i=>(i[i.DWG=0]="DWG",i[i.DXF=1]="DXF",i))(wn||{}),ei=(i=>(i[i.Line=1]="Line",i[i.CircularArc=2]="CircularArc",i[i.EllipticArc=3]="EllipticArc",i[i.Spline=4]="Spline",i))(ei||{}),De=(i=>(i[i.ByLayer=192]="ByLayer",i[i.ByBlock=193]="ByBlock",i[i.Entities=194]="Entities",i[i.TrueColor=195]="TrueColor",i[i.ForegroundColor=197]="ForegroundColor",i[i.None=200]="None",i))(De||{}),co=192,uo=193,td=194,Tr=195,ho=200;function mo(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(i.rgb!=null&&e>=co&&e<=ho&&(i.rgb>>>24&255)===e)return i.rgb>>0;if(e===De.ByLayer||n===256)return co<<24>>0;if(e===De.ByBlock||n===0)return uo<<24>>0;if(e===De.None)return ho<<24>>0;if(e===De.TrueColor){let r=i.rgb!=null?i.rgb&16777215:void 0;if(r!=null)return(td<<24|r)>>0}return e===De.ForegroundColor?(Tr<<24|7)>>0:e===De.Entities&&n>0&&n<256||n>0&&n<256?(Tr<<24|n&255)>>0:uo<<24>>0}function ed(i){if(i==null)return;let t=i.method,e=i.method!=null&&t!==0?t:i.rgb>>>24&255,n=i.index;if(!(e===De.ByLayer||e===De.ByBlock||e===De.None||n===256)){if(e===De.ForegroundColor)return 7;if(e===De.TrueColor)return i.rgb==null?void 0:i.rgb&16777215;if(n>=1&&n<=255)return n;if(n!==0&&i.rgb!=null){let r=i.rgb&16777215;if(r!==0)return r}}}var nd="*MODEL_SPACE",id="*PAPER_SPACE",Dr=i=>i&&i.toUpperCase()==nd,rd=i=>i&&i.toUpperCase().startsWith(id),Ee=i=>i.toString(16).toUpperCase(),ni=i=>{let t=new Array(i.length);for(let e=0;e<i.length;e++)t[e]=i[e].toString(16).toUpperCase().padStart(2,"0");return t.join("")},sd=i=>{if(!i||i.length<98)return null;let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=s=>({x:t.getFloat64(s,!0),y:t.getFloat64(s+8,!0),z:t.getFloat64(s+16,!0)}),n=e(2),r=e(50);return[n.x,n.y,n.z,r.x,r.y,r.z].every(Number.isFinite)?{upperLeft:n,lowerRight:r}:null};function od(i,t){let e=0;for(;e<i.length;){let n=i[e];if(n<3||e+1+n>i.length)return!1;for(let r=e+1;r<=e+n;r++)if(i[r]>=t)return!1;e+=n+1}return!0}function ad(i,t){if(i.length%4!==0)return!1;for(let e=0;e<i.length;e++)if(Math.abs(i[e])>t)return!1;return!0}var go=class yo{constructor(t){kt(this,"libredwg"),kt(this,"layers",new Map),kt(this,"ltypes",new Map),kt(this,"classes",[]),kt(this,"unknownEntityCount"),kt(this,"invalidMeshCount"),this.libredwg=t,this.unknownEntityCount=0,this.invalidMeshCount=0}prepare(t,e=!1){(e||this.layers.size==0)&&(this.layers.clear(),t.tables.LAYER.entries.forEach(n=>{this.layers.set(n.handle,n.name)})),(e||this.ltypes.size==0)&&(this.ltypes.clear(),t.tables.LTYPE.entries.forEach(n=>{this.ltypes.set(n.handle,n.name)})),this.classes=t.classes,this.unknownEntityCount=0,this.invalidMeshCount=0}setClasses(t){this.classes=t}clear(){this.layers.clear(),this.ltypes.clear(),this.classes=[],this.unknownEntityCount=0,this.invalidMeshCount=0}convert(t){let e=this.libredwg,n=e.dwg_object_to_entity(t),r=e.dwg_object_to_entity_tio(t);if(n&&r){let s=this.getCommonAttrs(n),a=e.dwg_object_get_fixedtype(t);if(a==it.DWG_TYPE_3DFACE)return this.convert3dFace(r,s);if(a==it.DWG_TYPE_3DSOLID)return this.convertModelerGeometry(r,s,"3DSOLID");if(a==it.DWG_TYPE_REGION)return this.convertModelerGeometry(r,s,"REGION");if(a==it.DWG_TYPE_PLANESURFACE||a==it.DWG_TYPE_EXTRUDEDSURFACE||a==it.DWG_TYPE_LOFTEDSURFACE||a==it.DWG_TYPE_REVOLVEDSURFACE||a==it.DWG_TYPE_SWEPTSURFACE||a==it.DWG_TYPE_NURBSURFACE)return this.convertSurface(r,s,t);if(a==it.DWG_TYPE_ARC)return this.convertArc(r,s);if(a==it.DWG_TYPE_ARCALIGNEDTEXT)return this.convertArcAlignedText(r,s);if(a==it.DWG_TYPE_ATTDEF)return this.convertAttdef(r,s);if(a==it.DWG_TYPE_CIRCLE)return this.convertCircle(r,s);if(a==it.DWG_TYPE_DIMENSION_ALIGNED)return this.convertAlignedDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_LINEAR)return this.convertRotatedDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_ANG3PT)return this.convert3PointAngularDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_ANG2LN)return this.convert2LineAngularDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_DIAMETER)return this.convertDiameterDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_ORDINATE)return this.convertOrdinateDimension(r,s);if(a==it.DWG_TYPE_DIMENSION_RADIUS)return this.convertRadiusDimension(r,s);if(a==it.DWG_TYPE_ELLIPSE)return this.convertEllise(r,s);if(a==it.DWG_TYPE_HATCH)return this.convertHatch(r,s);if(a==it.DWG_TYPE_IMAGE)return this.convertImage(r,s);if(a==it.DWG_TYPE_INSERT||a==it.DWG_TYPE_MINSERT)return this.convertInsert(r,s);if(a==it.DWG_TYPE_LEADER)return this.convertLeader(r,s);if(a==it.DWG_TYPE_LINE)return this.convertLine(r,s);if(a==it.DWG_TYPE_LWPOLYLINE)return this.convertLWPolyline(r,s);if(a==it.DWG_TYPE_MESH)return this.convertMesh(s,t);if(a==it.DWG_TYPE_MLINE)return this.convertMLine(r,s);if(a==it.DWG_TYPE_MULTILEADER)return this.convertMultiLeader(r,s);if(a==it.DWG_TYPE_MTEXT)return this.convertMText(r,s);if(a==it.DWG_TYPE_OLE2FRAME)return this.convertOle2Frame(r,s);if(a==it.DWG_TYPE_OLEFRAME)return this.convertOleFrame(r,s);if(a==it.DWG_TYPE_POINT)return this.convertPoint(r,s);if(a==it.DWG_TYPE_POLYLINE_2D)return this.convertPolyline2d(r,s,t);if(a==it.DWG_TYPE_POLYLINE_3D)return this.convertPolyline3d(r,s,t);if(a==it.DWG_TYPE_POLYLINE_PFACE)return this.convertPolylinePface(s,t);if(a==it.DWG_TYPE_PROXY_ENTITY)return this.convertProxyEntity(r,s,t);if(a==it.DWG_TYPE_RAY)return this.convertRay(r,s);if(a==it.DWG_TYPE_SECTIONOBJECT)return this.convertSection(r,s);if(a==it.DWG_TYPE_SHAPE)return this.convertShape(r,s);if(a==it.DWG_TYPE_SOLID)return this.convertSolid(r,s);if(a==it.DWG_TYPE_TRACE)return this.convertTrace(r,s);if(a==it.DWG_TYPE_SPLINE)return this.convertSpline(r,s);if(a==it.DWG_TYPE_TABLE)return this.convertTable(r,s);if(a==it.DWG_TYPE_TEXT)return this.convertText(r,s);if(a==it.DWG_TYPE_TOLERANCE)return this.convertTolerance(r,s);if(a==it.DWG_TYPE_VIEWPORT)return this.convertViewport(r,s);if(a==it.DWG_TYPE_WIPEOUT)return this.convertWipeout(r,s);if(a==it.DWG_TYPE_XLINE)return this.convertXline(r,s);if(a===it.DWG_TYPE_UNKNOWN_ENT){let c=e.dwg_object_get_dxfname(t),d=this.getOriginalDxfName(e.dwg_object_get_type(t));if(this.isAcisSurfaceDxfName(c)||this.isAcisSurfaceDxfName(d))return this.convertSurface(r,s,t);this.unknownEntityCount++}}}convert3dFace(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),a=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"invis_flags");return{type:"3DFACE",...e,corner1:r,corner2:s,corner3:a,corner4:c,flag:d}}isAcisSurfaceDxfName(t){return!!t&&yo.ACIS_SURFACE_DXF_NAMES.has(t)}readIsolineDensity(t,e){let n=this.libredwg.dwg_dynapi_entity_data(t,e);if(typeof n!="number"||!Number.isFinite(n))return;let r=Math.round(n);if(!(r<0||r>64))return r}convertSurface(t,e,n){let r=this.convertModelerGeometry(t,e,"SURFACE");if(!r.sabBytes&&!r.data){let s=this.libredwg.dwg_object_get_acds_sab(n);s?(r.sabBytes=s,r.version||(r.version=2)):console.warn("Missing SURFACE AcDs payload, handle:",e.handle)}return r.uIsolineDensity=this.readIsolineDensity(t,"u_isolines")??6,r.vIsolineDensity=this.readIsolineDensity(t,"v_isolines")??6,r}convertModelerGeometry(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"version"),a=r.dwg_dynapi_entity_data(t,"acis_empty"),c=r.dwg_dynapi_entity_data(t,"acis_data"),d=r.dwg_dynapi_entity_data(t,"sab_size"),u=r.dwg_dynapi_entity_data(t,"has_revision_guid"),h=r.dwg_dynapi_entity_data(t,"history_id"),p=r.dwg_ref_get_id(h),_=n==="3DSOLID"?{...e,type:n,subclassMarker:"AcDb3dSolid"}:n==="SURFACE"?{...e,type:n,subclassMarker:"AcDbSurface"}:{...e,type:n,subclassMarker:"AcDbModelerGeometry"};s&&(_.version=s),_.satCache=a;let g=Number.isSafeInteger(d)&&d>0;if((g||(s??0)>=2)&&(c||g))try{if(!c||!g)throw new RangeError(`Invalid ${n} SAB pointer or size`);_.sabBytes=r.dwg_copy_bytes_from_heap(c,d)}catch(v){console.warn(`Malformed ${n} SAB data, handle:`,e.handle,v)}else c&&(_.data=r.UTF8ToString(c));if(u){let v=r.dwg_dynapi_entity_field_offset(t,"revision_guid");if(v>=0){let M=r.UTF8ToString(t+v,38);M&&(_.guid=M)}}return p&&(_.historyObjectSoftId=p),_}convertArc(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ARC",...e,thickness:a,center:r,radius:s,startAngle:d,endAngle:u,extrusionDirection:c}}convertArcAlignedText(t,e){let n=this.libredwg,r=(u,h=0)=>{let p=n.dwg_dynapi_entity_data(t,u);if(typeof p=="number"&&Number.isFinite(p))return p;if(typeof p=="string"&&p.trim()!==""){let _=Number(p);if(Number.isFinite(_))return _}return h},s=n.dwg_dynapi_entity_data(t,"center"),a=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"arc_handle"),d=r("xscale",1);return{type:"ARCALIGNEDTEXT",...e,text:n.dwg_dynapi_entity_data(t,"text_value")??"",textSize:r("text_size"),xScale:d>0?d:1,characterSpacing:r("char_spacing"),styleName:n.dwg_dynapi_entity_data(t,"style")??"",fontName:n.dwg_dynapi_entity_data(t,"font_name")??"",bigFontName:n.dwg_dynapi_entity_data(t,"bigfont_name")??"",offsetFromArc:r("offset_from_arc"),rightOffset:r("right_offset"),leftOffset:r("left_offset"),center:s??{x:0,y:0,z:0},radius:n.dwg_dynapi_entity_data(t,"radius")??0,startAngle:n.dwg_dynapi_entity_data(t,"start_angle")??0,endAngle:n.dwg_dynapi_entity_data(t,"end_angle")??0,extrusionDirection:a??{x:0,y:0,z:1},rawTextColor:n.dwg_dynapi_entity_data(t,"color")??256,characterSet:n.dwg_dynapi_entity_data(t,"character_set")??0,pitchAndFamily:n.dwg_dynapi_entity_data(t,"pitch_and_family")??0,isShx:(n.dwg_dynapi_entity_data(t,"is_shx")??0)!==0,isBold:(n.dwg_dynapi_entity_data(t,"is_bold")??0)!==0,isItalic:(n.dwg_dynapi_entity_data(t,"is_italic")??0)!==0,isUnderlined:(n.dwg_dynapi_entity_data(t,"is_underlined")??0)!==0,alignment:n.dwg_dynapi_entity_data(t,"alignment")??0,isReverse:(n.dwg_dynapi_entity_data(t,"is_reverse")??0)!==0,wizardFlag:n.dwg_dynapi_entity_data(t,"wizard_flag")??0,textPosition:n.dwg_dynapi_entity_data(t,"text_position")??1,textDirection:n.dwg_dynapi_entity_data(t,"text_direction")??1,arcHandle:c?n.dwg_ref_get_id(c)??"":""}}convertEmbeddedMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,e,"attachment"),s=n.dwg_dynapi_subclass_data(t,e,"ins_pt"),a=n.dwg_dynapi_subclass_data(t,e,"x_axis_dir"),c=n.dwg_dynapi_subclass_data(t,e,"rect_height"),d=n.dwg_dynapi_subclass_data(t,e,"rect_width"),u=n.dwg_dynapi_subclass_data(t,e,"extents_height"),h=n.dwg_dynapi_subclass_data(t,e,"extents_width");return{insertionPoint:s,rectHeight:c,rectWidth:d,extentsHeight:u,extentsWidth:h,attachmentPoint:r,direction:a}}convertAttdef(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"default_value"),s=this.convertTextBase(t);s.text=r;let a=n.dwg_dynapi_entity_data(t,"prompt"),c=n.dwg_dynapi_entity_data(t,"tag"),d=n.dwg_dynapi_entity_data(t,"flags"),u=n.dwg_dynapi_entity_data(t,"field_length"),h=n.dwg_dynapi_entity_data(t,"lock_position_flag"),p=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),_=n.dwg_dynapi_entity_data(t,"is_really_locked"),g=n.dwg_dynapi_entity_data(t,"mtext_type"),x=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTDEF",...e,text:this.convertTextBase(t),prompt:a,tag:c,flags:d,fieldLength:u,lockPositionFlag:h>0,duplicateRecordCloningFlag:p>0,mtextFlag:g,isReallyLocked:_>0,alignmentPoint:x,annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertAttrib(t,e){let n=this.libredwg,r=this.convertTextBase(t),s=n.dwg_dynapi_entity_data(t,"tag"),a=n.dwg_dynapi_entity_data(t,"flags"),c=n.dwg_dynapi_entity_data(t,"field_length"),d=n.dwg_dynapi_entity_data(t,"lock_position_flag"),u=n.dwg_dynapi_entity_data(t,"keep_duplicate_records"),h=n.dwg_dynapi_entity_data(t,"mtext_type"),p=n.dwg_dynapi_entity_data(t,"is_really_locked"),_=n.dwg_dynapi_entity_data(t,"alignment_pt");return{type:"ATTRIB",...e,text:r,tag:s,flags:a,fieldLength:c,lockPositionFlag:!!d,duplicateRecordCloningFlag:!!u,mtextFlag:h,isReallyLocked:!!p,numberOfSecondaryAttrs:0,secondaryAttrsHardId:"0",alignmentPoint:{..._,z:0},annotationScale:1,attrTag:"",mtext:this.convertEmbeddedMText(t,"ATTDEF_mtext")}}convertCircle(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"radius"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"CIRCLE",...e,thickness:a,center:r,radius:s,extrusionDirection:c}}convertAlignedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbAlignedDimension")}convertRotatedDimension(t,e){return this.convertLinearOrAlignedDimension(t,e,"AcDbRotatedDimension")}convertLinearOrAlignedDimension(t,e,n){let r=this.libredwg,s=this.getDimensionCommonAttrs(t),a=r.dwg_dynapi_entity_data(t,"clone_ins_pt"),c=r.dwg_dynapi_entity_data(t,"xline1_pt"),d=r.dwg_dynapi_entity_data(t,"xline2_pt"),u=n==="AcDbRotatedDimension"?r.dwg_dynapi_entity_data(t,"dim_rotation"):0,h=r.dwg_dynapi_entity_data(t,"oblique_angle");return{subclassMarker:n,...e,...s,insertionPoint:a,subDefinitionPoint1:c,subDefinitionPoint2:d,rotationAngle:u??0,obliqueAngle:h}}convert3PointAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1_pt"),a=n.dwg_dynapi_entity_data(t,"xline2_pt"),c=n.dwg_dynapi_entity_data(t,"center_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt");return{subclassMarker:"AcDb3PointAngularDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:a,centerPoint:c,arcPoint:d}}convert2LineAngularDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"xline1start_pt"),a=n.dwg_dynapi_entity_data(t,"xline1end_pt"),c=n.dwg_dynapi_entity_data(t,"xline2start_pt"),d=n.dwg_dynapi_entity_data(t,"xline2end_pt"),u=n.dwg_dynapi_entity_data(t,"def_pt");return d&&(r.definitionPoint=d),{subclassMarker:"AcDb2LineAngularDimension",...e,...r,subDefinitionPoint1:s??a??u??d,subDefinitionPoint2:c??d??u??a,centerPoint:u??c??a??d,arcPoint:d??r.definitionPoint}}convertDiameterDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),a=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbDiametricDimension",...e,...r,centerPoint:s,leaderLength:a}}convertOrdinateDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"feature_location_pt"),a=n.dwg_dynapi_entity_data(t,"leader_endpt");return{subclassMarker:"AcDbOrdinateDimension",...e,...r,subDefinitionPoint1:s,subDefinitionPoint2:a}}convertRadiusDimension(t,e){let n=this.libredwg,r=this.getDimensionCommonAttrs(t),s=n.dwg_dynapi_entity_data(t,"first_arc_pt"),a=n.dwg_dynapi_entity_data(t,"leader_len");return{subclassMarker:"AcDbRadialDimension",...e,...r,centerPoint:s,leaderLength:a}}convertEllise(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"sm_axis"),a=n.dwg_dynapi_entity_data(t,"extrusion"),c=n.dwg_dynapi_entity_data(t,"axis_ratio"),d=n.dwg_dynapi_entity_data(t,"start_angle"),u=n.dwg_dynapi_entity_data(t,"end_angle");return{type:"ELLIPSE",...e,center:r,majorAxisEndPoint:s,extrusionDirection:a,axisRatio:c,startAngle:d,endAngle:u}}convertHatch(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"extrusion"),s=n.dwg_dynapi_entity_data(t,"name"),a=n.dwg_dynapi_entity_data(t,"is_solid_fill"),c=n.dwg_dynapi_entity_data(t,"is_associative"),d=n.dwg_dynapi_entity_data(t,"num_paths"),u=n.dwg_dynapi_entity_data(t,"paths"),h=n.dwg_ptr_to_hatch_path_array(u,d),p=n.dwg_dynapi_entity_data(t,"style"),_=n.dwg_dynapi_entity_data(t,"pattern_type"),g=n.dwg_dynapi_entity_data(t,"angle"),x=n.dwg_dynapi_entity_data(t,"scale_spacing"),v=n.dwg_dynapi_entity_data(t,"num_deflines"),M=n.dwg_dynapi_entity_data(t,"deflines"),b=n.dwg_ptr_to_hatch_defline_array(M,v),C=n.dwg_dynapi_entity_data(t,"pixel_size"),A=n.dwg_dynapi_entity_data(t,"num_seeds"),w=n.dwg_dynapi_entity_data(t,"seeds"),L=n.dwg_ptr_to_point2d_array(w,A),U={...e,extrusionDirection:r,patternName:s,solidFill:a?wr.SolidFill:wr.PatternFill,associativity:c?Cr.Associative:Cr.NonAssociative,numberOfBoundaryPaths:d,boundaryPaths:this.convertHatchBoundaryPaths(h),hatchStyle:p,patternType:_,patternAngle:g,patternScale:x,numberOfDefinitionLines:v,definitionLines:b.map(Z=>({angle:Z.angle,base:Z.pt0,offset:Z.offset,numberOfDashLengths:Z.dashes.length,dashLengths:Z.dashes})),pixelSize:C,numberOfSeedPoints:A,seedPoints:L};if(n.dwg_dynapi_entity_data(t,"is_gradient_fill")>0){let Z=n.dwg_dynapi_entity_data(t,"gradient_name"),S=n.dwg_dynapi_entity_data(t,"gradient_angle"),z=n.dwg_dynapi_entity_data(t,"gradient_shift"),H=n.dwg_dynapi_entity_data(t,"gradient_tint"),F=n.dwg_dynapi_entity_data(t,"single_color_gradient"),Y=n.dwg_dynapi_entity_data(t,"colors"),q=n.dwg_ptr_to_hatch_gradient_color_array(Y,F==1?1:2);return{type:"HATCH",...U,gradientFlag:po.Gradient,gradientColorFlag:F==1?Ir.OneColor:Ir.TwoColor,gradientName:Z,gradientRotation:S,gradientDefinition:z,colorTint:H,gradientColors:q}}else return{type:"HATCH",...U}}convertHatchBoundaryPaths(t){return t.filter(n=>n.num_segs_or_paths>0).map(n=>{let r={boundaryPathTypeFlag:n.flag};if(n.flag&2)return{...r,hasBulge:n.bulges_present,isClosed:n.closed,numberOfVertices:n.num_segs_or_paths,vertices:n.polyline_paths.map(s=>({x:s.point.x,y:s.point.y,bulge:s.bulge}))};{let s=n.segs.map(a=>{if(a.curve_type==ei.Line)return{type:ti.Line,start:a.first_endpoint,end:a.second_endpoint};if(a.curve_type==ei.CircularArc)return{type:ti.Circular,center:a.center,radius:a.radius,startAngle:a.start_angle,endAngle:a.end_angle,isCCW:a.is_ccw};if(a.curve_type==ei.EllipticArc)return{type:ti.Elliptic,center:a.center,end:a.endpoint,lengthOfMinorAxis:a.minor_major_ratio,startAngle:a.start_angle,endAngle:a.end_angle,isCCW:a.is_ccw};if(a.curve_type==ei.Spline)return{type:ti.Spline,degree:a.degree,isRational:a.is_rational,isPeriodic:a.is_periodic,numberOfKnots:a.num_knots,numberOfControlPoints:a.num_control_points,knots:a.knots,controlPoints:a.control_points,numberOfFitData:a.num_fitpts,fitDatum:a.fitpts,startTangent:a.start_tangent,endTangent:a.end_tangent}}).filter(a=>a!=null);return{...r,numberOfEdges:s.length,edges:s}}})}convertImage(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),a=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),h=n.dwg_dynapi_entity_data(t,"clipping"),p=n.dwg_dynapi_entity_data(t,"brightness"),_=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),v=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),b=n.dwg_dynapi_entity_data(t,"clip_verts"),C=n.dwg_ptr_to_point3d_array(b,M),A=n.dwg_dynapi_entity_data(t,"imagedef"),w=n.dwg_ref_get_id(A)??"",L=n.dwg_dynapi_entity_data(t,"imagedefreactor"),U=n.dwg_ref_get_id(L)??"";return{type:"IMAGE",...e,version:r,position:s,uPixel:a,vPixel:c,imageSize:d,imageDefHandle:w,flags:u,clipping:h,brightness:p,contrast:_,fade:g,imageDefReactorHandle:U,clippingBoundaryType:v,countBoundaryPoints:M,clippingBoundaryPath:C,clipMode:x}}convertInsert(t,e){let n=this.libredwg,r="",s=n.dwg_dynapi_entity_data(t,"block_header");if(s){let M=n.dwg_ref_get_object(s);if(M){let b=n.dwg_object_to_object_tio(M);b&&(r=n.dwg_entity_block_header_get_block(b).name)}}r||(r=n.dwg_dynapi_entity_data(t,"block_name"));let a=n.dwg_dynapi_entity_data(t,"ins_pt"),c=n.dwg_dynapi_entity_data(t,"scale"),d=n.dwg_dynapi_entity_data(t,"rotation"),u=n.dwg_dynapi_entity_data(t,"num_cols"),h=n.dwg_dynapi_entity_data(t,"num_rows"),p=n.dwg_dynapi_entity_data(t,"col_spacing"),_=n.dwg_dynapi_entity_data(t,"row_spacing"),g=n.dwg_dynapi_entity_data(t,"extrusion"),x=n.dwg_entity_insert_get_attribs(t),v=[];return x.forEach(M=>{let b=n.dwg_object_to_entity(M),C=n.dwg_object_to_entity_tio(M);if(b&&C){let A=this.getCommonAttrs(b);n.dwg_object_get_fixedtype(M)==it.DWG_TYPE_ATTRIB&&v.push(this.convertAttrib(C,A))}}),{type:"INSERT",...e,name:r,insertionPoint:a,xScale:c?c.x:1,yScale:c?c.y:1,zScale:c?c.z:1,rotation:d,columnCount:u||1,rowCount:h||1,columnSpacing:p||0,rowSpacing:_||0,extrusionDirection:g,attribs:v}}convertLeader(t,e){let n=this.libredwg,r="";try{r=n.dwg_entity_get_dimstyle_name(t)||""}catch{r=""}let a=n.dwg_dynapi_entity_data(t,"arrowhead_on")>0,c=n.dwg_dynapi_entity_data(t,"path_type"),d=n.dwg_dynapi_entity_data(t,"annot_type"),u=n.dwg_dynapi_entity_data(t,"hookline_dir"),h=n.dwg_dynapi_entity_data(t,"hookline_on"),p=n.dwg_dynapi_entity_data(t,"box_height"),_=n.dwg_dynapi_entity_data(t,"box_width"),g=n.dwg_dynapi_entity_data(t,"num_points"),x=n.dwg_dynapi_entity_data(t,"points"),v=g>0?n.dwg_ptr_to_point3d_array(x,g):[],M=n.dwg_dynapi_entity_data(t,"byblock_color"),b=n.dwg_dynapi_entity_data(t,"extrusion"),C=n.dwg_dynapi_entity_data(t,"x_direction"),A=n.dwg_dynapi_entity_data(t,"inspt_offset"),w=n.dwg_dynapi_entity_data(t,"endptproj");return{type:"LEADER",...e,styleName:r,isArrowheadEnabled:a,isSpline:c>0,leaderCreationFlag:d,isHooklineSameDirection:u>0,isHooklineExists:h>0,textHeight:p,textWidth:_,numberOfVertices:g,vertices:v,byBlockColor:M,normal:b,horizontalDirection:C,offsetFromBlock:A,offsetFromAnnotation:w}}convertLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"start"),s=n.dwg_dynapi_entity_data(t,"end"),a=n.dwg_dynapi_entity_data(t,"thickness"),c=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"LINE",...e,thickness:a,startPoint:r,endPoint:s,extrusionDirection:c}}convertLWPolyline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"num_points"),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"const_width"),c=n.dwg_dynapi_entity_data(t,"elevation"),d=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion"),h=[],p=n.dwg_dynapi_entity_data(t,"num_points"),_=n.dwg_dynapi_entity_data(t,"points"),g=n.dwg_ptr_to_point2d_array(_,p),x=n.dwg_dynapi_entity_data(t,"num_bulges"),v=n.dwg_dynapi_entity_data(t,"bulges"),M=n.dwg_ptr_to_double_array(v,x),b=n.dwg_dynapi_entity_data(t,"num_widths")??0,C=n.dwg_dynapi_entity_data(t,"widths"),A=b>0&&C?n.dwg_ptr_to_double_array(C,b*2):[];return g.forEach((w,L)=>{let U={id:L,x:w.x,y:w.y,bulge:M.length>L?M[L]:0};L<b&&A.length>=(L+1)*2&&(U.startWidth=A[L*2],U.endWidth=A[L*2+1]),h.push(U)}),{type:"LWPOLYLINE",...e,numberOfVertices:r,flag:s,constantWidth:a,elevation:c,thickness:d,extrusionDirection:u,vertices:h}}convertMLine(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"scale"),s=n.dwg_dynapi_entity_data(t,"flags"),a=n.dwg_dynapi_entity_data(t,"justification"),c=n.dwg_dynapi_entity_data(t,"base_point"),d=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"num_lines"),h=n.dwg_dynapi_entity_data(t,"num_verts"),p=n.dwg_dynapi_entity_data(t,"verts"),_=n.dwg_ptr_to_mline_vertex_array(p,h),g=[];return _.forEach(x=>{g.push({vertex:x.vertex,vertexDirection:x.vertex_direction,miterDirection:x.miter_direction,numberOfLines:x.num_lines,lines:x.lines.map(v=>({numberOfSegmentParams:v.num_segparms,segmentParams:v.segparms,numberOfAreaFillParams:v.num_areafillparms,areaFillParams:v.areafillparms}))})}),{type:"MLINE",...e,scale:r,flags:s,justification:a,startPoint:c,extrusionDirection:d,numberOfLines:u,numberOfVertices:h,vertices:g,mlineStyle:""}}convertMultiLeader(t,e){let n=this.libredwg,r=y=>n.dwg_dynapi_entity_data(t,y),s=(y,Ft,Ut)=>n.dwg_dynapi_subclass_data(y,Ft,Ut),a=y=>n.dwg_ref_get_id(y),c=y=>y>0,d=y=>y!=null?mo(y):void 0,u=r("class_version"),h=a(r("mleaderstyle")),p=r("flags"),_=r("type"),g=d(r("line_color")),x=a(r("line_ltype")),v=r("line_linewt"),M=c(r("has_landing")),b=c(r("has_dogleg")),C=r("landing_dist"),A=a(r("arrow_handle")),w=r("arrow_size"),L=r("style_content"),U=a(r("text_style")),W=r("text_left"),Z=r("text_right"),S=r("text_angletype"),z=r("text_alignment"),H=d(r("text_color")),F=c(r("has_text_frame")),Y=a(r("block_style")),q=d(r("block_color")),X=r("block_scale"),O=r("block_rotation"),B=r("style_attachment"),V=c(r("is_annotative")),J=c(r("is_neg_textdir")),nt=r("ipe_alignment"),at=r("justification"),gt=r("attach_dir"),Tt=r("attach_bottom"),At=r("attach_top"),j=r("scale_factor"),G=r("num_arrowheads"),$=r("arrowheads"),D=n.dwg_dynapi_subclass_size("LEADER_ArrowHead"),ot=[];for(let y=0;y<G;y++){let Ft=$+y*D;ot.push({index:s(Ft,"LEADER_ArrowHead","is_default"),handle:a(s(Ft,"LEADER_ArrowHead","arrowhead"))??""})}let ft=r("num_blocklabels"),Q=r("blocklabels"),yt=n.dwg_dynapi_subclass_size("LEADER_BlockLabel"),xt=[];for(let y=0;y<ft;y++){let Ft=Q+y*yt;xt.push({id:a(s(Ft,"LEADER_BlockLabel","attdef")),index:s(Ft,"LEADER_BlockLabel","ui_index"),width:s(Ft,"LEADER_BlockLabel","width"),text:s(Ft,"LEADER_BlockLabel","label_text")})}let _t=t+n.dwg_dynapi_entity_field_offset(t,"ctx"),ct=_t+n.dwg_dynapi_subclass_field_offset("MLEADER_AnnotContext","content"),St=s(_t,"MLEADER_AnnotContext","scale_factor"),P=s(_t,"MLEADER_AnnotContext","content_base"),k=s(_t,"MLEADER_AnnotContext","landing_gap"),K=s(_t,"MLEADER_AnnotContext","attach_dir"),st=s(_t,"MLEADER_AnnotContext","text_height"),dt=s(_t,"MLEADER_AnnotContext","arrow_size"),lt=s(_t,"MLEADER_AnnotContext","text_left"),pt=s(_t,"MLEADER_AnnotContext","text_right"),bt=s(_t,"MLEADER_AnnotContext","text_angletype"),Yt=s(_t,"MLEADER_AnnotContext","text_alignment"),Bt=c(s(_t,"MLEADER_AnnotContext","has_content_txt")),zt=c(s(_t,"MLEADER_AnnotContext","has_content_blk")),Xt=s(_t,"MLEADER_AnnotContext","base"),Nt=s(_t,"MLEADER_AnnotContext","base_dir"),Lt=s(_t,"MLEADER_AnnotContext","base_vert"),wt=c(s(_t,"MLEADER_AnnotContext","is_normal_reversed")),$t,Vt,Zt,Qt,fe,pe,Oe,Te,He,Fe,Ct,Dt,le,vt,Ie,be,Gt,Wt,re,ge,jt;if(Bt){let y=s(ct,"MLEADER_Content_MText","alignment");y!=null&&y!==0&&(at=y),Vt=s(ct,"MLEADER_Content_MText","normal"),Oe=s(ct,"MLEADER_Content_MText","location"),Zt=s(ct,"MLEADER_Content_MText","rotation"),Te=s(ct,"MLEADER_Content_MText","direction"),Qt=s(ct,"MLEADER_Content_MText","width"),fe=s(ct,"MLEADER_Content_MText","line_spacing_factor"),pe=s(ct,"MLEADER_Content_MText","line_spacing_style"),$t=s(ct,"MLEADER_Content_MText","flow"),He=d(s(ct,"MLEADER_Content_MText","bg_color")),Fe=s(ct,"MLEADER_Content_MText","bg_scale"),Ct=s(ct,"MLEADER_Content_MText","bg_transparency"),le=c(s(ct,"MLEADER_Content_MText","is_bg_fill")),Dt=c(s(ct,"MLEADER_Content_MText","is_bg_mask_fill")),vt=s(ct,"MLEADER_Content_MText","col_type"),Ie=c(s(ct,"MLEADER_Content_MText","is_height_auto")),be=s(ct,"MLEADER_Content_MText","col_width"),Gt=s(ct,"MLEADER_Content_MText","col_gutter"),Wt=c(s(ct,"MLEADER_Content_MText","is_col_flow_reversed"));let Ft=s(ct,"MLEADER_Content_MText","num_col_sizes"),Ut=s(ct,"MLEADER_Content_MText","col_sizes");Ft>0&&(re=n.dwg_ptr_to_double_array(Ut,Ft)[0]),ge=c(s(ct,"MLEADER_Content_MText","word_break")),jt=s(ct,"MLEADER_Content_MText","default_text")}let te;if(zt){let y=s(ct,"MLEADER_Content_Block","transform");te={blockContentId:a(s(ct,"MLEADER_Content_Block","block_table")),normal:s(ct,"MLEADER_Content_Block","normal"),position:s(ct,"MLEADER_Content_Block","location"),scale:s(ct,"MLEADER_Content_Block","scale"),rotation:s(ct,"MLEADER_Content_Block","rotation"),color:d(s(ct,"MLEADER_Content_Block","color")),transformationMatrix:y?n.dwg_ptr_to_double_array(y,16):void 0}}let Xe=s(_t,"MLEADER_AnnotContext","num_leaders"),se=s(_t,"MLEADER_AnnotContext","leaders"),Pe=n.dwg_dynapi_subclass_size("LEADER_Node"),Be=n.dwg_dynapi_subclass_size("LEADER_Line"),Hn=n.dwg_dynapi_subclass_size("LEADER_Break"),Xn=[];for(let y=0;y<Xe;y++){let Ft=se+y*Pe,Ut=c(s(Ft,"LEADER_Node","has_lastleaderlinepoint")),_i=c(s(Ft,"LEADER_Node","has_dogleg")),ur=s(Ft,"LEADER_Node","num_breaks"),hr=s(Ft,"LEADER_Node","breaks"),$n=[];for(let $e=0;$e<ur;$e++){let Ht=hr+$e*Hn;$n.push({start:s(Ht,"LEADER_Break","start"),end:s(Ht,"LEADER_Break","end")})}let fr=s(Ft,"LEADER_Node","num_lines"),pr=s(Ft,"LEADER_Node","lines"),mi=[];for(let $e=0;$e<fr;$e++){let Ht=pr+$e*Be,qe=s(Ht,"LEADER_Line","num_points"),Ke=s(Ht,"LEADER_Line","points"),Tn=qe>0?n.dwg_ptr_to_point3d_array(Ke,qe):[],bn=s(Ht,"LEADER_Line","num_breaks"),It=s(Ht,"LEADER_Line","breaks"),qn=[];for(let ce=0;ce<bn;ce++){let Kn=It+ce*Hn;qn.push({start:s(Kn,"LEADER_Break","start"),end:s(Kn,"LEADER_Break","end")})}mi.push({vertices:Tn,leaderLineIndex:s(Ht,"LEADER_Line","line_index"),breaks:qn.length>0?qn:void 0})}Xn.push({lastLeaderLinePoint:Ut?s(Ft,"LEADER_Node","lastleaderlinepoint"):void 0,lastLeaderLinePointSet:Ut,doglegVector:_i?s(Ft,"LEADER_Node","dogleg_vector"):void 0,doglegVectorSet:_i,doglegLength:s(Ft,"LEADER_Node","dogleg_length"),breaks:$n.length>0?$n:void 0,leaderBranchIndex:s(Ft,"LEADER_Node","branch_index"),leaderLines:mi})}return{type:"MULTILEADER",...e,subclassMarker:"AcDbMLeader",version:u,leaderStyleId:h,propertyOverrideFlag:p,leaderLineType:_,leaderLineColor:g,leaderLineTypeId:x,leaderLineWeight:v,landingEnabled:M,doglegEnabled:b,doglegLength:C,arrowheadId:A,arrowheadSize:w||dt,contentType:L,textStyleId:U,textLeftAttachmentType:W||lt,textRightAttachmentType:Z||pt,textAngleType:S||bt,textAlignmentType:z||Yt,textColor:H,textFrameEnabled:F,landingGap:k,textAttachment:K,textFlowDirection:$t,blockContentId:Y,blockContentColor:q,blockContentScale:X,blockContentRotation:O,blockContentConnectionType:B,annotativeScaleEnabled:V,arrowheadOverrides:ot.length>0?ot:void 0,blockAttributes:xt.length>0?xt:void 0,textDirectionNegative:J,textAlignInIPE:nt,textAttachmentPoint:at,textAttachmentDirection:gt,bottomTextAttachmentDirection:Tt,topTextAttachmentDirection:At,contentScale:j||St,contentBasePosition:P,normal:Vt,textHeight:st,textRotation:Zt,textWidth:Qt,textLineSpacingFactor:fe,textLineSpacingStyle:pe,textAnchor:Oe,textDirection:Te,textBackgroundColor:He,textBackgroundScaleFactor:Fe,textBackgroundTransparency:Ct,textBackgroundColorOn:Dt,textFillOn:le,textColumnType:vt,textUseAutoHeight:Ie,textColumnWidth:be,textColumnGutterWidth:Gt,textColumnFlowReversed:Wt,textColumnHeight:re,textUseWordBreak:ge,textContent:jt,hasMText:Bt,hasBlock:zt,blockContent:te,planeOrigin:Xt,planeXAxisDirection:Nt,planeYAxisDirection:Lt,planeNormalReversed:wt,leaderSections:Xn.length>0?Xn:void 0}}convertOle2Frame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"oleversion"),s=n.dwg_dynapi_entity_data(t,"oleclient"),a=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_dynapi_entity_data(t,"pt1"),d=n.dwg_dynapi_entity_data(t,"pt2"),u=n.dwg_dynapi_entity_data(t,"lock_aspect"),h=n.dwg_dynapi_entity_data(t,"type"),p=n.dwg_dynapi_entity_data(t,"mode"),_=n.dwg_entity_ole2frame_get_data(t),g=_?ni(_):"";if(_){let x=sd(_);x&&(c=x.upperLeft,d=x.lowerRight)}return{type:"OLE2FRAME",...e,oleVersion:r,oleClient:s,dataSize:a,leftUpPoint:c,rightDownPoint:d,lockAspect:u,oleObjectType:h,tileModeDescriptor:p,binaryData:g}}convertOleFrame(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"flag"),s=n.dwg_dynapi_entity_data(t,"mode"),a=n.dwg_dynapi_entity_data(t,"data_size"),c=n.dwg_entity_oleframe_get_data(t),d=c?ni(c):"";return{type:"OLEFRAME",...e,flag:r,mode:s,dataSize:a,binaryData:d}}convertMText(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_height"),a=n.dwg_dynapi_entity_data(t,"rect_height"),c=n.dwg_dynapi_entity_data(t,"rect_width"),d=n.dwg_dynapi_entity_data(t,"extents_width"),u=n.dwg_dynapi_entity_data(t,"extents_height"),h=n.dwg_dynapi_entity_data(t,"attachment"),p=n.dwg_dynapi_entity_data(t,"flow_dir"),_=n.dwg_dynapi_entity_data(t,"text"),g=n.dwg_entity_mtext_get_style_name(t),x=n.dwg_dynapi_entity_data(t,"extrusion"),v=n.dwg_dynapi_entity_data(t,"x_axis_dir"),M=n.dwg_dynapi_entity_data(t,"linespace_style"),b=n.dwg_dynapi_entity_data(t,"linespace_factor"),C=n.dwg_dynapi_entity_data(t,"bg_fill_flag"),A=n.dwg_dynapi_entity_data(t,"bg_fill_scale"),w=n.dwg_dynapi_entity_data(t,"bg_fill_color"),L=n.dwg_dynapi_entity_data(t,"bg_fill_trans"),U=C===1?ed(w):void 0,W=n.dwg_dynapi_entity_data(t,"column_type"),Z=n.dwg_dynapi_entity_data(t,"flow_reversed"),S=n.dwg_dynapi_entity_data(t,"auto_height"),z=n.dwg_dynapi_entity_data(t,"column_width"),H=n.dwg_dynapi_entity_data(t,"gutter"),F=n.dwg_dynapi_entity_data(t,"num_column_heights"),Y=n.dwg_dynapi_entity_data(t,"column_heights"),q=n.dwg_ptr_to_double_array(Y,F);return{type:"MTEXT",...e,insertionPoint:r,textHeight:s,rectHeight:a,rectWidth:c,extentsHeight:u,extentsWidth:d,attachmentPoint:h,drawingDirection:p,text:_,styleName:g,extrusionDirection:x,direction:v,rotation:0,lineSpacingStyle:M,lineSpacing:b,backgroundFill:C,fillBoxScale:A,...U!==void 0?{backgroundFillColor:U}:{},backgroundFillTransparency:L,columnType:W,columnFlowReversed:Z,columnAutoHeight:S,columnWidth:z,columnGutter:H,columnHeightCount:F,columnHeights:q}}convertPoint(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"x"),s=n.dwg_dynapi_entity_data(t,"y"),a=n.dwg_dynapi_entity_data(t,"z"),c=n.dwg_dynapi_entity_data(t,"thickness"),d=n.dwg_dynapi_entity_data(t,"extrusion"),u=n.dwg_dynapi_entity_data(t,"x_ang");return{type:"POINT",...e,position:{x:r,y:s,z:a},thickness:c,extrusionDirection:d,angle:u}}convertMesh(t,e){let{success:n,subdivisionLevel:r,vertices:s,faces:a}=this.libredwg.dwg_entity_mesh_get_data(e);return(!n||!od(a,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed MESH entity, handle:",t.handle)),{type:"MESH",...t,subdivisionLevel:r,vertices:s,faces:a}}convertPolyline2d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),a=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"elevation"),h=r.dwg_dynapi_entity_data(t,"thickness"),p=r.dwg_dynapi_entity_data(t,"extrusion"),_=r.dwg_entity_polyline_2d_get_vertices(n)??[];return{type:"POLYLINE2D",...e,flag:s,smoothType:a,startWidth:c,endWidth:d,elevation:u,thickness:h,extrusionDirection:p,vertices:_.map(g=>({x:g.point.x,y:g.point.y,z:g.point.z,startWidth:g.start_width,endWidth:g.end_width,bulge:g.bulge,flag:g.flag,tangentDirection:g.tangent_dir})),meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertPolyline3d(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"flag"),a=r.dwg_dynapi_entity_data(t,"curve_type"),c=r.dwg_dynapi_entity_data(t,"start_width"),d=r.dwg_dynapi_entity_data(t,"end_width"),u=r.dwg_dynapi_entity_data(t,"extrusion"),h=r.dwg_entity_polyline_3d_get_vertices(n)??[];return{type:"POLYLINE3D",...e,flag:s,smoothType:a,startWidth:c,endWidth:d,extrusionDirection:u,vertices:h.map(p=>({x:p.point.x,y:p.point.y,z:p.point.z,flag:p.flag}))}}convertPolylinePface(t,e){let n=this.libredwg,{success:r,points:s,faces:a}=n.dwg_entity_polyline_pface_get_mesh(e);(!r||!ad(a,s.length/3))&&(this.invalidMeshCount++,console.warn("Malformed polyface mesh, handle:",t.handle));let c=[];for(let d=0;d+2<s.length;d+=3)c.push({x:s[d],y:s[d+1],z:s[d+2],flag:192});for(let d=0;d+3<a.length;d+=4)c.push({x:0,y:0,z:0,flag:128,polyfaceIndex0:a[d],polyfaceIndex1:a[d+1],polyfaceIndex2:a[d+2],polyfaceIndex3:a[d+3]});return{type:"POLYLINE2D",...t,flag:64,smoothType:0,startWidth:0,endWidth:0,elevation:0,vertices:c,meshMVertexCount:0,meshNVertexCount:0,surfaceMDensity:0,surfaceNDensity:0}}convertProxyEntity(t,e,n){let r=this.libredwg,s=r.dwg_dynapi_entity_data(t,"proxy_id"),a=r.dwg_dynapi_entity_data(t,"class_id"),c=r.dwg_dynapi_entity_data(t,"data_numbits"),d=r.dwg_dynapi_entity_data(t,"version"),u=r.dwg_dynapi_entity_data(t,"from_dxf"),h=r.dwg_dynapi_entity_data(t,"num_objids"),p=r.dwg_entity_get_preview(n),_=p?.length??0,g=r.dwg_entity_proxy_entity_get_entity_data(t),x=p?ni(p):void 0,v=g?ni(g):void 0,M;if(h>0){let A=r.dwg_dynapi_entity_data(t,"objids");A&&(M=r.dwg_ptr_to_object_ref_array(A,h).map(L=>Ee(L.absolute_ref)))}let b=this.getOriginalDxfName(a),C={type:"ACAD_PROXY_ENTITY",subclassMarker:"AcDbProxyEntity",...e,proxyEntityClassId:s||498,applicationEntityClassId:a};return b&&(C.originalDxfName=b),_>0&&(C.graphicsDataSize=_),x&&(C.graphicsData=x),c>0&&(C.entityDataSize=c),v&&(C.entityData=v),M&&M.length>0&&(C.linkedObjectIds=M),d&&(C.objectDrawingFormat=d),(u===0||u===1)&&(C.originalDataFormat=u),C}getOriginalDxfName(t){if(this.classes.length===0||t<0)return;let e=t>=500?t-500:t;if(e>=0&&e<this.classes.length)return this.classes[e].dxfName}convertRay(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"RAY",...e,firstPoint:r,unitDirection:s}}convertSection(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"state"),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"name"),c=n.dwg_dynapi_entity_data(t,"vert_dir"),d=n.dwg_dynapi_entity_data(t,"top_height"),u=n.dwg_dynapi_entity_data(t,"bottom_height"),h=n.dwg_dynapi_entity_data(t,"indicator_alpha"),p=n.dwg_dynapi_entity_data(t,"indicator_color"),_=n.dwg_dynapi_entity_data(t,"num_verts"),g=n.dwg_dynapi_entity_data(t,"verts"),x=_>0?n.dwg_ptr_to_point3d_array(g,_):[],v=n.dwg_dynapi_entity_data(t,"num_blverts"),M=n.dwg_dynapi_entity_data(t,"blverts"),b=v>0?n.dwg_ptr_to_point3d_array(M,v):[],C=n.dwg_dynapi_entity_data(t,"geometrySettingHardId"),A=n.dwg_ref_get_handle_absolute_ref(C)??0n;return{type:"SECTION",...e,state:r,flags:s,name:a,verticalDirection:c,topHeight:d,bottomHeight:u,indicatorTransparency:h,indicatorColor:p.rgb,numberOfVertices:_,vertices:x,numberOfBackLineVertices:v,backLineVertices:b,geometrySettingHardId:A}}convertShape(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"scale"),a=n.dwg_dynapi_entity_data(t,"rotation"),c=n.dwg_dynapi_entity_data(t,"width_factor"),d=n.dwg_dynapi_entity_data(t,"oblique_angle"),u=n.dwg_dynapi_entity_data(t,"thickness"),h=n.dwg_dynapi_entity_data(t,"extrusion"),p=n.dwg_dynapi_entity_data(t,"style_id"),_=n.dwg_entity_text_get_style_name(t);return{type:"SHAPE",subclassMarker:"AcDbShape",...e,thickness:u,insertionPoint:r,size:s,shapeNumber:p,styleName:_,rotation:a,xScale:c,obliqueAngle:d,extrusionDirection:h}}convertSolid(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"corner1"),s=n.dwg_dynapi_entity_data(t,"corner2"),a=n.dwg_dynapi_entity_data(t,"corner3"),c=n.dwg_dynapi_entity_data(t,"corner4"),d=n.dwg_dynapi_entity_data(t,"thickness"),u=n.dwg_dynapi_entity_data(t,"extrusion");return{type:"SOLID",...e,corner1:r,corner2:s,corner3:a,corner4:c,thickness:d,extrusionDirection:u}}convertTrace(t,e){return{...this.convertSolid(t,e),type:"TRACE"}}convertSpline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"splineflags"),s=n.dwg_dynapi_entity_data(t,"degree"),a=n.dwg_dynapi_entity_data(t,"knot_tol"),c=n.dwg_dynapi_entity_data(t,"num_knots"),d=n.dwg_dynapi_entity_data(t,"knots"),u=n.dwg_ptr_to_double_array(d,c),h=n.dwg_dynapi_entity_data(t,"fit_tol"),p=n.dwg_dynapi_entity_data(t,"num_fit_pts"),_=n.dwg_dynapi_entity_data(t,"fit_pts"),g=n.dwg_ptr_to_point3d_array(_,p),x=n.dwg_dynapi_entity_data(t,"weighted"),v=n.dwg_dynapi_entity_data(t,"ctrl_tol"),M=n.dwg_dynapi_entity_data(t,"num_ctrl_pts"),b=n.dwg_dynapi_entity_data(t,"ctrl_pts"),C=n.dwg_ptr_to_point4d_array(b,M),A=n.dwg_dynapi_entity_data(t,"beg_tan_vec"),w=n.dwg_dynapi_entity_data(t,"end_tan_vec");return{type:"SPLINE",...e,flag:r,degree:s,numberOfKnots:c,numberOfControlPoints:M,numberOfFitPoints:p,knotTolerance:a,controlTolerance:v,fitTolerance:h,startTangent:A,endTangent:w,knots:u,weights:x?C.map(L=>L.w):void 0,controlPoints:C.map(L=>({x:L.x,y:L.y,z:L.z})),fitPoints:g}}convertTable(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_data(t,"ldata","name"),s=n.dwg_dynapi_entity_data(t,"ins_pt"),a=n.dwg_dynapi_entity_data(t,"horiz_direction"),c=n.dwg_dynapi_entity_data(t,"flag_for_table_value"),d=n.dwg_dynapi_entity_data(t,"num_rows"),u=n.dwg_dynapi_entity_data(t,"num_cols"),h=n.dwg_dynapi_entity_data(t,"row_heights"),p=n.dwg_ptr_to_double_array(h,d),_=n.dwg_dynapi_entity_data(t,"col_widths"),g=n.dwg_ptr_to_double_array(_,u),x=n.dwg_dynapi_entity_data(t,"tablestyle"),v=n.dwg_ref_get_id(x)??"",M=n.dwg_dynapi_entity_data(t,"block_header"),b=n.dwg_ref_get_id(M)??"",C=n.dwg_dynapi_entity_data(t,"table_flag_override"),A=n.dwg_dynapi_entity_data(t,"border_color_overrides_flag"),w=n.dwg_dynapi_entity_data(t,"border_lineweight_overrides_flag"),L=n.dwg_dynapi_entity_data(t,"border_visibility_overrides_flag"),U=n.dwg_dynapi_entity_data(t,"num_cells"),W=n.dwg_dynapi_entity_data(t,"cells"),Z=n.dwg_ptr_to_table_cell_array(W,U);return{type:"ACAD_TABLE",...e,name:r,startPoint:s,directionVector:a,tableValue:c,rowCount:d,columnCount:u,overrideFlag:C,borderColorOverrideFlag:A,borderLineWeightOverrideFlag:w,borderVisibilityOverrideFlag:L,rowHeightArr:p,columnWidthArr:g,tableStyleId:v,blockRecordHandle:b,cells:this.convertTableCells(Z),bmpPreview:""}}convertTableCells(t){return t.map(e=>{var n,r;return{text:e.text_value,attachmentPoint:e.cell_alignment,textStyle:e.text_style?String(e.text_style):void 0,rotation:e.rotation,cellType:e.type,flagValue:e.flags,mergedValue:e.is_merged_value,autoFit:e.is_autofit_flag,topBorderVisibility:!!e.top_visibility,bottomBorderVisibility:!!e.bottom_visibility,leftBorderVisibility:!!e.left_visibility,rightBorderVisibility:!!e.right_visibility,overrideFlag:e.cell_flag_override,virtualEdgeFlag:e.virtual_edge_flag,blockTableRecordId:e.block_handle?String(e.block_handle.absolute_ref??""):void 0,blockScale:e.block_scale,blockAttrNum:((n=e.attr_defs)==null?void 0:n.length)??0,attrDefineId:(r=e.attr_defs)==null?void 0:r.map(s=>{var a;return String(((a=s.attdef)==null?void 0:a.absolute_ref)??"")}),textHeight:e.text_height??0,extendedCellFlags:e.additional_data_flag}})}convertTextBase(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"text_value"),r=e.dwg_dynapi_entity_data(t,"thickness"),s=e.dwg_dynapi_entity_data(t,"ins_pt"),a=e.dwg_dynapi_entity_data(t,"alignment_pt"),c=e.dwg_dynapi_entity_data(t,"rotation"),d=e.dwg_dynapi_entity_data(t,"height"),u=e.dwg_dynapi_entity_data(t,"width_factor"),h=e.dwg_dynapi_entity_data(t,"oblique_angle"),p=e.dwg_entity_text_get_style_name(t),_=e.dwg_dynapi_entity_data(t,"generation"),g=e.dwg_dynapi_entity_data(t,"horiz_alignment"),x=e.dwg_dynapi_entity_data(t,"vert_alignment"),v=e.dwg_dynapi_entity_data(t,"elevation"),M=e.dwg_dynapi_entity_data(t,"extrusion");return{text:n,thickness:r,startPoint:s,endPoint:a,textHeight:d,rotation:c,xScale:u,obliqueAngle:h,styleName:p,generationFlag:_,halign:g,valign:x,elevation:v,extrusionDirection:M}}convertText(t,e){return{type:"TEXT",...e,...this.convertTextBase(t)}}convertTolerance(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"ins_pt"),s=n.dwg_dynapi_entity_data(t,"text_value"),a=n.dwg_dynapi_entity_data(t,"x_direction"),c=n.dwg_dynapi_entity_data(t,"extrusion"),d=n.dwg_entity_get_dimstyle_name(t);return{type:"TOLERANCE",...e,styleName:d,insertionPoint:r,text:s,extrusionDirection:c,xAxisDirection:a}}convertViewport(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"center"),s=n.dwg_dynapi_entity_data(t,"width"),a=n.dwg_dynapi_entity_data(t,"height"),c=n.dwg_dynapi_entity_data(t,"on_off"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"SNAPBASE"),h=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),p=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),_=n.dwg_dynapi_entity_data(t,"VIEWDIR"),g=n.dwg_dynapi_entity_data(t,"view_target"),x=n.dwg_dynapi_entity_data(t,"lens_length"),v=n.dwg_dynapi_entity_data(t,"front_clip_z"),M=n.dwg_dynapi_entity_data(t,"back_clip_z"),b=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),C=n.dwg_dynapi_entity_data(t,"SNAPANG"),A=n.dwg_dynapi_entity_data(t,"twist_angle"),w=n.dwg_dynapi_entity_data(t,"circle_zoom"),L=n.dwg_dynapi_entity_data(t,"num_frozen_layers"),U;if(L>0){let St=n.dwg_dynapi_entity_data(t,"frozen_layers");St&&(U=n.dwg_ptr_to_object_ref_ptr_array(St,L).map(k=>n.dwg_ref_get_id(k)).filter(k=>!!k))}let W=n.dwg_dynapi_entity_data(t,"status_flag"),Z=n.dwg_dynapi_entity_data(t,"clip_boundary"),S=n.dwg_ref_get_id(Z),z=n.dwg_dynapi_entity_data(t,"style_sheet"),H=n.dwg_dynapi_entity_data(t,"render_mode"),F=n.dwg_dynapi_entity_data(t,"UCSVP"),Y=n.dwg_dynapi_entity_data(t,"ucsorg"),q=n.dwg_dynapi_entity_data(t,"ucsxdir"),X=n.dwg_dynapi_entity_data(t,"ucsydir"),O=n.dwg_dynapi_entity_data(t,"named_ucs"),B=n.dwg_ref_get_id(O),V=n.dwg_dynapi_entity_data(t,"base_ucs"),J=n.dwg_ref_get_id(V),nt=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),at=n.dwg_dynapi_entity_data(t,"ucs_elevation"),gt=n.dwg_dynapi_entity_data(t,"shadeplot_mode"),Tt=n.dwg_dynapi_entity_data(t,"use_default_lights"),At=n.dwg_dynapi_entity_data(t,"default_lighting_type"),j=n.dwg_dynapi_entity_data(t,"brightness"),G=n.dwg_dynapi_entity_data(t,"contrast"),$=n.dwg_dynapi_entity_data(t,"grid_major"),D=n.dwg_dynapi_entity_data(t,"background"),ot=n.dwg_ref_get_id(D),ft=n.dwg_dynapi_entity_data(t,"shadeplot"),Q=n.dwg_ref_get_id(ft),yt=n.dwg_dynapi_entity_data(t,"visualstyle"),xt=n.dwg_ref_get_id(yt),_t=n.dwg_dynapi_entity_data(t,"sun"),ct=n.dwg_ref_get_id(_t);return{type:"VIEWPORT",...e,viewportCenter:r,width:s,height:a,status:c,viewportId:0,displayCenter:d,snapBase:u,snapSpacing:h,gridSpacing:p,viewDirection:_,targetPoint:g,perspectiveLensLength:x,frontClipZ:v,backClipZ:M,viewHeight:b,snapAngle:C,viewTwistAngle:A,circleZoomPercent:w,frozenLayerIds:U,statusBitFlags:W,clippingBoundaryId:S,sheetName:z,renderMode:H,ucsPerViewport:F,ucsOrigin:Y,ucsXAxis:q,ucsYAxis:X,ucsId:B??"",ucsBaseId:J??"",orthographicType:nt,elevation:at,shadePlotMode:gt,majorGridFrequency:$,backgroundId:ot??"",shadePlotId:Q??"",visualStyleId:xt??"",isDefaultLighting:!!Tt,defaultLightingType:At,brightness:j,contrast:G,sunId:ct??""}}convertWipeout(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"class_version"),s=n.dwg_dynapi_entity_data(t,"pt0"),a=n.dwg_dynapi_entity_data(t,"uvec"),c=n.dwg_dynapi_entity_data(t,"vvec"),d=n.dwg_dynapi_entity_data(t,"image_size"),u=n.dwg_dynapi_entity_data(t,"display_props"),h=n.dwg_dynapi_entity_data(t,"clipping"),p=n.dwg_dynapi_entity_data(t,"brightness"),_=n.dwg_dynapi_entity_data(t,"contrast"),g=n.dwg_dynapi_entity_data(t,"fade"),x=n.dwg_dynapi_entity_data(t,"clip_mode"),v=n.dwg_dynapi_entity_data(t,"clip_boundary_type"),M=n.dwg_dynapi_entity_data(t,"num_clip_verts"),b=n.dwg_dynapi_entity_data(t,"clip_verts"),C=n.dwg_ptr_to_point2d_array(b,M),A=n.dwg_dynapi_entity_data(t,"imagedef"),w=n.dwg_ref_get_absref(A)??0,L=n.dwg_dynapi_entity_data(t,"imagedefreactor"),U=n.dwg_ref_get_absref(L)??0;return{type:"WIPEOUT",...e,version:r,position:s,uPixel:a,vPixel:c,imageSize:d,imageDefHandle:w,flags:u,clipping:h,brightness:p,contrast:_,fade:g,imageDefReactorHandle:U,clippingBoundaryType:v,countBoundaryPoints:M,clippingBoundaryPath:C,clipMode:x}}convertXline(t,e){let n=this.libredwg,r=n.dwg_dynapi_entity_data(t,"point"),s=n.dwg_dynapi_entity_data(t,"vector");return{type:"XLINE",...e,firstPoint:r,unitDirection:s}}getDimensionCommonAttrs(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"class_version"),r=e.dwg_entity_get_block_name(t,"block"),s=e.dwg_dynapi_entity_data(t,"def_pt"),a=e.dwg_dynapi_entity_data(t,"text_midpt"),c=e.dwg_dynapi_entity_data(t,"attachmentPoint"),d=e.dwg_dynapi_entity_data(t,"flag"),u=e.dwg_dynapi_entity_data(t,"lspace_factor"),h=e.dwg_dynapi_entity_data(t,"lspace_factor"),p=e.dwg_dynapi_entity_data(t,"act_measurement"),_=e.dwg_dynapi_entity_data(t,"user_text"),g=e.dwg_dynapi_entity_data(t,"text_rotation"),x=e.dwg_dynapi_entity_data(t,"ins_rotation"),v=e.dwg_dynapi_entity_data(t,"extrusion"),M=e.dwg_entity_get_dimstyle_name(t);return{type:"DIMENSION",version:n,name:r,definitionPoint:s,textPoint:a,dimensionType:d,attachmentPoint:c,textLineSpacingStyle:u,textLineSpacingFactor:h||1,measurement:p,text:_,textRotation:g,ocsRotation:x,extrusionDirection:v,styleName:M}}getCommonAttrs(t){let e=this.libredwg,n=e.dwg_object_entity_get_color_object(t),r=n.method,s=n.index,a;(r==194||(n.rgb>>>24&255)===194)&&(a=n.rgb&16777215);let c=this.getLayerName(t),d=e.dwg_object_entity_get_handle_object(t),u=e.dwg_object_entity_get_ownerhandle_object(t),h=e.dwg_object_entity_get_xdicobjhandle_object(t),p=this.getLtypeName(t),_=e.dwg_object_entity_get_line_weight(t),g=e.dwg_object_entity_get_ltype_scale(t),x=!e.dwg_object_entity_get_invisible(t),v=e.dwg_object_entity_get_xdata(t);return{handle:Ee(d.value),ownerDictionaryHardId:Ee(h.absolute_ref),ownerBlockRecordSoftId:Ee(u.absolute_ref),layer:c,color:a,colorIndex:s,colorName:n.name,lineType:p,lineweight:_,lineTypeScale:g,isVisible:x,transparency:n.alpha,transparencyType:n.alpha_type,xdata:v}}getLayerName(t){let n=this.libredwg.dwg_object_entity_get_layer_object_ref(t);return this.layers.get(Ee(n.handleref.value))??"0"}getLtypeName(t){let n=this.libredwg.dwg_object_entity_get_ltype_object_ref(t);return this.ltypes.get(Ee(n.handleref.value))??""}};kt(go,"ACIS_SURFACE_DXF_NAMES",new Set(["SURFACE","PLANESURFACE","EXTRUDEDSURFACE","LOFTEDSURFACE","REVOLVEDSURFACE","SWEPTSURFACE","NURBSURFACE"]));var ld=go,Li=class{constructor(t){kt(this,"libredwg"),kt(this,"entityConverter"),kt(this,"orphanEntitiesByBlock",null),kt(this,"ownerlessOrphanIndices",null),kt(this,"orphanIndexDataPtr",null),kt(this,"layerPlotFlagSupported",!0),this.libredwg=t,this.entityConverter=new ld(t)}convert(t){var e;this.entityConverter.clear(),this.orphanEntitiesByBlock=null,this.ownerlessOrphanIndices=null,this.orphanIndexDataPtr=t,this.layerPlotFlagSupported=!0;let n={tables:{APPID:{entries:[]},BLOCK_RECORD:{entries:[]},DIMSTYLE:{entries:[]},LAYER:{entries:[]},LTYPE:{entries:[]},STYLE:{entries:[]},VPORT:{entries:[]}},objects:{ASSOCNETWORK:[],ASSOCACTION:[],ASSOCDEPENDENCY:[],ASSOCARRAYACTIONBODY:[],ASSOCVERTEXACTIONPARAM:[],ASSOCEDGEACTIONPARAM:[],DICTIONARY:[],GROUP:[],IMAGEDEF:[],LAYER_FILTER:[],LAYER_INDEX:[],LAYOUT:[],MLEADERSTYLE:[],SPATIAL_FILTER:[],XRECORD:[]},header:{},entities:[],classes:[]},r=this.libredwg;this.convertHeader(t,n.header),this.layerPlotFlagSupported=r.dwg_get_version_type(t).version>=22,this.convertClasses(t,n.classes),this.entityConverter.setClasses(n.classes);let s=r.dwg_get_num_objects(t);for(let d=0;d<s;d++){let u=r.dwg_get_object(t,d);if(u){let h=this.safeObjectTio(u);if(h)switch(r.dwg_object_get_fixedtype(u)){case it.DWG_TYPE_LAYER:{let _=this.convertLayer(h,u);n.tables.LAYER.entries.push(_),this.entityConverter.layers.set(_.handle,_.name)}break;case it.DWG_TYPE_LTYPE:{let _=this.convertLineType(h,u);n.tables.LTYPE.entries.push(_),this.entityConverter.ltypes.set(_.handle,_.name)}break}}}for(let d=0;d<s;d++){let u=r.dwg_get_object(t,d);if(u){let h=this.safeObjectTio(u);if(h)switch(r.dwg_object_get_fixedtype(u)){case it.DWG_TYPE_APPID:n.tables.APPID.entries.push(this.convertAppId(h));break;case it.DWG_TYPE_BLOCK_HEADER:{let _=this.convertBlockRecord(h,u);n.tables.BLOCK_RECORD.entries.push(_),(Dr(_.name)||rd(_.name))&&_.entities.forEach(g=>{n.entities.push(g),g.type==="INSERT"&&g.attribs.forEach(x=>{n.entities.push(x)})})}break;case it.DWG_TYPE_DIMSTYLE:n.tables.DIMSTYLE.entries.push(this.convertDimStyle(h,u));break;case it.DWG_TYPE_STYLE:n.tables.STYLE.entries.push(this.convertStyle(h,u));break;case it.DWG_TYPE_VPORT:n.tables.VPORT.entries.push(this.convertViewport(h,u));break;case it.DWG_TYPE_DICTIONARY:n.objects.DICTIONARY.push(this.convertDictionary(h,u));break;case it.DWG_TYPE_GROUP:n.objects.GROUP.push(this.convertGroup(h,u));break;case it.DWG_TYPE_IMAGEDEF:n.objects.IMAGEDEF.push(this.convertImageDef(h,u));break;case it.DWG_TYPE_LAYERFILTER:n.objects.LAYER_FILTER.push(this.convertLayerFilter(h,u));break;case it.DWG_TYPE_LAYER_INDEX:n.objects.LAYER_INDEX.push(this.convertLayerIndex(h,u));break;case it.DWG_TYPE_LAYOUT:n.objects.LAYOUT.push(this.convertLayout(h,u));break;case it.DWG_TYPE_MLEADERSTYLE:n.objects.MLEADERSTYLE.push(this.convertMLeaderStyle(h,u));break;case it.DWG_TYPE_SPATIAL_FILTER:n.objects.SPATIAL_FILTER.push(this.convertSpatialFilter(h,u));break;case it.DWG_TYPE_XRECORD:n.objects.XRECORD.push(this.convertXRecord(h,u));break;case it.DWG_TYPE_ASSOCNETWORK:n.objects.ASSOCNETWORK.push(this.convertAssocNetwork(h,u));break;case it.DWG_TYPE_ASSOCACTION:n.objects.ASSOCACTION.push(this.convertAssocAction(h,u));break;case it.DWG_TYPE_ASSOCDEPENDENCY:n.objects.ASSOCDEPENDENCY.push(this.convertAssocDependency(h,u));break;case it.DWG_TYPE_ASSOCARRAYACTIONBODY:n.objects.ASSOCARRAYACTIONBODY.push(this.convertAssocArrayActionBody(h,u));break;case it.DWG_TYPE_ASSOCVERTEXACTIONPARAM:n.objects.ASSOCVERTEXACTIONPARAM.push(this.convertAssocVertexActionParam(h,u));break;case it.DWG_TYPE_ASSOCEDGEACTIONPARAM:n.objects.ASSOCEDGEACTIONPARAM.push(this.convertAssocEdgeActionParam(h,u));break}}}let a=n.entities.filter(d=>d.type==="VIEWPORT");a.sort((d,u)=>{let h=parseInt(d.handle,16),p=parseInt(u.handle,16);return h-p}),a.forEach((d,u)=>{d.viewportId=u+1});let c=r.dwg_bmp(t);return(e=c?.data)!=null&&e.length&&(n.thumbnailImage=c.data),n}getConversionStats(){return{unknownEntityCount:this.entityConverter.unknownEntityCount,invalidMeshCount:this.entityConverter.invalidMeshCount}}safeObjectTio(t){let e=this.libredwg;try{if(e.dwg_object_get_supertype(t)!=Rr.DWG_SUPERTYPE_OBJECT)return null;let n=e.dwg_object_to_object_tio(t);return n||null}catch{return null}}convertHeader(t,e){let n=this.libredwg;Qc.forEach(r=>{let s=r;(r=="DIMBLK"||r=="DIMBLK1"||r=="DIMBLK2")&&(s=s+"_T");let a=n.dwg_dynapi_header_data(t,s);r=="CELTYPE"||r=="CLAYER"||r=="CLAYER"||r=="DIMSTYLE"||r=="DIMTXSTY"||r=="TEXTSTYLE"?a=a?n.dwg_ref_get_object_name(a):"":r=="DRAGVS"&&(a=a?n.dwg_ref_get_absref(a)??2:2),e[r]=a})}convertClasses(t,e){let n=this.libredwg,r=n.dwg_get_num_classes(t);for(let s=0;s<r;s++){let a=n.dwg_get_class(t,s);e.push({dxfName:a.dxfname,cppName:a.cppname,appName:a.appname,capabilitiesFlag:a.proxyflag,instanceCount:a.num_instances,wasAProxyFlag:a.s_zombie,isAnEntityFlag:a.item_class_id===498})}}convertAppId(t){let e=this.libredwg,n=e.dwg_dynapi_entity_data(t,"name"),r=e.dwg_dynapi_entity_data(t,"flag");return{name:n,standardFlag:r}}convertBlockRecord(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_entity_block_header_get_block(t);s.name&&(r.name=s.name);let a=n.dwg_dynapi_entity_data(t,"num_owned"),c=n.dwg_dynapi_entity_data(t,"flag"),d=n.dwg_dynapi_entity_data(t,"description"),u=n.dwg_dynapi_entity_data(t,"base_pt"),h=n.dwg_dynapi_entity_data(t,"insert_units"),p=n.dwg_dynapi_entity_data(t,"explodable"),_=n.dwg_dynapi_entity_data(t,"block_scaling"),g=n.dwg_dynapi_entity_data(t,"layout"),x=n.dwg_ref_get_id(g)??"",v,M=n.dwg_entity_block_header_get_preview(t);M&&M.length>0&&(v=ni(M));let b=this.convertEntities(e,r.handle);if(!b||b.length==0){b=[];let C=n.dwg_dynapi_entity_data(t,"entities");if(C){let A=n.dwg_ptr_to_object_ref_ptr_array(C,a),w=this.entityConverter;for(let L=0;L<a;L++){let U=n.dwg_ref_get_object(A[L]),W=w.convert(U);W&&(W.ownerBlockRecordSoftId=r.handle,b.push(W))}}}if(this.orphanIndexDataPtr!=null){let C=this.convertOrphanOwnedEntities(this.orphanIndexDataPtr,e,r.handle,Dr(r.name)===!0);if(C.length)if(b.length===0)b=C;else{let A=new Set(b.map(w=>w.handle));for(let w of C)A.has(w.handle)||b.push(w)}}return{...r,flags:c,description:d,basePoint:u,layout:x,insertionUnits:h,explodability:p,scalability:_,bmpPreview:v,entities:b}}convertEntities(t,e){let n=this.libredwg,r=this.entityConverter,s=[],a=n.get_first_owned_entity(t);for(;a;){let c=r.convert(a);c&&(c.ownerBlockRecordSoftId=e,s.push(c)),a=n.get_next_owned_entity(t,a)}return s}convertOrphanOwnedEntities(t,e,n,r){this.ensureOrphanEntityIndex(t);let a=(this.orphanEntitiesByBlock??new Map).get(e)??[],c=r&&this.ownerlessOrphanIndices?this.ownerlessOrphanIndices:[],d=a.length&&c.length?a.concat(c):a.length?a:c;if(d.length===0)return[];let u=this.libredwg,h=this.entityConverter,p=[];for(let _ of d){let g=u.dwg_get_object(t,_),x=h.convert(g);x&&(x.ownerBlockRecordSoftId=n,p.push(x))}return p}isOwnedByMissingBlock(t,e){if(!e)return!1;let n=this.libredwg;try{let r=n.dwg_dynapi_common_value(e,"entmode");if(!r.success||Number(r.data)!==0)return!1;let s=n.dwg_dynapi_common_value(e,"ownerhandle");if(!s.success||!s.data)return!1;let a=n.dwg_ref_get_absref(s.data);return a==null?!1:!n.dwg_resolve_handle_silent(t,BigInt(a))}catch{return!1}}ensureOrphanEntityIndex(t){if(this.orphanEntitiesByBlock)return;let e=this.libredwg,n=e.dwg_get_num_objects(t),r=new Map,s=[],a=[],c=new Map;for(let p=0;p<n;p++){let _=e.dwg_get_object(t,p);if(_){if(e.dwg_object_get_supertype(_)===Rr.DWG_SUPERTYPE_ENTITY)s.push(p),r.set(_,p);else if(e.dwg_object_get_fixedtype(_)===it.DWG_TYPE_BLOCK_HEADER){a.push(_);let g=e.dwg_object_to_object_tio(_);g&&c.set(g,_)}}}let d=new Set;for(let p of a){let _=e.get_first_owned_entity(p),g=0;for(;_&&g++<=s.length;){let x=r.get(_);if(x===void 0||d.has(x))break;d.add(x),_=e.get_next_owned_entity(p,_)}}let u=new Map,h=[];for(let p of s){if(d.has(p))continue;let _=e.dwg_get_object(t,p),g=_?e.dwg_object_to_entity_tio(_):0,x=g?e.dwg_entity_owner(g):0,v=x?c.get(x)??0:0;if(v){let M=u.get(v);M?M.push(p):u.set(v,[p])}else this.isOwnedByMissingBlock(t,g)||h.push(p)}this.orphanEntitiesByBlock=u,this.ownerlessOrphanIndices=h}convertDimStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"DIMTOL"),a=n.dwg_dynapi_entity_data(t,"DIMLIM"),c=n.dwg_dynapi_entity_data(t,"DIMTIH"),d=n.dwg_dynapi_entity_data(t,"DIMTOH"),u=n.dwg_dynapi_entity_data(t,"DIMSE1"),h=n.dwg_dynapi_entity_data(t,"DIMSE2"),p=n.dwg_dynapi_entity_data(t,"DIMALT"),_=n.dwg_dynapi_entity_data(t,"DIMTOFL"),g=n.dwg_dynapi_entity_data(t,"DIMSAH"),x=n.dwg_dynapi_entity_data(t,"DIMTIX"),v=n.dwg_dynapi_entity_data(t,"DIMSOXD"),M=n.dwg_dynapi_entity_data(t,"DIMALTD"),b=n.dwg_dynapi_entity_data(t,"DIMZIN"),C=n.dwg_dynapi_entity_data(t,"DIMSD1"),A=n.dwg_dynapi_entity_data(t,"DIMSD2"),w=n.dwg_dynapi_entity_data(t,"DIMTOLJ"),L=n.dwg_dynapi_entity_data(t,"DIMJUST"),U=n.dwg_dynapi_entity_data(t,"DIMFIT"),W=n.dwg_dynapi_entity_data(t,"DIMUPT"),Z=n.dwg_dynapi_entity_data(t,"DIMTZIN"),S=n.dwg_dynapi_entity_data(t,"DIMALTZ"),z=n.dwg_dynapi_entity_data(t,"DIMALTTZ"),H=n.dwg_dynapi_entity_data(t,"DIMTAD"),F=n.dwg_dynapi_entity_data(t,"DIMUNIT"),Y=n.dwg_dynapi_entity_data(t,"DIMAUNIT"),q=n.dwg_dynapi_entity_data(t,"DIMDEC"),X=n.dwg_dynapi_entity_data(t,"DIMTDEC"),O=n.dwg_dynapi_entity_data(t,"DIMALTU"),B=n.dwg_dynapi_entity_data(t,"DIMALTTD"),V=n.dwg_dynapi_entity_data(t,"DIMSCALE"),J=n.dwg_dynapi_entity_data(t,"DIMASZ"),nt=n.dwg_dynapi_entity_data(t,"DIMEXO"),at=n.dwg_dynapi_entity_data(t,"DIMDLI"),gt=n.dwg_dynapi_entity_data(t,"DIMEXE"),Tt=n.dwg_dynapi_entity_data(t,"DIMRND"),At=n.dwg_dynapi_entity_data(t,"DIMDLE"),j=n.dwg_dynapi_entity_data(t,"DIMTP"),G=n.dwg_dynapi_entity_data(t,"DIMTM"),$=n.dwg_dynapi_entity_data(t,"DIMFXL"),D=n.dwg_dynapi_entity_data(t,"DIMJOGANG"),ot=n.dwg_dynapi_entity_data(t,"DIMTFILL"),ft=n.dwg_dynapi_entity_data(t,"DIMTFILLCLR"),Q=n.dwg_dynapi_entity_data(t,"DIMAZIN"),yt=n.dwg_dynapi_entity_data(t,"DIMARCSYM"),xt=n.dwg_dynapi_entity_data(t,"DIMTXT"),_t=n.dwg_dynapi_entity_data(t,"DIMCEN"),ct=n.dwg_dynapi_entity_data(t,"DIMTSZ"),St=n.dwg_dynapi_entity_data(t,"DIMALTF"),P=n.dwg_dynapi_entity_data(t,"DIMLFAC"),k=n.dwg_dynapi_entity_data(t,"DIMTVP"),K=n.dwg_dynapi_entity_data(t,"DIMTFAC"),st=n.dwg_dynapi_entity_data(t,"DIMGAP"),dt=n.dwg_dynapi_entity_data(t,"DIMPOST"),lt=n.dwg_dynapi_entity_data(t,"DIMAPOST"),pt=n.dwg_dynapi_entity_data(t,"DIMBLK_T"),bt=n.dwg_dynapi_entity_data(t,"DIMBLK1_T"),Yt=n.dwg_dynapi_entity_data(t,"DIMBLK2_T"),Bt=n.dwg_dynapi_entity_data(t,"DIMALTRND"),zt=n.dwg_dynapi_entity_data(t,"DIMCLRD_N"),Xt=n.dwg_dynapi_entity_data(t,"DIMCLRE_N"),Nt=n.dwg_dynapi_entity_data(t,"DIMCLRT_N"),Lt=n.dwg_dynapi_entity_data(t,"DIMCLRD"),wt=n.dwg_dynapi_entity_data(t,"DIMCLRE"),$t=n.dwg_dynapi_entity_data(t,"DIMCLRT"),Vt=n.dwg_dynapi_entity_data(t,"DIMADEC"),Zt=n.dwg_dynapi_entity_data(t,"DIMFRAC"),Qt=n.dwg_dynapi_entity_data(t,"DIMLUNIT"),fe=n.dwg_dynapi_entity_data(t,"DIMDSEP"),pe=n.dwg_dynapi_entity_data(t,"DIMTMOVE"),Oe=n.dwg_dynapi_entity_data(t,"DIMATFIT"),Te=n.dwg_dynapi_entity_data(t,"DIMFXLON"),He=n.dwg_dynapi_entity_data(t,"DIMTXTDIRECTION"),Fe=n.dwg_dynapi_entity_data(t,"DIMALTMZF"),Ct=n.dwg_dynapi_entity_data(t,"DIMALTMZS"),Dt=n.dwg_dynapi_entity_data(t,"DIMMZF"),le=n.dwg_dynapi_entity_data(t,"DIMMZS"),vt=n.dwg_dynapi_entity_data(t,"DIMLWD"),Ie=n.dwg_dynapi_entity_data(t,"DIMLWE"),be=n.dwg_dynapi_entity_data(t,"DIMTXSTY"),Gt=n.dwg_ref_get_absref(be)??void 0,Wt=n.dwg_dynapi_entity_data(t,"DIMLDRBLK"),re=n.dwg_ref_get_absref(Wt)??void 0;return{...r,DIMPOST:dt,DIMAPOST:lt,DIMBLK:pt,DIMBLK1:bt,DIMBLK2:Yt,DIMSCALE:V,DIMASZ:J,DIMEXO:nt,DIMDLI:at,DIMEXE:gt,DIMRND:Tt,DIMDLE:At,DIMTP:j,DIMTM:G,DIMTXT:xt,DIMCEN:_t,DIMTSZ:ct,DIMALTF:St,DIMLFAC:P,DIMTVP:k,DIMTFAC:K,DIMGAP:st,DIMALTRND:Bt,DIMTOL:s,DIMLIM:a,DIMTIH:c,DIMTOH:d,DIMSE1:u,DIMSE2:h,DIMTAD:H,DIMZIN:b,DIMAZIN:Q,DIMALT:p,DIMALTD:M,DIMTOFL:_,DIMSAH:g,DIMTIX:x,DIMSOXD:v,DIMCLRD:Lt,DIMCLRE:wt,DIMCLRT:$t,DIMADEC:Vt,DIMUNIT:F,DIMDEC:q,DIMTDEC:X,DIMALTU:O,DIMALTTD:B,DIMAUNIT:Y,DIMFRAC:Zt,DIMLUNIT:Qt,DIMDSEP:String.fromCharCode(fe),DIMTMOVE:pe,DIMJUST:L,DIMSD1:C,DIMSD2:A,DIMTOLJ:w,DIMTZIN:Z,DIMALTZ:S,DIMALTTZ:z,DIMFIT:U,DIMUPT:W,DIMATFIT:Oe,DIMTXSTY:Gt,DIMLDRBLK:re,DIMLWD:vt,DIMLWE:Ie,DIMFXL:$,DIMJOGANG:D,DIMTFILL:ot,DIMTFILLCLR:ft,DIMARCSYM:yt,DIMCLRD_N:zt,DIMCLRE_N:Xt,DIMCLRT_N:Nt,DIMFXLON:Te,DIMTXTDIRECTION:He,DIMALTMZF:Fe,DIMALTMZS:Ct,DIMMZF:Dt,DIMMZS:le}}convertLayer(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"frozen"),c=n.dwg_dynapi_entity_data(t,"off"),d=n.dwg_dynapi_entity_data(t,"frozen_in_new"),u=n.dwg_dynapi_entity_data(t,"locked"),h=n.dwg_dynapi_entity_data(t,"plotflag");this.layerPlotFlagSupported||(h=1);let p=n.dwg_dynapi_entity_data(t,"linewt"),_=n.dwg_dynapi_entity_data(t,"color"),g=n.dwg_dynapi_entity_data(t,"ltype"),x="Continuous";if(g)try{x=n.dwg_ref_get_object_name(g)}catch{}let v=_.method,M=256,b=16777215;return v===195||(_.rgb>>>24&255)===195?M=_.rgb&255:v==194||(_.rgb>>>24&255)===194?b=_.rgb&16777215:_.index>=1&&_.index<=255&&(M=_.index),{...r,standardFlag:s,colorIndex:M,color:b,colorName:_.name,transparency:_.alpha,lineType:x,frozen:a!=0,off:c!=0,frozenInNew:d!=0,locked:u!=0,plotFlag:h,lineweight:p,plotStyleNameObjectId:"",materialObjectId:""}}convertLineType(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"description"),c=n.dwg_dynapi_entity_data(t,"numdashes"),d=n.dwg_dynapi_entity_data(t,"pattern_len"),u=n.dwg_dynapi_entity_data(t,"dashes"),h=u?n.dwg_ptr_to_ltype_dash_array(u,c):[];return{...r,description:a,standardFlag:s,numberOfLineTypes:c,totalPatternLength:d,pattern:this.convertLineTypePattern(h)}}convertLineTypePattern(t){let e=[];return t.forEach(n=>{e.push({elementLength:n.length||0,elementTypeFlag:n.shape_flag||0,shapeNumber:n.complex_shapecode,scale:n.scale,rotation:n.rotation,offsetX:n.x_offset,offsetY:n.y_offset,text:n.text})}),e}convertStyle(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"width_factor"),c=n.dwg_dynapi_entity_data(t,"oblique_angle"),d=n.dwg_dynapi_entity_data(t,"generation"),u=n.dwg_dynapi_entity_data(t,"last_height"),h=n.dwg_dynapi_entity_data(t,"font_file"),p=n.dwg_dynapi_entity_data(t,"bigfont_file");return{...r,standardFlag:s,fixedTextHeight:0,widthFactor:a,obliqueAngle:c,textGenerationFlag:d,lastHeight:u,font:h,bigFont:p}}convertViewport(t,e){let n=this.libredwg,r=this.getCommonTableEntryAttrs(t,e),s=n.dwg_dynapi_entity_data(t,"flag"),a=n.dwg_dynapi_entity_data(t,"VIEWSIZE"),c=n.dwg_dynapi_entity_data(t,"aspect_ratio"),d=n.dwg_dynapi_entity_data(t,"VIEWCTR"),u=n.dwg_dynapi_entity_data(t,"view_target"),h=n.dwg_dynapi_entity_data(t,"VIEWDIR"),p=n.dwg_dynapi_entity_data(t,"view_twist"),_=n.dwg_dynapi_entity_data(t,"lens_length"),g=n.dwg_dynapi_entity_data(t,"front_clip_z"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),v=n.dwg_dynapi_entity_data(t,"VIEWMODE"),M=n.dwg_dynapi_entity_data(t,"render_mode"),b=n.dwg_dynapi_entity_data(t,"use_default_lights")!=0,C=n.dwg_dynapi_entity_data(t,"default_lightning_type"),A=n.dwg_dynapi_entity_data(t,"brightness"),w=n.dwg_dynapi_entity_data(t,"contrast"),L=n.dwg_dynapi_entity_data(t,"ambient_color"),U=n.dwg_dynapi_entity_data(t,"lower_left"),W=n.dwg_dynapi_entity_data(t,"upper_right"),Z=n.dwg_dynapi_entity_data(t,"circle_zoom"),S=n.dwg_dynapi_entity_data(t,"UCSICON"),z=n.dwg_dynapi_entity_data(t,"GRIDUNIT"),H=n.dwg_dynapi_entity_data(t,"SNAPANG"),F=n.dwg_dynapi_entity_data(t,"SNAPBASE"),Y=n.dwg_dynapi_entity_data(t,"SNAPUNIT"),q=n.dwg_dynapi_entity_data(t,"ucsorg"),X=n.dwg_dynapi_entity_data(t,"ucsxdir"),O=n.dwg_dynapi_entity_data(t,"ucsydir"),B=n.dwg_dynapi_entity_data(t,"ucs_elevation"),V=n.dwg_dynapi_entity_data(t,"grid_major"),J=n.dwg_dynapi_entity_data(t,"background"),nt=J?n.dwg_ref_get_id(J)??"":void 0,at=n.dwg_dynapi_entity_data(t,"visualstyle"),gt=at?n.dwg_ref_get_id(at)??"":void 0;return{...r,standardFlag:s,lowerLeftCorner:U,upperRightCorner:W,center:d,snapBasePoint:F,snapSpacing:Y,gridSpacing:z,viewDirectionFromTarget:h,viewTarget:u,lensLength:_,frontClippingPlane:g,backClippingPlane:x,viewHeight:a,aspectRatio:c,snapRotationAngle:H,viewTwistAngle:p,circleSides:Z,frozenLayers:[],styleSheet:"",renderMode:M,viewMode:v,ucsIconSetting:S,ucsOrigin:q,ucsXAxis:X,ucsYAxis:O,orthographicType:0,elevation:B,shadePlotSetting:0,majorGridLines:V,backgroundObjectId:nt,visualStyleObjectId:gt,isDefaultLightingOn:b,defaultLightingType:C,brightness:A,contrast:w,ambientColor:L.index}}getCommonTableEntryAttrs(t,e){let n=this.libredwg,r=n.dwg_object_get_tio(e),s=n.dwg_object_object_get_ownerhandle_object(r),a=n.dwg_object_get_handle_object(e);return{handle:Ee(a.value),ownerHandle:Ee(s.absolute_ref),name:n.dwg_dynapi_entity_data(t,"name")}}convertDictionary(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"is_hardowner"),a=n.dwg_dynapi_entity_data(t,"cloning"),c=n.dwg_dynapi_entity_data(t,"numitems"),d=n.dwg_dynapi_entity_data(t,"itemhandles"),u=n.dwg_ptr_to_object_ref_array(d,c),h=n.dwg_object_dictionary_get_texts(e),p={};return u.forEach((_,g)=>p[h[g]]=Ee(_.absolute_ref)),{...r,isHardOwner:!!s,cloningFlag:a,entries:p}}convertImageDef(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"image_size"),a=n.dwg_dynapi_entity_data(t,"file_path"),c=n.dwg_dynapi_entity_data(t,"is_loaded"),d=n.dwg_dynapi_entity_data(t,"pixel_size"),u=n.dwg_dynapi_entity_data(t,"resunits");return{...r,fileName:a,size:s,sizeOfOnePixel:d,isLoaded:c,resolutionUnits:u}}convertLayerFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"num_names")??0,a=n.dwg_dynapi_entity_data(t,"names"),c=a&&s>0?n.dwg_ptr_to_wchar_string_array(a,s).filter(d=>d!=null&&d!==""):[];return{...r,...c.length?{layerNames:c}:{}}}convertLayerIndex(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"last_updated"),a=n.dwg_dynapi_entity_data(t,"num_entries")??0,c=n.dwg_dynapi_entity_data(t,"entries"),d=n.dwg_dynapi_subclass_size("LAYER_entry"),u=[],h=[],p=[];if(c&&d>0)for(let _=0;_<a;_++){let g=c+_*d,x=n.dwg_dynapi_subclass_data(g,"LAYER_entry","name");u.push(x??"");let v=n.dwg_dynapi_subclass_data(g,"LAYER_entry","handle");h.push(v?n.dwg_ref_get_id(v)??"":""),p.push(n.dwg_dynapi_subclass_data(g,"LAYER_entry","numlayers")??0)}return{...r,...s!=null?{timeStamp:s}:{},...u.length?{layerNames:u}:{},...h.length?{idBufferIds:h}:{},...p.length?{idBufferEntryCounts:p}:{}}}convertLayout(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"layout_name"),a=n.dwg_dynapi_entity_data(t,"tab_order"),c=n.dwg_dynapi_entity_data(t,"layout_flags"),d=n.dwg_dynapi_entity_data(t,"INSBASE"),u=n.dwg_dynapi_entity_data(t,"LIMMIN"),h=n.dwg_dynapi_entity_data(t,"LIMMAX"),p=n.dwg_dynapi_entity_data(t,"UCSORG"),_=n.dwg_dynapi_entity_data(t,"UCSXDIR"),g=n.dwg_dynapi_entity_data(t,"UCSYDIR"),x=n.dwg_dynapi_entity_data(t,"UCSORTHOVIEW"),v=n.dwg_dynapi_entity_data(t,"EXTMIN"),M=n.dwg_dynapi_entity_data(t,"EXTMAX"),b=n.dwg_dynapi_entity_data(t,"ucs_elevation"),C=n.dwg_dynapi_entity_data(t,"block_header"),A=n.dwg_ref_get_id(C)??"",w=n.dwg_dynapi_entity_data(t,"active_viewport"),L=n.dwg_ref_get_id(w)??"",U=n.dwg_dynapi_entity_data(t,"named_ucs"),W=U?n.dwg_ref_get_id(U)??"":void 0,Z=this.convertLayoutPlotSettings(t);return{...r,layoutName:s,controlFlag:c,tabOrder:a,minLimit:u,maxLimit:h,insertionPoint:d,minExtent:v,maxExtent:M,elevation:b,ucsOrigin:p,ucsXAxis:_,ucsYAxis:g,orthographicType:x,paperSpaceTableId:A,viewportId:L,namedUcsId:W,shadePlotId:Z?.shadePlotId??"",...Z?{plotSettings:Z}:{}}}convertLayoutPlotSettings(t){let e=this.libredwg,n=e.dwg_dynapi_entity_field_offset(t,"plotsettings");if(!(n>0))return;let r=t+n,s=x=>e.dwg_dynapi_subclass_data(r,"Dwg_Object_PLOTSETTINGS",x),a=s("paper_width")??0,c=s("paper_height")??0,d=s("plot_origin"),u=s("plot_window_ll"),h=s("plot_window_ur"),p=s("paper_image_origin"),_=s("shadeplot"),g=s("plot_rotation_mode")??0;return{pageSetupName:s("printer_cfg_file")??"",configName:s("paper_size")??"",paperSize:s("canonical_media_name")??"",plotViewName:s("plotview_name")??"",marginLeft:s("left_margin")??0,marginBottom:s("bottom_margin")??0,marginRight:s("right_margin")??0,marginTop:s("top_margin")??0,paperWidth:a,paperHeight:c,plotOriginX:d?.x??0,plotOriginY:d?.y??0,windowAreaXMin:u?.x??0,windowAreaYMin:u?.y??0,windowAreaXMax:h?.x??0,windowAreaYMax:h?.y??0,printScaleNominator:s("paper_units")??1,printScaleDenominator:s("drawing_units")??1,layoutFlag:s("plot_flags")??0,plotPaperUnit:s("plot_paper_unit")??1,plotRotation:g,plotType:s("plot_type")??5,currentStyleSheet:s("stylesheet")??"",standardScaleType:s("std_scale_type")??0,shadePlotMode:s("shadeplot_type")??0,shadePlotResolution:s("shadeplot_reslevel")??0,shadePlotCustomDPI:s("shadeplot_customdpi")??void 0,scaleFactor:s("std_scale_factor")??1,imageOriginX:p?.x??0,imageOriginY:p?.y??0,shadePlotId:_?e.dwg_ref_get_id(_)??"":""}}convertMLeaderStyle(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=u=>n.dwg_dynapi_entity_data(t,u),a=u=>n.dwg_ref_get_id(u),c=u=>u>0,d=u=>u!=null?mo(u):void 0;return{...r,subclassMarker:"AcDbMLeaderStyle",unknown1:s("class_version"),contentType:s("content_type"),drawMLeaderOrderType:s("mleader_order"),drawLeaderOrderType:s("leader_order"),maxLeaderSegmentPoints:s("max_points"),firstSegmentAngleConstraint:s("first_seg_angle"),secondSegmentAngleConstraint:s("second_seg_angle"),leaderLineType:s("type"),leaderLineColor:d(s("line_color")),leaderLineTypeId:a(s("line_type")),leaderLineWeight:s("linewt"),landingEnabled:c(s("has_landing")),landingGap:s("landing_gap"),doglegEnabled:c(s("has_dogleg")),doglegLength:s("landing_dist"),description:s("description"),arrowheadId:a(s("arrow_head")),arrowheadSize:s("arrow_head_size"),defaultMTextContents:s("text_default"),textStyleId:a(s("text_style")),textLeftAttachmentType:s("attach_left"),textAngleType:s("text_angle_type"),textAlignmentType:s("text_align_type"),textRightAttachmentType:s("attach_right"),textColor:d(s("text_color")),textHeight:s("text_height"),textFrameEnabled:c(s("has_text_frame")),textAlignAlwaysLeft:c(s("text_always_left")),alignSpace:s("align_space"),blockContentId:a(s("block")),blockContentColor:d(s("block_color")),blockContentScale:s("block_scale"),blockContentScaleEnabled:c(s("use_block_scale")),blockContentRotation:s("block_rotation"),blockContentRotationEnabled:c(s("use_block_rotation")),blockContentConnectionType:s("block_connection"),scale:s("scale"),overwritePropertyValue:c(s("is_changed")),annotative:c(s("is_annotative")),breakGapSize:s("break_size"),textAttachmentDirection:s("attach_dir"),bottomTextAttachmentDirection:s("attach_bottom"),topTextAttachmentDirection:s("attach_top"),unknown2:c(s("text_extended"))}}convertSpatialFilter(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"origin"),a=n.dwg_dynapi_entity_data(t,"num_clip_verts"),c=n.dwg_dynapi_entity_data(t,"clip_verts"),d=n.dwg_ptr_to_point2d_array(c,a),u=n.dwg_dynapi_entity_data(t,"extrusion"),h=n.dwg_dynapi_entity_data(t,"display_boundary_on"),p=n.dwg_dynapi_entity_data(t,"front_clip_on"),_=n.dwg_dynapi_entity_data(t,"front_clip_z"),g=n.dwg_dynapi_entity_data(t,"back_clip_on"),x=n.dwg_dynapi_entity_data(t,"back_clip_z"),v=n.dwg_dynapi_entity_data(t,"transform"),M=n.dwg_ptr_to_double_array(v,12),b=n.dwg_dynapi_entity_data(t,"inverse_transform"),C=n.dwg_ptr_to_double_array(b,12);return{...r,origin:s,numberOfPointsOnClipBoundary:a,vertices:d,extrusionDirection:u,clipBoundaryVisible:!!h,frontClippingPlaneFlag:!!p,frontClippingPlaneDistance:_,backClippingPlaneFlag:!!g,backClippingPlaneDistance:x,matrix:M,invertBlockMatrix:C}}convertGroup(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"name")??"",a=!!n.dwg_dynapi_entity_data(t,"unnamed"),c=n.dwg_dynapi_entity_data(t,"selectable"),d=c!=null?!!c:!0,u=n.dwg_dynapi_entity_data(t,"num_groups")??0,h=n.dwg_dynapi_entity_data(t,"groups")??0,_=(u>0&&h?n.dwg_ptr_to_object_ref_array(h,u):[]).map(g=>Ee(g.absolute_ref));return{...r,description:s,unnamed:a,selectable:d,objectHandles:_}}convertXRecord(t,e){let n=this.libredwg,r=this.getCommonObjectAttrs(e),s=n.dwg_dynapi_entity_data(t,"cloning"),a=n.dwg_object_xrecord_get_xdata(t)??[],c=n.dwg_object_get_tio(e),d=c?n.dwg_object_object_get_xdicobjhandle_object(c):null,u=d&&d.absolute_ref?Ee(d.absolute_ref):void 0;return{...r,...s!=null?{cloning:s}:{},...u?{extensionDictionary:u}:{},data:a}}refId(t){return t?this.libredwg.dwg_ref_get_id(t)??"0":"0"}refIds(t,e){return!t||e<=0?[]:this.libredwg.dwg_ptr_to_object_ref_array(t,e).map(n=>Ee(n.absolute_ref))}assocHandleRefs(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("ASSOCACTION_Deps"),s=[];if(!t||r<=0)return s;for(let a=0;a<e;a++){let c=t+a*r;s.push({handle:this.refId(n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","dep")),isOwned:!!n.dwg_dynapi_subclass_data(c,"ASSOCACTION_Deps","is_owned")})}return s}assocVariant(t){let e=this.libredwg,n=e.dwg_dynapi_subclass_data(t,"EvalVariant","code")??0,r=c=>e.dwg_dynapi_subclass_data(t,"EvalVariant",c),s=(c,d)=>n>=c&&n<=d,a=null;return s(38,59)||s(140,149)||s(460,469)||s(1040,1042)?a=r("u.bd"):s(90,99)||s(420,429)||s(440,459)||n===1071?a=r("u.bl")|0:s(60,79)||s(170,179)||s(270,279)||s(370,389)||s(400,409)||n===1070?a=r("u.bs")<<16>>16:s(280,289)?a=r("u.rc"):(s(1,4)||s(6,9)||s(100,102)||s(300,309)||s(410,419)||s(430,439)||s(470,479)||n===999||s(1e3,1009))&&(a=null),{code:n,value:a}}assocValueParams(t,e){let n=this.libredwg,r=n.dwg_dynapi_subclass_size("VALUEPARAM"),s=n.dwg_dynapi_subclass_size("VALUEPARAM_vars"),a=[];if(!t||r<=0)return a;for(let c=0;c<e;c++){let d=t+c*r,u=g=>n.dwg_dynapi_subclass_data(d,"VALUEPARAM",g),h=u("num_vars")??0,p=u("vars"),_=[];for(let g=0;p&&s>0&&g<h;g++){let x=p+g*s;_.push({...this.assocVariant(x),variableHandle:this.refId(n.dwg_dynapi_subclass_data(x,"VALUEPARAM_vars","handle"))})}a.push({classVersion:u("class_version")??0,name:u("name")??"",unitType:u("unit_type")??0,values:_,controlledObjectDependencyHandle:this.refId(u("controlled_objdep"))})}return a}convertAssocAction(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("geometry_status")??0,owningNetworkHandle:this.refId(r("owningnetwork")),actionBodyHandle:this.refId(r("actionbody")),actionIndex:r("action_index")??0,maxDependencyIndex:r("max_assoc_dep_index")??0,dependencies:this.assocHandleRefs(r("deps"),r("num_deps")??0),ownedParamHandles:this.refIds(r("owned_params"),r("num_owned_params")??0),valueParams:this.assocValueParams(r("values"),r("num_values")??0)}}convertAssocNetwork(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocAction(t,e),networkVersion:r("network_version")??0,maxActionIndex:r("network_action_index")??0,actions:this.assocHandleRefs(r("actions"),r("num_actions")??0),ownedActionHandles:this.refIds(r("owned_actions"),r("num_owned_actions")??0)}}convertAssocDependency(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("class_version")??0,status:r("status")??0,isReadDependency:!!r("is_read_dep"),isWriteDependency:!!r("is_write_dep"),isAttachedToObject:!!r("is_attached_to_object"),isDelegatingToOwningAction:!!r("is_delegating_to_owning_action"),order:(r("order")??0)|0,name:r("has_name")?r("name")??"":"",dependentOnHandle:this.refId(r("dep_on")),prevDependencyHandle:this.refId(r("readdep")),nextDependencyHandle:this.refId(r("node")),dependencyBodyHandle:this.refId(r("dep_body")),dependencyIndex:(r("depbodyid")??0)|0}}convertAssocArrayActionBody(t,e){let n=this.libredwg,r=h=>n.dwg_dynapi_entity_data(t,h),s=h=>h?n.dwg_ptr_to_double_array(h,16):[],a=[],c=r("num_arrayitems")??0,d=r("arrayitems"),u=n.dwg_dynapi_subclass_size("ASSOCARRAYITEM");for(let h=0;d&&u>0&&h<c;h++){let p=d+h*u,_=(M,b=p)=>n.dwg_dynapi_subclass_data(b,"ASSOCARRAYITEM",M),g=_("flags")??0,x;if(g&4)x=s(_("transmatrix"));else{let M=_("x_dir")??{x:0,y:0,z:0};x=[1,0,0,M.x,0,1,0,M.y,0,0,1,M.z,0,0,0,1]}let v=g&2?s(_("rel_transform")):void 0;a.push({...v?{relativeMatrix:v}:{},...g&16?{secondaryEntityHandle:this.refId(_("h2"))}:{},classVersion:_("class_version")??0,itemIndex:_("itemloc")??0,rowIndex:_("itemloc",p+4)??0,levelIndex:_("itemloc",p+8)??0,flags:g,matrix:x,entityHandle:this.refId(_("h1"))})}return{...this.getCommonObjectAttrs(e),actionBodyVersion:r("aab_version")??0,classVersion:r("aaab_version")??0,parametersClassName:r("paramblock")??"",parametersVersion:r("aap_version")??0,items:a,arrayTransform:s(r("transmatrix"))}}convertAssocActionParamBase(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.getCommonObjectAttrs(e),classVersion:r("is_r2013")??0,paramVersion:r("aap_version")??0,name:r("name")??"",singleDependencyVersion:r("asdap_class_version")??0,dependencyHandle:this.refId(r("dep"))}}convertAssocVertexActionParam(t,e){let n=this.libredwg;return{...this.convertAssocActionParamBase(t,e),vertexVersion:n.dwg_dynapi_entity_data(t,"class_version")??0,point:n.dwg_dynapi_entity_data(t,"pt")??{x:0,y:0,z:0}}}convertAssocEdgeActionParam(t,e){let n=this.libredwg,r=s=>n.dwg_dynapi_entity_data(t,s);return{...this.convertAssocActionParamBase(t,e),edgeVersion:r("class_version")??0,hasCachedCurve:!!r("has_action"),curveType:r("action_type")??0}}getCommonObjectAttrs(t){let e=this.libredwg,n=e.dwg_object_get_tio(t),r=e.dwg_object_object_get_ownerhandle_object(n),s=e.dwg_object_get_handle_object(t);return{handle:Ee(s.value),ownerHandle:Ee(r.absolute_ref)}}},Le=class i{constructor(){kt(this,"min"),kt(this,"max"),kt(this,"valid"),this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}expandByPoint(t){return this.min.x=Math.min(this.min.x,t.x),this.min.y=Math.min(this.min.y,t.y),this.max.x=Math.max(this.max.x,t.x),this.max.y=Math.max(this.max.y,t.y),this.valid=!0,this}transform(t,e){let n=this.getCorners().map(r=>({x:r.x*t.x+e.x,y:r.y*t.y+e.y}));this.reset();for(let r of n)this.expandByPoint(r);return this}rotate(t,e){let n=Math.cos(t),r=Math.sin(t),s=this.getCorners().map(a=>{let c=a.x-e.x,d=a.y-e.y;return{x:e.x+c*n-d*r,y:e.y+c*r+d*n}});this.reset();for(let a of s)this.expandByPoint(a);return this}clone(){let t=new i;return t.min={x:this.min.x,y:this.min.y},t.max={x:this.max.x,y:this.max.y},t.valid=this.valid,t}reset(){this.min={x:1/0,y:1/0},this.max={x:-1/0,y:-1/0},this.valid=!1}getCorners(){return[{x:this.min.x,y:this.min.y},{x:this.min.x,y:this.max.y},{x:this.max.x,y:this.min.y},{x:this.max.x,y:this.max.y}]}};function cd(i,t,e,n,r){let s=e.length;if(s===0)throw new Error("points must not be empty");let a=e[0].length;if(i<0||i>1)throw new Error(`t out of bounds [0,1]: ${i}`);if(t<1)throw new Error("degree must be at least 1 (linear)");if(t>s-1)throw new Error("degree must be less than or equal to point count - 1");let c=r??new Array(s).fill(1),d=n??(()=>{let v=[];for(let M=0;M<s+t+1;M++)v.push(M);return v})();if(d.length!==s+t+1)throw new Error("bad knot vector length");let u=[t,d.length-1-t],h=d[u[0]],p=d[u[1]];i=i*(p-h)+h,i=Math.max(i,h),i=Math.min(i,p);let _=u[0];for(;_<u[1]&&!(i>=d[_]&&i<=d[_+1]);_++);let g=new Array(s);for(let v=0;v<s;v++){g[v]=new Array(a+1);for(let M=0;M<a;M++)g[v][M]=e[v][M]*c[v];g[v][a]=c[v]}for(let v=1;v<=t+1;v++)for(let M=_;M>_-t-1+v;M--){let b=d[M+t+1-v]-d[M],C=b===0?0:(i-d[M])/b;for(let A=0;A<a+1;A++)g[M][A]=(1-C)*g[M-1][A]+C*g[M][A]}let x=new Array(a);for(let v=0;v<a;v++)x[v]=dd(g[_][v]/g[_][a],-9);return x}function dd(i,t){if(isNaN(i)||!Number.isInteger(t))return NaN;let[e,n="0"]=i.toString().split("e"),r=Math.round(+`${e}e${+n-t}`),[s,a="0"]=r.toString().split("e");return+`${s}e${+a+t}`}var Ri={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br=[0,16711680,16776960,65280,65535,255,16711935,16777215,8421504,12632256,16711680,16744319,13369344,13395558,10027008,10046540,8323072,8339263,4980736,4990502,16727808,16752511,13382400,13401958,10036736,10051404,8331008,8343359,4985600,4992806,16744192,16760703,13395456,13408614,10046464,10056268,8339200,8347455,4990464,4995366,16760576,16768895,13408512,13415014,10056192,10061132,8347392,8351551,4995328,4997670,16776960,16777087,13421568,13421670,10000384,10000460,8355584,8355647,5000192,5000230,12582656,14679935,10079232,11717734,7510016,8755276,6258432,7307071,3755008,4344870,8388352,12582783,6736896,10079334,5019648,7510092,4161280,6258495,2509824,3755046,4194048,10485631,3394560,8375398,2529280,6264908,2064128,5209919,1264640,3099686,65280,8388479,52224,6736998,38912,5019724,32512,4161343,19456,2509862,65343,8388511,52275,6737023,38950,5019743,32543,4161359,19475,2509871,65407,8388543,52326,6737049,38988,5019762,32575,4161375,19494,2509881,65471,8388575,52377,6737074,39026,5019781,32607,4161391,19513,2509890,65535,8388607,52428,6737100,39064,5019800,32639,4161407,19532,2509900,49151,8380415,39372,6730444,29336,5014936,24447,4157311,14668,2507340,32767,8372223,26316,6724044,19608,5010072,16255,4153215,9804,2505036,16383,8364031,13260,6717388,9880,5005208,8063,4149119,4940,2502476,255,8355839,204,6710988,152,5000344,127,4145023,76,2500172,4129023,10452991,3342540,8349388,2490520,6245528,2031743,5193599,1245260,3089996,8323327,12550143,6684876,10053324,4980888,7490712,4128895,6242175,2490444,3745356,12517631,14647295,10027212,11691724,7471256,8735896,6226047,7290751,3735628,4335180,16711935,16744447,13369548,13395660,9961624,9981080,8323199,8339327,4980812,4990540,16711871,16744415,13369497,13395634,9961586,9981061,8323167,8339311,4980793,4990530,16711807,16744383,13369446,13395609,9961548,9981042,8323135,8339295,4980774,4990521,16711743,16744351,13369395,13395583,9961510,9981023,8323103,8339279,4980755,4990511,3355443,5987163,8684676,11382189,14079702,16777215,0];function jn(i,t,e){return Math.max(t,Math.min(e,i))}var vo=class xo{constructor(){kt(this,"_colorIndex"),kt(this,"_color"),kt(this,"_colorName"),this._colorIndex=256,this._color=null,this._colorName=null}get color(){return this._color}set color(t){t==null?this._color=null:(this._color=Math.round(jn(t,0,256*256*256-1)),this._colorIndex=this.getColorIndexByValue(this._color),this._colorName=this.getColorNameByValue(this._color))}get hexColor(){if(this._color&&this._color>0&&this._color<=16777215){let t=this._color.toString(16).toUpperCase();for(;t.length<6;)t="0"+t;return`0x${t}`}return""}get cssColor(){return`rgb(${this.red},${this.green},${this.blue})`}get red(){return this.color!=null?this.color>>16&255:null}get green(){return this.color!=null?this.color>>8&255:null}get blue(){return this.color!=null?this.color&255:null}get colorIndex(){return this._colorIndex}set colorIndex(t){t==null?this._colorIndex=null:(this._colorIndex=jn(t,0,256),this._color=br[t],this._colorName=this.getColorNameByValue(this._color))}get colorName(){return this._colorName}set colorName(t){if(t){let e=Ri[t.toLowerCase()];e!==void 0?(this._colorName=t,this._color=e,this._colorIndex=this.getColorIndexByValue(this._color)):console.warn("Unknown color: "+t)}else this._colorName=null}get hasColorName(){return this._colorName==null}get hasColorIndex(){return this._colorIndex==null}get isByLayer(){return this.colorIndex==256}setByLayer(){return this.colorIndex=256,this}get isByBlock(){return this.colorIndex==0}setByBlock(){return this.colorIndex=0,this}setScalar(t){return this.setRGB(t,t,t),this}setRGB(t,e,n){let r=Math.round(jn(t,0,255)),s=Math.round(jn(e,0,255)),a=Math.round(jn(n,0,255));return this.color=(r<<16)+(s<<8)+a,this}setColorName(t){let e=Ri[t.toLowerCase()];return e!==void 0?this.color=e:console.warn("Unknown color "+t),this}clone(){let t=new xo;return t.colorIndex=this.colorIndex,t.color=this.color,t._colorName=this._colorName,this}copy(t){return this.colorIndex=t.colorIndex,this.color=t.color,this._colorName=t._colorName,this}equals(t){return t.color==this.color&&t.colorIndex==this.colorIndex&&t._colorName==this._colorName}toString(){return this.isByLayer?"ByLayer":this.isByBlock?"ByBlock":this.colorName?this.colorName:this.hexColor}getColorNameByValue(t){for(let[e,n]of Object.entries(Ri))if(n===t)return e;return null}getColorIndexByValue(t){let e=br.length-1;for(let n=1;n<e;++n)if(br[n]===t)return n;return null}};kt(vo,"NAMES",Ri);var ud=vo,ln=class i{constructor(t,e){kt(this,"x"),kt(this,"y"),this.x=t,this.y=e}add(t){return new i(this.x+t.x,this.y+t.y)}sub(t){return new i(this.x-t.x,this.y-t.y)}multiply(t){return new i(this.x*t,this.y*t)}length(){return Math.sqrt(this.x**2+this.y**2)}norm(){let t=this.length();return t===0?new i(0,0):new i(this.x/t,this.y/t)}};function hd(i,t,e,n=5){let r,s,a;e<0?(r=Math.atan(-e)*4,s=new ln(i.x,i.y),a=new ln(t.x,t.y)):(r=Math.atan(e)*4,s=new ln(t.x,t.y),a=new ln(i.x,i.y));let c=a.sub(s),d=c.length(),u=s.add(c.multiply(.5)),h=Math.abs(d/2/Math.tan(r/2)),p=c.norm(),_=new ln(p.x*Math.cos(Math.PI/2)-p.y*Math.sin(Math.PI/2),p.y*Math.cos(Math.PI/2)+p.x*Math.sin(Math.PI/2)),g=r<Math.PI?u.add(_.multiply(-h)):u.add(_.multiply(h)),x=Math.atan2(a.y-g.y,a.x-g.x)/Math.PI*180,v=Math.atan2(s.y-g.y,s.x-g.x)/Math.PI*180;v<x&&(v+=360);let M=a.sub(g).length(),b=Math.floor(x/n)*n+n,C=Math.ceil(v/n)*n-n,A=[];for(let w=b;w<=C;w+=n){let L=w/180*Math.PI,U=g.add(new ln(Math.cos(L)*M,Math.sin(L)*M));A.push(U)}return e<0&&A.reverse(),A}function fd(i,t=!1){let e=[],n=i.vertices.map(r=>({x:r.x,y:r.y,bulge:r.bulge}));t&&n.push(n[0]);for(let r=0,s=n.length;r<s-1;++r){let a=n[r],c=n[r+1];e.push(a),n[r].bulge&&(e=e.concat(hd(a,c,i.vertices[r].bulge))),r===s-2&&e.push(c)}return e}var Nr=class{constructor(){kt(this,"blockMap",new Map)}rotate(t,e){let n=Math.cos(e),r=Math.sin(e);return{x:t.x*n-t.y*r,y:t.x*r+t.y*n}}interpolateBSpline(t,e,n,r=25,s){let a=[],c=t.map(h=>[h.x,h.y]),d=[n[e]],u=[n[e],n[n.length-1-e]];for(let h=e+1;h<n.length-e;++h)d[d.length-1]!==n[h]&&d.push(n[h]);for(let h=1;h<d.length;++h){let p=d[h-1],_=d[h];for(let g=0;g<=r;++g){let v=(g/r*(_-p)+p-u[0])/(u[1]-u[0]);v=Math.max(0,Math.min(1,v));let M=cd(v,e,c,n,s);a.push({x:M[0],y:M[1]})}}return a}addFlipXIfApplicable(t,{bbox:e,element:n}){return"extrusionDirection"in t&&t.extrusionDirection.z===-1?{bbox:new Le().expandByPoint({x:-e.min.x,y:e.min.y}).expandByPoint({x:-e.max.x,y:e.max.y}),element:`<g transform="matrix(-1 0 0 1 0 0)">${n}</g>`}:{bbox:e,element:n}}line(t){let e=new Le().expandByPoint({x:t.startPoint.x,y:t.startPoint.y}).expandByPoint({x:t.endPoint.x,y:t.endPoint.y}),n=`<line x1="${t.startPoint.x}" y1="${t.startPoint.y}" x2="${t.endPoint.x}" y2="${t.endPoint.y}" />`;return{bbox:e,element:n}}ray(t){let n=t.firstPoint,r={x:n.x+t.unitDirection.x*1e4,y:n.y+t.unitDirection.y*1e4},s=new Le().expandByPoint(n).expandByPoint(r),a=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:a}}xline(t){let n={x:t.firstPoint.x-t.unitDirection.x*1e4,y:t.firstPoint.y-t.unitDirection.y*1e4},r={x:t.firstPoint.x+t.unitDirection.x*1e4,y:t.firstPoint.y+t.unitDirection.y*1e4},s=new Le().expandByPoint(n).expandByPoint(r),a=`<line x1="${n.x}" y1="${n.y}" x2="${r.x}" y2="${r.y}" />`;return{bbox:s,element:a}}extractMTextLines(t){return t.replace(/\\U\+([0-9A-Fa-f]{4})/g,(e,n)=>String.fromCharCode(parseInt(n,16))).replace(/\\P/g,`
`).replace(/\\[LOlo]/g,"").replace(/\\[Ff][^;\\]*?(?:\|[^;\\]*)*;/g,"").replace(/\\[KkCcHhWwTtAa][^;\\]*;?/g,"").replace(/\\[a-zA-Z]+;?/g,"").replace(/%%(d|p|c|%)/gi,"").replace(/\\\\/g,"\\").replace(/\\~/g,"\xA0").replace(/[{}]/g,"").split(`
`).map(e=>e.trim()).filter(e=>e.length>0)}lines(t,e,n,r,s="start"){let a=new Le().expandByPoint({x:n.x,y:n.y}).expandByPoint({x:n.x+r,y:n.y-t.length*e*1.5}),c=t.map((d,u)=>{let h=n.x,p=n.y-u*e*1.5,_=`translate(${h},${p}) scale(1,-1) translate(${-h},${-p})`;return`<text x="${h}" y="${p}" font-size="${e}" text-anchor="${s}" transform="${_}">${d}</text>`});return{bbox:a,element:c.join(`
`)}}mtext(t){let e=t.textHeight,n=t.insertionPoint,r=this.extractMTextLines(t.text),s=t.attachmentPoint,a="start";return s==gn.BottomCenter||s==gn.MiddleCenter||s==gn.TopCenter?a="middle":(s==gn.BottomRight||s==gn.MiddleRight||s==gn.TopRight)&&(a="end"),this.lines(r,e,n,t.extentsWidth,a)}table(t){let{rowCount:e,columnCount:n,rowHeightArr:r,columnWidthArr:s,startPoint:a,cells:c}=t,d=a.x,u=a.y,h=[];for(let M=0,b=u;M<e;M++){let C=r[M],A=d;for(let w=0;w<n;w++){let L=M*n+w,U=c[L],W=s[w];h.push({x:A,y:b,width:W,height:C,cell:U,row:M,col:w}),A+=W}b+=C}let p=h.map(({x:M,y:b,width:C,height:A,cell:w})=>{let L=[];w.topBorderVisibility&&L.push(`<line x1="${M}" y1="${b}" x2="${M+C}" y2="${b}" stroke="black" />`),w.bottomBorderVisibility&&L.push(`<line x1="${M}" y1="${b+A}" x2="${M+C}" y2="${b+A}" stroke="black" />`),w.leftBorderVisibility&&L.push(`<line x1="${M}" y1="${b}" x2="${M}" y2="${b+A}" stroke="black" />`),w.rightBorderVisibility&&L.push(`<line x1="${M+C}" y1="${b}" x2="${M+C}" y2="${b+A}" stroke="black" />`);let U=M+C/2,W=b+A/2+w.textHeight/3,Z=`<text x="${U}" y="${W}" font-size="${w.textHeight}" text-anchor="middle" dominant-baseline="middle">${w.text}</text>`;return[...L,Z].join(`
`)}).join(`
`),_=s.reduce((M,b)=>M+b,0),g=r.reduce((M,b)=>M+b,0),x=new Le().expandByPoint({x:d,y:u}).expandByPoint({x:d+_,y:u+g}),v=`
  <svg xmlns="http://www.w3.org/2000/svg" width="${_}" height="${g}" viewBox="${d} ${u} ${_} ${g}">
  ${p}
  </svg>
    `.trim();return{bbox:x,element:v}}text(t){let e=t.textHeight,n=t.startPoint,r=[t.text],s=t.endPoint.x-t.endPoint.x;t.halign==0&&(s=t.text.length*e+t.startPoint.x);let a="start";return t.halign==Pr.CENTER?a="middle":t.halign==Pr.RIGHT&&(a="end"),this.lines(r,e,n,s,a)}vertices(t,e=!1){let n=t.reduce((s,a)=>s.expandByPoint(a),new Le),r=t.reduce((s,a,c)=>(s+=c===0?"M":"L",s+=a.x+","+a.y,s),"");return e&&(r+="Z"),{bbox:n,element:`<path d="${r}" />`}}circle(t){let e=new Le().expandByPoint({x:t.center.x+t.radius,y:t.center.y+t.radius}).expandByPoint({x:t.center.x-t.radius,y:t.center.y-t.radius}),n=`<circle cx="${t.center.x}" cy="${t.center.y}" r="${t.radius}" />`;return{bbox:e,element:n}}ellipseOrArc(t,e,n,r,s,a,c){let d=Math.sqrt(n*n+r*r),u=s*d,h=-Math.atan2(-r,n),p=this.bboxEllipseOrArc(t,e,n,r,s,a,c);if(Math.abs(a-c)<1e-9||Math.abs(a-c+Math.PI*2)<1e-9){let _=`<g transform="rotate(${h/Math.PI*180} ${t}, ${e})"><ellipse cx="${t}" cy="${e}" rx="${d}" ry="${u}" /></g>`;return{bbox:p,element:_}}else{let _=this.rotate({x:Math.cos(a)*d,y:Math.sin(a)*u},h),g={x:t+_.x,y:e+_.y},x=this.rotate({x:Math.cos(c)*d,y:Math.sin(c)*u},h),v={x:t+x.x,y:e+x.y},b=(c<a?c+Math.PI*2:c)-a<Math.PI?0:1,A=`<path d="${`M ${g.x} ${g.y} A ${d} ${u} ${h/Math.PI*180} ${b} 1 ${v.x} ${v.y}`}" />`;return{bbox:p,element:A}}}bboxEllipseOrArc(t,e,n,r,s,a,c){for(;a<0;)a+=Math.PI*2;for(;c<=a;)c+=Math.PI*2;let d=[];if(Math.abs(n)<1e-12||Math.abs(r)<1e-12)for(let g=0;g<4;g++)d.push(g/2*Math.PI);else d[0]=Math.atan(-r*s/n)-Math.PI,d[1]=Math.atan(n*s/r)-Math.PI,d[2]=d[0]-Math.PI,d[3]=d[1]-Math.PI;for(let g=4;g>=0;g--){for(;d[g]<a;)d[g]+=Math.PI*2;d[g]>c&&d.splice(g,1)}d.push(a),d.push(c);let u=d.map(g=>({x:Math.cos(g),y:Math.sin(g)})),h=[[n,-r*s],[r,n*s]];return u.map(g=>({x:g.x*h[0][0]+g.y*h[0][1]+t,y:g.x*h[1][0]+g.y*h[1][1]+e})).reduce((g,x)=>(g.expandByPoint(x),g),new Le)}ellipse(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.majorAxisEndPoint.x,t.majorAxisEndPoint.y,t.axisRatio,t.startAngle,t.endAngle);return{bbox:e,element:n}}arc(t){let{bbox:e,element:n}=this.ellipseOrArc(t.center.x,t.center.y,t.radius,0,1,t.startAngle,t.endAngle);return{bbox:e,element:n}}dimension(t){let e=this.blockMap.get(t.name);return e?{bbox:e.bbox,element:`<use href="#${t.name}" />`}:null}insert(t){let e=this.blockMap.get(t.name);if(e){let n=t.insertionPoint,r=t.rotation*(180/Math.PI),s=`translate(${n.x},${n.y}) rotate(${r}) scale(${t.xScale},${t.yScale})`;return{bbox:e.bbox.clone().transform({x:t.xScale,y:t.yScale},{x:n.x,y:n.y}).rotate(t.rotation,n),element:`<use href="#${t.name}" transform="${s}" />`}}return null}block(t,e){let n=t.entities,{bbox:r,elements:s}=n.reduce((a,c)=>{let d=this.entityToBoundsAndElement(c);if(d){let{bbox:u,element:h}=d;u.valid&&(a.bbox.expandByPoint(u.min),a.bbox.expandByPoint(u.max));let p=this.getEntityColor(e.tables.LAYER.entries,c),_=c.type=="TEXT"||c.type=="MTEXT"?p.cssColor:"none";p.isByBlock?a.elements.push(`<g id="${c.handle}">${h}</g>`):a.elements.push(`<g id="${c.handle}" stroke="${p.cssColor}" fill="${_}">${h}</g>`)}return a},{bbox:new Le,elements:[]});return r.valid?{bbox:r,element:`<g id="${t.name}">${s.join(`
`)}</g>`}:null}entityToBoundsAndElement(t){let e=null;switch(t.type){case"ARC":e=this.arc(t);break;case"CIRCLE":e=this.circle(t);break;case"DIMENSION":e=this.dimension(t);break;case"ELLIPSE":e=this.ellipse(t);break;case"INSERT":e=this.insert(t);break;case"LINE":e=this.line(t);break;case"LWPOLYLINE":{let n=t,r=!!(n.flag&512),s=fd(n,r);e=this.vertices(s,r);break}case"MTEXT":e=this.mtext(t);break;case"SPLINE":{let n=t;e=this.vertices(this.interpolateBSpline(n.controlPoints,n.degree,n.knots,25,n.weights));break}case"POLYLINE":break;case"RAY":e=this.ray(t);break;case"TABLE":case"ACAD_TABLE":e=this.table(t);break;case"TEXT":e=this.text(t);break;case"XLINE":e=this.xline(t);break;default:e=null;break}return e?this.addFlipXIfApplicable(t,e):null}getEntityColor(t,e){let n=new ud;if(e.colorIndex!=null?n.colorIndex=e.colorIndex:e.colorName?n.colorName=e.colorName:e.color!=null&&(n.color=e.color),n.colorIndex==7&&(n.colorIndex=256),n.isByLayer){let r=t.find(s=>s.name===e.layer);r!=null&&(n.colorIndex=r.colorIndex)}return n.color==null&&(n.color=16777215),n}convert(t){let e=null;this.blockMap.clear();let n="";t.tables.BLOCK_RECORD.entries.forEach(a=>{if(Dr(a.name))e=a;else{let c=this.block(a,t);c&&(n+=c.element,this.blockMap.set(a.name,c))}});let r=this.block(e,t),s=r&&r.bbox.valid?{x:r.bbox.min.x,y:-r.bbox.max.y,width:r.bbox.max.x-r.bbox.min.x,height:r.bbox.max.y-r.bbox.min.y}:{x:0,y:0,width:0,height:0};return`<?xml version="1.0"?>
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
</svg>`}},fo=_o.findIndex(i=>i.type==="r2007");var Or=class Ur{constructor(t){return kt(this,"wasmInstance"),kt(this,"decoder"),kt(this,"activeDwg",0),this.wasmInstance=t,new Proxy(this,{get:(e,n,r)=>n in e?Reflect.get(e,n,r):Reflect.get(e.wasmInstance,n,r)})}dwg_read_data(t,e){let n=typeof t=="string"?new TextEncoder().encode(t):new Uint8Array(t);if(e==wn.DWG){let r="tmp.dwg";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dwg_read_file(r);if(s.error&Lr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DWG: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dwg file with error code:",s.error),s.data}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}else if(e==wn.DXF){let r="tmp.dxf";try{this.wasmInstance.FS.writeFile(r,n);let s=this.wasmInstance.dxf_read_file(r);if(s.error&Lr.OUTOFMEM)throw this.wasmInstance.dwg_abandon(s.data),new Error("Failed to decode DXF: out of WASM memory. Rebuild with pnpm build:wasm (INITIAL_MEMORY=1GB) or use a smaller file.");return s.error!=0&&console.warn("Open dxf file with error code:",s.error),s.data?s.data:void 0}finally{this.wasmInstance.FS.analyzePath(r,!1).exists&&this.wasmInstance.FS.unlink(r)}}}dwg_write_dxf(t){let e="tmp.dwg",n="tmp.dxf";try{this.wasmInstance.FS.writeFile(e,new Uint8Array(t));let r=this.wasmInstance.dwg_write_dxf(e,n);return r!=0?(console.log("Convert dwg to dxf with error code: ",r),null):this.wasmInstance.FS.readFile(n)}finally{this.wasmInstance.FS.analyzePath(e,!1).exists&&this.wasmInstance.FS.unlink(e),this.wasmInstance.FS.analyzePath(n,!1).exists&&this.wasmInstance.FS.unlink(n)}}dwg_get_version_type(t){let e=this.wasmInstance.dwg_get_version_type(t);return _o[e]}dwg_get_codepage(t){return this.wasmInstance.dwg_get_codepage(t)}dwg_bmp(t){return this.wasmInstance.dwg_bmp(t)}dwg_get_num_classes(t){return this.wasmInstance.dwg_get_num_classes(t)}dwg_get_class(t,e){return this.wasmInstance.dwg_get_class(t,e)}convert(t){return this.prepareStringDecoder(t),new Li(this).convert(t)}convertEx(t){this.prepareStringDecoder(t);let e=new Li(this);return{database:e.convert(t),stats:e.getConversionStats()}}prepareStringDecoder(t){this.activeDwg=t;let e=this.wasmInstance.dwg_get_version_type(t),n=fo>=0&&e>=fo?"utf-8":Jc(this.dwg_get_codepage(t));this.decoder=new TextDecoder(n||"utf-8")}dwg_to_svg(t){return new Nr().convert(t)}dwg_free(t){if(t){t===this.activeDwg&&(this.activeDwg=0,this.decoder=void 0);try{this.wasmInstance.dwg_free(t)}catch{try{this.wasmInstance.dwg_abandon(t)}catch{}}}}dwg_free_object(t){this.wasmInstance.dwg_free_object(t)}dwg_ref_object(t,e){return this.wasmInstance.dwg_ref_object(t,e)}dwg_ref_object_silent(t,e){return this.wasmInstance.dwg_ref_object_silent(t,e)}dwg_ref_object_relative(t,e,n){return this.wasmInstance.dwg_ref_object_relative(t,e,n)}dwg_resolve_handle(t,e){return this.wasmInstance.dwg_resolve_handle(t,e)}dwg_resolve_handle_silent(t,e){return this.wasmInstance.dwg_resolve_handle_silent(t,e)}dwg_resolve_handleref(t,e){return this.wasmInstance.dwg_resolve_handleref(t,e)}dwg_ref_get_absref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_absref(t);return e===0?null:e}dwg_ref_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_value(t);return e===0n?null:e}dwg_ref_get_handle_absolute_ref(t){if(!t)return null;let e=this.wasmInstance.dwg_ref_get_handle_absolute_ref(t);return e===0n?null:e}dwg_obj_get_handle_value(t){if(!t)return null;let e=this.wasmInstance.dwg_obj_get_handle_value(t);return e===0n?null:e}dwg_ref_get_id(t){let e=this.dwg_ref_get_absref(t);return e?.toString(16).toUpperCase()}dwg_ref_get_object_name(t){let e=this.wasmInstance,n=e.dwg_ref_get_object(t),r=e.dwg_object_to_object_tio(n);return this.dwg_dynapi_entity_data(r,"name")}dwg_obj_obj_to_object(t){return this.wasmInstance.dwg_obj_obj_to_object(t)}dwg_obj_generic_to_object(t){return this.wasmInstance.dwg_obj_generic_to_object(t)}dwg_object_to_object(t){return this.wasmInstance.dwg_object_to_object(t)}dwg_object_to_object_tio(t){return this.wasmInstance.dwg_object_to_object_tio(t)}dwg_object_to_entity(t){return this.wasmInstance.dwg_object_to_entity(t)}dwg_object_to_entity_tio(t){return this.wasmInstance.dwg_object_to_entity_tio(t)}dwg_getall_entities_in_model_space(t){let e=this.wasmInstance,n=e.dwg_model_space_object(t),r=[],s=e.get_first_owned_entity(n);for(;s;)r.push(s),s=e.get_next_owned_entity(n,s);return r}dwg_getall_object_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let a=0;a<r;a++){let c=n.dwg_get_object(t,a),d=n.dwg_object_to_object_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_entity_by_type(t,e){let n=this.wasmInstance,r=n.dwg_get_num_objects(t),s=[];for(let a=0;a<r;a++){let c=n.dwg_get_object(t,a),d=n.dwg_object_to_entity_tio(c);d&&n.dwg_object_get_fixedtype(c)==e&&s.push(d)}return s}dwg_getall_LAYER(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_LAYER)}dwg_getall_LTYPE(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_LTYPE)}dwg_getall_STYLE(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_STYLE)}dwg_getall_DIMSTYLE(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_DIMSTYLE)}dwg_getall_VPORT(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_VPORT)}dwg_getall_LAYOUT(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_LAYOUT)}dwg_getall_BLOCK(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_BLOCK)}dwg_getall_BLOCK_HEADER(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_BLOCK_HEADER)}dwg_getall_IMAGEDEF(t){return this.dwg_getall_object_by_type(t,it.DWG_TYPE_IMAGEDEF)}dwg_getall_VERTEX_2D(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_VERTEX_2D)}dwg_getall_VERTEX_3D(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_VERTEX_3D)}dwg_getall_POLYLINE_2D(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_POLYLINE_2D)}dwg_getall_POLYLINE_3D(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_POLYLINE_3D)}dwg_getall_IMAGE(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_IMAGE)}dwg_getall_LWPOLYLINE(t){return this.dwg_getall_entity_by_type(t,it.DWG_TYPE_LWPOLYLINE)}dwg_ptr_to_object_ref_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_array(t,e)}dwg_ptr_to_object_ref_ptr_array(t,e){return this.wasmInstance.dwg_ptr_to_object_ref_ptr_array(t,e)}dwg_ptr_to_wchar_string_array(t,e){return this.wasmInstance.dwg_ptr_to_wchar_string_array(t,e)}dwg_ptr_to_unsigned_char_array(t,e){return this.wasmInstance.dwg_ptr_to_unsigned_char_array(t,e)}dwg_ptr_to_signed_char_array(t,e){return this.wasmInstance.dwg_ptr_to_signed_char_array(t,e)}dwg_ptr_to_uint16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint16_t_array(t,e)}dwg_ptr_to_int16_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int16_t_array(t,e)}dwg_ptr_to_uint32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint32_t_array(t,e)}dwg_ptr_to_int32_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int32_t_array(t,e)}dwg_ptr_to_uint64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_uint64_t_array(t,e)}dwg_ptr_to_int64_t_array(t,e){return this.wasmInstance.dwg_ptr_to_int64_t_array(t,e)}dwg_ptr_to_double_array(t,e){return this.wasmInstance.dwg_ptr_to_double_array(t,e)}dwg_ptr_to_point2d_array(t,e){return this.wasmInstance.dwg_ptr_to_point2d_array(t,e)}dwg_ptr_to_point3d_array(t,e){return this.wasmInstance.dwg_ptr_to_point3d_array(t,e)}dwg_ptr_to_point4d_array(t,e){return this.wasmInstance.dwg_ptr_to_point4d_array(t,e)}dwg_ptr_to_ltype_dash_array(t,e){return this.wasmInstance.dwg_ptr_to_ltype_dash_array(t,e)}dwg_ptr_to_table_cell_array(t,e){return this.wasmInstance.dwg_ptr_to_table_cell_array(t,e)}dwg_ptr_to_hatch_defline_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_defline_array(t,e)}dwg_ptr_to_hatch_path_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_path_array(t,e)}dwg_ptr_to_hatch_gradient_color_array(t,e){return this.wasmInstance.dwg_ptr_to_hatch_gradient_color_array(t,e)}dwg_ptr_to_mline_vertex_array(t,e){return this.wasmInstance.dwg_ptr_to_mline_vertex_array(t,e)}dwg_dynapi_entity_value(t,e){let n=this.wasmInstance.dwg_dynapi_entity_value(t,e);return n.bin&&this.decoder&&(n.data=this.decoder.decode(n.bin)),typeof n.data=="string"&&(n.data=lo(n.data)),n}dwg_dynapi_entity_data(t,e){return this.dwg_dynapi_entity_value(t,e).data}dwg_copy_bytes_from_heap(t,e){if(!Number.isSafeInteger(t)||t<=0||!Number.isSafeInteger(e)||e<=0)throw new RangeError("Invalid WASM heap byte range");if(e>Ur.MAX_SAB_BYTES)throw new RangeError("WASM heap byte range exceeds maximum size");let n=this.dwg_ptr_to_unsigned_char_array(t,e);if(!Array.isArray(n)||n.length!==e)throw new RangeError("WASM heap byte range is out of bounds");return Uint8Array.from(n)}dwg_dynapi_header_value(t,e){return this.wasmInstance.dwg_dynapi_header_value(t,e)}dwg_dynapi_header_data(t,e){return this.dwg_dynapi_header_value(t,e).data}dwg_dynapi_common_value(t,e){return this.wasmInstance.dwg_dynapi_common_value(t,e)}dwg_dynapi_common_data(t,e){return this.dwg_dynapi_common_value(t,e).data}dwg_dynapi_subclass_value(t,e,n){let r=this.wasmInstance.dwg_dynapi_subclass_value(t,e,n,this.activeDwg);return r.bin&&this.decoder&&(r.data=this.decoder.decode(r.bin)),typeof r.data=="string"&&(r.data=lo(r.data)),r}dwg_dynapi_subclass_data(t,e,n){return this.dwg_dynapi_subclass_value(t,e,n).data}dwg_dynapi_subclass_size(t){return this.wasmInstance.dwg_dynapi_subclass_size(t)}dwg_dynapi_entity_field_offset(t,e){return this.wasmInstance.dwg_dynapi_entity_field_offset(t,e)}dwg_dynapi_subclass_field_offset(t,e){return this.wasmInstance.dwg_dynapi_subclass_field_offset(t,e)}dwg_object_get_handle_object(t){return this.wasmInstance.dwg_object_get_handle_object(t)}dwg_object_object_get_handle_object(t){return this.wasmInstance.dwg_object_object_get_handle_object(t)}dwg_object_object_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_object_get_ownerhandle_object(t)}dwg_object_entity_get_handle_object(t){return this.wasmInstance.dwg_object_entity_get_handle_object(t)}dwg_object_entity_get_ownerhandle_object(t){return this.wasmInstance.dwg_object_entity_get_ownerhandle_object(t)}dwg_object_entity_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_entity_get_xdicobjhandle_object(t)}dwg_object_entity_get_layer_object_ref(t){return this.wasmInstance.dwg_object_entity_get_layer_object_ref(t)}dwg_object_entity_get_ltype_object_ref(t){return this.wasmInstance.dwg_object_entity_get_ltype_object_ref(t)}dwg_object_entity_get_color_object(t){return this.wasmInstance.dwg_object_entity_get_color_object(t)}dwg_object_entity_get_xdata(t){return this.wasmInstance.dwg_object_entity_get_xdata(t)}dwg_object_object_get_xdicobjhandle_object(t){return this.wasmInstance.dwg_object_object_get_xdicobjhandle_object(t)}dwg_object_xrecord_get_xdata(t){return this.wasmInstance.dwg_object_xrecord_get_xdata(t)??[]}dwg_entity_owner(t){return this.wasmInstance.dwg_entity_owner(t)}dwg_entity_get_block_name(t,e){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),a=n.dwg_object_to_object_tio(s);return this.dwg_entity_block_header_get_block(a).name}dwg_entity_get_dimstyle_name(t,e="dimstyle"){let n=this.wasmInstance,r=this.dwg_dynapi_entity_data(t,e),s=n.dwg_ref_get_object(r),a=n.dwg_object_to_object_tio(s);return this.dwg_dynapi_entity_data(a,"name")}dwg_entity_block_header_get_block(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"block_entity"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_entity_tio(r),a=this.dwg_dynapi_entity_data(s,"name"),c=this.dwg_dynapi_entity_data(s,"base_pt");return{name:a,base_pt:c}}dwg_entity_block_header_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_block_header_get_preview!="function")return null;let n=e.dwg_entity_block_header_get_preview(t);return n?.data??null}dwg_entity_get_preview(t){let e=this.wasmInstance;if(typeof e.dwg_entity_get_preview!="function")return null;let n=e.dwg_entity_get_preview(t);return n?.data??null}dwg_entity_proxy_entity_get_entity_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_proxy_entity_get_entity_data!="function")return null;let n=e.dwg_entity_proxy_entity_get_entity_data(t);return n?.data??null}dwg_entity_ole2frame_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_ole2frame_get_data!="function")return null;let n=e.dwg_entity_ole2frame_get_data(t);return n?.data??null}dwg_entity_oleframe_get_data(t){let e=this.wasmInstance;if(typeof e.dwg_entity_oleframe_get_data!="function")return null;let n=e.dwg_entity_oleframe_get_data(t);return n?.data??null}get_first_owned_entity(t){return this.wasmInstance.get_first_owned_entity(t)}get_next_owned_entity(t,e){return this.wasmInstance.get_next_owned_entity(t,e)}dwg_entity_mtext_get_style_name(t){let e=this.wasmInstance,n=this.dwg_dynapi_entity_data(t,"style"),r=e.dwg_ref_get_object(n),s=e.dwg_object_to_object_tio(r);return this.dwg_dynapi_entity_data(s,"name")}dwg_entity_text_get_style_name(t){return this.dwg_entity_mtext_get_style_name(t)}dwg_entity_polyline_2d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_2d_get_numpoints(t).data}dwg_entity_polyline_2d_get_points(t){return this.wasmInstance.dwg_entity_polyline_2d_get_points(t).data}dwg_entity_polyline_2d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_2d_get_vertices(t).data}dwg_object_get_acds_sab(t){let e=this.wasmInstance.dwg_object_get_acds_sab(t);return e?this.dwg_copy_bytes_from_heap(e.pointer,e.size):null}dwg_entity_mesh_get_data(t){let n=this.wasmInstance.dwg_entity_mesh_get_data(t);return{success:n.success===!0,subdivisionLevel:n.subdivisionLevel??0,vertices:n.vertices??new Float64Array(0),faces:n.faces??new Uint32Array(0)}}dwg_entity_polyline_pface_get_mesh(t){let n=this.wasmInstance.dwg_entity_polyline_pface_get_mesh(t);return{success:n.success===!0,points:n.points??new Float64Array(0),faces:n.faces??new Int32Array(0)}}dwg_entity_polyline_3d_get_numpoints(t){return this.wasmInstance.dwg_entity_polyline_3d_get_numpoints(t).data}dwg_entity_polyline_3d_get_points(t){return this.wasmInstance.dwg_entity_polyline_3d_get_points(t).data}dwg_entity_polyline_3d_get_vertices(t){return this.wasmInstance.dwg_entity_polyline_3d_get_vertices(t).data}dwg_entity_insert_get_attribs(t){return this.wasmInstance.dwg_entity_insert_get_attribs(t).data}dwg_object_dictionary_get_texts(t){return this.wasmInstance.dwg_object_dictionary_get_texts(t).data}static createByWasmInstance(t){return this.instance==null?new Ur(t):this.instance}static async create(t){let e=t==null?await Pi():await Pi({locateFile:n=>`${t}/${n}`});return this.createByWasmInstance(e)}};kt(Or,"instance");kt(Or,"MAX_SAB_BYTES",64*1024*1024);var Eo=Or;var To={};[..."tcdsvuzjyhfknbxgpmerao;il.,"].forEach((i,t)=>{To[i]="\u05D0\u05D1\u05D2\u05D3\u05D4\u05D5\u05D6\u05D7\u05D8\u05D9\u05DB\u05DC\u05DE\u05E0\u05E1\u05E2\u05E4\u05E6\u05E7\u05E8\u05E9\u05DD\u05E3\u05DF\u05DA\u05E5\u05EA"[t]});var pd={"/":".",q:"/",w:"'"},_d=/techno_m|sivan|miryl|mirym|italicc|dav|frank|narkis/i,Mo=/[\u05d0-\u05ea]/,Ao="\u05DA\u05DD\u05DF\u05E3\u05E5",md="\u05DB\u05DE\u05E0\u05E4\u05E6",gd={"\u20AC":128,"\u201A":130,\u0192:131,"\u201E":132,"\u2026":133,"\u2020":134,"\u2021":135,"\u02C6":136,"\u2030":137,\u0160:138,"\u2039":139,\u0152:140,\u017D:142,"\u2018":145,"\u2019":146,"\u201C":147,"\u201D":148,"\u2022":149,"\u2013":150,"\u2014":151,"\u02DC":152,"\u2122":153,\u0161:154},yd={"\xA3":"\u03A6","\xAE":"\u03A6",\u00D8:"\u03A6",\u00F8:"\u03A6",\u00ED:"\u03A6"};function vd(i){return i?i.replace(/\\P(?![a-z])/g," ").replace(/\\[ACFHQTWfhpqtwcL][^;\\{}]*;/g,"").replace(/\\S([^;]*);/g,(t,e)=>e.replace(/[\^#]/g,"/")).replace(/\\[LlOoKkX]/g,"").replace(/[{}]/g,"").replace(/\\~/g," ").replace(/\\U\+([0-9A-Fa-f]{4})/g,(t,e)=>String.fromCharCode(parseInt(e,16))):""}function xd(i){return i.replace(/%%[cC]/g,"\u03A6").replace(/%%[dD]/g,"\xB0").replace(/%%[pP]/g,"\xB1").replace(/%%[uUoO]/g,"").replace(/%%(\d{3,})/g,(t,e)=>{let n=+e.slice(0,3),r=e.slice(3);return(n===174||n===216||n===248?"\u03A6":n>=128&&n<=154?String.fromCharCode(1488+n-128):n===37?"%":n<128?String.fromCharCode(n):"")+r})}function Ed(i){let t="";for(let e of i){let n=e.charCodeAt(0),r=n>=128&&n<=154?n:gd[e];t+=r!==void 0&&r>=128&&r<=154?String.fromCharCode(1488+r-128):yd[e]||e}return t}var Md=/(?<![a-z;,.])[-()]*[0-9A-Z](?:[0-9A-Z/.:=\-+@*()]*[0-9A-Z])?[-()]*/g;function Ad(i){let t="",e=0,n=r=>[...r].map(s=>To[s]||pd[s]||s).join("");for(let r of i.matchAll(Md))t+=n(i.slice(e,r.index))+[...r[0]].reverse().join("").replace(/\//g,"."),e=r.index+r[0].length;return t+n(i.slice(e))}var So={"(":")",")":"(","[":"]","]":"[","{":"}","}":"{","<":">",">":"<"};function Sd(i){return(i.match(/[0-9A-Za-zΦ°±][0-9A-Za-zΦ°±.,:/@=+\-*%×()]*[0-9A-Za-z°%)]|[0-9A-Za-zΦ]|[\s\S]/g)||[]).map(e=>e.length===1&&So[e]?So[e]:e).reverse().join("")}function Td(i){let t=0;for(let e of i.match(/[\u05d0-\u05ea"']+/g)||[])e=e.replace(/^["']+|["']+$/g,""),!(e.length<2||/["']/.test(e))&&(Ao.includes(e[0])&&(t-=3),md.includes(e[e.length-1])&&e.length>2&&(t-=1),Ao.includes(e[e.length-1])&&(t+=1));return t}function bo(i,t=""){let e=xd(vd(i));/iron/i.test(t)&&(e=e.replace(/;/g,"\u03A6"));let n=_d.test(t||""),r=[],s=Ed(e);if(Mo.test(s)&&r.push(s!==e||/%%1[2-5]\d/.test(i)?[s,"dos"]:[e,"uni"]),!Mo.test(e)&&n&&/[A-Za-z0-9]/.test(e)&&r.push([Ad(e),"kb"]),!r.length)return e.replace(/\s+/g," ").trim();let a=null;for(let[c,d]of r)for(let[u,h]of[[c,0],[Sd(c),1]]){let p=Td(u)+(d==="kb"&&n?1:0)+(h&&d==="dos"?1:0)-(h&&d==="uni"?1.5:0)-(d==="kb"&&h?5:0);(!a||p>a[0])&&(a=[p,u])}return a[1].replace(/\s+/g," ").trim()}var cn=Math.PI*2;function Ni(i,t,e,n,r,s){return[i,t,e,n,r,s]}var bd=Ni(1,0,0,1,0,0);function Fr(i,t){return[i[0]*t[0]+i[2]*t[1],i[1]*t[0]+i[3]*t[1],i[0]*t[2]+i[2]*t[3],i[1]*t[2]+i[3]*t[3],i[0]*t[4]+i[2]*t[5]+i[4],i[1]*t[4]+i[3]*t[5]+i[5]]}function Br(i,t,e){return[i[0]*t+i[2]*e+i[4],i[1]*t+i[3]*e+i[5]]}var wd=Ni(-1,0,0,1,0,0);function Di(i,t,e,n,r,s,a){for(;r<=n;)r+=cn;let c=r-n,d=Math.max(2,Math.min(96,Math.ceil(c/cn*64)));for(let u=0;u<=d;u++){let h=n+c*u/d;s.push(i+e*Math.cos(h),t+e*Math.sin(h))}return s}function wo(i,t,e,n,r,s){if(!r||Math.abs(r)<1e-9){s.push(e,n);return}let a=4*Math.atan(r),c=e-i,d=n-t,u=Math.hypot(c,d);if(u<1e-12){s.push(e,n);return}let h=u/(2*Math.sin(a/2)),p=(i+e)/2,_=(t+n)/2,g=h*Math.cos(a/2),x=-d/u,v=c/u,M=p+x*g,b=_+v*g,C=Math.atan2(t-b,i-M),A=Math.max(2,Math.min(48,Math.ceil(Math.abs(a)/cn*48)));for(let L=1;L<=A;L++){let U=C+a*L/A;s.push(M+Math.abs(h)*Math.cos(U)*Math.sign(h)*Math.sign(h),b+Math.abs(h)*Math.sin(U))}s.length-=A*2;let w=Math.hypot(i-M,t-b);for(let L=1;L<=A;L++){let U=C+a*L/A;s.push(M+w*Math.cos(U),b+w*Math.sin(U))}}function Co(i,t={}){let e=new Map;for(let A of i.tables.BLOCK_RECORD.entries)e.set(A.name,A);let n=new Map;for(let A of i.tables.STYLE?.entries||[])n.set(A.name,(A.font||"")+" "+(A.bigFont||""));let r=new Map;for(let A of i.tables.LAYER.entries)r.set(A.name,A);let s=i.tables.BLOCK_RECORD.entries.find(A=>/^\*model_space$/i.test(A.name)),a=i.entities;if(s){let A=a.filter(w=>w.ownerBlockRecordSoftId===s.handle);A.length&&(a=A)}let c=[],d=[],u=[],h={skipped:{},mline:0},p=0,_=t.maxPrims||2e6;function g(A,w,L,U,W,Z){if(L.length<4||c.length>_)return;let S={L:A,k:w,pts:L,c:U,g:W};Z&&Object.assign(S,Z),c.push(S)}function x(A,w){let L=new Array(w.length);for(let U=0;U<w.length;U+=2){let W=Br(A,w[U],w[U+1]);L[U]=W[0],L[U+1]=W[1]}return L}function v(A,w){return A.extrusionDirection&&A.extrusionDirection.z<-.5?Fr(w,wd):w}function M(A,w,L,U,W,Z){for(let S of A){if(S.isVisible===!1)continue;let z=S.layer;(z==="0"||!z)&&L&&(z=L);let H=r.get(z);if(!(H&&(H.off||H.frozen)))try{switch(S.type){case"LINE":{g(z,"p",x(w,[S.startPoint.x,S.startPoint.y,S.endPoint.x,S.endPoint.y]),!1,U);break}case"LWPOLYLINE":case"POLYLINE2D":case"POLYLINE3D":{let F=S.vertices||[];if(F.length<2)break;let Y=!!(S.flag&1)||S.closed===!0,q=[F[0].x,F[0].y],X=F.length;for(let B=0;B<(Y?X:X-1);B++){let V=F[B],J=F[(B+1)%X];wo(V.x,V.y,J.x,J.y,S.type==="POLYLINE3D"?0:V.bulge||0,q)}let O=S.type==="POLYLINE3D"?w:v(S,w);g(z,"p",x(O,q),Y,U),Y&&t.fillPolyLayers&&t.fillPolyLayers.has(z)&&g(z,"f",x(O,q),!0,U);break}case"ARC":{let F=Di(S.center.x,S.center.y,S.radius,S.startAngle,S.endAngle,[]),Y=v(S,w),q=Br(Y,S.center.x,S.center.y),X=Math.sqrt(Math.abs(Y[0]*Y[3]-Y[1]*Y[2]));g(z,"p",x(Y,F),!1,U,{arc:{cx:q[0],cy:q[1],r:S.radius*X}});break}case"CIRCLE":{let F=Di(S.center.x,S.center.y,S.radius,0,cn,[]);g(z,"p",x(v(S,w),F),!0,U);break}case"ELLIPSE":{let F=S.center,Y=S.majorAxisEndPoint,q=S.axisRatio,X=S.startAngle??0,O=S.endAngle??cn;for(;O<=X;)O+=cn;let B=48,V=[];for(let J=0;J<=B;J++){let nt=X+(O-X)*J/B,at=Math.cos(nt),gt=Math.sin(nt);V.push(F.x+Y.x*at-Y.y*q*gt,F.y+Y.y*at+Y.x*q*gt)}g(z,"p",x(w,V),Math.abs(O-X-cn)<1e-6,U);break}case"SPLINE":{let F=S.fitPoints&&S.fitPoints.length>1?S.fitPoints:S.controlPoints;if(F&&F.length>1){let Y=[];for(let q of F)Y.push(q.x,q.y);g(z,"p",x(w,Y),!1,U)}break}case"SOLID":case"TRACE":{let F=S.corner1&&[S.corner1,S.corner2,S.corner4||S.corner3,S.corner3];if(F&&F.every(Boolean)){let Y=[F[0].x,F[0].y,F[1].x,F[1].y,F[2].x,F[2].y,F[3].x,F[3].y];g(z,"f",x(v(S,w),Y),!0,U)}break}case"HATCH":{let F=v(S,w);for(let Y of S.boundaryPaths||[]){let q=[];if(Y.vertices){let X=Y.vertices;if(X.length<3)continue;q.push(X[0].x,X[0].y);for(let O=0;O<X.length;O++){let B=X[O],V=X[(O+1)%X.length];wo(B.x,B.y,V.x,V.y,Y.hasBulge&&B.bulge||0,q)}}else if(Y.edges){for(let X of Y.edges)if(X.type===1||X.start&&X.end)q.length||q.push(X.start.x,X.start.y),q.push(X.end.x,X.end.y);else if(X.type===2||X.radius!=null){let O=X.startAngle,B=X.endAngle;(Math.abs(O)>7||Math.abs(B)>7)&&(O*=Math.PI/180,B*=Math.PI/180);let V=[];if(X.isCCW===!1){Di(X.center.x,X.center.y,X.radius,-B,-O,V);let J=[];for(let nt=V.length-2;nt>=0;nt-=2)J.push(V[nt],V[nt+1]);V=J}else Di(X.center.x,X.center.y,X.radius,O,B,V);for(let J of V)q.push(J)}else if(X.controlPoints)for(let O of X.controlPoints)q.push(O.x,O.y);else if(X.center&&X.end){let O=X.startAngle,B=X.endAngle;for((Math.abs(O)>7||Math.abs(B)>7)&&(O*=Math.PI/180,B*=Math.PI/180);B<=O;)B+=cn;let V=X.lengthOfMinorAxis;for(let J=0;J<=24;J++){let nt=O+(B-O)*J/24,at=Math.cos(nt),gt=Math.sin(nt);q.push(X.center.x+X.end.x*at-X.end.y*V*gt,X.center.y+X.end.y*at+X.end.x*V*gt)}}}q.length>=6&&g(z,"f",x(F,q),!0,U,{pat:S.solidFill?"SOLID":S.patternName||"SOLID"})}break}case"TEXT":case"MTEXT":case"ATTRIB":{let F=bo(S.text,n.get(S.styleName)||S.styleName||"");if(!F)break;let Y=S.insertionPoint||S.startPoint;if(!Y)break;S.type==="TEXT"&&(S.halign||S.valign)&&S.endPoint&&(S.endPoint.x||S.endPoint.y)&&(Y=S.endPoint);let q=Br(S.type==="MTEXT"?w:v(S,w),Y.x,Y.y),X=Math.sqrt(Math.abs(w[0]*w[3]-w[1]*w[2])),O=q[0],B=q[1];if(S.type==="MTEXT"&&S.extentsWidth){let V=S.attachmentPoint||1,J=S.extentsWidth*X,nt=(S.extentsHeight||S.textHeight)*X,at=(V-1)%3,gt=Math.floor((V-1)/3);O+=(1-at)*J/2*1,B+=(gt-1)*nt/2*-1*-1,B+=gt===0?-nt/2:gt===2?nt/2:0}d.push({L:z,s:F,x:O,y:B,h:(S.textHeight||1)*X,g:U});break}case"INSERT":{let F=e.get(S.name);if(!F||W>10)break;let Y=F.basePoint||{x:0,y:0},q=S.rotation||0,X=S.xScale??1,O=S.yScale??1,B=Math.cos(q),V=Math.sin(q),J=Math.max(1,S.columnCount||1),nt=Math.max(1,S.rowCount||1),at=W===0?++p:U;W===0&&u.push({g:at,name:S.name,L:z});for(let gt=0;gt<J;gt++)for(let Tt=0;Tt<nt;Tt++){let At=gt*(S.columnSpacing||0),j=Tt*(S.rowSpacing||0),G=Ni(B*X,V*X,-V*O,B*O,S.insertionPoint.x+B*At-V*j,S.insertionPoint.y+V*At+B*j);G=Fr(G,Ni(1,0,0,1,-Y.x,-Y.y));let $=Fr(v(S,w),G);M(F.entities||[],$,z,at,W+1,S.name)}S.attribs&&M(S.attribs,w,z,at,W+1,S.name);break}case"MLINE":h.mline++;{let F=S.vertices;if(F&&F.length>1){let Y=[];for(let q of F){let X=q.vertex||q;Y.push(X.x,X.y)}g(z,"p",x(w,Y),!1,U,{mline:!0})}break}default:h.skipped[S.type]=(h.skipped[S.type]||0)+1}}catch{h.skipped["ERR_"+S.type]=(h.skipped["ERR_"+S.type]||0)+1}}}M(a,bd,null,0,0,null);let b=new Map,C=(A,w)=>{let L=b.get(A);if(!L){let U=r.get(A);L={name:A,color:U?U.colorIndex:7,rgb:U?U.color:null,n:0,fills:0,texts:0,inserts:0},b.set(A,L)}L[w]++};for(let A of c)C(A.L,A.k==="f"?"fills":"n");for(let A of d)C(A.L,"texts");for(let A of u)C(A.L,"inserts");return{prims:c,texts:d,inserts:u,layers:[...b.values()],stats:h,header:i.header}}var Cd=/(רחצה|מקלחת|שירותים|שרותים|שירות|wc|toilet|bath|shower|כביסה|laundry|מטבח|kitchen)/i,Id=/(ממ"ד|ממ״ד|ממד|ממ'ד|מרחב מוגן|מקלט|ממ"ק|ממ״ק|ממ"מ|shelter|safe room|mamad)/i,Pd=/(מרפסת|balcon|terrace|גג)/i,Rd=/(חניה|חנייה|חניון|parking|רמפה|ramp)/i,Io=/(סלון|מטבח|חדר|שינה|רחצה|ממ"ד|ממד|מרפסת|שירותים|שרותים|כביסה|מבואה|פרוזדור|מסדרון|הורים|ארונות|אוכל|מחסן|לובי|משרד|חניה|חניון|מעלית|מדרגות|room|kitchen|bath|bed|living|lobby|office|storage|corridor|parking|wc|toilet|stair|elev)/i;var zr={mm:.001,cm:.01,dm:.1,m:1,in:.0254,ft:.3048};function Ld(i,t){let e=1/0,n=1/0,r=-1/0,s=-1/0;for(let a of i){if(t&&!t(a))continue;let c=a.pts;for(let d=0;d<c.length;d+=2){let u=c[d],h=c[d+1];u<e&&(e=u),u>r&&(r=u),h<n&&(n=h),h>s&&(s=h)}}return e===1/0?null:[e,n,r,s]}var Gr=new WeakMap;function Yr(i,t){if(!t&&Gr.has(i)){let r=Gr.get(i);return r&&r.slice()}let e=0;for(let r of i)t&&!t(r)||(e+=r.pts.length>>1);let n=null;if(e){let r=new Float64Array(e),s=new Float64Array(e),a=0;for(let x of i){if(t&&!t(x))continue;let v=x.pts;for(let M=0;M+1<v.length;M+=2)r[a]=v[M],s[a++]=v[M+1]}r.sort(),s.sort();let c=(x,v)=>x[Math.min(x.length-1,Math.max(0,Math.floor(v*(x.length-1))))],d=c(r,.01),u=c(r,.99),h=c(s,.01),p=c(s,.99),_=(u-d)*.08,g=(p-h)*.08;n=[Math.max(r[0],d-_),Math.max(s[0],h-g),Math.min(r[e-1],u+_),Math.min(s[e-1],p+g)]}return t||Gr.set(i,n),n&&n.slice()}function Dd(i){if(!i)return null;let t=i.match(/(?:^|[^\d])(\d{2,3})\s*[_xX×\/]\s*(\d{2,3})(?:\s*[_xX×\/]\s*(\d{3}))?(?!\d)/);if(!t)return null;let e=+t[1],n=+t[2],r=t[3]?+t[3]:null,s=r||n;return s>=180&&s<=600?{w:r?e+n:e,h:s}:null}function Ui(i,t,e,n,r,s){let{W:a,H:c,r:d,ox:u,oy:h,a:p}=i,_=(t-u)/d,g=(e-h)/d,x=(n-u)/d,v=(r-h)/d,M=Math.hypot(x-_,v-g),b=Math.max(1,Math.ceil(M*2)),C=M>0?(x-_)/M*.6:0,A=M>0?(v-g)/M*.6:0;_-=C,g-=A,x+=C,v+=A;let w=-1,L=-1;for(let U=0;U<=b+2;U++){let W=U/(b+2),Z=Math.floor(_+(x-_)*W),S=Math.floor(g+(v-g)*W);Z===w&&S===L||(w>=0&&Z!==w&&S!==L&&w>=0&&w<a&&S>=0&&S<c&&(p[S*a+w]=s),Z>=0&&Z<a&&S>=0&&S<c&&(p[S*a+Z]=s),w=Z,L=S)}}function kr(i,t,e,n){let{W:r,H:s,r:a,ox:c,oy:d}=i,u=n||i.a,h=1/0,p=-1/0;for(let v of t)for(let M=1;M<v.length;M+=2)v[M]<h&&(h=v[M]),v[M]>p&&(p=v[M]);let _=Math.max(0,Math.floor((h-d)/a)),g=Math.min(s-1,Math.ceil((p-d)/a)),x=[];for(let v=_;v<=g;v++){let M=d+(v+.5)*a;x.length=0;for(let b of t){let C=b.length/2;for(let A=0;A<C;A++){let w=b[2*A],L=b[2*A+1],U=b[(2*A+2)%(2*C)],W=b[(2*A+3)%(2*C)];(L<=M&&W>M||W<=M&&L>M)&&x.push(w+(M-L)/(W-L)*(U-w))}}x.sort((b,C)=>b-C);for(let b=0;b+1<x.length;b+=2){let C=Math.max(0,Math.round((x[b]-c)/a)),A=Math.min(r-1,Math.round((x[b+1]-c)/a)-1);for(let w=C;w<=A;w++)u[v*r+w]=e}}}function Po(i){let t=0,e=i.length/2;for(let n=0;n<e;n++){let r=(n+1)%e;t+=i[2*n]*i[2*r+1]-i[2*r]*i[2*n+1]}return t/2}function Nd(i,t=!0){let e=0,n=i.length/2;for(let r=0;r<(t?n:n-1);r++){let s=(r+1)%n;e+=Math.hypot(i[2*s]-i[2*r],i[2*s+1]-i[2*r+1])}return e}function Oi(i,t,e){let n=new Float32Array(t*e),r=1e9;for(let a=0;a<t*e;a++)n[a]=i[a]?0:r;let s=1.4142;for(let a=0;a<e;a++){let c=a*t;for(let d=0;d<t;d++){let u=c+d,h=n[u];if(!h)continue;let p;d>0&&(p=n[u-1]+1)<h&&(h=p),a>0&&((p=n[u-t]+1)<h&&(h=p),d>0&&(p=n[u-t-1]+s)<h&&(h=p),d<t-1&&(p=n[u-t+1]+s)<h&&(h=p)),n[u]=h}}for(let a=e-1;a>=0;a--){let c=a*t;for(let d=t-1;d>=0;d--){let u=c+d,h=n[u];if(!h)continue;let p;d<t-1&&(p=n[u+1]+1)<h&&(h=p),a<e-1&&((p=n[u+t]+1)<h&&(h=p),d<t-1&&(p=n[u+t+1]+s)<h&&(h=p),d>0&&(p=n[u+t-1]+s)<h&&(h=p)),n[u]=h}}return n}function Wr(i,t,e){let n=i*t,r=new Int32Array(n),s=new Int32Array(1024),a=1,c=h=>{let p=h;for(;s[p]!==p;)p=s[p];for(;s[h]!==p;){let _=s[h];s[h]=p,h=_}return p};for(let h=0,p=0;h<t;h++)for(let _=0;_<i;_++,p++){if(!e[p])continue;let g=_>0?r[p-1]:0,x=h>0?r[p-i]:0;if(!g&&!x){if(a>=s.length){let v=new Int32Array(s.length*2);v.set(s),s=v}s[a]=a,r[p]=a++}else if(!x)r[p]=g;else if(!g)r[p]=x;else{let v=c(g),M=c(x);v!==M&&(v<M?s[M]=v:s[v]=M),r[p]=v<M?v:M}}let d=new Int32Array(a),u=[null];for(let h=0,p=0;h<t;h++)for(let _=0;_<i;_++,p++){let g=r[p];if(!g)continue;let x=c(g),v=d[x],M;v?M=u[v]:(v=d[x]=u.length,M={id:v,n:0,i0:1e9,j0:1e9,i1:-1,j1:-1,border:!1,seed:p,sx:0,sy:0},u.push(M)),r[p]=v,M.n++,M.sx+=_,M.sy+=h,_<M.i0&&(M.i0=_),_>M.i1&&(M.i1=_),h<M.j0&&(M.j0=h),h>M.j1&&(M.j1=h),(_===0||h===0||_===i-1||h===t-1)&&(M.border=!0)}return{lab:r,comps:u}}var Ro=(i,t)=>{let e=new Uint8Array(i);for(let n=0;n<i;n++)t(n)&&(e[n]=1);return e};function Lo(i,t,e,n=()=>{}){let r=zr[e.unit]||1,s=e.region,a=P=>{if(!s)return!0;let k=P.pts;for(let K=0;K<k.length;K+=2)if(k[K]>=s[0]&&k[K]<=s[2]&&k[K+1]>=s[1]&&k[K+1]<=s[3])return!0;return!1},c=P=>{let k=t.get(P.L)||"ignore";if(P.g&&e.blockRole){let K=e.blockRole.get(P.g);K&&(k==="lines"||k==="ignore"||k==="wall"||k==="column")&&(k=K)}return k},d=[];for(let P of i.prims){if(!a(P))continue;let k=c(P);if(k==="ignore")continue;let K=new Float64Array(P.pts.length);for(let st=0;st<K.length;st++)K[st]=P.pts[st]*r;d.push({role:k,k:P.k,pts:K,c:P.c,g:P.g,pat:P.pat,arc:P.arc?{cx:P.arc.cx*r,cy:P.arc.cy*r,r:P.arc.r*r}:null,L:P.L})}let u=[];for(let P of i.texts)(t.get(P.L)||"ignore")==="text"&&(s&&!(P.x>=s[0]&&P.x<=s[2]&&P.y>=s[1]&&P.y<=s[3])||u.push({s:P.s,x:P.x*r,y:P.y*r,h:P.h*r}));let h=d.filter(P=>P.role==="wall"||P.role==="column");if(!h.length)return{error:'\u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05D5 \u05E7\u05D9\u05E8\u05D5\u05EA. \u05E6\u05E8\u05D9\u05DA \u05DC\u05E1\u05DE\u05DF \u05DC\u05E4\u05D7\u05D5\u05EA \u05E9\u05DB\u05D1\u05D4 \u05D0\u05D7\u05EA \u05D1\u05EA\u05D5\u05E8 "\u05E7\u05D9\u05E8\u05D5\u05EA".'};let p=d.filter(P=>P.role==="wall"||P.role==="column"||P.role==="railing"),_=Yr(p),g=Ld(p);_=[Math.max(g[0],_[0]),Math.max(g[1],_[1]),Math.min(g[2],_[2]),Math.min(g[3],_[3])];let x=1;_=[_[0]-x,_[1]-x,_[2]+x,_[3]+x];let v=(_[2]-_[0])*(_[3]-_[1]),M=e.maxCells||14e6,b=Math.max(e.res||.025,Math.sqrt(v/M));b=Math.ceil(b*1e3)/1e3;let C=Math.ceil((_[2]-_[0])/b),A=Math.ceil((_[3]-_[1])/b),w=C*A;n(`\u05E8\u05E9\u05EA ${C}\xD7${A} \u05D1\u05E8\u05D6\u05D5\u05DC\u05D5\u05E6\u05D9\u05D4 ${Math.round(b*1e3)/10} \u05E1"\u05DE`);let L={W:C,H:A,r:b,ox:_[0],oy:_[1],a:null},U=new Uint8Array(w);L.a=U;let W=new Uint8Array(w),Z=new Map,S=["","concrete","block","diaphragm","gypsum","plain"],z=e.maxWall||.6,H=0;for(let P of h)if(P.k==="f"){let k=Math.abs(Po(P.pts)),K=Nd(P.pts),st=K>0?2*k/K:0;if(P.role==="wall"&&st>Math.max(z*2,1.2)){H++;continue}kr(L,[P.pts],1);let dt=P.role==="column"?"concrete":e.patMat&&e.patMat.get(P.pat)||"plain",lt=S.indexOf(dt);lt>0&&kr(L,[P.pts],lt,W)}else{let k=P.pts,K=k.length/2;for(let st=0;st<K-1;st++)Ui(L,k[2*st],k[2*st+1],k[2*st+2],k[2*st+3],1);P.c&&K>2&&Ui(L,k[2*K-2],k[2*K-1],k[0],k[1],1),P.role==="column"&&P.c&&K>2&&Math.abs(Po(P.pts))<25&&kr(L,[P.pts],1)}{let P=Oi(U,C,A),{lab:k,comps:K}=Wr(C,A,Ro(w,pt=>!U[pt])),st=z/b/2+.75,dt=new Float32Array(K.length);for(let pt=0;pt<w;pt++){let bt=k[pt];bt&&P[pt]>dt[bt]&&(dt[bt]=P[pt])}let lt=0;for(let pt=0;pt<w;pt++){let bt=k[pt];bt&&!K[bt].border&&dt[bt]<=st&&(U[pt]=1,lt++)}n(`\u05DE\u05D9\u05DC\u05D5\u05D9 \u05E7\u05D9\u05E8\u05D5\u05EA \u05DB\u05E4\u05D5\u05DC\u05D9\u05DD: ${lt} \u05EA\u05D0\u05D9\u05DD`)}for(let P=0;P<3;P++)for(let k=0;k<w;k++){if(!U[k]||W[k])continue;let K=k%C,st=K>0&&W[k-1]||K<C-1&&W[k+1]||k>=C&&W[k-C]||k+C<w&&W[k+C];st&&(W[k]=st)}let F=new Uint8Array(w);L.a=F;for(let P of d)if(P.role==="railing"){let k=P.pts,K=k.length/2;for(let st=0;st<K-1;st++)Ui(L,k[2*st],k[2*st+1],k[2*st+2],k[2*st+3],1);P.c&&Ui(L,k[2*K-2],k[2*K-1],k[0],k[1],1)}for(let P=0;P<w;P++)U[P]&&(F[P]=0);let Y=new Map,q=new Map(i.inserts.map(P=>[P.g,P.name])),X=0;for(let P of d){if(P.role!=="door"&&P.role!=="window")continue;let k=P.g?"g"+P.g+P.role:"l"+X+++P.role,K=Y.get(k);K||(K={type:P.role,prims:[],box:[1/0,1/0,-1/0,-1/0],name:P.g?q.get(P.g):null},Y.set(k,K)),K.prims.push(P);let st=P.pts;for(let dt=0;dt<st.length;dt+=2)K.box[0]=Math.min(K.box[0],st[dt]),K.box[1]=Math.min(K.box[1],st[dt+1]),K.box[2]=Math.max(K.box[2],st[dt]),K.box[3]=Math.max(K.box[3],st[dt+1])}let O=[],B=[];for(let[P,k]of Y)(P[0]==="l"?B:O).push(k);B.sort((P,k)=>P.box[0]-k.box[0]);let V=new Uint8Array(B.length);for(let P=0;P<B.length;P++){if(V[P])continue;let k=B[P];V[P]=1;let K=!0;for(;K;){K=!1;for(let st=P+1;st<B.length;st++){if(V[st])continue;let dt=B[st];if(dt.type===k.type){if(dt.box[0]>k.box[2]+.05)break;dt.box[0]<=k.box[2]+.05&&dt.box[2]>=k.box[0]-.05&&dt.box[1]<=k.box[3]+.05&&dt.box[3]>=k.box[1]-.05&&(V[st]=1,k.prims.push(...dt.prims),k.box=[Math.min(k.box[0],dt.box[0]),Math.min(k.box[1],dt.box[1]),Math.max(k.box[2],dt.box[2]),Math.max(k.box[3],dt.box[3])],K=!0)}}}O.push(k)}let J=new Int32Array(w),nt=[],at=[[1,0,1],[0,1,1],[1,1,Math.SQRT2],[1,-1,Math.SQRT2]],gt=e.maxOpening||3.2,Tt=Math.ceil(.8/b),At=(P,k,K,st,dt)=>{let lt=st-k>=dt-K,pt=lt?k:K,bt=lt?st:dt,Yt=lt?K:k,Bt=lt?dt:st;if(bt-pt<3)return;let zt=(Nt,Lt)=>lt?Lt*C+Nt:Nt*C+Lt,Xt=(Nt,Lt)=>lt?Nt>=0&&Nt<C&&Lt>=0&&Lt<A:Lt>=0&&Lt<C&&Nt>=0&&Nt<A;for(let Nt of[-1,1]){let Lt=[];for(let $t=pt+1;$t<=bt-1;$t++){let Vt=Nt<0?Yt-1:Bt+1,Zt=!1,Qt=[];for(;Qt.length<=Tt&&Xt($t,Vt);){let fe=zt($t,Vt);if(J[fe]&&J[fe]!==P)break;if(!U[fe]&&!F[fe]&&!J[fe]){Zt=!0;break}Qt.push(fe),Vt+=Nt}Lt.push(Zt?Qt:null)}let wt=Lt.filter($t=>$t);if(!(wt.length<Lt.length*.6||!wt.some($t=>$t.length)))for(let $t of wt)for(let Vt of $t)U[Vt]=0,F[Vt]=0,J[Vt]=P}};for(let P of O){let k=P.box[2]-P.box[0],K=P.box[3]-P.box[1];if(Math.max(k,K)<.25||Math.max(k,K)>12)continue;let st=P.prims.filter(Ct=>Ct.arc&&Ct.arc.r>.25&&Ct.arc.r<2).map(Ct=>Ct.arc.r),dt=Math.max(k,K);P.type==="door"&&st.length&&(st.sort((Ct,Dt)=>Dt-Ct),dt=st.length>=2&&st[1]>.25?st[0]+st[1]:st[0]);let lt=Math.min(gt,dt+.12),pt=.3,bt=Math.max(0,Math.floor((P.box[0]-pt-L.ox)/b)),Yt=Math.min(C-1,Math.ceil((P.box[2]+pt-L.ox)/b)),Bt=Math.max(0,Math.floor((P.box[1]-pt-L.oy)/b)),zt=Math.min(A-1,Math.ceil((P.box[3]+pt-L.oy)/b)),Xt=nt.length+1,Nt=0,Lt=1e9,wt=1e9,$t=-1,Vt=-1,Zt=lt/b,Qt=Yt-bt+1,fe=zt-Bt+1,pe=new Uint8Array(Qt*fe),Oe=(z+.1)/b;for(let[Ct,Dt,le]of at){if(Ct&&Dt){let Gt=!1;for(let Wt=Bt;Wt<=zt&&!Gt;Wt++)for(let re=bt;re<=Yt;re++)if(J[Wt*C+re]===-Xt){Gt=!0;break}if(Gt)continue}let vt=Math.ceil(Zt/le);pe.fill(0);for(let Gt=Bt;Gt<=zt;Gt++)for(let Wt=bt;Wt<=Yt;Wt++){let re=Gt*C+Wt;if(U[re]||J[re])continue;let ge=0,jt=0,te=!1,Xe=!1;for(let se=1;se<=vt;se++){let Pe=Wt+Ct*se,Be=Gt+Dt*se;if(Pe<0||Be<0||Pe>=C||Be>=A)break;if(U[Be*C+Pe]){te=!0,ge=se;break}}if(te){for(let se=1;se<=vt-ge+1;se++){let Pe=Wt-Ct*se,Be=Gt-Dt*se;if(Pe<0||Be<0||Pe>=C||Be>=A)break;if(U[Be*C+Pe]){Xe=!0,jt=se;break}}!Xe||(ge+jt-1)*le>Zt||(pe[(Gt-Bt)*Qt+(Wt-bt)]=1)}}let Ie=-Dt,be=Ct;for(let Gt=Bt;Gt<=zt;Gt++)for(let Wt=bt;Wt<=Yt;Wt++){if(!pe[(Gt-Bt)*Qt+(Wt-bt)])continue;let re=1;for(let ge of[1,-1]){let jt=Wt+Ie*ge,te=Gt+be*ge;for(;jt>=bt&&te>=Bt&&jt<=Yt&&te<=zt&&pe[(te-Bt)*Qt+(jt-bt)]&&(re++,jt+=Ie*ge,te+=be*ge,!(re>Oe*2)););}re*le<=Oe&&(J[Gt*C+Wt]=-Xt)}}for(let Ct=Bt;Ct<=zt;Ct++)for(let Dt=bt;Dt<=Yt;Dt++){let le=Ct*C+Dt;J[le]===-Xt&&(J[le]=Xt,Nt++,Dt<Lt&&(Lt=Dt),Dt>$t&&($t=Dt),Ct<wt&&(wt=Ct),Ct>Vt&&(Vt=Ct))}P.type==="door"&&Nt&&At(Xt,Lt,wt,$t,Vt);let Te=Dd(P.name),He=null;Te&&(He=Te.h*.01);let Fe=[];if(P.type==="door")for(let Ct of P.prims){if(!Ct.arc||Ct.arc.r<.3||Ct.arc.r>1.8)continue;let Dt=Ct.pts,le=Dt.length/2,vt=[[Dt[0],Dt[1]],[Dt[2*le-2],Dt[2*le-1]]],Ie=([re,ge])=>{let jt=0;for(let te=.2;te<=.8;te+=.2){let Xe=Math.floor((Ct.arc.cx+(re-Ct.arc.cx)*te-L.ox)/b),se=Math.floor((Ct.arc.cy+(ge-Ct.arc.cy)*te-L.oy)/b);Xe>=0&&se>=0&&Xe<C&&se<A&&J[se*C+Xe]===Xt&&jt++}return jt},be=Ie(vt[0]),Gt=Ie(vt[1]),Wt=be>Gt?vt[1]:Gt>be?vt[0]:null;Wt&&Fe.push([Ct.arc.cx,Ct.arc.cy,Wt[0],Wt[1]])}nt.push({type:P.type,n:Nt,name:P.name,h:He,w:Nt?Math.max($t-Lt+1,Vt-wt+1)*b:0,leaves:Fe,cx:(P.box[0]+P.box[2])/2,cy:(P.box[1]+P.box[3])/2})}n(`\u05E4\u05EA\u05D7\u05D9\u05DD: ${nt.filter(P=>P.type==="door"&&P.n).length} \u05D3\u05DC\u05EA\u05D5\u05EA, ${nt.filter(P=>P.type==="window"&&P.n).length} \u05D7\u05DC\u05D5\u05E0\u05D5\u05EA`);let j=new Uint8Array(w),G=new Uint8Array(w);for(let P=0;P<w;P++)U[P]||J[P]>0||F[P]?j[P]=1:G[P]=1;let $=Wr(C,A,G),D=.6/(b*b),ot=0,ft=0,Q=[];for(let P of $.comps)P&&(P.border?ft+=P.n:ot+=P.n);let yt=$.lab,xt=new Int32Array($.comps.length).fill(-1);for(let P of $.comps)!P||P.border||P.n<D||(xt[P.id]=Q.length,Q.push({id:Q.length,comp:P.id,n:P.n,area:P.n*b*b,cx:L.ox+(P.sx/P.n+.5)*b,cy:L.oy+(P.sy/P.n+.5)*b,texts:[],name:"",ceil:null,box:[P.i0,P.j0,P.i1,P.j1]}));for(let P of u){let k=Math.floor((P.x-L.ox)/b),K=Math.floor((P.y-L.oy)/b);if(k<0||K<0||k>=C||K>=A)continue;let st=xt[yt[K*C+k]];st>=0&&Q[st].texts.push(P)}for(let P of Q){let k=P.texts.filter(K=>K.s.trim().length>=2&&/[a-zA-Z֐-׿]/.test(K.s)&&!/^\s*[\d.,]+\s*(m2|מ"ר|מ״ר|sqm)?\s*$/i.test(K.s)&&!/^(a|s|f)\s?=/i.test(K.s));if(k.sort((K,st)=>Io.test(st.s)-Io.test(K.s)||/[\u0590-\u05FF]/.test(st.s)-/[\u0590-\u05FF]/.test(K.s)||st.h-K.h),P.name=k.length?k[0].s.slice(0,40):"",P.texts.length){let K=k[0]||P.texts[0];P.lx=K.x,P.ly=K.y}P.kind=Id.test(P.name)?"mamad":Cd.test(P.name)?"wet":Pd.test(P.name)?"balc":Rd.test(P.name)?"park":"dry"}let _t=new Uint8Array(w),ct=!1;{let P=Oi(j,C,A),k=(e.closeR??2)/b,K=Wr(C,A,Ro(w,pt=>P[pt]>k)),st=new Uint8Array(w);for(let pt=0;pt<w;pt++){let bt=K.lab[pt];bt&&K.comps[bt].border&&(st[pt]=1)}let dt=Oi(st,C,A);for(let pt=0;pt<w;pt++)_t[pt]=dt[pt]>k+.5||yt[pt]&&!$.comps[yt[pt]].border?1:0;let lt=0;for(let pt=0;pt<w;pt++)lt+=_t[pt];lt<50&&(ct=!0,_t.fill(1))}let St={};{let P=new Uint8Array(w);for(let K=0;K<w;K++)P[K]=U[K]?0:1;let k=Oi(P,C,A);for(let K=1;K<A-1;K++)for(let st=1;st<C-1;st++){let dt=K*C+st,lt=k[dt];if(lt&&(lt>=k[dt-1]&&lt>=k[dt+1]&&lt>k[dt-1]-.01&&(k[dt-1]<lt||k[dt+1]<lt)||lt>=k[dt-C]&&lt>=k[dt+C]&&(k[dt-C]<lt||k[dt+C]<lt))){let pt=Math.round((2*lt-1)*b*100/5)*5;pt>0&&pt<=100&&(St[pt]=(St[pt]||0)+1)}}for(let K of Q){if(K.kind!=="mamad")continue;let st=K.comp,dt=[],lt=0,[pt,bt,Yt,Bt]=K.box;for(let zt=Math.max(1,bt-1);zt<=Math.min(A-2,Bt+1);zt++)for(let Xt=Math.max(1,pt-1);Xt<=Math.min(C-2,Yt+1);Xt++){let Nt=zt*C+Xt;if(yt[Nt]===st)for(let[Lt,wt]of[[1,0],[-1,0],[0,1],[0,-1]]){let $t=Nt+Lt+wt*C;if(!U[$t])continue;let Vt=0,Zt=Xt+Lt,Qt=zt+wt;for(;Zt>=0&&Qt>=0&&Zt<C&&Qt<A&&U[Qt*C+Zt]&&Vt<200;)Vt++,Zt+=Lt,Qt+=wt;dt.push(Vt*b),lt++}}dt.sort((zt,Xt)=>zt-Xt),K.wallMin=dt.length?dt[Math.floor(dt.length*.1)]:null}}return{G:{W:C,H:A,r:b,ox:L.ox,oy:L.oy},wall:U,wmat:W,MATS:S,rail:F,open:J,ops:nt,rooms:Q,roomLab:yt,roomOf:xt,floor:_t,fallback:ct,thick:St,hatchSkipped:H,texts:u,prims:d,box:_}}var Do=0,No=1,Uo=2,Oo=3,Fo=4,Bo=5,Go=6,ko=7;var fa=300;var Wo=1e3,Fi=1001,zo=1002;var Ud=1006;var Od=1008;var Fd=1009;var Bd=1015;var Gd=1023;var Qi=2300,ls=2301,Vr=2302,Yo=2400,Vo=2401,Ho=2402;var pa="",ze="srgb",_a="srgb-linear",ma="linear",cs="srgb";var Xo=35044;var Bi=2e3,$o=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kd=Math.PI/180,jp=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[n&255]+_e[n>>8&255]+_e[n>>16&255]+_e[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Wd(i,t){return(i%t+t)%t}function Hr(i,t,e){return(1-e)*i+e*t}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var he=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class i{constructor(t,e,n,r,s,a,c,d,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,c,d,u)}set(t,e,n,r,s,a,c,d,u){let h=this.elements;return h[0]=t,h[1]=r,h[2]=c,h[3]=e,h[4]=s,h[5]=d,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],c=n[3],d=n[6],u=n[1],h=n[4],p=n[7],_=n[2],g=n[5],x=n[8],v=r[0],M=r[3],b=r[6],C=r[1],A=r[4],w=r[7],L=r[2],U=r[5],W=r[8];return s[0]=a*v+c*C+d*L,s[3]=a*M+c*A+d*U,s[6]=a*b+c*w+d*W,s[1]=u*v+h*C+p*L,s[4]=u*M+h*A+p*U,s[7]=u*b+h*w+p*W,s[2]=_*v+g*C+x*L,s[5]=_*M+g*A+x*U,s[8]=_*b+g*w+x*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],u=t[7],h=t[8];return e*a*h-e*c*u-n*s*h+n*c*d+r*s*u-r*a*d}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],u=t[7],h=t[8],p=h*a-c*u,_=c*d-h*s,g=u*s-a*d,x=e*p+n*_+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=p*v,t[1]=(r*u-h*n)*v,t[2]=(c*n-r*a)*v,t[3]=_*v,t[4]=(h*e-r*d)*v,t[5]=(r*s-c*e)*v,t[6]=g*v,t[7]=(n*d-u*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,c){let d=Math.cos(s),u=Math.sin(s);return this.set(n*d,n*u,-n*(d*a+u*c)+a+t,-r*u,r*d,-r*(-u*a+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xr=new Pt;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ue={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===cs&&(i.r=nn(i.r),i.g=nn(i.g),i.b=nn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===cs&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pa?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ko=[.64,.33,.3,.6,.15,.06],Zo=[.2126,.7152,.0722],Jo=[.3127,.329],Qo=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jo=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue.define({[_a]:{primaries:Ko,whitePoint:Jo,transfer:ma,toXYZ:Qo,fromXYZ:jo,luminanceCoefficients:Zo,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Ko,whitePoint:Jo,transfer:cs,toXYZ:Qo,fromXYZ:jo,luminanceCoefficients:Zo,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var Cn,ds=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cn===void 0&&(Cn=qo("canvas")),Cn.width=t.width,Cn.height=t.height;let n=Cn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=nn(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(nn(e[n]/255)*255):e[n]=nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,us=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,c=r.length;a<c;a++)r[a].isDataTexture?s.push($r(r[a].image)):s.push($r(r[a]))}else s=$r(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function $r(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ds.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,ci=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,r=Fi,s=Ud,a=Od,c=Gd,d=Fd,u=i.DEFAULT_ANISOTROPY,h=pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=rr(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=d,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wo:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wo:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=fa;ci.DEFAULT_ANISOTROPY=1;var di=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,d=t.elements,u=d[0],h=d[4],p=d[8],_=d[1],g=d[5],x=d[9],v=d[2],M=d[6],b=d[10];if(Math.abs(h-_)<.01&&Math.abs(p-v)<.01&&Math.abs(x-M)<.01){if(Math.abs(h+_)<.1&&Math.abs(p+v)<.1&&Math.abs(x+M)<.1&&Math.abs(u+g+b-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(u+1)/2,w=(g+1)/2,L=(b+1)/2,U=(h+_)/4,W=(p+v)/4,Z=(x+M)/4;return A>w&&A>L?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=U/n,s=W/n):w>L?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=U/r,s=Z/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=W/s,r=Z/s),this.set(n,r,s,e),this}let C=Math.sqrt((M-x)*(M-x)+(p-v)*(p-v)+(_-h)*(_-h));return Math.abs(C)<.001&&(C=1),this.x=(M-x)/C,this.y=(p-v)/C,this.z=(_-h)/C,this.w=Math.acos((u+g+b-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var pn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,c){let d=n[r+0],u=n[r+1],h=n[r+2],p=n[r+3],_=s[a+0],g=s[a+1],x=s[a+2],v=s[a+3];if(c===0){t[e+0]=d,t[e+1]=u,t[e+2]=h,t[e+3]=p;return}if(c===1){t[e+0]=_,t[e+1]=g,t[e+2]=x,t[e+3]=v;return}if(p!==v||d!==_||u!==g||h!==x){let M=1-c,b=d*_+u*g+h*x+p*v,C=b>=0?1:-1,A=1-b*b;if(A>Number.EPSILON){let L=Math.sqrt(A),U=Math.atan2(L,b*C);M=Math.sin(M*U)/L,c=Math.sin(c*U)/L}let w=c*C;if(d=d*M+_*w,u=u*M+g*w,h=h*M+x*w,p=p*M+v*w,M===1-c){let L=1/Math.sqrt(d*d+u*u+h*h+p*p);d*=L,u*=L,h*=L,p*=L}}t[e]=d,t[e+1]=u,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,s,a){let c=n[r],d=n[r+1],u=n[r+2],h=n[r+3],p=s[a],_=s[a+1],g=s[a+2],x=s[a+3];return t[e]=c*x+h*p+d*g-u*_,t[e+1]=d*x+h*_+u*p-c*g,t[e+2]=u*x+h*g+c*_-d*p,t[e+3]=h*x-c*p-d*_-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,a=t._order,c=Math.cos,d=Math.sin,u=c(n/2),h=c(r/2),p=c(s/2),_=d(n/2),g=d(r/2),x=d(s/2);switch(a){case"XYZ":this._x=_*h*p+u*g*x,this._y=u*g*p-_*h*x,this._z=u*h*x+_*g*p,this._w=u*h*p-_*g*x;break;case"YXZ":this._x=_*h*p+u*g*x,this._y=u*g*p-_*h*x,this._z=u*h*x-_*g*p,this._w=u*h*p+_*g*x;break;case"ZXY":this._x=_*h*p-u*g*x,this._y=u*g*p+_*h*x,this._z=u*h*x+_*g*p,this._w=u*h*p-_*g*x;break;case"ZYX":this._x=_*h*p-u*g*x,this._y=u*g*p+_*h*x,this._z=u*h*x-_*g*p,this._w=u*h*p+_*g*x;break;case"YZX":this._x=_*h*p+u*g*x,this._y=u*g*p+_*h*x,this._z=u*h*x-_*g*p,this._w=u*h*p-_*g*x;break;case"XZY":this._x=_*h*p-u*g*x,this._y=u*g*p-_*h*x,this._z=u*h*x+_*g*p,this._w=u*h*p+_*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],c=e[5],d=e[9],u=e[2],h=e[6],p=e[10],_=n+c+p;if(_>0){let g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(h-d)*g,this._y=(s-u)*g,this._z=(a-r)*g}else if(n>c&&n>p){let g=2*Math.sqrt(1+n-c-p);this._w=(h-d)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+u)/g}else if(c>p){let g=2*Math.sqrt(1+c-n-p);this._w=(s-u)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(d+h)/g}else{let g=2*Math.sqrt(1+p-n-c);this._w=(a-r)/g,this._x=(s+u)/g,this._y=(d+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,a=t._w,c=e._x,d=e._y,u=e._z,h=e._w;return this._x=n*h+a*c+r*u-s*d,this._y=r*h+a*d+s*c-n*u,this._z=s*h+a*u+n*d-r*c,this._w=a*h-n*c-r*d-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,a=this._w,c=a*t._w+n*t._x+r*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let d=1-c*c;if(d<=Number.EPSILON){let g=1-e;return this._w=g*a+e*this._w,this._x=g*n+e*this._x,this._y=g*r+e*this._y,this._z=g*s+e*this._z,this.normalize(),this}let u=Math.sqrt(d),h=Math.atan2(u,c),p=Math.sin((1-e)*h)/u,_=Math.sin(e*h)/u;return this._w=a*p+this._w*_,this._x=n*p+this._x*_,this._y=r*p+this._y*_,this._z=s*p+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ta.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ta.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,c=t.z,d=t.w,u=2*(a*r-c*n),h=2*(c*e-s*r),p=2*(s*n-a*e);return this.x=e+d*u+a*p-c*h,this.y=n+d*h+c*u-s*p,this.z=r+d*p+s*h-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,a=e.x,c=e.y,d=e.z;return this.x=r*d-s*c,this.y=s*a-n*d,this.z=n*c-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qr=new et,ta=new pn,En=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ge.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ge.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ge.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,c=s.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,Ge):Ge.fromBufferAttribute(s,a),Ge.applyMatrix4(t.matrixWorld),this.expandByPoint(Ge);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gi.copy(n.boundingBox)),Gi.applyMatrix4(t.matrixWorld),this.union(Gi)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ge),Ge.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ri),ki.subVectors(this.max,ri),In.subVectors(t.a,ri),Pn.subVectors(t.b,ri),Rn.subVectors(t.c,ri),dn.subVectors(Pn,In),un.subVectors(Rn,Pn),yn.subVectors(In,Rn);let e=[0,-dn.z,dn.y,0,-un.z,un.y,0,-yn.z,yn.y,dn.z,0,-dn.x,un.z,0,-un.x,yn.z,0,-yn.x,-dn.y,dn.x,0,-un.y,un.x,0,-yn.y,yn.x,0];return!Kr(e,In,Pn,Rn,ki)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,In,Pn,Rn,ki))?!1:(Wi.crossVectors(dn,un),e=[Wi.x,Wi.y,Wi.z],Kr(e,In,Pn,Rn,ki))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ge).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ge).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qe=[new et,new et,new et,new et,new et,new et,new et,new et],Ge=new et,Gi=new En,In=new et,Pn=new et,Rn=new et,dn=new et,un=new et,yn=new et,ri=new et,ki=new et,Wi=new et,vn=new et;function Kr(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){vn.fromArray(i,s);let c=r.x*Math.abs(vn.x)+r.y*Math.abs(vn.y)+r.z*Math.abs(vn.z),d=t.dot(vn),u=e.dot(vn),h=n.dot(vn);if(Math.max(-Math.max(d,u,h),Math.min(d,u,h))>c)return!1}return!0}var Hd=new En,si=new et,Zr=new et,hs=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;si.subVectors(t,this.center);let e=si.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(si,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(si.copy(t.center).add(Zr)),this.expandByPoint(si.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var rn=class i{constructor(t,e,n,r,s,a,c,d,u,h,p,_,g,x,v,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,c,d,u,h,p,_,g,x,v,M)}set(t,e,n,r,s,a,c,d,u,h,p,_,g,x,v,M){let b=this.elements;return b[0]=t,b[4]=e,b[8]=n,b[12]=r,b[1]=s,b[5]=a,b[9]=c,b[13]=d,b[2]=u,b[6]=h,b[10]=p,b[14]=_,b[3]=g,b[7]=x,b[11]=v,b[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Ln.setFromMatrixColumn(t,0).length(),s=1/Ln.setFromMatrixColumn(t,1).length(),a=1/Ln.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),c=Math.sin(n),d=Math.cos(r),u=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let _=a*h,g=a*p,x=c*h,v=c*p;e[0]=d*h,e[4]=-d*p,e[8]=u,e[1]=g+x*u,e[5]=_-v*u,e[9]=-c*d,e[2]=v-_*u,e[6]=x+g*u,e[10]=a*d}else if(t.order==="YXZ"){let _=d*h,g=d*p,x=u*h,v=u*p;e[0]=_+v*c,e[4]=x*c-g,e[8]=a*u,e[1]=a*p,e[5]=a*h,e[9]=-c,e[2]=g*c-x,e[6]=v+_*c,e[10]=a*d}else if(t.order==="ZXY"){let _=d*h,g=d*p,x=u*h,v=u*p;e[0]=_-v*c,e[4]=-a*p,e[8]=x+g*c,e[1]=g+x*c,e[5]=a*h,e[9]=v-_*c,e[2]=-a*u,e[6]=c,e[10]=a*d}else if(t.order==="ZYX"){let _=a*h,g=a*p,x=c*h,v=c*p;e[0]=d*h,e[4]=x*u-g,e[8]=_*u+v,e[1]=d*p,e[5]=v*u+_,e[9]=g*u-x,e[2]=-u,e[6]=c*d,e[10]=a*d}else if(t.order==="YZX"){let _=a*d,g=a*u,x=c*d,v=c*u;e[0]=d*h,e[4]=v-_*p,e[8]=x*p+g,e[1]=p,e[5]=a*h,e[9]=-c*h,e[2]=-u*h,e[6]=g*p+x,e[10]=_-v*p}else if(t.order==="XZY"){let _=a*d,g=a*u,x=c*d,v=c*u;e[0]=d*h,e[4]=-p,e[8]=u*h,e[1]=_*p+v,e[5]=a*h,e[9]=g*p-x,e[2]=x*p-g,e[6]=c*h,e[10]=v*p+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,$d)}lookAt(t,e,n){let r=this.elements;return we.subVectors(t,e),we.lengthSq()===0&&(we.z=1),we.normalize(),hn.crossVectors(n,we),hn.lengthSq()===0&&(Math.abs(n.z)===1?we.x+=1e-4:we.z+=1e-4,we.normalize(),hn.crossVectors(n,we)),hn.normalize(),zi.crossVectors(we,hn),r[0]=hn.x,r[4]=zi.x,r[8]=we.x,r[1]=hn.y,r[5]=zi.y,r[9]=we.y,r[2]=hn.z,r[6]=zi.z,r[10]=we.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,a=n[0],c=n[4],d=n[8],u=n[12],h=n[1],p=n[5],_=n[9],g=n[13],x=n[2],v=n[6],M=n[10],b=n[14],C=n[3],A=n[7],w=n[11],L=n[15],U=r[0],W=r[4],Z=r[8],S=r[12],z=r[1],H=r[5],F=r[9],Y=r[13],q=r[2],X=r[6],O=r[10],B=r[14],V=r[3],J=r[7],nt=r[11],at=r[15];return s[0]=a*U+c*z+d*q+u*V,s[4]=a*W+c*H+d*X+u*J,s[8]=a*Z+c*F+d*O+u*nt,s[12]=a*S+c*Y+d*B+u*at,s[1]=h*U+p*z+_*q+g*V,s[5]=h*W+p*H+_*X+g*J,s[9]=h*Z+p*F+_*O+g*nt,s[13]=h*S+p*Y+_*B+g*at,s[2]=x*U+v*z+M*q+b*V,s[6]=x*W+v*H+M*X+b*J,s[10]=x*Z+v*F+M*O+b*nt,s[14]=x*S+v*Y+M*B+b*at,s[3]=C*U+A*z+w*q+L*V,s[7]=C*W+A*H+w*X+L*J,s[11]=C*Z+A*F+w*O+L*nt,s[15]=C*S+A*Y+w*B+L*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],c=t[5],d=t[9],u=t[13],h=t[2],p=t[6],_=t[10],g=t[14],x=t[3],v=t[7],M=t[11],b=t[15];return x*(+s*d*p-r*u*p-s*c*_+n*u*_+r*c*g-n*d*g)+v*(+e*d*g-e*u*_+s*a*_-r*a*g+r*u*h-s*d*h)+M*(+e*u*p-e*c*g-s*a*p+n*a*g+s*c*h-n*u*h)+b*(-r*c*h-e*d*p+e*c*_+r*a*p-n*a*_+n*d*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],c=t[5],d=t[6],u=t[7],h=t[8],p=t[9],_=t[10],g=t[11],x=t[12],v=t[13],M=t[14],b=t[15],C=p*M*u-v*_*u+v*d*g-c*M*g-p*d*b+c*_*b,A=x*_*u-h*M*u-x*d*g+a*M*g+h*d*b-a*_*b,w=h*v*u-x*p*u+x*c*g-a*v*g-h*c*b+a*p*b,L=x*p*d-h*v*d-x*c*_+a*v*_+h*c*M-a*p*M,U=e*C+n*A+r*w+s*L;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return t[0]=C*W,t[1]=(v*_*s-p*M*s-v*r*g+n*M*g+p*r*b-n*_*b)*W,t[2]=(c*M*s-v*d*s+v*r*u-n*M*u-c*r*b+n*d*b)*W,t[3]=(p*d*s-c*_*s-p*r*u+n*_*u+c*r*g-n*d*g)*W,t[4]=A*W,t[5]=(h*M*s-x*_*s+x*r*g-e*M*g-h*r*b+e*_*b)*W,t[6]=(x*d*s-a*M*s-x*r*u+e*M*u+a*r*b-e*d*b)*W,t[7]=(a*_*s-h*d*s+h*r*u-e*_*u-a*r*g+e*d*g)*W,t[8]=w*W,t[9]=(x*p*s-h*v*s-x*n*g+e*v*g+h*n*b-e*p*b)*W,t[10]=(a*v*s-x*c*s+x*n*u-e*v*u-a*n*b+e*c*b)*W,t[11]=(h*c*s-a*p*s-h*n*u+e*p*u+a*n*g-e*c*g)*W,t[12]=L*W,t[13]=(h*v*r-x*p*r+x*n*_-e*v*_-h*n*M+e*p*M)*W,t[14]=(x*c*r-a*v*r-x*n*d+e*v*d+a*n*M-e*c*M)*W,t[15]=(a*p*r-h*c*r+h*n*d-e*p*d-a*n*_+e*c*_)*W,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,c=t.y,d=t.z,u=s*a,h=s*c;return this.set(u*a+n,u*c-r*d,u*d+r*c,0,u*c+r*d,h*c+n,h*d-r*a,0,u*d-r*c,h*d+r*a,s*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,a=e._y,c=e._z,d=e._w,u=s+s,h=a+a,p=c+c,_=s*u,g=s*h,x=s*p,v=a*h,M=a*p,b=c*p,C=d*u,A=d*h,w=d*p,L=n.x,U=n.y,W=n.z;return r[0]=(1-(v+b))*L,r[1]=(g+w)*L,r[2]=(x-A)*L,r[3]=0,r[4]=(g-w)*U,r[5]=(1-(_+b))*U,r[6]=(M+C)*U,r[7]=0,r[8]=(x+A)*W,r[9]=(M-C)*W,r[10]=(1-(_+v))*W,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Ln.set(r[0],r[1],r[2]).length(),a=Ln.set(r[4],r[5],r[6]).length(),c=Ln.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],ke.copy(this);let u=1/s,h=1/a,p=1/c;return ke.elements[0]*=u,ke.elements[1]*=u,ke.elements[2]*=u,ke.elements[4]*=h,ke.elements[5]*=h,ke.elements[6]*=h,ke.elements[8]*=p,ke.elements[9]*=p,ke.elements[10]*=p,e.setFromRotationMatrix(ke),n.x=s,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,a,c=Bi){let d=this.elements,u=2*s/(e-t),h=2*s/(n-r),p=(e+t)/(e-t),_=(n+r)/(n-r),g,x;if(c===Bi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(c===$o)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=u,d[4]=0,d[8]=p,d[12]=0,d[1]=0,d[5]=h,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=x,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,s,a,c=Bi){let d=this.elements,u=1/(e-t),h=1/(n-r),p=1/(a-s),_=(e+t)*u,g=(n+r)*h,x,v;if(c===Bi)x=(a+s)*p,v=-2*p;else if(c===$o)x=s*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*u,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*h,d[9]=0,d[13]=-g,d[2]=0,d[6]=0,d[10]=v,d[14]=-x,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ln=new et,ke=new rn,Xd=new et(0,0,0),$d=new et(1,1,1),hn=new et,zi=new et,we=new et,ea=new rn,na=new pn,ji=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],a=r[4],c=r[8],d=r[1],u=r[5],h=r[9],p=r[2],_=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(_,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(d,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,u),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ea.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ea,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return na.setFromEuler(this),this.setFromQuaternion(na,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var fs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,ia=new et,Dn=new pn,je=new rn,Yi=new et,oi=new et,Kd=new et,Zd=new pn,ra=new et(1,0,0),sa=new et(0,1,0),oa=new et(0,0,1),aa={type:"added"},Jd={type:"removed"},Nn={type:"childadded",child:null},Jr={type:"childremoved",child:null},Wn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new ji,n=new pn,r=new et(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rn},normalMatrix:{value:new Pt}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.multiply(Dn),this}rotateOnWorldAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.premultiply(Dn),this}rotateX(t){return this.rotateOnAxis(ra,t)}rotateY(t){return this.rotateOnAxis(sa,t)}rotateZ(t){return this.rotateOnAxis(oa,t)}translateOnAxis(t,e){return ia.copy(t).applyQuaternion(this.quaternion),this.position.add(ia.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ra,t)}translateY(t){return this.translateOnAxis(sa,t)}translateZ(t){return this.translateOnAxis(oa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yi.copy(t):Yi.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?je.lookAt(oi,Yi,this.up):je.lookAt(Yi,oi,this.up),this.quaternion.setFromRotationMatrix(je),r&&(je.extractRotation(r.matrixWorld),Dn.setFromRotationMatrix(je),this.quaternion.premultiply(Dn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(aa),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),je.multiply(t.parent.matrixWorld)),t.applyMatrix4(je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(aa),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let u=0,h=d.length;u<h;u++){let p=d[u];s(t.shapes,p)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,u=this.material.length;d<u;d++)c.push(s(t.materials,this.material[d]));r.material=c}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];r.animations.push(s(t.animations,d))}}if(e){let c=a(t.geometries),d=a(t.materials),u=a(t.textures),h=a(t.images),p=a(t.shapes),_=a(t.skeletons),g=a(t.animations),x=a(t.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),_.length>0&&(n.skeletons=_),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(c){let d=[];for(let u in c){let h=c[u];delete h.metadata,d.push(h)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Wn.DEFAULT_UP=new et(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new et,tn=new et,Qr=new et,en=new et,Un=new et,On=new et,la=new et,jr=new et,ts=new et,es=new et,ns=new di,is=new di,rs=new di,ps=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),We.subVectors(t,e),r.cross(We);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){We.subVectors(r,e),tn.subVectors(n,e),Qr.subVectors(t,e);let a=We.dot(We),c=We.dot(tn),d=We.dot(Qr),u=tn.dot(tn),h=tn.dot(Qr),p=a*u-c*c;if(p===0)return s.set(0,0,0),null;let _=1/p,g=(u*d-c*h)*_,x=(a*h-c*d)*_;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,e,n,r,s,a,c,d){return this.getBarycoord(t,e,n,r,en)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,en.x),d.addScaledVector(a,en.y),d.addScaledVector(c,en.z),d)}static getInterpolatedAttribute(t,e,n,r,s,a){return ns.setScalar(0),is.setScalar(0),rs.setScalar(0),ns.fromBufferAttribute(t,e),is.fromBufferAttribute(t,n),rs.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(ns,s.x),a.addScaledVector(is,s.y),a.addScaledVector(rs,s.z),a}static isFrontFacing(t,e,n,r){return We.subVectors(n,e),tn.subVectors(t,e),We.cross(tn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return We.subVectors(this.c,this.b),tn.subVectors(this.a,this.b),We.cross(tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,a,c;Un.subVectors(r,n),On.subVectors(s,n),jr.subVectors(t,n);let d=Un.dot(jr),u=On.dot(jr);if(d<=0&&u<=0)return e.copy(n);ts.subVectors(t,r);let h=Un.dot(ts),p=On.dot(ts);if(h>=0&&p<=h)return e.copy(r);let _=d*p-h*u;if(_<=0&&d>=0&&h<=0)return a=d/(d-h),e.copy(n).addScaledVector(Un,a);es.subVectors(t,s);let g=Un.dot(es),x=On.dot(es);if(x>=0&&g<=x)return e.copy(s);let v=g*u-d*x;if(v<=0&&u>=0&&x<=0)return c=u/(u-x),e.copy(n).addScaledVector(On,c);let M=h*x-g*p;if(M<=0&&p-h>=0&&g-x>=0)return la.subVectors(s,r),c=(p-h)/(p-h+(g-x)),e.copy(r).addScaledVector(la,c);let b=1/(M+v+_);return a=v*b,c=_*b,e.copy(n).addScaledVector(Un,a).addScaledVector(On,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ga={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function ss(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Ue.workingColorSpace){if(t=Wd(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ss(a,s,t+1/3),this.g=ss(a,s,t),this.b=ss(a,s,t-1/3)}return Ue.toWorkingColorSpace(this,r),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],c=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=ga[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=nn(t.r),this.g=nn(t.g),this.b=nn(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Ue.fromWorkingColorSpace(me.copy(this),t),Math.round(Se(me.r*255,0,255))*65536+Math.round(Se(me.g*255,0,255))*256+Math.round(Se(me.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.fromWorkingColorSpace(me.copy(this),e);let n=me.r,r=me.g,s=me.b,a=Math.max(n,r,s),c=Math.min(n,r,s),d,u,h=(c+a)/2;if(c===a)d=0,u=0;else{let p=a-c;switch(u=h<=.5?p/(a+c):p/(2-a-c),a){case n:d=(r-s)/p+(r<s?6:0);break;case r:d=(s-n)/p+2;break;case s:d=(n-r)/p+4;break}d/=6}return t.h=d,t.s=u,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(me.copy(this),e),t.r=me.r,t.g=me.g,t.b=me.b,t}getStyle(t=ze){Ue.fromWorkingColorSpace(me.copy(this),t);let e=me.r,n=me.g,r=me.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(fn),this.setHSL(fn.h+t,fn.s+e,fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fn),t.getHSL(Vi);let n=Hr(fn.h,Vi.h,e),r=Hr(fn.s,Vi.s,e),s=Hr(fn.l,Vi.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},me=new ue;ue.NAMES=ga;var ie=new et,Hi=new he,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=Bd,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hi.fromBufferAttribute(this,e),Hi.applyMatrix3(t),this.setXY(e,Hi.x,Hi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix3(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix4(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyNormalMatrix(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.transformDirection(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),r=Me(r,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}};var _s=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ms=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qd=0,Ne=new rn,os=new Wn,Fn=new et,Ce=new En,ai=new En,ae=new et,sn=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?ms:_s)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Pt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,n){return Ne.makeTranslation(t,e,n),this.applyMatrix4(Ne),this}scale(t,e,n){return Ne.makeScale(t,e,n),this.applyMatrix4(Ne),this}lookAt(t){return os.lookAt(t),os.updateMatrix(),this.applyMatrix4(os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,r=e.count;n<r;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Ce.setFromBufferAttribute(s),this.morphTargetsRelative?(ae.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(ae),ae.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(ae)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let c=e[s];ai.setFromBufferAttribute(c),this.morphTargetsRelative?(ae.addVectors(Ce.min,ai.min),Ce.expandByPoint(ae),ae.addVectors(Ce.max,ai.max),Ce.expandByPoint(ae)):(Ce.expandByPoint(ai.min),Ce.expandByPoint(ai.max))}Ce.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)ae.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(ae));if(e)for(let s=0,a=e.length;s<a;s++){let c=e[s],d=this.morphTargetsRelative;for(let u=0,h=c.count;u<h;u++)ae.fromBufferAttribute(c,u),d&&(Fn.fromBufferAttribute(t,u),ae.add(Fn)),r=Math.max(r,n.distanceToSquared(ae))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),c=[],d=[];for(let Z=0;Z<n.count;Z++)c[Z]=new et,d[Z]=new et;let u=new et,h=new et,p=new et,_=new he,g=new he,x=new he,v=new et,M=new et;function b(Z,S,z){u.fromBufferAttribute(n,Z),h.fromBufferAttribute(n,S),p.fromBufferAttribute(n,z),_.fromBufferAttribute(s,Z),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,z),h.sub(u),p.sub(u),g.sub(_),x.sub(_);let H=1/(g.x*x.y-x.x*g.y);isFinite(H)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(H),M.copy(p).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(H),c[Z].add(v),c[S].add(v),c[z].add(v),d[Z].add(M),d[S].add(M),d[z].add(M))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let Z=0,S=C.length;Z<S;++Z){let z=C[Z],H=z.start,F=z.count;for(let Y=H,q=H+F;Y<q;Y+=3)b(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let A=new et,w=new et,L=new et,U=new et;function W(Z){L.fromBufferAttribute(r,Z),U.copy(L);let S=c[Z];A.copy(S),A.sub(L.multiplyScalar(L.dot(S))).normalize(),w.crossVectors(U,S);let H=w.dot(d[Z])<0?-1:1;a.setXYZW(Z,A.x,A.y,A.z,H)}for(let Z=0,S=C.length;Z<S;++Z){let z=C[Z],H=z.start,F=z.count;for(let Y=H,q=H+F;Y<q;Y+=3)W(t.getX(Y+0)),W(t.getX(Y+1)),W(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let _=0,g=n.count;_<g;_++)n.setXYZ(_,0,0,0);let r=new et,s=new et,a=new et,c=new et,d=new et,u=new et,h=new et,p=new et;if(t)for(let _=0,g=t.count;_<g;_+=3){let x=t.getX(_+0),v=t.getX(_+1),M=t.getX(_+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,M),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),c.fromBufferAttribute(n,x),d.fromBufferAttribute(n,v),u.fromBufferAttribute(n,M),c.add(h),d.add(h),u.add(h),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(v,d.x,d.y,d.z),n.setXYZ(M,u.x,u.y,u.z)}else for(let _=0,g=e.count;_<g;_+=3)r.fromBufferAttribute(e,_+0),s.fromBufferAttribute(e,_+1),a.fromBufferAttribute(e,_+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),n.setXYZ(_+0,h.x,h.y,h.z),n.setXYZ(_+1,h.x,h.y,h.z),n.setXYZ(_+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ae.fromBufferAttribute(t,e),ae.normalize(),t.setXYZ(e,ae.x,ae.y,ae.z)}toNonIndexed(){function t(c,d){let u=c.array,h=c.itemSize,p=c.normalized,_=new u.constructor(d.length*h),g=0,x=0;for(let v=0,M=d.length;v<M;v++){c.isInterleavedBufferAttribute?g=d[v]*c.data.stride+c.offset:g=d[v]*h;for(let b=0;b<h;b++)_[x++]=u[g++]}return new Ye(_,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let c in r){let d=r[c],u=t(d,n);e.setAttribute(c,u)}let s=this.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,p=u.length;h<p;h++){let _=u[h],g=t(_,n);d.push(g)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let u in d)d[u]!==void 0&&(t[u]=d[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let u=n[d];t.data.attributes[d]=u.toJSON(t.data)}let r={},s=!1;for(let d in this.morphAttributes){let u=this.morphAttributes[d],h=[];for(let p=0,_=u.length;p<_;p++){let g=u[p];h.push(g.toJSON(t.data))}h.length>0&&(r[d]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let u in r){let h=r[u];this.setAttribute(u,h.clone(e))}let s=t.morphAttributes;for(let u in s){let h=[],p=s[u];for(let _=0,g=p.length;_<g;_++)h.push(p[_].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tr=class i extends sn{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let c=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let d=[],u=[],h=[],p=[],_=0,g=0;x("z","y","x",-1,-1,n,e,t,a,s,0),x("z","y","x",1,-1,n,e,-t,a,s,1),x("x","z","y",1,1,t,n,e,r,a,2),x("x","z","y",1,-1,t,n,-e,r,a,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(d),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(p,2));function x(v,M,b,C,A,w,L,U,W,Z,S){let z=w/W,H=L/Z,F=w/2,Y=L/2,q=U/2,X=W+1,O=Z+1,B=0,V=0,J=new et;for(let nt=0;nt<O;nt++){let at=nt*H-Y;for(let gt=0;gt<X;gt++){let Tt=gt*z-F;J[v]=Tt*C,J[M]=at*A,J[b]=q,u.push(J.x,J.y,J.z),J[v]=0,J[M]=0,J[b]=U>0?1:-1,h.push(J.x,J.y,J.z),p.push(gt/W),p.push(1-nt/Z),B+=1}}for(let nt=0;nt<Z;nt++)for(let at=0;at<W;at++){let gt=_+at+X*nt,Tt=_+at+X*(nt+1),At=_+(at+1)+X*(nt+1),j=_+(at+1)+X*nt;d.push(gt,Tt,j),d.push(Tt,At,j),V+=6}c.addGroup(g,V,S),g+=V,_+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function jd(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=jd(i[e]);for(let r in n)t[r]=n[r]}return t}var tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,su=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lu=`#ifdef USE_BATCHING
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
#endif`,cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fu=`#ifdef USE_IRIDESCENCE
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
#endif`,pu=`#ifdef USE_BUMPMAP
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Au=`#define PI 3.141592653589793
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
} // validated`,Su=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tu=`vec3 transformedNormal = objectNormal;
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
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ru=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ku=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wu=`#ifdef USE_GRADIENTMAP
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
}`,zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hu=`uniform bool receiveShadow;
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
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,$u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
#endif`,Qu=`struct PhysicalMaterial {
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
}`,ju=`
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
#endif`,th=`#if defined( RE_IndirectDiffuse )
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
#endif`,eh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ih=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ah=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ch=`#if defined( USE_POINTS_UV )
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
#endif`,dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ph=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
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
#endif`,mh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mh=`#ifdef USE_NORMALMAP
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
#endif`,Ah=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Th=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ch=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ih=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ph=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bh=`float getShadowMask() {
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
}`,Gh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kh=`#ifdef USE_SKINNING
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
#endif`,Wh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zh=`#ifdef USE_SKINNING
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
#endif`,Yh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$h=`#ifdef USE_TRANSMISSION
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
#endif`,qh=`#ifdef USE_TRANSMISSION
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
#endif`,Kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tf=`uniform sampler2D t2D;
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
}`,af=`#if DEPTH_PACKING == 3200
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
}`,lf=`#define DISTANCE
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
}`,cf=`#define DISTANCE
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`uniform float scale;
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
}`,ff=`uniform vec3 diffuse;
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
}`,pf=`#include <common>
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
}`,_f=`uniform vec3 diffuse;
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
}`,mf=`#define LAMBERT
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
}`,gf=`#define LAMBERT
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
}`,yf=`#define MATCAP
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
}`,vf=`#define MATCAP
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
}`,xf=`#define NORMAL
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
}`,Ef=`#define NORMAL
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
}`,Mf=`#define PHONG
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
}`,Af=`#define PHONG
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
}`,Sf=`#define STANDARD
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
}`,Tf=`#define STANDARD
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
}`,bf=`#define TOON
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
}`,wf=`#define TOON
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
}`,Cf=`uniform float size;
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
}`,If=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Rf=`uniform vec3 color;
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
}`,Lf=`uniform float rotation;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:tu,alphahash_pars_fragment:eu,alphamap_fragment:nu,alphamap_pars_fragment:iu,alphatest_fragment:ru,alphatest_pars_fragment:su,aomap_fragment:ou,aomap_pars_fragment:au,batching_pars_vertex:lu,batching_vertex:cu,begin_vertex:du,beginnormal_vertex:uu,bsdfs:hu,iridescence_fragment:fu,bumpmap_pars_fragment:pu,clipping_planes_fragment:_u,clipping_planes_pars_fragment:mu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:yu,color_fragment:vu,color_pars_fragment:xu,color_pars_vertex:Eu,color_vertex:Mu,common:Au,cube_uv_reflection_fragment:Su,defaultnormal_vertex:Tu,displacementmap_pars_vertex:bu,displacementmap_vertex:wu,emissivemap_fragment:Cu,emissivemap_pars_fragment:Iu,colorspace_fragment:Pu,colorspace_pars_fragment:Ru,envmap_fragment:Lu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:Xu,envmap_vertex:Ou,fog_vertex:Fu,fog_pars_vertex:Bu,fog_fragment:Gu,fog_pars_fragment:ku,gradientmap_pars_fragment:Wu,lightmap_pars_fragment:zu,lights_lambert_fragment:Yu,lights_lambert_pars_fragment:Vu,lights_pars_begin:Hu,lights_toon_fragment:$u,lights_toon_pars_fragment:qu,lights_phong_fragment:Ku,lights_phong_pars_fragment:Zu,lights_physical_fragment:Ju,lights_physical_pars_fragment:Qu,lights_fragment_begin:ju,lights_fragment_maps:th,lights_fragment_end:eh,logdepthbuf_fragment:nh,logdepthbuf_pars_fragment:ih,logdepthbuf_pars_vertex:rh,logdepthbuf_vertex:sh,map_fragment:oh,map_pars_fragment:ah,map_particle_fragment:lh,map_particle_pars_fragment:ch,metalnessmap_fragment:dh,metalnessmap_pars_fragment:uh,morphinstance_vertex:hh,morphcolor_vertex:fh,morphnormal_vertex:ph,morphtarget_pars_vertex:_h,morphtarget_vertex:mh,normal_fragment_begin:gh,normal_fragment_maps:yh,normal_pars_fragment:vh,normal_pars_vertex:xh,normal_vertex:Eh,normalmap_pars_fragment:Mh,clearcoat_normal_fragment_begin:Ah,clearcoat_normal_fragment_maps:Sh,clearcoat_pars_fragment:Th,iridescence_pars_fragment:bh,opaque_fragment:wh,packing:Ch,premultiplied_alpha_fragment:Ih,project_vertex:Ph,dithering_fragment:Rh,dithering_pars_fragment:Lh,roughnessmap_fragment:Dh,roughnessmap_pars_fragment:Nh,shadowmap_pars_fragment:Uh,shadowmap_pars_vertex:Oh,shadowmap_vertex:Fh,shadowmask_pars_fragment:Bh,skinbase_vertex:Gh,skinning_pars_vertex:kh,skinning_vertex:Wh,skinnormal_vertex:zh,specularmap_fragment:Yh,specularmap_pars_fragment:Vh,tonemapping_fragment:Hh,tonemapping_pars_fragment:Xh,transmission_fragment:$h,transmission_pars_fragment:qh,uv_pars_fragment:Kh,uv_pars_vertex:Zh,uv_vertex:Jh,worldpos_vertex:Qh,background_vert:jh,background_frag:tf,backgroundCube_vert:ef,backgroundCube_frag:nf,cube_vert:rf,cube_frag:sf,depth_vert:of,depth_frag:af,distanceRGBA_vert:lf,distanceRGBA_frag:cf,equirect_vert:df,equirect_frag:uf,linedashed_vert:hf,linedashed_frag:ff,meshbasic_vert:pf,meshbasic_frag:_f,meshlambert_vert:mf,meshlambert_frag:gf,meshmatcap_vert:yf,meshmatcap_frag:vf,meshnormal_vert:xf,meshnormal_frag:Ef,meshphong_vert:Mf,meshphong_frag:Af,meshphysical_vert:Sf,meshphysical_frag:Tf,meshtoon_vert:bf,meshtoon_frag:wf,points_vert:Cf,points_frag:If,shadow_vert:Pf,shadow_frag:Rf,sprite_vert:Lf,sprite_frag:Df},ht={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},ca={basic:{uniforms:Ae([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Ae([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ue(0)}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Ae([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Ae([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Ae([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new ue(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Ae([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Ae([ht.points,ht.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Ae([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Ae([ht.common,ht.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Ae([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Ae([ht.sprite,ht.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distanceRGBA:{uniforms:Ae([ht.common,ht.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distanceRGBA_vert,fragmentShader:Rt.distanceRGBA_frag},shadow:{uniforms:Ae([ht.lights,ht.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};ca.physical={uniforms:Ae([ca.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var xn=(1+Math.sqrt(5))/2,Bn=1/xn,t_=[new et(-xn,Bn,0),new et(xn,Bn,0),new et(-Bn,0,xn),new et(Bn,0,xn),new et(0,xn,-Bn),new et(0,xn,Bn),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)];var e_=new Float32Array(16),n_=new Float32Array(9),i_=new Float32Array(4);var r_={[Do]:No,[Uo]:Go,[Fo]:ko,[Oo]:Bo,[No]:Do,[Go]:Uo,[ko]:Fo,[Bo]:Oo};var Xi=new et,$i=new et,as=new et,qi=new ps,er=class extends sn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(kd*e),a=t.getIndex(),c=t.getAttribute("position"),d=a?a.count:c.count,u=[0,0,0],h=["a","b","c"],p=new Array(3),_={},g=[];for(let x=0;x<d;x+=3){a?(u[0]=a.getX(x),u[1]=a.getX(x+1),u[2]=a.getX(x+2)):(u[0]=x,u[1]=x+1,u[2]=x+2);let{a:v,b:M,c:b}=qi;if(v.fromBufferAttribute(c,u[0]),M.fromBufferAttribute(c,u[1]),b.fromBufferAttribute(c,u[2]),qi.getNormal(as),p[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[1]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,p[2]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let C=0;C<3;C++){let A=(C+1)%3,w=p[C],L=p[A],U=qi[h[C]],W=qi[h[A]],Z=`${w}_${L}`,S=`${L}_${w}`;S in _&&_[S]?(as.dot(_[S].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(W.x,W.y,W.z)),_[S]=null):Z in _||(_[Z]={index0:u[C],index1:u[A],normal:as.clone()})}}for(let x in _)if(_[x]){let{index0:v,index1:M}=_[x];Xi.fromBufferAttribute(c,v),$i.fromBufferAttribute(c,M),g.push(Xi.x,Xi.y,Xi.z),g.push($i.x,$i.y,$i.z)}this.setAttribute("position",new ye(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Nf={triangulate:function(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=ya(i,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let c,d,u,h,p,_,g;if(n&&(s=Gf(i,t,s,e)),i.length>80*e){c=u=i[0],d=h=i[1];for(let x=e;x<r;x+=e)p=i[x],_=i[x+1],p<c&&(c=p),_<d&&(d=_),p>u&&(u=p),_>h&&(h=_);g=Math.max(u-c,h-d),g=g!==0?32767/g:0}return ui(s,a,e,c,d,g,0),a}};function ya(i,t,e,n,r){let s,a;if(r===Zf(i,t,e,n)>0)for(s=t;s<e;s+=n)a=da(s,i[s],i[s+1],a);else for(s=e-n;s>=t;s-=n)a=da(s,i[s],i[s+1],a);return a&&sr(a,a.next)&&(fi(a),a=a.next),a}function Mn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Kt(e.prev,e,e.next)===0)){if(fi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ui(i,t,e,n,r,s,a){if(!i)return;!a&&s&&Vf(i,n,r,s);let c=i,d,u;for(;i.prev!==i.next;){if(d=i.prev,u=i.next,s?Of(i,n,r,s):Uf(i)){t.push(d.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),fi(i),i=u.next,c=u.next;continue}if(i=u,i===c){a?a===1?(i=Ff(Mn(i),t,e),ui(i,t,e,n,r,s,2)):a===2&&Bf(i,t,e,n,r,s):ui(Mn(i),t,e,n,r,s,1);break}}}function Uf(i){let t=i.prev,e=i,n=i.next;if(Kt(t,e,n)>=0)return!1;let r=t.x,s=e.x,a=n.x,c=t.y,d=e.y,u=n.y,h=r<s?r<a?r:a:s<a?s:a,p=c<d?c<u?c:u:d<u?d:u,_=r>s?r>a?r:a:s>a?s:a,g=c>d?c>u?c:u:d>u?d:u,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=_&&x.y>=p&&x.y<=g&&Gn(r,c,s,d,a,u,x.x,x.y)&&Kt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Of(i,t,e,n){let r=i.prev,s=i,a=i.next;if(Kt(r,s,a)>=0)return!1;let c=r.x,d=s.x,u=a.x,h=r.y,p=s.y,_=a.y,g=c<d?c<u?c:u:d<u?d:u,x=h<p?h<_?h:_:p<_?p:_,v=c>d?c>u?c:u:d>u?d:u,M=h>p?h>_?h:_:p>_?p:_,b=gs(g,x,t,e,n),C=gs(v,M,t,e,n),A=i.prevZ,w=i.nextZ;for(;A&&A.z>=b&&w&&w.z<=C;){if(A.x>=g&&A.x<=v&&A.y>=x&&A.y<=M&&A!==r&&A!==a&&Gn(c,h,d,p,u,_,A.x,A.y)&&Kt(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=g&&w.x<=v&&w.y>=x&&w.y<=M&&w!==r&&w!==a&&Gn(c,h,d,p,u,_,w.x,w.y)&&Kt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=b;){if(A.x>=g&&A.x<=v&&A.y>=x&&A.y<=M&&A!==r&&A!==a&&Gn(c,h,d,p,u,_,A.x,A.y)&&Kt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=C;){if(w.x>=g&&w.x<=v&&w.y>=x&&w.y<=M&&w!==r&&w!==a&&Gn(c,h,d,p,u,_,w.x,w.y)&&Kt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ff(i,t,e){let n=i;do{let r=n.prev,s=n.next.next;!sr(r,s)&&va(r,n,n.next,s)&&hi(r,s)&&hi(s,r)&&(t.push(r.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),fi(n),fi(n.next),n=i=s),n=n.next}while(n!==i);return Mn(n)}function Bf(i,t,e,n,r,s){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&$f(a,c)){let d=xa(a,c);a=Mn(a,a.next),d=Mn(d,d.next),ui(a,t,e,n,r,s,0),ui(d,t,e,n,r,s,0);return}c=c.next}a=a.next}while(a!==i)}function Gf(i,t,e,n){let r=[],s,a,c,d,u;for(s=0,a=t.length;s<a;s++)c=t[s]*n,d=s<a-1?t[s+1]*n:i.length,u=ya(i,c,d,n,!1),u===u.next&&(u.steiner=!0),r.push(Xf(u));for(r.sort(kf),s=0;s<r.length;s++)e=Wf(r[s],e);return e}function kf(i,t){return i.x-t.x}function Wf(i,t){let e=zf(i,t);if(!e)return t;let n=xa(e,i);return Mn(n,n.next),Mn(e,e.next)}function zf(i,t){let e=t,n=-1/0,r,s=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let _=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=s&&_>n&&(n=_,r=e.x<e.next.x?e:e.next,_===s))return r}e=e.next}while(e!==t);if(!r)return null;let c=r,d=r.x,u=r.y,h=1/0,p;e=r;do s>=e.x&&e.x>=d&&s!==e.x&&Gn(a<u?s:n,a,d,u,a<u?n:s,a,e.x,e.y)&&(p=Math.abs(a-e.y)/(s-e.x),hi(e,i)&&(p<h||p===h&&(e.x>r.x||e.x===r.x&&Yf(r,e)))&&(r=e,h=p)),e=e.next;while(e!==c);return r}function Yf(i,t){return Kt(i.prev,i,t.prev)<0&&Kt(t.next,i,i.next)<0}function Vf(i,t,e,n){let r=i;do r.z===0&&(r.z=gs(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Hf(r)}function Hf(i){let t,e,n,r,s,a,c,d,u=1;do{for(e=i,i=null,s=null,a=0;e;){for(a++,n=e,c=0,t=0;t<u&&(c++,n=n.nextZ,!!n);t++);for(d=u;c>0||d>0&&n;)c!==0&&(d===0||!n||e.z<=n.z)?(r=e,e=e.nextZ,c--):(r=n,n=n.nextZ,d--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;e=n}s.nextZ=null,u*=2}while(a>1);return i}function gs(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gn(i,t,e,n,r,s,a,c){return(r-a)*(t-c)>=(i-a)*(s-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(s-c)>=(r-a)*(n-c)}function $f(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qf(i,t)&&(hi(i,t)&&hi(t,i)&&Kf(i,t)&&(Kt(i.prev,i,t.prev)||Kt(i,t.prev,t))||sr(i,t)&&Kt(i.prev,i,i.next)>0&&Kt(t.prev,t,t.next)>0)}function Kt(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function va(i,t,e,n){let r=Zi(Kt(i,t,e)),s=Zi(Kt(i,t,n)),a=Zi(Kt(e,n,i)),c=Zi(Kt(e,n,t));return!!(r!==s&&a!==c||r===0&&Ki(i,e,t)||s===0&&Ki(i,n,t)||a===0&&Ki(e,i,n)||c===0&&Ki(e,t,n))}function Ki(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zi(i){return i>0?1:i<0?-1:0}function qf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&va(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function hi(i,t){return Kt(i.prev,i,i.next)<0?Kt(i,t,i.next)>=0&&Kt(i,i.prev,t)>=0:Kt(i,t,i.prev)<0||Kt(i,i.next,t)<0}function Kf(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xa(i,t){let e=new ys(i.i,i.x,i.y),n=new ys(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function da(i,t,e,n){let r=new ys(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function fi(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ys(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zf(i,t,e,n){let r=0;for(let s=t,a=e-n;s<e;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var nr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];ua(t),ha(n,t);let a=t.length;e.forEach(ua);for(let d=0;d<e.length;d++)r.push(a),a+=e[d].length,ha(n,e[d]);let c=Nf.triangulate(n,r);for(let d=0;d<c.length;d+=3)s.push(c.slice(d,d+3));return s}};function ua(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ha(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Ji(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zn=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];t:{e:{let a;n:{i:if(!(t<r)){for(let c=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=e[++n],t<r)break e}a=e.length;break n}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let d=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(r=s,s=e[--n-1],t>=s)break e}a=n,n=0;break n}break t}for(;n<a;){let c=n+a>>>1;t<e[c]?a=c:n=c+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vs=class extends zn{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yo,endingEnd:Yo}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,a=t+1,c=r[s],d=r[a];if(c===void 0)switch(this.getSettings_().endingStart){case Vo:s=t,c=2*e-n;break;case Ho:s=r.length-2,c=e+r[s]-r[s+1];break;default:s=t,c=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Vo:a=t,d=2*n-e;break;case Ho:a=1,d=n+r[1]-r[0];break;default:a=t-1,d=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-c),this._weightNext=u/(d-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=t*c,u=d-c,h=this._offsetPrev,p=this._offsetNext,_=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),v=x*x,M=v*x,b=-_*M+2*_*v-_*x,C=(1+_)*M+(-1.5-2*_)*v+(-.5+_)*x+1,A=(-1-g)*M+(1.5+g)*v+.5*x,w=g*M-g*v;for(let L=0;L!==c;++L)s[L]=b*a[h+L]+C*a[u+L]+A*a[d+L]+w*a[p+L];return s}},xs=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=t*c,u=d-c,h=(n-e)/(r-e),p=1-h;for(let _=0;_!==c;++_)s[_]=a[u+_]*p+a[d+_]*h;return s}},Es=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ve=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ji(e,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ji(t.times,Array),values:Ji(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Es(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qi:e=this.InterpolantFactoryMethodDiscrete;break;case ls:e=this.InterpolantFactoryMethodLinear;break;case Vr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return Vr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let c=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==s;c++){let d=n[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),t=!1;break}if(a!==null&&a>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,a),t=!1;break}a=d}if(r!==void 0&&Jf(r))for(let c=0,d=r.length;c!==d;++c){let u=r[c];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vr,s=t.length-1,a=1;for(let c=1;c<s;++c){let d=!1,u=t[c],h=t[c+1];if(u!==h&&(c!==1||u!==t[0]))if(r)d=!0;else{let p=c*n,_=p-n,g=p+n;for(let x=0;x!==n;++x){let v=e[p+x];if(v!==e[_+x]||v!==e[g+x]){d=!0;break}}}if(d){if(c!==a){t[a]=t[c];let p=c*n,_=a*n;for(let g=0;g!==n;++g)e[_+g]=e[p+g]}++a}}if(s>0){t[a]=t[s];for(let c=s*n,d=a*n,u=0;u!==n;++u)e[d+u]=e[c+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ve.prototype.TimeBufferType=Float32Array;Ve.prototype.ValueBufferType=Float32Array;Ve.prototype.DefaultInterpolation=ls;var An=class extends Ve{constructor(t,e,n){super(t,e,n)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=Qi;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Ve{};Ms.prototype.ValueTypeName="color";var As=class extends Ve{};As.prototype.ValueTypeName="number";var Ss=class extends zn{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,a=this.sampleValues,c=this.valueSize,d=(n-e)/(r-e),u=t*c;for(let h=u+c;u!==h;u+=4)pn.slerpFlat(s,0,a,u-c,a,u,d);return s}},ir=class extends Ve{InterpolantFactoryMethodLinear(t){return new Ss(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Sn=class extends Ve{constructor(t,e,n){super(t,e,n)}};Sn.prototype.ValueTypeName="string";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=Qi;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Ve{};Ts.prototype.ValueTypeName="vector";var bs=class{constructor(t,e,n){let r=this,s=!1,a=0,c=0,d,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){c++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,c),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,c),a===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return d?d(h):h},this.setURLModifier=function(h){return d=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,_=u.length;p<_;p+=2){let g=u[p],x=u[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null}}},Qf=new bs,ws=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is="\\[\\]\\.:\\/",jf=new RegExp("["+Is+"]","g"),Ps="[^"+Is+"]",tp="[^"+Is.replace("\\.","")+"]",ep=/((?:WC+[\/:])*)/.source.replace("WC",Ps),np=/(WCOD+)?/.source.replace("WCOD",tp),ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ps),rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ps),sp=new RegExp("^"+ep+np+ip+rp+"$"),op=["material","materials","bones","map"],Cs=class{constructor(t,e,n){let r=n||qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jf,"")}static parseTrackName(t){let e=sp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);op.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let c=s[a];if(c.name===e||c.uuid===e)return c;let d=n(c.children);if(d)return d}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[r];if(a===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Cs;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Yn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},c=i[0].morphTargetsRelative,d=new sn,u=0;for(let h=0;h<i.length;++h){let p=i[h],_=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(p.attributes[g]),_++}if(_!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(c!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g])}if(t){let g;if(e)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;d.addGroup(u,g,h),u+=g}}if(e){let h=0,p=[];for(let _=0;_<i.length;++_){let g=i[_].index;for(let x=0;x<g.count;++x)p.push(g.getX(x)+h);h+=i[_].attributes.position.count}d.setIndex(p)}for(let h in s){let p=Ea(s[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;d.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p===0)break;d.morphAttributes=d.morphAttributes||{},d.morphAttributes[h]=[];for(let _=0;_<p;++_){let g=[];for(let v=0;v<a[h].length;++v)g.push(a[h][v][_]);let x=Ea(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;d.morphAttributes[h].push(x)}}return d}function Ea(i){let t,e,n,r=-1,s=0;for(let u=0;u<i.length;++u){let h=i[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),c=new Ye(a,e,n),d=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let p=d/e;for(let _=0,g=h.count;_<g;_++)for(let x=0;x<e;x++){let v=h.getComponent(_,x);c.setComponent(_+p,x,v)}}else a.set(h.array,d);d+=h.count*e}return r!==void 0&&(c.gpuType=r),c}function ar(i,t,e,n,r,s){let a=i+1,c=new Map,d=new Map,u=(v,M)=>{c.has(v)?d.set(v,M):c.set(v,M)},h=(v,M)=>v>=0&&M>=0&&v<i&&M<t&&e(M*i+v);for(let v=0;v<t;v++)for(let M=0;M<i;M++)e(v*i+M)&&(h(M,v-1)||u(v*a+M,v*a+M+1),h(M+1,v)||u(v*a+M+1,(v+1)*a+M+1),h(M,v+1)||u((v+1)*a+M+1,(v+1)*a+M),h(M-1,v)||u((v+1)*a+M,v*a+M));let p=[],_=(v,M)=>{let b=c.get(v),C=d.get(v),A;if(C===void 0)A=b,c.delete(v);else{let w=v%a,L=(v-w)/a,U=M%a,W=(M-U)/a,Z=w-U,S=L-W;(H=>{let F=H%a,Y=(H-F)/a;return Z*(Y-L)-S*(F-w)})(b)>0?(A=b,c.set(v,C),d.delete(v)):(A=C,d.delete(v))}return A};for(let v of[...c.keys()])for(;c.has(v);){let M=[v],b=v,C=_(v,v-1),A=0;for(;C!==v&&C!==void 0&&A++<5e6;){M.push(C);let w=_(C,b);b=C,C=w}M.length>=4&&p.push(M)}let g=[];for(let v of p){let M=[];for(let C of v){let A=C%a,w=(C-A)/a;M.push([A,w])}if(M=dp(M),M=up(M,.7),M.length<3)continue;let b=lp(M);Math.abs(b)<1.5||g.push({pts:M.map(([C,A])=>[r+C*n,s+A*n]),a:b*n*n})}let x=g.filter(v=>v.a>0).map(v=>({...v,holes:[],bb:Ma(v.pts)}));x.sort((v,M)=>v.a-M.a);for(let v of g){if(v.a>0)continue;let[M,b]=v.pts[0],C=Ma(v.pts);for(let A of x)if(!(C[0]<A.bb[0]-1e-6||C[1]<A.bb[1]-1e-6||C[2]>A.bb[2]+1e-6||C[3]>A.bb[3]+1e-6)&&!(A.a<-v.a)&&cp(A.pts,(v.pts[0][0]+v.pts[1][0])/2,(v.pts[0][1]+v.pts[1][1])/2)){A.holes.push(v.pts);break}}return x}function Ma(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(let[s,a]of i)s<t&&(t=s),a<e&&(e=a),s>n&&(n=s),a>r&&(r=a);return[t,e,n,r]}function lp(i){let t=0;for(let e=0;e<i.length;e++){let n=i[e],r=i[(e+1)%i.length];t+=n[0]*r[1]-r[0]*n[1]}return t/2}function cp(i,t,e){let n=!1;for(let r=0,s=i.length-1;r<i.length;s=r++){let[a,c]=i[r],[d,u]=i[s];c>e!=u>e&&t<(d-a)*(e-c)/(u-c)+a&&(n=!n)}return n}function dp(i){let t=[];for(let e=0;e<i.length;e++){let n=i[(e-1+i.length)%i.length],r=i[e],s=i[(e+1)%i.length];(r[0]-n[0])*(s[1]-r[1])-(r[1]-n[1])*(s[0]-r[0])!==0&&t.push(r)}return t}function or(i,t,e,n,r){let s=0,a=-1,[c,d]=i[e],[u,h]=i[n],p=u-c,_=h-d,g=Math.hypot(p,_)||1e-9;for(let x=e+1;x<n;x++){let v=Math.abs((i[x][0]-c)*_-(i[x][1]-d)*p)/g;v>s&&(s=v,a=x)}s>t&&(r[a]=1,or(i,t,e,a,r),or(i,t,a,n,r))}function up(i,t){if(i.length<5)return i;let e=0,n=-1;for(let c=1;c<i.length;c++){let d=(i[c][0]-i[0][0])**2+(i[c][1]-i[0][1])**2;d>n&&(n=d,e=c)}let r=i.concat([i[0]]),s=new Uint8Array(r.length);s[0]=1,s[e]=1,s[r.length-1]=1,or(r,t,0,e,s),or(r,t,e,r.length-1,s);let a=[];for(let c=0;c<r.length-1;c++)s[c]&&a.push(r[c]);return a}var hp=/STRS.*R(A)?ISER/i,fp=/STRS.*CUTMARK/i,Aa=/ABV/i;function Ta(i,t){let e=i.prims||[],n=[];for(let d of e){if(!hp.test(d.L||""))continue;let u=d.pts,h=Aa.test(d.L);for(let p=0;p+3<u.length;p+=2){let _=Math.hypot(u[p+2]-u[p],u[p+3]-u[p+1]);_>.6&&_<2.2&&n.push({ax:u[p],ay:u[p+1],bx:u[p+2],by:u[p+3],L:_,abv:h,mx:(u[p]+u[p+2])/2,my:(u[p+1]+u[p+3])/2})}}let r=[];for(let d of e)if(fp.test(d.L||"")&&!Aa.test(d.L)){let u=d.pts;for(let h=0;h+1<u.length;h+=2)r.push([u[h],u[h+1]])}let s=new Int32Array(n.length).fill(-1),a=[];for(let d=0;d<n.length;d++){if(s[d]>=0)continue;let u=[d];s[d]=a.length;for(let h=0;h<u.length;h++){let p=n[u[h]];for(let _=0;_<n.length;_++)s[_]<0&&Math.hypot(p.mx-n[_].mx,p.my-n[_].my)<1.6&&(s[_]=a.length,u.push(_))}a.push(u.map(h=>n[h]))}let c=[];for(let d of a){let u=pp(d,r,i,t)||mp(d,r,i,t);u&&c.push(u)}return c}function pp(i,t,e,n){if(i.length<6)return null;let r=new Map;for(let G of i){let $=Math.round((Math.atan2(G.by-G.ay,G.bx-G.ax)*180/Math.PI%180+180)%180/3)%60;r.set($,(r.get($)||0)+G.L)}let s=[...r].sort((G,$)=>$[1]-G[1])[0][0]*3*Math.PI/180,a=Math.cos(s),c=Math.sin(s),d=i.filter(G=>Math.abs(((G.bx-G.ax)*a+(G.by-G.ay)*c)/G.L)>.97);if(d.length<6)return null;let u=0,h=0;for(let G of d){let $=G.bx-G.ax,D=G.by-G.ay;$*a+D*c<0&&($=-$,D=-D),u+=$,h+=D}let p=Math.hypot(u,h);a=u/p,c=h/p,(a<-1e-6||Math.abs(a)<=1e-6&&c<0)&&(a=-a,c=-c);let _=c,g=-a,x=d[0].mx,v=d[0].my,M=d.map(G=>{let $=(G.ax-x)*a+(G.ay-v)*c,D=(G.bx-x)*a+(G.by-v)*c;return{u:(G.mx-x)*_+(G.my-v)*g,v0:Math.min($,D),v1:Math.max($,D),abv:G.abv}});M.sort((G,$)=>G.v0+G.v1-($.v0+$.v1));let b=[];for(let G of M){let $=b.find(D=>Math.min(D.v1,G.v1)-Math.max(D.v0,G.v0)>.5*Math.min(D.v1-D.v0,G.v1-G.v0));$?($.v0=Math.min($.v0,G.v0),$.v1=Math.max($.v1,G.v1),$.its.push(G)):b.push({v0:G.v0,v1:G.v1,its:[G]})}let C=b.map(G=>{let $=[...new Set(G.its.map(D=>Math.round(D.u*20)/20))].sort((D,ot)=>D-ot);return{...G,us:$,u0:$[0],u1:$[$.length-1],abv:G.its.filter(D=>D.abv).length}}).filter(G=>G.us.length>=5&&G.v1-G.v0>.75&&G.v1-G.v0<2.2&&G.u1-G.u0>1.2&&G.u1-G.u0<5.5);if(C.length<2)return null;C.sort((G,$)=>$.us.length-G.us.length);let[A,w]=C;if(A.v0>w.v0&&([A,w]=[w,A]),w.v0-A.v1>.8||w.v0-A.v1<-.1)return null;let L=Math.min(A.u0,w.u0),U=Math.max(A.u1,w.u1),W=A.v0,Z=w.v1;if(Math.abs(A.u0-w.u0)>.6||Math.abs(A.u1-w.u1)>.6)return null;let S=U-L,z=Z-W,H=[x+_*L+a*W,v+g*L+c*W],F={o:H,u:[_,g],v:[a,c],L:S,Wd:z,mid:(A.v1+w.v0)/2-W},{G:Y,wall:q,rail:X}=e,O=(G,$)=>{let D=Math.floor((G-Y.ox)/Y.r),ot=Math.floor(($-Y.oy)/Y.r);return D<0||ot<0||D>=Y.W||ot>=Y.H||q[ot*Y.W+D]===1},B=(G,$)=>[H[0]+_*G+a*$,H[1]+g*G+c*$],V=G=>{let $=3;for(let D of[.2,z*.3,z*.7,z-.2]){let ot=.05;for(;ot<3&&!O(...B(G>0?S+ot:-ot,D));)ot+=.05;$=Math.min($,ot)}return $},J=V(-1),nt=V(1),at=(G,$)=>(e.ops||[]).filter(D=>D.type==="door"&&D.n).filter(D=>{let ot=(D.cx-H[0])*_+(D.cy-H[1])*g,ft=(D.cx-H[0])*a+(D.cy-H[1])*c;return ot>G&&ot<$&&ft>-.6&&ft<z+.6}).length;F.d0=J,F.d1=nt,F.doorEv=at(S-.05,S+nt+.6)-at(-J-.6,.05);let gt=([G,$])=>(G-H[0])*a+($-H[1])*c,Tt=([G,$])=>(G-H[0])*_+($-H[1])*g,At=0,j=0;for(let G of t){let $=Tt(G),D=gt(G);$<-.2||$>S+.2||(D>-.1&&D<F.mid?At++:D>=F.mid&&D<z+.1&&j++)}return F.cutEv=j-At,F.aAtU0=F.doorEv<0,F.upLow=F.cutEv<0,_p(F,n.floorH),F}function _p(i,t){if(i.kind==="path")return wa(i,t);let e=Math.max(4,Math.round(t/.1733));i.H=t,i.n1=Math.ceil(e/2),i.n2=e-i.n1,i.r=t/e,i.hMid=i.n1*i.r,i.dB=Math.max(.8,Math.min(2.6,i.aAtU0?i.d1:i.d0))}function ba(i,t,e){if(i.kind==="path"){let c=yp(i,t,e);return c?c.k==="E"?0:c.k==="X"?2:1:Rs(i.fbox,t,e,0)?1:-1}let n=t-i.o[0],r=e-i.o[1],s=n*i.u[0]+r*i.u[1],a=n*i.v[0]+r*i.v[1];return a<0||a>i.Wd?-1:s>=0&&s<=i.L?1:s<0&&s>-i.d0?0:s>i.L&&s<i.L+i.d1?2:-1}var pi=(i,t,e,n=0)=>{let r=t-i.o[0],s=e-i.o[1],a=r*i.u[0]+s*i.u[1],c=r*i.v[0]+s*i.v[1];return a>=-n&&a<=i.L+n&&c>=-n&&c<=i.W+n?a:null},lr=i=>[[0,0],[i.L,0],[i.L,i.W],[0,i.W]].map(([t,e])=>[i.o[0]+i.u[0]*t+i.v[0]*e,i.o[1]+i.u[1]*t+i.v[1]*e]),Sa=i=>{let t=[1e18,1e18,-1e18,-1e18];for(let[e,n]of i)t=[Math.min(t[0],e),Math.min(t[1],n),Math.max(t[2],e),Math.max(t[3],n)];return t},Rs=(i,t,e,n)=>t>=i[0]-n&&t<=i[2]+n&&e>=i[1]-n&&e<=i[3]+n;function mp(i,t,e,n){if(i.length<8)return null;let r=new Map;for(let O of i){let B=Math.round((Math.atan2(O.by-O.ay,O.bx-O.ax)*180/Math.PI%180+180)%180/5)%36;r.has(B)||r.set(B,[]),r.get(B).push(O)}let s=[];for(let[O,B]of r){if(B.length<3)continue;let V=0,J=0;for(let j of B){let G=j.bx-j.ax,$=j.by-j.ay,D=Math.hypot(G,$);G/=D,$/=D,V*G+J*$<0&&(G=-G,$=-$),V+=G,J+=$}let nt=Math.hypot(V,J);V/=nt,J/=nt;let at=-J,gt=V,Tt=B.map(j=>{let G=j.ax*V+j.ay*J,$=j.bx*V+j.by*J;return{s:j.mx*at+j.my*gt,t0:Math.min(G,$),t1:Math.max(G,$)}}).sort((j,G)=>j.s-G.s),At=new Uint8Array(Tt.length);for(let j=0;j<Tt.length;j++){if(At[j])continue;At[j]=1;let G=[Tt[j]],$=Tt[j],D=$.t0,ot=$.t1;for(let ct=j+1;ct<Tt.length;ct++){if(At[ct])continue;let St=Tt[ct];if(St.s-$.s>.45)break;Math.min(ot,St.t1)-Math.max(D,St.t0)<.5*Math.min(ot-D,St.t1-St.t0)||(At[ct]=1,G.push(St),$=St,D=Math.min(D,St.t0),ot=Math.max(ot,St.t1))}let ft=[...new Set(G.map(ct=>Math.round(ct.s*20)))].sort((ct,St)=>ct-St),Q=ft.filter((ct,St)=>St===0||ct-ft[St-1]>2).length,yt=G[0].s,xt=G[G.length-1].s,_t=ot-D;Q<3||_t<.7||_t>2.4||xt-yt<.5||(xt-yt)/(Q-1)>.42||(xt-yt)/(Q-1)<.18||s.push({R:{o:[at*yt+V*D,gt*yt+J*D],u:[at,gt],v:[V,J],L:xt-yt,W:_t},n:Q})}}if(s.length<2||s.length>4)return null;let a=(O,B)=>{let V=O.R,J=B?V.L:0;return[V.o[0]+V.u[0]*J+V.v[0]*V.W/2,V.o[1]+V.u[1]*J+V.v[1]*V.W/2]},c=[];for(let O=0;O<s.length;O++)for(let B=O+1;B<s.length;B++)for(let V of[0,1])for(let J of[0,1]){let nt=a(s[O],V),at=a(s[B],J),gt=Math.hypot(nt[0]-at[0],nt[1]-at[1]);gt<3&&c.push([gt,O,V,B,J])}c.sort((O,B)=>O[0]-B[0]);let d=new Set,u=s.map(()=>[]),h=s.map((O,B)=>B),p=O=>h[O]===O?O:h[O]=p(h[O]);for(let[O,B,V,J,nt]of c)d.has(B*2+V)||d.has(J*2+nt)||p(B)===p(J)||(d.add(B*2+V),d.add(J*2+nt),h[p(B)]=p(J),u[B].push([J,V,nt]),u[J].push([B,nt,V]));let _=s.findIndex((O,B)=>u[B].length===1);if(_<0)return null;let g=[],x=-1,v=_,M=null;for(;v>=0&&g.length<=s.length;){let O=u[v].find(J=>J[0]!==x),B=O?O[1]:M===null?1:1-M,V=M===null?1-B:M;g.push({f:s[v],enter:V}),x=v,M=O?O[2]:null,v=O?O[0]:-1}if(g.length<2)return null;let b=g.map(({f:O,enter:B})=>{let V=O.R;return B===0?{R:V,n:O.n}:{R:{o:[V.o[0]+V.u[0]*V.L,V.o[1]+V.u[1]*V.L],u:[-V.u[0],-V.u[1]],v:V.v,L:V.L,W:V.W},n:O.n}}),C=[];for(let O=0;O+1<b.length;O++){let B=b[O].R,V=b[O+1].R,J=[[B.L,0],[B.L,B.W]].map(([At,j])=>[B.o[0]+B.u[0]*At+B.v[0]*j,B.o[1]+B.u[1]*At+B.v[1]*j]).concat([[0,0],[0,V.W]].map(([At,j])=>[V.o[0]+V.u[0]*At+V.v[0]*j,V.o[1]+V.u[1]*At+V.v[1]*j])),nt=1e9,at=-1e9,gt=1e9,Tt=-1e9;for(let[At,j]of J){let G=(At-B.o[0])*B.u[0]+(j-B.o[1])*B.u[1],$=(At-B.o[0])*B.v[0]+(j-B.o[1])*B.v[1];nt=Math.min(nt,G),at=Math.max(at,G),gt=Math.min(gt,$),Tt=Math.max(Tt,$)}nt=Math.max(nt,B.L),at-nt<.6&&(at=nt+Math.max(.6,Math.min(V.W,1.6))),C.push({o:[B.o[0]+B.u[0]*nt+B.v[0]*gt,B.o[1]+B.u[1]*nt+B.v[1]*gt],u:B.u,v:B.v,L:at-nt,W:Tt-gt})}let A=Sa([...b.flatMap(O=>lr(O.R)),...C.flatMap(lr)]);if(A[2]-A[0]>9||A[3]-A[1]>9)return null;let{G:w,wall:L}=e,U=(O,B)=>{let V=Math.floor((O-w.ox)/w.r),J=Math.floor((B-w.oy)/w.r);return V<0||J<0||V>=w.W||J>=w.H||L[J*w.W+V]===1},W=(O,B)=>{let V=B?1:-1,J=B?O.L:0,nt=1.8;for(let at of[.2,O.W/2,O.W-.2]){let gt=.05;for(;gt<1.8&&!U(O.o[0]+O.u[0]*(J+V*gt)+O.v[0]*at,O.o[1]+O.u[1]*(J+V*gt)+O.v[1]*at);)gt+=.05;nt=Math.min(nt,gt)}return nt=Math.max(.6,nt),B?{o:[O.o[0]+O.u[0]*O.L,O.o[1]+O.u[1]*O.L],u:O.u,v:O.v,L:nt,W:O.W}:{o:[O.o[0]-O.u[0]*nt,O.o[1]-O.u[1]*nt],u:O.u,v:O.v,L:nt,W:O.W}},Z=W(b[0].R,!1),S=W(b[b.length-1].R,!0),z=O=>t.filter(([B,V])=>pi(O,B,V,.3)!==null).length,H=z(b[0].R),F=z(b[b.length-1].R),Y={kind:"path",F:b,lands:C,A:Z,B:S,fbox:A,box:Sa([...lr(Z),...lr(S),[A[0],A[1]],[A[2],A[3]]]),cutA:Math.sign(H-F),ctr:[(A[0]+A[2])/2,(A[1]+A[3])/2]},q=[Z.o[0]+Z.v[0]*Z.W/2,Z.o[1]+Z.v[1]*Z.W/2],X=[S.o[0]+S.v[0]*S.W/2,S.o[1]+S.v[1]*S.W/2];return(q[0]>X[0]+.3||Math.abs(q[0]-X[0])<=.3&&q[1]>X[1])&&gp(Y),Y.startA=Y.cutA>=0,Y.doorEv=0,Y.cutEv=0,Y.d0=Y.d1=0,wa(Y,n.floorH),Y}function cr(i){return{o:[i.o[0]+i.u[0]*i.L,i.o[1]+i.u[1]*i.L],u:[-i.u[0],-i.u[1]],v:i.v,L:i.L,W:i.W}}function gp(i){i.F=i.F.reverse().map(e=>({R:cr(e.R),n:e.n})),i.lands=i.lands.reverse().map(cr);let t=cr(i.A);i.A=cr(i.B),i.B=t,i.cutA=-i.cutA}function wa(i,t){let e=i.F.reduce((s,a)=>s+a.n,0);i.H=t,i.r=t/e,i.n1=1;let n=i.startA?i.F.map((s,a)=>a):i.F.map((s,a)=>i.F.length-1-a),r=0;i.fz=[],i.lz=[];for(let s of n){let a=t*i.F[s].n/e;i.fz[s]=i.startA?[r,r+a]:[r+a,r],r+=a;let c=i.startA?s:s-1;c>=0&&c<i.lands.length&&(i.lz[c]=r)}i.hMid=i.lz[0]??t/2}function yp(i,t,e){for(let n=0;n<i.F.length;n++){let r=i.F[n].R,s=pi(r,t,e,.04);if(s!==null){let[a,c]=i.fz[n],d=Math.max(0,Math.min(1,s/r.L));return{k:"f",z:a+(c-a)*d}}}for(let n=0;n<i.lands.length;n++)if(pi(i.lands[n],t,e,.04)!==null)return{k:"l",z:i.lz[n]};return pi(i.A,t,e,0)!==null?i.startA?{k:"E",z:0}:{k:"X",z:i.H}:pi(i.B,t,e,0)!==null?i.startA?{k:"X",z:i.H}:{k:"E",z:0}:null}function ve(i,t,e,n,r,s={}){let a=[],c=[],d=[],u=(_,g,x)=>a.push(_-n,x,-(g-r)),h=(_,g)=>d.push(_,g);for(let _ of i){let g=[_.pts,..._.holes];if(!s.noSides)for(let C of g)for(let A=0;A<C.length;A++){let[w,L]=C[A],[U,W]=C[(A+1)%C.length],Z=U-w,S=W-L,z=Math.hypot(Z,S);if(z<1e-9)continue;let H=S/z,F=Z/z;u(w,L,t),u(U,W,t),u(U,W,e),u(w,L,t),u(U,W,e),u(w,L,e);let Y=(w*Z+L*S)/z,q=Y+z;h(Y,t),h(q,t),h(q,e),h(Y,t),h(q,e),h(Y,e);for(let X=0;X<6;X++)c.push(H,0,F)}let x=_.pts.map(([C,A])=>new he(C,A)),v=_.holes.map(C=>C.map(([A,w])=>new he(A,w))),M;try{M=nr.triangulateShape(x,v)}catch{continue}let b=x.concat(...v);for(let[C,A,w]of M){let L=b[C],U=b[A],W=b[w],Z=(U.x-L.x)*(W.y-L.y)-(U.y-L.y)*(W.x-L.x)>0,[S,z,H]=Z?[L,U,W]:[L,W,U];s.noTop||(u(S.x,S.y,e),u(z.x,z.y,e),u(H.x,H.y,e),c.push(0,1,0,0,1,0,0,1,0),h(S.x,S.y),h(z.x,z.y),h(H.x,H.y)),s.noBottom||(u(S.x,S.y,t),u(H.x,H.y,t),u(z.x,z.y,t),c.push(0,-1,0,0,-1,0,0,-1,0),h(S.x,S.y),h(H.x,H.y),h(z.x,z.y))}}let p=new sn;return p.setAttribute("position",new ye(a,3)),p.setAttribute("normal",new ye(c,3)),p.setAttribute("uv",new ye(d,2)),p}function vp(i){let t={a:{}};for(let e in i.attributes){let n=i.attributes[e];t.a[e]=[n.array instanceof Float32Array?n.array:new Float32Array(n.array),n.itemSize]}return i.index&&(t.i=i.index.array instanceof Uint32Array||i.index.array instanceof Uint16Array?i.index.array:new Uint32Array(i.index.array)),t}function Ca(i,t=new Set){for(let e of i.items){for(let n in e.d.a)t.add(e.d.a[n][0].buffer);e.d.i&&t.add(e.d.i.buffer)}return t}var xp={concrete:"m:concrete",diaphragm:"m:diaphragm",block:"wall",gypsum:"m:gypsum"};function Ep(i,t){let{cx:e,cy:n}=Ia(i,t),r=t.floorH-t.slab,s=[];for(let a of i.rooms){if(!a.shapes)continue;let c=Math.min(r,a.ceil||r);s.push(ve(a.shapes,c-.001,c,e,n,{noTop:!0,noSides:!0}))}return i.fallback&&i.floorShapes&&s.push(ve(i.floorShapes,r,r+.001,e,n,{noTop:!0,noSides:!0})),s.length?Yn(s):null}var Ia=(i,t)=>({cx:t.center?t.center[0]:(i.box[0]+i.box[2])/2,cy:t.center?t.center[1]:(i.box[1]+i.box[3])/2}),Ls=/PRKG|PARK/i;function Mp(i,t,e){let n=i.insName||new Map,r=i.prims||[],s=[],a=new Set,c=(g,x,v,M)=>{let b=[g,x,v,M].map(C=>Math.round(C*50)).sort().join();a.has(b)||(a.add(b),s.push(g,x,v,M))};for(let g of r){if(!Ls.test(g.L||""))continue;let x=g.g&&n.get(g.g)||"",v=g.pts,M=v.length/2;if(/arrow|חץ/i.test(x)){for(let A=0;A<M-1;A++)c(v[2*A],v[2*A+1],v[2*A+2],v[2*A+3]);continue}if(M!==2)continue;let b=Math.hypot(v[2]-v[0],v[3]-v[1]),C=x.match(/(\d{3})_(\d{3})/);if(C){let A=Math.max(+C[1],+C[2])/100;Math.abs(b-A)<A*.04&&c(v[0],v[1],v[2],v[3])}else!g.g&&b>1&&c(v[0],v[1],v[2],v[3])}if(!s.length)return null;let d=.06,u=[],h=[],p=[];for(let g=0;g<s.length;g+=4){let[x,v,M,b]=s.slice(g,g+4),C=Math.hypot(M-x,b-v);if(C<.02)continue;let A=-(b-v)/C*d,w=(M-x)/C*d,L=(M-x)/C*d,U=(b-v)/C*d,W=[[x-L+A,v-U+w],[M+L+A,b+U+w],[M+L-A,b+U-w],[x-L-A,v-U-w]];for(let Z of[0,2,1,0,3,2])u.push(W[Z][0]-t,.014,-(W[Z][1]-e)),h.push(0,1,0),p.push(W[Z][0],W[Z][1])}let _=new sn;return _.setAttribute("position",new ye(u,3)),_.setAttribute("normal",new ye(h,3)),_.setAttribute("uv",new ye(p,2)),_}function Pa(i,t){let{G:e,wall:n,rail:r,open:s,ops:a,rooms:c,roomLab:d,floor:u}=i,{W:h,H:p,r:_,ox:g,oy:x}=e,{cx:v,cy:M}=Ia(i,t),b=D=>ar(h,p,D,_,g,x),C=[],A=(D,ot,ft,Q)=>{!ot||!ot.attributes.position.count||C.push({name:D,mat:ft,d:vp(ot),...Q||{}})},w=t.floorH-t.slab,L=t.noStairs?[]:Ta(i,t);i.stairs=L;let U=new Int16Array(h*p),W=new Uint8Array(h*p),Z=[];L.forEach((D,ot)=>{let ft=[],Q=[];if(D.kind==="path")ft.push(D.box[0],D.box[2]),Q.push(D.box[1],D.box[3]);else for(let[dt,lt]of[[-D.d0,0],[D.L+D.d1,0],[-D.d0,D.Wd],[D.L+D.d1,D.Wd]])ft.push(D.o[0]+D.u[0]*dt+D.v[0]*lt),Q.push(D.o[1]+D.u[1]*dt+D.v[1]*lt);let yt=Math.max(0,Math.floor((Math.min(...ft)-g)/_)),xt=Math.min(h-1,Math.ceil((Math.max(...ft)-g)/_)),_t=Math.max(0,Math.floor((Math.min(...Q)-x)/_)),ct=Math.min(p-1,Math.ceil((Math.max(...Q)-x)/_)),St=Math.ceil(.4/_),P=Math.max(0,yt-St),k=Math.min(h-1,xt+St),K=Math.max(0,_t-St),st=Math.min(p-1,ct+St);for(let dt=K;dt<=st;dt++)for(let lt=P;lt<=k;lt++){let pt=dt*h+lt,bt=g+(lt+.5)*_,Yt=x+(dt+.5)*_;if(D.kind==="path")Rs(D.box,bt,Yt,.35)&&(W[pt]=1);else{let zt=bt-D.o[0],Xt=Yt-D.o[1],Nt=zt*D.u[0]+Xt*D.u[1],Lt=zt*D.v[0]+Xt*D.v[1];Nt>-D.d0-.35&&Nt<D.L+D.d1+.35&&Lt>-.35&&Lt<D.Wd+.35&&(W[pt]=1)}if(n[pt]||U[pt])continue;let Bt=ba(D,bt,Yt);Bt>=0&&(U[pt]=ot*3+Bt+1)}Z.push([yt,_t,xt,ct])});let S=(D,ot)=>{let[ft,Q,yt,xt]=ot,_t=yt-ft+3,ct=xt-Q+3;return ar(_t,ct,St=>{let P=St%_t+ft-1,k=Math.floor(St/_t)+Q-1;return P>=0&&k>=0&&P<h&&k<p&&D(k*h+P)},_,g+(ft-1)*_,x+(Q-1)*_)},z=i.wmat,H=i.MATS,F=b(D=>n[D]===1),Y=ve(F,0,w,v,M),q=new Set;for(let D=0;D<z.length;D++)n[D]&&z[D]&&q.add(z[D]);if(!q.size||q.size===1&&H[[...q][0]]==="plain")A("walls",Y,"wall");else{A("walls",ve(b(D=>n[D]===1&&(!z[D]||H[z[D]]==="plain")),0,w,v,M),"wall");for(let D of q)H[D]!=="plain"&&A("walls",ve(b(ot=>n[ot]===1&&z[ot]===D),0,w,v,M),xp[H[D]]||"wall")}A("edges",new er(Y,25),"edges",{line:!0});let X=t.sill,O=t.head,B=new Map;a.forEach((D,ot)=>{if(!D.n)return;let ft;D.type==="door"?ft="d"+Math.min(w,t.useNameH&&D.h?D.h:t.doorH).toFixed(3):ft="w",B.has(ft)||B.set(ft,new Set),B.get(ft).add(ot+1)});let V=[],J=[],nt=[];for(let[D,ot]of B){let ft=b(Q=>s[Q]>0&&ot.has(s[Q]));if(D==="w")O<w&&V.push(ve(ft,O,w,v,M)),X>0&&J.push(ve(ft,0,X,v,M)),nt.push(ve(ft,X,O,v,M,{noTop:!0,noBottom:!0}));else{let Q=+D.slice(1);Q<w-.01&&V.push(ve(ft,Q,w,v,M))}}V.length&&A("walls",Yn(V),"wall"),J.length&&A("walls",Yn(J),"wall"),nt.length&&A("glass",Yn(nt),"glass",{renderOrder:3});let at=[];a.forEach(D=>{if(D.type!=="door"||!D.n)return;let ot=Math.min(w,t.useNameH&&D.h?D.h:t.doorH)-.01;for(let[ft,Q,yt,xt]of D.leaves){let _t=Math.hypot(yt-ft,xt-Q);if(_t<.2)continue;let ct=new tr(_t,ot,.04);ct.translate(_t/2,ot/2,0),ct.rotateY(Math.atan2(xt-Q,yt-ft)),ct.translate(ft-v,.005,-(Q-M)),at.push(ct)}}),at.length&&A("leaves",Yn(at),"leaf");let gt=b(D=>r[D]===1&&!W[D]);gt.length&&A("rail",ve(gt,0,t.railH,v,M),"rail");let Tt=b(D=>u[D]===1&&!U[D]);A("slab",ve(Tt,-t.slab,-.001,v,M),"slab"),L.forEach((D,ot)=>{for(let ft=0;ft<3;ft++){let Q=ot*3+ft+1;A("slab",ve(S(yt=>u[yt]===1&&U[yt]===Q,Z[ot]),-t.slab,-.001,v,M),"slab",{stair:[ot,ft]})}}),i.fallback&&(i.floorShapes=Tt);for(let D of c){let ot=D.comp,[ft,Q,yt,xt]=D.box,_t=yt-ft+3,ct=xt-Q+3,St=ar(_t,ct,P=>{let k=P%_t+ft-1,K=Math.floor(P/_t)+Q-1;return k>=0&&K>=0&&k<h&&K<p&&d[K*h+k]===ot&&!n[K*h+k]&&!U[K*h+k]},_,g+(ft-1)*_,x+(Q-1)*_);D.shapes=St,A("finish",ve(St,0,.012,v,M,{noBottom:!0}),"finish",{room:D.id})}let At=new Map(c.map(D=>[D.comp,D]));L.forEach((D,ot)=>{for(let ft=0;ft<3;ft++){let Q=ot*3+ft+1,yt=new Map,[xt,_t,ct,St]=Z[ot];for(let K=_t;K<=St;K++)for(let st=xt;st<=ct;st++){let dt=K*h+st;U[dt]===Q&&d[dt]&&yt.set(d[dt],(yt.get(d[dt])||0)+1)}let P=[...yt].sort((K,st)=>st[1]-K[1])[0]?.[0],k=At.get(P);A("finish",ve(S(K=>U[K]===Q&&d[K]>0,Z[ot]),0,.012,v,M,{noBottom:!0}),"finish",{room:k?k.id:null,stair:[ot,ft]})}});let j=Mp(i,v,M);j&&A("paint",j,"paint",{renderOrder:1}),A("ceil",Ep(i,t),"ceil"),A("ceilSlab",ve(Tt,w,t.floorH,v,M),"slab");let G=i.prims||[],$=0;for(let D of G){if(D.role!=="lines"&&D.role!=="door"&&D.role!=="window"||Ls.test(D.L||""))continue;let ot=D.pts.length/2;$+=ot-1+(D.c&&ot>2?1:0)}if($>0){let D=new Float32Array($*6),ot=0,ft=(Q,yt,xt,_t)=>{D[ot++]=Q-v,D[ot++]=.016,D[ot++]=-(yt-M),D[ot++]=xt-v,D[ot++]=.016,D[ot++]=-(_t-M)};for(let Q of G){if(Q.role!=="lines"&&Q.role!=="door"&&Q.role!=="window"||Ls.test(Q.L||""))continue;let yt=Q.pts,xt=yt.length/2;if(L.length){let _t=(yt[0]+yt[yt.length-2])/2,ct=(yt[1]+yt[yt.length-1])/2,St=Math.floor((_t-g)/_),P=Math.floor((ct-x)/_);if(St>=0&&P>=0&&St<h&&P<p&&W[P*h+St])continue}for(let _t=0;_t<xt-1;_t++)ft(yt[2*_t],yt[2*_t+1],yt[2*_t+2],yt[2*_t+3]);Q.c&&xt>2&&ft(yt[2*xt-2],yt[2*xt-1],yt[0],yt[1])}C.push({name:"planlines",mat:"lines",line:!0,d:{a:{position:[D.slice(0,ot),3]}}})}return{items:C,cx:v,cy:M,wallTop:w}}function Ap(i){let t=new Uint8Array(i);if(t[0]!==70||t[1]!==76||t[2]!==84||t[3]!==49)throw new Error("bad flat pack");let e=new DataView(t.buffer,t.byteOffset).getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(8,8+e))),r=8+e+(4-(8+e)%4)%4,s=new Float32Array(t.buffer.slice(t.byteOffset+r)),a=0;for(let c of n.prims){let d=c.n;delete c.n;let u=new Array(d);for(let h=0;h<d;h++)u[h]=s[a+h];a+=d,c.pts=u}return n}async function Ds(i){let t=atob(i.trim()),e=new Uint8Array(t.length);for(let r=0;r<t.length;r++)e[r]=t.charCodeAt(r);let n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return Ap(n)}var Sp=/FLOR-PATT|SDWK|SIDEWALK|מדרכ/i,Tp=/PRKG|PARK/i,bp=/(חניה|חנייה|חניון|parking|רמפה|ramp)/i;function wp(i){let t=0,e=i.length/2;for(let n=0,r=e-1;n<e;r=n++)t+=(i[2*r]+i[2*n])*(i[2*r+1]-i[2*n+1]);return t/2}function Cp(i){let t=0,e=i.length/2;for(let n=0,r=e-1;n<e;r=n++)t+=Math.hypot(i[2*n]-i[2*r],i[2*n+1]-i[2*r+1]);return t}function Ip(i){let t=1/0,e=1/0,n=-1/0,r=-1/0;for(let s=0;s<i.length;s+=2){let a=i[s],c=i[s+1];a<t&&(t=a),a>n&&(n=a),c<e&&(e=c),c>r&&(r=c)}return[t,e,n,r]}function dr(i,t,e){let n=!1,r=i.length/2;for(let s=0,a=r-1;s<r;a=s++){let c=i[2*s],d=i[2*s+1],u=i[2*a],h=i[2*a+1];d>e!=h>e&&t<(u-c)*(e-d)/(h-d)+c&&(n=!n)}return n}function Pp(i,t,e){let n=i.b;if(t<n[0]||t>n[2]||e<n[1]||e>n[3]||!dr(i.p,t,e))return!1;for(let r of i.h||[])if(dr(r,t,e))return!1;return!0}function Ns(i){let t=i.length/2,e=0,n=1,r=0;for(let u=0,h=t-1;u<t;h=u++){let p=i[2*u]-i[2*h],_=i[2*u+1]-i[2*h+1],g=Math.hypot(p,_);g>e&&(e=g,n=p/g,r=_/g)}let s=1/0,a=-1/0,c=1/0,d=-1/0;for(let u=0;u<t;u++){let h=i[2*u]*n+i[2*u+1]*r,p=-i[2*u]*r+i[2*u+1]*n;h<s&&(s=h),h>a&&(a=h),p<c&&(c=p),p>d&&(d=p)}return{ux:n,uy:r,L:a-s,W:d-c,cs:(s+a)/2,ct:(c+d)/2}}function Ra(i,t,e){let n=zr[e.unit]||1,r=e.region,{G:s,roomLab:a,roomOf:c,rooms:d,wall:u,floor:h}=t,p=(S,z)=>{let H=Math.floor((S-s.ox)/s.r),F=Math.floor((z-s.oy)/s.r);return H<0||F<0||H>=s.W||F>=s.H?-1:F*s.W+H},_=S=>{let z=c[a[S]];return z>=0?d[z]:null},g=(S,z)=>{for(let[H,F]of[[1,0],[-1,0],[0,1],[0,-1]]){let Y=p(S+H*1.2,z+F*1.2);if(Y>=0&&!u[Y]&&h[Y]===1&&x(_(Y)))return!0}return!1},x=S=>!S||S.kind==="park"||!S.name&&S.area>80||bp.test(S.name||""),v=S=>!r||S[0]/n>=r[0]&&S[0]/n<=r[2]&&S[1]/n>=r[1]&&S[1]/n<=r[3],M=[];for(let S of i.prims){if(S.k!=="f"||!Sp.test(S.L||"")||/CUT/i.test(S.L)||S.pat&&S.pat!=="SOLID"||S.pts.length<6)continue;let z=new Float32Array(S.pts.length);for(let F=0;F<z.length;F++)z[F]=S.pts[F]*n;if(!v(z))continue;let H=Math.abs(wp(z));H<.08||M.push({p:z,A:H,b:Ip(z),h:[]})}M.sort((S,z)=>z.A-S.A);let b=[];for(let S of M){let z=b.find(H=>S.b[0]>=H.b[0]&&S.b[2]<=H.b[2]&&S.b[1]>=H.b[1]&&S.b[3]<=H.b[3]&&dr(H.p,S.p[0],S.p[1])&&!H.h.some(F=>dr(F,S.p[0],S.p[1])));z?z.h.push(S.p):b.push(S)}let C=[];for(let S of b){let z=Ns(S.p),H=2*S.A/Cp(S.p),F=0,Y=0,q=0,[X,O,B,V]=S.b,J=Math.max(.3,Math.sqrt((B-X)*(V-O)/40));for(let at=O+J/2;at<V;at+=J)for(let gt=X+J/2;gt<B;gt+=J){if(!Pp(S,gt,at))continue;let Tt=p(gt,at);if(!(Tt<0)){if(Y++,u[Tt]){q++;continue}h[Tt]===1&&x(_(Tt))&&F++}}if(!Y){let at=p(S.p[0],S.p[1]);at>=0&&h[at]===1&&x(_(at))&&(F=1,Y=1)}if(!Y||F<(Y-q)*.5||q>Y*.5)continue;let nt=z.W<.75&&S.A<3&&S.h.length===0?"z":"r";C.push({t:nt,p:S.p,h:S.h,b:S.b,A:S.A,th:H})}let A=C.filter(S=>S.t==="z");for(let S of C){if(S.t!=="r"||S.A>40)continue;let z=Ns(S.p),H=0;for(let F of A){let Y=(F.b[0]+F.b[2])/2,q=(F.b[1]+F.b[3])/2;if(Y>S.b[0]-2.2&&Y<S.b[2]+2.2&&q>S.b[1]-2.2&&q<S.b[3]+2.2){let X=Ns(F.p);(Math.abs(X.L-z.W)<.35||Math.abs(X.L-z.L)<.35)&&H++}}H>=1&&(S.t="w")}let w=new Map((i.inserts||[]).map(S=>[S.g,S.name])),L=new Map;for(let S of i.prims){if(!S.g||!Tp.test(S.L||"")||S.pts.length!==4)continue;let z=w.get(S.g)||"",H=z.match(/(\d{3})_(\d{3})/);if(!H||/arrow|חץ/i.test(z))continue;let F=Math.max(+H[1],+H[2])/100,Y=Math.min(+H[1],+H[2])/100,q=S.pts.map(B=>B*n),X=Math.hypot(q[2]-q[0],q[3]-q[1]);if(Math.abs(X-F)>F*.04)continue;let O=L.get(S.g);O||L.set(S.g,O={long:F,short:Y,segs:[]}),O.segs.push(q)}let U=[],W=(S,z)=>{let H=p(S,z);return H>=0&&!u[H]&&h[H]===1};for(let S of L.values()){if(S.segs.length<1)continue;let z=S.segs[0],H=(z[0]+z[2])/2,F=(z[1]+z[3])/2,Y=(z[2]-z[0])/S.long,q=(z[3]-z[1])/S.long,X=S.short;if(S.segs.length>=2){let G=S.segs[1],$=(G[0]+G[2])/2,D=(G[1]+G[3])/2;X=Math.hypot($-H,D-F),H=(H+$)/2,F=(F+D)/2}else{let G=-q,$=Y,D=W(H+G*X/2,F+$*X/2)?1:-1;H+=G*D*X/2,F+=$*D*X/2}(X<1.8||X>4.2)&&(X=S.short);let O=G=>{let $=0;for(let D=1;D<=6;D++)W(H+Y*G*(S.long/2+D*.5),F+q*G*(S.long/2+D*.5))&&$++;return $},B=O(1);O(-1)>B&&(Y=-Y,q=-q);let J=0,nt=-q,at=Y;for(let G of[-.4,-.2,0,.2,.4])for(let $=0;$<=4;$++){let D=S.long/2+.1+$*.15,ot=p(H-Y*D+nt*G*X,F-q*D+at*G*X);if(ot>=0&&u[ot]){J++;break}}let gt=J>=4?1:0,Tt=p(H,F);if(Tt<0)continue;let At=_(Tt),j=At&&/טעינ|charg|\bEV\b/i.test(At.name||"")?2:0;U.push(H,F,Y,q,X,S.long,gt|j)}let Z=[];{let{W:S,H:z,r:H}=s,F=new Uint8Array(S*z),Y=Math.ceil(4.4/H*(1.6/H)),q=[],X=[];for(let O=0;O<S*z;O++){if(!u[O]||F[O])continue;let B=0,V=!1;for(q.length=0,q.push(O),F[O]=1,X.length=0;q.length;){let lt=q.pop();B++,V||X.push(lt),B>Y&&(V=!0);let pt=lt%S,bt=(lt-pt)/S;pt>0&&u[lt-1]&&!F[lt-1]&&(F[lt-1]=1,q.push(lt-1)),pt<S-1&&u[lt+1]&&!F[lt+1]&&(F[lt+1]=1,q.push(lt+1)),bt>0&&u[lt-S]&&!F[lt-S]&&(F[lt-S]=1,q.push(lt-S)),bt<z-1&&u[lt+S]&&!F[lt+S]&&(F[lt+S]=1,q.push(lt+S))}if(V)continue;let J=B*H*H;if(J<.06)continue;let nt=0,at=0;for(let lt of X)nt+=lt%S,at+=lt/S|0;nt/=B,at/=B;let gt=0,Tt=0,At=0;for(let lt of X){let pt=lt%S-nt,bt=(lt/S|0)-at;gt+=pt*pt,Tt+=bt*bt,At+=pt*bt}let j=.5*Math.atan2(2*At,gt-Tt),G=Math.cos(j),$=Math.sin(j),D=1e9,ot=-1e9,ft=1e9,Q=-1e9;for(let lt of X){let pt=lt%S-nt,bt=(lt/S|0)-at,Yt=pt*G+bt*$,Bt=-pt*$+bt*G;Yt<D&&(D=Yt),Yt>ot&&(ot=Yt),Bt<ft&&(ft=Bt),Bt>Q&&(Q=Bt)}let yt=(ot-D+1)*H,xt=(Q-ft+1)*H;if(yt>4.3||xt<.18||xt>1.6)continue;let _t=Math.min(.1,Math.max(0,(H-.07)*5)),ct=J/(yt*xt),St=Math.abs(yt-xt)<Math.max(.08,.9*H)&&ct>.68-_t&&ct<.88+_t*.5;if(!St&&ct<.86-_t*.5)continue;let P=(D+ot)/2,k=(ft+Q)/2,K=s.ox+(nt+.5+P*G-k*$)*H,st=s.oy+(at+.5+P*$+k*G)*H,dt=p(K,st);dt<0||!x(_(dt))&&!g(K,st)||Z.push([K,st,G,$,yt,xt,St?1:0])}}return t.cols=Float32Array.from(Z.flat()),t.side=C.map(S=>({t:S.t,p:S.p,h:S.h,b:S.b})),t.stalls=Float32Array.from(U),{side:C.length,raised:C.filter(S=>S.t==="r").length,walk:C.filter(S=>S.t==="w").length,zebra:A.length,stalls:U.length/7,cols:Z.length}}var La=null,Vn=new Map,Rp=async()=>La||(La=await Eo.create("."));function Lp(i,t){let e=new TextDecoder().decode(new Uint8Array(t,0,Math.min(6,t.byteLength))),n;if(/^AC10\d\d/.test(e))n=i.dwg_read_data(t,wn.DWG);else{let a=new TextDecoder("utf-8",{fatal:!1}).decode(t);/\uFFFD/.test(a.slice(0,2e5))&&(a=new TextDecoder("windows-1255").decode(t)),n=i.dwg_read_data(a,wn.DXF)}if(!n)throw new Error("read failed");let r=i.convert(n);try{i.dwg_free(n)}catch{}let s=Co(r);if(!s.prims.length)throw new Error("empty");return s}function Da(i){let t=0,e=0;for(let n=0;n<i.length;n++){let r=i[n];r<t?t=r:r>e&&(e=r)}return t>=0&&e<256?Uint8Array.from(i):t>=0&&e<65536?Uint16Array.from(i):t>-32768&&e<32768?Int16Array.from(i):i}function Dp(i){delete i.wmat,i.open=Da(i.open),i.roomLab=Da(i.roomLab)}function Na(i){let t=e=>/GRID/i.test(e.L);return{lite:!0,header:i.header,layers:i.layers,box:Yr(i.prims),prims:i.prims.filter(t),texts:(i.texts||[]).filter(t)}}function Np(i,t,e,n=()=>{}){let r=[],s=performance.now(),a=Lo(i,t,e,u=>r.push(u)),c=performance.now();if(a.error)return{plan:a,logs:r};n("\u05D9\u05D5\u05E6\u05E8 \u05D2\u05D9\u05D0\u05D5\u05DE\u05D8\u05E8\u05D9\u05D4");try{r.push("park "+JSON.stringify(Ra(i,a,e)))}catch(u){a.side=[],a.stalls=new Float32Array(0),r.push("park err "+u.message)}a.insName=new Map((i.inserts||[]).map(u=>[u.g,u.name]));let d=Pa(a,e);return delete a.insName,r.push(`ms plan ${Math.round(c-s)} geo ${Math.round(performance.now()-c)}`),{plan:a,geo:d,logs:r}}var Fa=(async()=>{try{let i=await(await fetch(self.location.href)).arrayBuffer();return[...new Uint8Array(await crypto.subtle.digest("SHA-256",i)).slice(0,8)].map(e=>e.toString(16).padStart(2,"0")).join("")}catch{return null}})(),Ua=null,Up=()=>Ua||(Ua=new Promise(i=>{try{let t=indexedDB.open("mivne3d-cache",1);t.onupgradeneeded=()=>t.result.createObjectStore("b"),t.onsuccess=()=>i(t.result),t.onerror=()=>i(null)}catch{i(null)}})),Ba=async(i,t)=>{let e=await Up();return e?new Promise(n=>{try{let r=e.transaction("b",i),s=t(r.objectStore("b"));r.oncomplete=()=>n(s&&"result"in s?s.result:!0),r.onerror=r.onabort=()=>n(null)}catch{n(null)}}):null},Op={Uint8Array,Uint16Array,Int16Array,Int32Array,Uint32Array,Float32Array,Float64Array,Int8Array},Ga=(i,t)=>new Response(new Blob([i]).stream().pipeThrough(t?new CompressionStream("gzip"):new DecompressionStream("gzip"))).arrayBuffer();function Os(i){if(ArrayBuffer.isView(i))return i.byteLength<4096?i.slice():Ga(new Uint8Array(i.buffer,i.byteOffset,i.byteLength),!0).then(t=>({__t:i.constructor.name,z:t}));if(Array.isArray(i))return!i.length||typeof i[0]!="object"?i:Promise.all(i.map(Os));if(i&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype){let t=Object.keys(i);return Promise.all(t.map(e=>Os(i[e]))).then(e=>Object.fromEntries(t.map((n,r)=>[n,e[r]])))}return i}async function Fs(i){if(i&&i.__t&&i.z)return new Op[i.__t](await Ga(i.z,!1));if(Array.isArray(i))return!i.length||typeof i[0]!="object"?i:Promise.all(i.map(Fs));if(i&&typeof i=="object"&&Object.getPrototypeOf(i)===Object.prototype){let t=Object.keys(i),e=await Promise.all(t.map(n=>Fs(i[n])));return Object.fromEntries(t.map((n,r)=>[n,e[r]]))}return i}async function Fp(i){let t=await Fa;if(!t||!self.indexedDB)return null;let e=await Ba("readonly",n=>n.get(t+"|"+i));return e?Fs(e):null}async function Bp(i,t){let e=await Fa;if(!e||!self.indexedDB)return;let n=await t;await Ba("readwrite",r=>{r.put(n,e+"|"+i);let s=r.openKeyCursor();return s.onsuccess=()=>{let a=s.result;a&&(String(a.key).startsWith(e+"|")||r.delete(a.key),a.continue())},null})}function Oa(i){let t=new Set;for(let e of["wall","rail","open","roomLab","roomOf","floor"])t.add(i.plan[e].buffer);return Ca(i.geo,t),[...t]}var Us=new Set;typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&(self.onmessage=async i=>{let{id:t,op:e}=i.data,n=r=>self.postMessage({id:t,progress:r});try{if(e==="ping")return self.postMessage({id:t,res:"pong"});if(e==="parse"){n("\u05D8\u05D5\u05E2\u05DF \u05D0\u05EA \u05DE\u05E0\u05D5\u05E2 \u05E7\u05E8\u05D9\u05D0\u05EA \u05D4-DWG");let r=await Rp();n("\u05E7\u05D5\u05E8\u05D0 \u05D0\u05EA \u05D4\u05E9\u05E8\u05D8\u05D5\u05D8");let s=Lp(r,i.data.buf);return Vn.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="packed"){let r=await fetch(i.data.url);if(!r.ok)throw new Error("HTTP "+r.status);let s=await Ds(await r.text());return Vn.set(i.data.key,s),self.postMessage({id:t,res:s})}if(e==="packedLite"){let r=await fetch(i.data.url);if(!r.ok)throw new Error("HTTP "+r.status);let s=await Ds(await r.text());return Vn.set(i.data.key,s),self.postMessage({id:t,res:Na(s)})}if(e==="cget"){let r=await Fp(i.data.ck).catch(()=>null);return self.postMessage({id:t,res:r},r?Oa(r):[])}if(e==="setFlat")return Vn.set(i.data.key,i.data.flat),self.postMessage({id:t,res:!0});if(e==="idle")return await Promise.all([...Us]),self.postMessage({id:t,res:!0});if(e==="drop")return Vn.delete(i.data.key),self.postMessage({id:t,res:!0});if(e==="build"){let r=Vn.get(i.data.key);if(!r)throw new Error("no-flat");let s=Np(r,i.data.roles,i.data.S,n),{plan:a}=s;if(delete a.prims,a.error)return self.postMessage({id:t,res:s});Dp(a);let c=i.data.ck?Os({lite:Na(r),plan:a,geo:s.geo}):null;if(self.postMessage({id:t,res:s},Oa(s)),c){let d=Bp(i.data.ck,c).catch(()=>{});Us.add(d),await d,Us.delete(d)}return}throw new Error("unknown op "+e)}catch(r){self.postMessage({id:t,err:String(r&&r.message||r)})}});export{Np as buildAll,Na as liteOf,Lp as parseBuf};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
