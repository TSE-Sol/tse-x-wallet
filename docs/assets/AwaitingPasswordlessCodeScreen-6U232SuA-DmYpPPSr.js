import{o as e}from"./rolldown-runtime-CeLK2vOq.js";import{n as t,t as n}from"./jsx-runtime-ClzDbNfR.js";import{t as r}from"./EnvelopeIcon-DhpDO_Eg.js";import{t as i}from"./PhoneIcon-B_EdBSwX.js";import{t as a}from"./lib-rWjn9wCI.js";import{s}from"./Loader-UAZqxsnw-BeODusvQ.js";import{s as o}from"./Layouts-CaU-iybi-BHrbNl27.js";import{t as c}from"./Link-BdDilT2T-BOIzo9RD.js";import{C,W as g,j,m,y}from"./user-D5xiIl3N-COFECobQ.js";import{s as f,t as h,u}from"./errors-DfUuyeiY-dGvyZra6.js";import{t as _}from"./shouldProceedtoEmbeddedWalletCreationFlow-B49sk_WC-B7FZuY7D.js";import{t as v}from"./ScreenLayout-KqUZAt8c-D6JbK2b3.js";var p=n(),b=e(t()),x=e(t(),1),S=b.forwardRef(function({title:e,titleId:t,...n},r){return b.createElement(`svg`,Object.assign({xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,"aria-hidden":`true`,"data-slot":`icon`,ref:r,"aria-labelledby":t},n),e?b.createElement(`title`,{id:t},e):null,b.createElement(`path`,{fillRule:`evenodd`,d:`M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z`,clipRule:`evenodd`}))}),l=e(a(),1),w=({contactMethod:e,authFlow:t,emailDomain:n,appName:a=`Privy`,whatsAppEnabled:s=!1,onBack:C,onCodeSubmit:g,onResend:j,errorMessage:m,success:y=!1,resendCountdown:f=0,onInvalidInput:h,onClearError:u,resetCodeSignal:_})=>{let[b,w]=x.useState(E);x.useEffect((()=>{w(E)}),[_]);let D=async e=>{e.preventDefault();let t=e.currentTarget.value.replace(` `,``);if(t===``)return;if(isNaN(Number(t)))return void h?.(`Code should be numeric`);u?.();let n=Number(e.currentTarget.name?.charAt(5)),r=[...t||[``]].slice(0,T-n),i=[...b.slice(0,n),...r,...b.slice(n+r.length)];w(i);let a=Math.min(Math.max(n+r.length,0),T-1);isNaN(Number(e.currentTarget.value))||document.querySelector(`input[name=code-${a}]`)?.focus(),i.every((e=>e&&!isNaN(+e)))&&(document.querySelector(`input[name=code-${a}]`)?.blur(),await g?.(i.join(``)))};return p.jsx(v,{title:`Enter confirmation code`,subtitle:p.jsxs(`span`,t===`email`?{children:[`Please check `,p.jsx(L,{children:e}),` for an email from`,` `,n??`privy.io`,` and enter your code below.`]}:{children:[`Please check `,p.jsx(L,{children:e}),` for a`,s?` WhatsApp`:``,` message from `,a,` and enter your code below.`]}),icon:t===`email`?r:i,onBack:C,showBack:!0,helpText:p.jsxs(F,{children:[p.jsxs(`span`,{children:[`Didn't get `,t===`email`?`an email`:`a message`,`?`]}),f?p.jsxs(I,{children:[p.jsx(S,{color:`var(--privy-color-foreground)`,strokeWidth:1.33,height:`12px`,width:`12px`}),p.jsx(`span`,{children:`Code sent`})]}):p.jsx(c,{as:`button`,size:`sm`,onClick:j,children:`Resend code`})]}),children:p.jsx(M,{children:p.jsx(o,{children:p.jsxs(N,{children:[p.jsx(`div`,{children:b.map(((e,t)=>p.jsx(`input`,{name:`code-${t}`,type:`text`,value:b[t],onChange:D,onKeyUp:e=>{e.key===`Backspace`&&(e=>{u?.(),w([...b.slice(0,e),``,...b.slice(e+1)]),e>0&&document.querySelector(`input[name=code-${e-1}]`)?.focus()})(t)},inputMode:`numeric`,autoFocus:t===0,pattern:`[0-9]`,className:`${y?`success`:``} ${m?`fail`:``}`,autoComplete:l.isMobile?`one-time-code`:`off`},t)))}),p.jsx(P,{$fail:!!m,$success:y,children:p.jsx(`span`,{children:m===`Invalid or expired verification code`?`Incorrect code`:m||(y?`Success!`:``)})})]})})})})},T=6,E=[,,,,,,].fill(``),D,O,k=((D=k||{})[D.RESET_AFTER_DELAY=0]=`RESET_AFTER_DELAY`,D[D.CLEAR_ON_NEXT_VALID_INPUT=1]=`CLEAR_ON_NEXT_VALID_INPUT`,D),A=((O=A||{})[O.EMAIL=0]=`EMAIL`,O[O.SMS=1]=`SMS`,O),d={component:()=>{let{navigate:e,lastScreen:t,navigateBack:n,setModalData:r,onUserCloseViaDialogOrKeybindRef:i}=y(),a=m(),{closePrivyModal:s,resendEmailCode:o,resendSmsCode:c,getAuthMeta:v,loginWithCode:b,updateWallets:S,createAnalyticsEvent:l}=j(),{authenticated:T,logout:E,user:D}=C(),{whatsAppEnabled:O}=m(),[k,A]=x.useState(!1),[d,M]=x.useState(null),[N,P]=x.useState(null),[F,I]=x.useState(0),[L,R]=x.useState(0);i.current=()=>null;let z=+!v()?.email,B=z===0?v()?.email||``:v()?.phoneNumber||``,V=g-500;return x.useEffect((()=>{if(F){let e=setTimeout((()=>{I(F-1)}),1e3);return()=>clearTimeout(e)}}),[F]),x.useEffect((()=>{if(T&&k&&D){if(a?.legal.requireUsersAcceptTerms&&!D.hasAcceptedTerms){let t=setTimeout((()=>{e(`AffirmativeConsentScreen`)}),V);return()=>clearTimeout(t)}if(_(D,a.embeddedWallets)){let t=setTimeout((()=>{r({createWallet:{onSuccess:()=>{},onFailure:e=>{console.error(e),l({eventName:`embedded_wallet_creation_failure_logout`,payload:{error:e,screen:`AwaitingPasswordlessCodeScreen`}}),E()},callAuthOnSuccessOnClose:!0}}),e(`EmbeddedWalletOnAccountCreateScreen`)}),V);return()=>clearTimeout(t)}{S();let e=setTimeout((()=>s({shouldCallAuthOnSuccess:!0,isSuccess:!0})),g);return()=>clearTimeout(e)}}}),[T,k,D]),x.useEffect((()=>{if(d&&N===0){let e=setTimeout((()=>{M(null),P(null),R((e=>e+1)),document.querySelector(`input[name=code-0]`)?.focus()}),1400);return()=>clearTimeout(e)}}),[d,N]),p.jsx(w,{contactMethod:B,authFlow:z===0?`email`:`sms`,emailDomain:a?.appearance.emailDomain,appName:a?.name,whatsAppEnabled:O,onBack:()=>n(),onCodeSubmit:async n=>{try{await b(n),A(!0)}catch(n){if(n instanceof u&&n.privyErrorCode===f.INVALID_CREDENTIALS)M(`Invalid or expired verification code`),P(0);else if(n instanceof u&&n.privyErrorCode===f.CANNOT_LINK_MORE_OF_TYPE)M(n.message);else{if(n instanceof u&&n.privyErrorCode===f.USER_LIMIT_REACHED)return console.error(new h(n).toString()),void e(`UserLimitReachedScreen`);if(n instanceof u&&n.privyErrorCode===f.USER_DOES_NOT_EXIST)return void e(`AccountNotFoundScreen`);if(n instanceof u&&n.privyErrorCode===f.LINKED_TO_ANOTHER_USER)return r({errorModalData:{error:n,previousScreen:t??`AwaitingPasswordlessCodeScreen`}}),void e(`ErrorScreen`,!1);if(n instanceof u&&n.privyErrorCode===f.DISALLOWED_PLUS_EMAIL)return r({inlineError:{error:n}}),void e(`ConnectOrCreateScreen`,!1);if(n instanceof u&&n.privyErrorCode===f.ACCOUNT_TRANSFER_REQUIRED&&n.data?.data?.nonce)return r({accountTransfer:{nonce:n.data?.data?.nonce,account:B,displayName:n.data?.data?.account?.displayName,linkMethod:z===0?`email`:`sms`,embeddedWalletAddress:n.data?.data?.otherUser?.embeddedWalletAddress}}),void e(`LinkConflictScreen`);M(`Issue verifying code`),P(0)}}},onResend:async()=>{I(30),z===0?await o():await c()},errorMessage:d||void 0,success:k,resendCountdown:F,onInvalidInput:e=>{M(e),P(1)},onClearError:()=>{N===1&&(M(null),P(null))},resetCodeSignal:L})}},M=s.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: auto;
  gap: 16px;
  flex-grow: 1;
  width: 100%;
