import{o}from"./rolldown-runtime-CeLK2vOq.js";import{n,t}from"./jsx-runtime-ClzDbNfR.js";import{t as _}from"./ShieldCheckIcon-BmwYZcR-.js";import{c,s}from"./Loader-UAZqxsnw-BeODusvQ.js";import{C,a,j,y}from"./user-D5xiIl3N-COFECobQ.js";import{l}from"./ModalHeader-DKqCtraU-CoZMdfrs.js";import{a as d}from"./Layouts-CaU-iybi-BHrbNl27.js";import{a as f,h,i,p,s as g}from"./shared-DHCXBpBN-CUemXPtv.js";import{r}from"./index-C_BLEUSG.js";import{p as v}from"./errors-DfUuyeiY-dGvyZra6.js";import{i as u}from"./Screen-BOFfbWHK-DvQr3nhz.js";var b=t(),x=o(n(),1),S={component:()=>{let[o,n]=x.useState(!0),{authenticated:t,user:c}=C(),{walletProxy:s,closePrivyModal:l,createAnalyticsEvent:S,client:E}=j(),{navigate:D,data:O,onUserCloseViaDialogOrKeybindRef:k}=y(),[A,m]=x.useState(void 0),[M,N]=x.useState(``),[P,F]=x.useState(!1),{entropyId:I,entropyIdVerifier:L,onCompleteNavigateTo:R,onSuccess:z,onFailure:B}=O.recoverWallet,V=(o=`User exited before their wallet could be recovered`)=>{l({shouldCallAuthOnSuccess:!1}),B(typeof o==`string`?new v(o):o)};return k.current=V,x.useEffect((()=>{if(!t)return V(`User must be authenticated and have a Privy wallet before it can be recovered`)}),[t]),b.jsxs(u,{children:[b.jsx(u.Header,{icon:_,title:`Enter your password`,subtitle:`Please provision your account on this new device. To continue, enter your recovery password.`,showClose:!0,onClose:V}),b.jsx(u.Body,{children:b.jsx(e,{children:b.jsxs(`div`,{children:[b.jsxs(i,{children:[b.jsx(f,{type:o?`password`:`text`,onChange:o=>(o=>{o&&m(o)})(o.target.value),disabled:P,style:{paddingRight:`2.3rem`}}),b.jsx(h,{style:{right:`0.75rem`},children:o?b.jsx(p,{onClick:()=>n(!1)}):b.jsx(g,{onClick:()=>n(!0)})})]}),!!M&&b.jsx(w,{children:M})]})})}),b.jsxs(u.Footer,{children:[b.jsx(u.HelpText,{children:b.jsxs(d,{children:[b.jsx(`h4`,{children:`Why is this necessary?`}),b.jsx(`p`,{children:`You previously set a password for this wallet. This helps ensure only you can access it`})]})}),b.jsx(u.Actions,{children:b.jsx(T,{loading:P||!s,disabled:!A,onClick:async()=>{F(!0);let o=await E.getAccessToken(),n=a(c,I);if(!o||!n||A===null)return V(`User must be authenticated and have a Privy wallet before it can be recovered`);try{S({eventName:`embedded_wallet_recovery_started`,payload:{walletAddress:n.address}}),await s?.recover({accessToken:o,entropyId:I,entropyIdVerifier:L,recoveryPassword:A}),N(``),R?D(R):l({shouldCallAuthOnSuccess:!1}),z?.(n),S({eventName:`embedded_wallet_recovery_completed`,payload:{walletAddress:n.address}})}catch(o){r(o)?N(`Invalid recovery password, please try again.`):N(`An error has occurred, please try again.`)}finally{F(!1)}},$hideAnimations:!I&&P,children:`Recover your account`})}),b.jsx(u.Watermark,{})]})]})}},e=s.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,w=s.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`,T=s(l)`
  ${({$hideAnimations:o})=>o&&c`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;export{S as PasswordRecoveryScreen,S as default};