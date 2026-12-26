import{o as e}from"./rolldown-runtime-CeLK2vOq.js";import{n,t}from"./jsx-runtime-ClzDbNfR.js";import{r}from"./esm-BoLU-Ml9.js";import{t as h}from"./createLucideIcon-yeVbyo-j.js";import{s}from"./Loader-UAZqxsnw-BeODusvQ.js";import{M,y}from"./getAddress-DcABweca.js";import{H as c,W as l,s as u}from"./esm-jgw5OtbF.js";import{t as d}from"./CopyToClipboard-i_OQSBJr-C5tu5hOu.js";import{r as f}from"./Layouts-CaU-iybi-BHrbNl27.js";import{n as p,t as m}from"./JsonTree-BHzNC-ic-CQHxl4Mt.js";import{i,v}from"./use-sign-transaction-internal-Do7HsQhw-D_E__JzT.js";import{C,W as g,j,st as b,y as x}from"./user-D5xiIl3N-COFECobQ.js";import{t as S}from"./ScreenLayout-KqUZAt8c-D6JbK2b3.js";var _=h(`square-pen`,[[`path`,{d:`M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7`,key:`1m0v6g`}],[`path`,{d:`M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z`,key:`ohrbg2`}]]),w=t(),T=e(n(),1),E=s.img`
  && {
    height: ${e=>e.size===`sm`?`65px`:`140px`};
    width: ${e=>e.size===`sm`?`65px`:`140px`};
    border-radius: 16px;
    margin-bottom: 12px;
  }
`,D=e=>{if(!M(e))return e;try{let n=y(e);return n.includes(`�`)?e:n}catch{return e}},O=e=>{try{let n=r.decode(e),t=new TextDecoder().decode(n);return t.includes(`�`)?e:t}catch{return e}},k=e=>{let{types:n,primaryType:t,...r}=e.typedData;return w.jsxs(w.Fragment,{children:[w.jsx(P,{data:r}),w.jsx(d,{text:(h=e.typedData,JSON.stringify(h,null,2)),itemName:`full payload to clipboard`}),` `]});var h},A=({method:e,messageData:n,copy:t,iconUrl:r,isLoading:h,success:s,walletProxyIsLoading:M,errorMessage:y,isCancellable:c,onSign:l,onCancel:u,onClose:d})=>w.jsx(S,{title:t.title,subtitle:t.description,showClose:!0,onClose:d,icon:_,iconVariant:`subtle`,helpText:y?w.jsx(N,{children:y}):void 0,primaryCta:{label:t.buttonText,onClick:l,disabled:h||s||M,loading:h},secondaryCta:c?{label:`Not now`,onClick:u,disabled:h||s||M}:void 0,watermark:!0,children:w.jsxs(f,{children:[r?w.jsx(E,{style:{alignSelf:`center`},size:`sm`,src:r,alt:`app image`}):null,w.jsxs(o,{children:[e===`personal_sign`&&w.jsx(F,{children:D(n)}),e===`eth_signTypedData_v4`&&w.jsx(k,{typedData:n}),e===`solana_signMessage`&&w.jsx(F,{children:O(n)})]})]})}),a={component:()=>{let{authenticated:e}=C(),{initializeWalletProxy:n,closePrivyModal:t}=j(),{navigate:r,data:h,onUserCloseViaDialogOrKeybindRef:s}=x(),[M,y]=T.useState(!0),[d,f]=T.useState(``),[p,m]=T.useState(),[S,_]=T.useState(null),[E,D]=T.useState(!1);T.useEffect((()=>{e||r(`LandingScreen`)}),[e]),T.useEffect((()=>{n(b).then((e=>{y(!1),e||(f(`An error has occurred, please try again.`),m(new v(new i(d,u.E32603_DEFAULT_INTERNAL_ERROR.eipCode))))}))}),[]);let{method:O,data:k,confirmAndSign:a,onSuccess:o,onFailure:N,uiOptions:P}=h.signMessage,F={title:P?.title||`Sign message`,description:P?.description||`Signing this message will not cost you any fees.`,buttonText:P?.buttonText||`Sign and continue`},I=e=>{e?o(e):N(p||new v(new i(`The user rejected the request.`,u.E4001_USER_REJECTED_REQUEST.eipCode))),t({shouldCallAuthOnSuccess:!1}),setTimeout((()=>{_(null),f(``),m(void 0)}),200)};return s.current=()=>{I(S)},w.jsx(A,{method:O,messageData:k,copy:F,iconUrl:P?.iconUrl&&typeof P.iconUrl==`string`?P.iconUrl:void 0,isLoading:E,success:S!==null,walletProxyIsLoading:M,errorMessage:d,isCancellable:P?.isCancellable,onSign:async()=>{D(!0),f(``);try{let e=await a();_(e),D(!1),setTimeout((()=>{I(e)}),g)}catch(e){console.error(e);let n=e instanceof c&&e.code===l.MISSING_MFA_ENROLLMENT?e.message:`An error has occurred, please try again.`;f(n),m(new v(new i(n,u.E32603_DEFAULT_INTERNAL_ERROR.eipCode))),D(!1)}},onCancel:()=>I(null),onClose:()=>I(S)})}},o=s.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,N=s.p`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-error-dark);
    font-size: 14px;
    line-height: 22px;
  }
`,P=s(m)`
  margin-top: 0;
`,F=s(p)`
  margin-top: 0;
`;export{a as SignRequestScreen,a as default,A as SignRequestView};