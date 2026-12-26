import{o}from"./rolldown-runtime-CeLK2vOq.js";import{n,t}from"./jsx-runtime-ClzDbNfR.js";import{t as r}from"./lib-rWjn9wCI.js";import{s,t as a}from"./Loader-UAZqxsnw-BeODusvQ.js";import{t as e}from"./CopyToClipboard-i_OQSBJr-C5tu5hOu.js";import{t as i}from"./OpenLink-CUpJ1mOr-CYWhFHH9.js";import{t as c}from"./QrCode-Bs_0oHCg-Caoi1EbP.js";import{W as l,j as u,m,y}from"./user-D5xiIl3N-COFECobQ.js";import{t as p}from"./ScreenLayout-KqUZAt8c-D6JbK2b3.js";import{t as d}from"./farcaster-DPlSjvF5-RQS9f-le.js";var h=t(),g=o(n(),1),_=o(r(),1),v=`#8a63d2`,f=({appName:o,loading:n,success:t,errorMessage:r,connectUri:s,onBack:l,onClose:u,onOpenFarcaster:m})=>h.jsx(p,_.isMobile||n?_.isIOS?{title:r?r.message:`Add a signer to Farcaster`,subtitle:r?r.detail:`This will allow ${o} to add casts, likes, follows, and more on your behalf.`,icon:d,iconVariant:`loading`,iconLoadingStatus:{success:t,fail:!!r},primaryCta:s&&m?{label:`Open Farcaster app`,onClick:m}:void 0,onBack:l,onClose:u,watermark:!0}:{title:r?r.message:`Requesting signer from Farcaster`,subtitle:r?r.detail:`This should only take a moment`,icon:d,iconVariant:`loading`,iconLoadingStatus:{success:t,fail:!!r},onBack:l,onClose:u,watermark:!0,children:s&&_.isMobile&&h.jsx(b,{children:h.jsx(i,{text:`Take me to Farcaster`,url:s,color:v})})}:{title:`Add a signer to Farcaster`,subtitle:`This will allow ${o} to add casts, likes, follows, and more on your behalf.`,onBack:l,onClose:u,watermark:!0,children:h.jsxs(x,{children:[h.jsx(S,{children:s?h.jsx(c,{url:s,size:275,squareLogoElement:d}):h.jsx(T,{children:h.jsx(a,{})})}),h.jsxs(C,{children:[h.jsx(w,{children:`Or copy this link and paste it into a phone browser to open the Farcaster app.`}),s&&h.jsx(e,{text:s,itemName:`link`,color:v})]})]})}),b=s.div`
  margin-top: 24px;
`,x=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`,S=s.div`
  padding: 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 275px;
`,C=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`,w=s.div`
  font-size: 0.875rem;
  text-align: center;
  color: var(--privy-color-foreground-2);
`,T=s.div`
  position: relative;
  width: 82px;
  height: 82px;
`,E={component:()=>{let{lastScreen:o,navigateBack:n,data:t}=y(),r=m(),{requestFarcasterSignerStatus:s,closePrivyModal:a}=u(),[e,i]=g.useState(void 0),[c,p]=g.useState(!1),[d,_]=g.useState(!1),v=g.useRef([]),b=t?.farcasterSigner;g.useEffect((()=>{let o=Date.now(),n=setInterval((async()=>{if(!b?.public_key)return clearInterval(n),void i({retryable:!0,message:`Connect failed`,detail:`Something went wrong. Please try again.`});b.status===`approved`&&(clearInterval(n),p(!1),_(!0),v.current.push(setTimeout((()=>a({shouldCallAuthOnSuccess:!1,isSuccess:!0})),1400)));let t=await s(b?.public_key),r=Date.now()-o;t.status===`approved`?(clearInterval(n),p(!1),_(!0),v.current.push(setTimeout((()=>a({shouldCallAuthOnSuccess:!1,isSuccess:!0})),l))):r>3e5?(clearInterval(n),i({retryable:!0,message:`Connect failed`,detail:`The request timed out. Try again.`})):t.status===`revoked`&&(clearInterval(n),i({retryable:!0,message:`Request rejected`,detail:`The request was rejected. Please try again.`}))}),2e3);return()=>{clearInterval(n),v.current.forEach((o=>clearTimeout(o)))}}),[]);let x=b?.status===`pending_approval`?b.signer_approval_url:void 0;return h.jsx(f,{appName:r.name,loading:c,success:d,errorMessage:e,connectUri:x,onBack:o?n:void 0,onClose:()=>a(),onOpenFarcaster:()=>{x&&(window.location.href=x)}})}};export{E as FarcasterSignerStatusScreen,E as default,f as FarcasterSignerStatusView};