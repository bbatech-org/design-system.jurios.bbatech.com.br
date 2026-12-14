import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{t}from"./react-Q1GcV6wX.js";import{t as n}from"./jsx-runtime-DeHZSEgm.js";import{t as r}from"./circle-alert-BZNRfjYC.js";import{t as i}from"./inbox-CezP_KKG.js";import{t as a}from"./search-CGMycZmG.js";import{n as o,t as s}from"./utils-DyM7Gzdm.js";import{r as c,t as l}from"./button-CRWQRKwQ.js";import{i as u,n as d,s as f,t as p}from"./input-group-L2_2XBps.js";import{i as m,n as h,r as g,t as _}from"./alert-DG_nikAa.js";import{a as v,i as y,n as b,o as x,r as ee,s as te,t as S}from"./empty-BIIXBJLL.js";import{n as ne,t as C}from"./skeleton-DlfieVFm.js";import{a as re,c as ie,i as ae,o as oe,r as w,s as T,t as E}from"./page-header-CStBAVg0.js";import{r as D}from"./icons.stories-yDyWrRV1.js";function O({rows:e=5,shape:t=`list`,className:n,...r}){return(0,L.jsx)(`div`,{role:`status`,"aria-label":`Carregando lista`,"data-shape":t,className:s(`flex flex-col`,t===`table`?`gap-3`:`gap-4`,n),...r,children:Array.from({length:e},(e,n)=>t===`table`?(0,L.jsx)(C,{className:`h-12 w-full`},n):(0,L.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,L.jsx)(C,{className:`size-9 shrink-0 rounded-full`}),(0,L.jsxs)(`div`,{className:`flex flex-1 flex-col gap-2.5`,children:[(0,L.jsx)(C,{className:`h-3 w-full rounded-xs`}),(0,L.jsx)(C,{className:`h-2.5 w-2/5 rounded-xs`})]})]},n))})}function k({busy:e,label:t,className:n,children:r,...i}){return(0,L.jsxs)(`div`,{"data-slot":`list-reloading`,"aria-busy":e||void 0,"data-busy":e||void 0,className:s(`transition-opacity duration-200 data-busy:pointer-events-none data-busy:opacity-50`,n),...i,children:[e&&t&&(0,L.jsx)(`span`,{role:`status`,className:`sr-only`,children:t}),r]})}function A({icon:e,destructive:t,title:n,description:r,actions:i}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(y,{children:[(0,L.jsx)(v,{variant:t?`destructive`:void 0,children:e}),(0,L.jsx)(x,{children:n}),r&&(0,L.jsx)(ee,{children:r})]}),i&&(0,L.jsx)(b,{children:i})]})}function j({title:e,description:t,actions:n,...r}){return(0,L.jsx)(S,{...r,children:(0,L.jsx)(A,{icon:(0,L.jsx)(i,{}),title:e,description:t,actions:n})})}function M({title:e,description:t,actions:n,...r}){return(0,L.jsx)(S,{...r,children:(0,L.jsx)(A,{icon:(0,L.jsx)(a,{}),title:e,description:t,actions:n})})}function N({title:e,description:t,actions:n,...i}){return(0,L.jsx)(S,{role:`alert`,...i,children:(0,L.jsx)(A,{icon:(0,L.jsx)(r,{}),destructive:!0,title:e,description:t,actions:n})})}function P({title:e,description:t,action:n,className:i,children:a,...o}){return(0,L.jsxs)(_,{role:`alert`,className:s(`grid-cols-[--spacing(4)_1fr_auto] items-start p-4 shadow-level-2 has-[>svg]:grid-cols-[--spacing(4)_1fr_auto] [&>svg]:text-destructive`,i),...o,children:[(0,L.jsx)(r,{}),(0,L.jsx)(g,{children:e}),(t||a)&&(0,L.jsxs)(h,{className:`row-start-2`,children:[t,a]}),n&&(0,L.jsx)(`div`,{className:`col-start-3 row-span-2 row-start-1`,children:n})]})}function F({step:e,label:t,children:n}){return(0,L.jsxs)(`section`,{"aria-label":t,className:`flex min-h-140 flex-col gap-4 rounded-surface bg-card p-6`,children:[(0,L.jsxs)(`p`,{className:`text-overline text-muted-foreground`,children:[e,` · `,t]}),n]})}function I({className:e,...t}){return(0,L.jsxs)(`div`,{className:s(`flex min-h-svh flex-col gap-12 bg-background px-10 py-12`,e),...t,children:[(0,L.jsx)(E,{children:(0,L.jsx)(oe,{children:(0,L.jsxs)(w,{children:[(0,L.jsx)(re,{children:`Padrões`}),(0,L.jsx)(T,{children:`Estados vazio · carregando · erro`}),(0,L.jsx)(ae,{children:`Carregando, vazio, sem resultados e erro, montados com Skeleton, Empty, Alert e Toast.`})]})})}),(0,L.jsxs)(`div`,{className:`grid grid-cols-2 gap-8`,children:[(0,L.jsx)(F,{step:1,label:`Carregando`,children:(0,L.jsx)(O,{})}),(0,L.jsx)(F,{step:2,label:`Vazio`,children:(0,L.jsx)(j,{className:`justify-start pt-12`,title:`Nenhum prazo cadastrado`,description:`Cadastre o primeiro prazo ou importe publicações do DJe para receber sugestões.`,actions:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(l,{size:`sm`,children:`Cadastrar prazo`}),(0,L.jsx)(l,{variant:`outline`,size:`sm`,children:`Importar publicações`})]})})}),(0,L.jsx)(F,{step:3,label:`Sem resultados`,children:(0,L.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,L.jsxs)(p,{className:`h-10`,children:[(0,L.jsx)(d,{children:(0,L.jsx)(a,{})}),(0,L.jsx)(u,{defaultValue:`silva junior`,"aria-label":`Buscar processos`})]}),(0,L.jsx)(M,{className:`justify-start pt-12`,title:`Nenhum resultado`,description:`Nenhum processo corresponde aos filtros. Tente outros termos ou limpe os filtros.`,actions:(0,L.jsx)(l,{size:`sm`,children:`Limpar filtros`})})]})}),(0,L.jsxs)(F,{step:4,label:`Erro`,children:[(0,L.jsx)(N,{className:`flex-none pt-12`,title:`Não foi possível carregar`,description:`Houve uma falha ao buscar os dados. Tente novamente em instantes.`,actions:(0,L.jsx)(l,{size:`sm`,children:`Tentar novamente`})}),(0,L.jsx)(P,{title:`Falha ao salvar`,description:`Verifique a conexão e tente novamente.`,action:(0,L.jsx)(l,{size:`sm`,children:`Tentar novamente`})})]})]})]})}var L;function R(){return(R=e((()=>{D(),o(),c(),m(),te(),ne(),f(),ie(),L=n();try{O.displayName=`ListLoadingState`,O.__docgenInfo={description:"Carregando: linhas em Skeleton no formato da lista final (`list` com avatar, `table` em linhas de tabela).",displayName:`ListLoadingState`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{rows:{defaultValue:{value:`5`},declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:``,name:`rows`,required:!1,tags:{},type:{name:`number`}},shape:{defaultValue:{value:`list`},declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:``,name:`shape`,required:!1,tags:{},type:{name:`enum`,raw:`"table" | "list"`,value:[{value:`"table"`},{value:`"list"`}]}}},tags:{}}}catch{}try{k.displayName=`ListReloading`,k.__docgenInfo={description:`Recarregando: a lista que já está na tela esmaece e fica ocupada enquanto chega outra página ou outro filtro.`,displayName:`ListReloading`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{busy:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:``,name:`busy`,required:!0,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:`Anunciado ao leitor de tela enquanto recarrega (vem do i18n de quem usa).`,name:`label`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}try{j.displayName=`ListEmptyState`,j.__docgenInfo={description:`Vazio: explica o que é a tela e como começar.`,displayName:`ListEmptyState`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`title`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`description`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}},actions:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:`Ações sugeridas; sem elas, o estado não reserva espaço para botões.`,name:`actions`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}try{M.displayName=`ListNoResultsState`,M.__docgenInfo={description:`Sem resultados: diz que o filtro não achou nada e oferece limpar; a busca fica no filtro da própria tela.`,displayName:`ListNoResultsState`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`title`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`description`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}},actions:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:`Ações sugeridas; sem elas, o estado não reserva espaço para botões.`,name:`actions`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}try{N.displayName=`ListErrorState`,N.__docgenInfo={description:`Erro: diz o que falhou e oferece nova tentativa, sem detalhes técnicos.`,displayName:`ListErrorState`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`title`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:``,name:`description`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}},actions:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`}],description:`Ações sugeridas; sem elas, o estado não reserva espaço para botões.`,name:`actions`,parent:{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`ListStateProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}try{P.displayName=`ActionErrorNotice`,P.__docgenInfo={description:`Falha pontual de uma ação (ex.: salvar), no formato do toast de erro.`,displayName:`ActionErrorNotice`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:``,name:`title`,required:!0,tags:{},type:{name:`ReactNode`}},description:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:``,name:`description`,required:!1,tags:{},type:{name:`ReactNode`}},action:{defaultValue:null,declarations:[{fileName:`jurios-design-system/src/patterns/estados/estados.tsx`,name:`TypeLiteral`}],description:`Por exemplo, o botão "Tentar de novo".`,name:`action`,required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}try{I.displayName=`Estados`,I.__docgenInfo={description:`Os quatro estados que toda listagem precisa: carregando, vazio, sem resultados e erro.`,displayName:`Estados`,filePath:`/home/runner/work/jurios-design-system/jurios-design-system/src/patterns/estados/estados.tsx`,methods:[],props:{},tags:{}}}catch{}})))()}function z(){let[e,t]=(0,B.useState)(!0);return(0,V.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,V.jsx)(l,{size:`sm`,variant:`outline`,className:`self-start`,onClick:()=>t(e=>!e),children:e?`Terminar de recarregar`:`Recarregar`}),(0,V.jsx)(k,{busy:e,label:`Carregando a próxima página`,children:(0,V.jsx)(`ul`,{className:`flex flex-col divide-y divide-border text-body-sm`,children:[`Contestação · 0001234-56.2026.8.26.0100`,`Apelação · 0004567-94.2025.8.26.0100`,`Manifestação · 0009912-45.2022.8.26.0001`].map(e=>(0,V.jsx)(`li`,{className:`py-3`,children:e},e))})})]})}var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B=t(),c(),R(),V=n(),H={title:`Padrões/Estados`,component:I,parameters:{layout:`fullscreen`,docs:{description:{component:[`Os quatro estados que toda listagem do JuriOS precisa, mais a falha pontual de uma ação. Evita telas em branco e mensagens técnicas quando dados de processos, prazos ou clientes não chegam.`,``,`**Regras**`,`- Carregando: Skeleton imediato no formato da lista final; passando de ~10s, vira erro com nova tentativa.`,`- Vazio: explica a tela e como começar.`,`- Sem resultados: o termo continua no filtro da própria tela; o estado oferece limpar filtros.`,`- Recarregando: a lista que já está na tela esmaece e fica ocupada até chegar a nova página ou o novo filtro.`,`- Erro: diz o que falhou e oferece nova tentativa, nunca stack ou código técnico.`,``,`**Partes exportadas**`,"- `ListLoadingState` (`rows`, `shape`): linhas em Skeleton, `list` (avatar e duas linhas) ou `table` (linhas de tabela). O rótulo para leitor de tela troca com `aria-label`.","- `ListReloading` (`busy`, `label`): envolve a lista e esmaece enquanto recarrega; `label` é anunciado ao leitor de tela.","- `ListEmptyState`, `ListNoResultsState` e `ListErrorState`: `title` obrigatório, `description` e `actions` opcionais. Sem `actions`, não reservam espaço para botões. Nenhum texto padrão: o texto vem do i18n de quem usa.","- `ActionErrorNotice` (`title`, `description` ou `children`, `action`): falha de uma ação (ex.: salvar) no formato do toast de erro.","- `Estados`: página de referência com os quatro estados lado a lado.",``,`**Componentes do DS:** Skeleton, Empty (EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent), InputGroup, Alert, Button e PageHeader.`,``,'**Acessibilidade:** erro usa `role="alert"` para ser anunciado. Em estado vazio, não use `role="alert"`: não é uma falha.'].join(`
`)}}}},U={},W=e=>(0,V.jsx)(`div`,{className:`w-[520px] rounded-surface bg-card p-6`,children:e}),G={title:{control:`text`,description:`Título do estado.`},description:{control:`text`,description:`Texto de apoio abaixo do título.`},actions:{control:!1,description:`Botões do estado (ReactNode).`}},K={parameters:{docs:{description:{story:`Skeleton com cinco linhas no formato da lista.`}},layout:`centered`},args:{rows:5,shape:`list`},argTypes:{rows:{control:{type:`range`,min:1,max:12,step:1},description:`Quantidade de linhas em Skeleton.`},shape:{control:`inline-radio`,options:[`list`,`table`],description:`Formato das linhas.`}},render:e=>W((0,V.jsx)(O,{...e}))},q={parameters:{docs:{description:{story:`Primeira visita: explica a tela e oferece cadastrar ou importar.`}},layout:`centered`},args:{title:`Nenhum prazo cadastrado`,description:`Cadastre o primeiro prazo ou importe publicações do DJe para receber sugestões.`,actions:(0,V.jsx)(l,{size:`sm`,children:`Cadastrar prazo`})},argTypes:G,render:e=>W((0,V.jsx)(j,{...e}))},J={name:`Vazio sem ação`,parameters:{docs:{description:{story:"Sem `actions`: só título e descrição, sem espaço reservado."}},layout:`centered`},args:{title:`Nenhuma pendência`,description:`Quando algo precisar da sua atenção, aparece aqui.`},argTypes:G,render:e=>W((0,V.jsx)(j,{...e}))},Y={name:`Sem resultados`,parameters:{docs:{description:{story:`Filtro sem retorno: oferece limpar os filtros.`}},layout:`centered`},args:{title:`Nenhum resultado`,description:`Nenhum processo corresponde aos filtros. Tente outros termos ou limpe os filtros.`,actions:(0,V.jsx)(l,{size:`sm`,children:`Limpar filtros`})},argTypes:G,render:e=>W((0,V.jsx)(M,{...e}))},X={parameters:{docs:{description:{story:`Falha ao carregar a lista e falha pontual ao salvar.`}},layout:`centered`},args:{title:`Não foi possível carregar`,description:`Houve uma falha ao buscar os dados. Tente novamente em instantes.`,actions:(0,V.jsx)(l,{size:`sm`,children:`Tentar novamente`})},argTypes:G,render:e=>W((0,V.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,V.jsx)(N,{...e}),(0,V.jsx)(P,{title:`Falha ao salvar`,description:`Verifique a conexão e tente novamente.`,action:(0,V.jsx)(l,{size:`sm`,children:`Tentar novamente`})})]}))},Z={parameters:{docs:{description:{story:"A lista atual esmaece e fica ocupada (`aria-busy`) enquanto chega a próxima página."}},layout:`centered`},render:()=>W((0,V.jsx)(z,{}))},Q=[`Default`,`Carregando`,`Vazio`,`VazioSemAcao`,`SemResultados`,`Erro`,`Recarregando`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Skeleton com cinco linhas no formato da lista."
      }
    },
    layout: "centered"
  },
  args: {
    rows: 5,
    shape: "list"
  },
  argTypes: {
    rows: {
      control: {
        type: "range",
        min: 1,
        max: 12,
        step: 1
      },
      description: "Quantidade de linhas em Skeleton."
    },
    shape: {
      control: "inline-radio",
      options: ["list", "table"],
      description: "Formato das linhas."
    }
  },
  render: args => frame(<ListLoadingState {...args} />)
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Primeira visita: explica a tela e oferece cadastrar ou importar."
      }
    },
    layout: "centered"
  },
  args: {
    title: "Nenhum prazo cadastrado",
    description: "Cadastre o primeiro prazo ou importe publicações do DJe para receber sugestões.",
    actions: <Button size="sm">Cadastrar prazo</Button>
  },
  argTypes: textArgTypes,
  render: args => frame(<ListEmptyState {...args} />)
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "Vazio sem ação",
  parameters: {
    docs: {
      description: {
        story: "Sem \`actions\`: só título e descrição, sem espaço reservado."
      }
    },
    layout: "centered"
  },
  args: {
    title: "Nenhuma pendência",
    description: "Quando algo precisar da sua atenção, aparece aqui."
  },
  argTypes: textArgTypes,
  render: args => frame(<ListEmptyState {...args} />)
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "Sem resultados",
  parameters: {
    docs: {
      description: {
        story: "Filtro sem retorno: oferece limpar os filtros."
      }
    },
    layout: "centered"
  },
  args: {
    title: "Nenhum resultado",
    description: "Nenhum processo corresponde aos filtros. Tente outros termos ou limpe os filtros.",
    actions: <Button size="sm">Limpar filtros</Button>
  },
  argTypes: textArgTypes,
  render: args => frame(<ListNoResultsState {...args} />)
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Falha ao carregar a lista e falha pontual ao salvar."
      }
    },
    layout: "centered"
  },
  args: {
    title: "Não foi possível carregar",
    description: "Houve uma falha ao buscar os dados. Tente novamente em instantes.",
    actions: <Button size="sm">Tentar novamente</Button>
  },
  argTypes: textArgTypes,
  render: args => frame(<div className="flex flex-col gap-6">
        <ListErrorState {...args} />
        <ActionErrorNotice title="Falha ao salvar" description="Verifique a conexão e tente novamente." action={<Button size="sm">Tentar novamente</Button>} />
      </div>)
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "A lista atual esmaece e fica ocupada (\`aria-busy\`) enquanto chega a próxima página."
      }
    },
    layout: "centered"
  },
  render: () => frame(<ReloadingDemo />)
}`,...Z.parameters?.docs?.source}}}})))()}$();export{K as Carregando,U as Default,X as Erro,Z as Recarregando,Y as SemResultados,q as Vazio,J as VazioSemAcao,Q as __namedExportsOrder,H as default};