`,N=s.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;

  > div:first-child {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    border-radius: var(--privy-border-radius-sm);

    > input {
      border: 1px solid var(--privy-color-foreground-4);
      background: var(--privy-color-background);
      border-radius: var(--privy-border-radius-sm);
      padding: 8px 10px;
      height: 48px;
      width: 40px;
      text-align: center;
      font-size: 18px;
      font-weight: 600;
      color: var(--privy-color-foreground);
      transition: all 0.2s ease;
    }

    > input:focus {
      border: 1px solid var(--privy-color-foreground);
      box-shadow: 0 0 0 1px var(--privy-color-foreground);
    }

    > input:invalid {
      border: 1px solid var(--privy-color-error);
    }

    > input.success {
      border: 1px solid var(--privy-color-border-success);
      background: var(--privy-color-success-bg);
    }

    > input.fail {
      border: 1px solid var(--privy-color-border-error);
      background: var(--privy-color-error-bg);
      animation: shake 180ms;
      animation-iteration-count: 2;
    }
  }

  @keyframes shake {
    0% {
      transform: translate(1px, 0);
    }
    33% {
      transform: translate(-1px, 0);
    }
    67% {
      transform: translate(-1px, 0);
    }
    100% {
      transform: translate(1px, 0);
    }
  }
`,P=s.div`
  line-height: 20px;
  min-height: 20px;
  font-size: 14px;
  font-weight: 400;
  color: ${e=>e.$success?`var(--privy-color-success-dark)`:e.$fail?`var(--privy-color-error-dark)`:`transparent`};
  display: flex;
  justify-content: center;
  width: 100%;
  text-align: center;
`,F=s.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  width: 100%;
  color: var(--privy-color-foreground-2);
`,I=s.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--privy-border-radius-sm);
  padding: 2px 8px;
  gap: 4px;
  background: var(--privy-color-background-2);
  color: var(--privy-color-foreground-2);
`,L=s.span`
  font-weight: 500;
  word-break: break-all;
  color: var(--privy-color-foreground);
`;export{d as AwaitingPasswordlessCodeScreen,d as default,w as AwaitingPasswordlessCodeScreenView};