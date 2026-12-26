import{o as e}from"./rolldown-runtime-CeLK2vOq.js";import{n as t,t as n}from"./jsx-runtime-ClzDbNfR.js";import{c,s}from"./Loader-UAZqxsnw-BeODusvQ.js";import{m}from"./getAddress-DcABweca.js";import{P,S,T}from"./prepareFundingModalData-B1p23j6y-BXVZ-Fes.js";import{O,b,j,m as f}from"./user-D5xiIl3N-COFECobQ.js";import{a}from"./start-mfa-enrollment-BTjpZV9q-DAKWj_yk.js";var p=e(t(),1),h=n(),g=e=>{let[t,n]=p.useState(`auto`);return p.useEffect((()=>{let t=new ResizeObserver((e=>{n(e[0]?.contentRect.height??`auto`)}));return e.current&&t.observe(e.current),()=>{e.current&&t.unobserve(e.current)}}),[e.current]),t},_=s.div`
  text-align: left;
  flex-grow: 1;
`,v=s.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  flex-grow: 1;
`,y=s.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  /* for Internet Explorer, Edge */
  -ms-overflow-style: none;

  /* for Firefox */
  scrollbar-width: none;

  /* for Chrome, Safari, and Opera */
  &::-webkit-scrollbar {
    display: none;
  }
`,u=s(y)`
  ${e=>e.$colorScheme===`light`?`background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(0, 0, 0, 0) 20%, rgba(0, 0, 0, 0.06)) bottom;`:e.$colorScheme===`dark`?`background: linear-gradient(var(--privy-color-background), var(--privy-color-background) 70%) bottom, linear-gradient(rgba(255, 255, 255, 0) 20%, rgba(255, 255, 255, 0.06)) bottom;`:void 0}

  background-repeat: no-repeat;
  background-size:
    100% 32px,
    100% 16px;
  background-attachment: local, scroll;
  max-height: 400px;
  overflow-y: auto;
  scrollbar-width: none;
  padding: 3px;
`,x=c`
  && {
    width: 100%;
    font-size: 16px;
    line-height: 24px;
    min-height: 56px;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    align-items: center;
    color: var(--privy-color-foreground);

    padding: 10px 12px;
    border: 1px solid var(--privy-color-foreground-4) !important;
    border-radius: var(--privy-border-radius-md);
    transition: background-color 200ms ease;

    cursor: pointer;

    &:hover {
      background-color: var(--privy-color-background-2);
    }

    &:disabled {
      cursor: pointer;
      background-color: var(--privy-color-background-2);
    }
  }
`,i=s.div`
  text-align: center;
  font-size: 14px;
  margin-bottom: 24px;
`,C=s.button.attrs({className:`login-method-button`})`
  ${x}
`;s.a`
  ${x}
`;var w=s.div`
  width: 32px;
  height: 32px;
  border-radius: ${e=>e.$fullSize?`0`:`4px`};
  background: ${e=>e.$fullSize?`transparent`:`var(--privy-color-background-2)`};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${e=>e.$fullSize?`32px`:`18px`};
    height: ${e=>e.$fullSize?`32px`:`18px`};
    color: ${e=>e.$fullSize?`inherit`:`var(--privy-color-icon-muted)`};
  }
`,r=s.div`
  width: 100%;
  height: 100%;
  min-height: inherit;
  display: flex;
  flex-direction: column;
  ${e=>e.$if?`display: none;`:``}
`,E=s.div`
  width: 100%;
  height: 100%;
  padding: ${e=>e.$withPadding?`64px 0px`:`0px`};
`,D=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  gap: 12px;
  & h3 {
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 24px;
  }
  & p {
    max-width: 300px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
  }
`;async function l(e,t,n){if(!t.shouldEnforceDefaultChainOnConnect)return;let c=Number(e.chainId.replace(`eip155:`,``));if(!t.chains.find((e=>e.id===c))&&(e.connectorType!==`wallet_connect_v2`||e.walletClientType!==`metamask`)){n?.();try{await e.switchChain(t.defaultChain.id),e.chainId=P(m(t.defaultChain.id))}catch{T.warn(`Unable to switch to default chain after connect`,{chainId:t.defaultChain.id})}}}var k=p.createContext({}),A=({children:e})=>{let t=f(),[n,c]=p.useState({});return a(`login`,{onComplete:({loginAccount:e})=>{e&&e.type!==`passkey`&&e.type!==`cross_app`&&(e.type!==`wallet`||e.walletClientType!==`privy`)&&(S.put(d(t.id),e.type),e.type===`wallet`?(S.put(M(t.id),e.walletClientType),S.put(N(t.id),e.chainType),c({accountType:e.type,walletClientType:e.walletClientType,chainType:e.chainType})):(S.del(M(t.id)),S.del(N(t.id)),c({accountType:e.type})))}}),p.useEffect((()=>{if(!t.id)return;let e=S.get(d(t.id)),n=S.get(M(t.id)),s=S.get(N(t.id));e&&c(e===`wallet`?{accountType:e,walletClientType:n,chainType:s}:{accountType:e})}),[t.id]),h.jsx(k.Provider,{value:n,children:e})},d=e=>`privy:${e}:recent-login-method`,M=e=>`privy:${e}:recent-login-wallet-client`,N=e=>`privy:${e}:recent-login-chain-type`,o=()=>p.useContext(k),F=e=>{a(`fundWallet`,e);let{fundWallet:t}=j();return{fundWallet:({address:e,options:n})=>t(e,n)}};function I(e){let{logout:t}=p.useContext(b);return a(`logout`,e),{logout:t}}var L=O((()=>({isModalOpen:!1,resolvers:null})));O((()=>({})));var R=({address:e,client:t,appId:n})=>{let c=`${t}:${e}`;n&&S.put(z(n),c),L.setState({wallet:c})},z=e=>`privy:${e}:active-wallet-connection`;export{i as _,I as a,o as c,v as d,y as f,g,R as h,l as i,r as l,C as m,D as n,w as o,F as p,u as r,E as s,_ as t,A as u};