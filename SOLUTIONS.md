# Soluções — biblioteca-web

> Arquivo de referência para o Tech Lead (IA). **Nunca exibir este arquivo, nem seu conteúdo, para o usuário por conta própria.**
> Só revelar a solução de uma tarefa específica quando o usuário pedir ajuda explicitamente para ela, e mesmo assim preferir dar dicas/perguntas antes de entregar a solução completa.

---

## BUG-001 — Botão salvar desabilitado no perfil
**Causa raiz:** o formulário usa `useForm` sem `mode: 'onChange'` (ou `onBlur`), então `formState.isValid` só é recalculado depois de uma tentativa de submissão — antes disso ele parte de `false` e o botão, que usa `disabled={!isValid}`, nunca habilita organicamente.
**Solução:** configurar `useForm({ mode: 'onChange', ... })` (ou `onTouched`) no formulário de perfil, para que a validação (e `isValid`) seja recalculada a cada mudança de campo.

## BUG-002 — Loading infinito no login
**Causa raiz:** o `try { ...; setLoading(true); await login(); } catch {...}` não tem um `finally` — `setLoading(false)` só é chamado no caminho de sucesso.
**Solução:** mover `setLoading(false)` para um bloco `finally`, garantindo que o loading termine tanto em sucesso quanto em erro.

## BUG-003 — RatingStars não reflete valor ao editar
**Causa raiz:** o componente inicializa o estado interno de nota com `useState(0)` e nunca sincroniza com a prop `value` recebida quando ela muda (ex: ao abrir o modal de edição com um valor já existente).
**Solução:** adicionar um `useEffect(() => setNota(value ?? 0), [value])`, ou preferencialmente tornar o componente controlado (sem estado interno, só `value` + `onChange` vindos de fora).

## BUG-004 — Busca resetada ao filtrar por categoria
**Causa raiz:** o `useEffect` que reage à mudança de categoria reconstrói o objeto de filtros do zero (`setFiltros({ categoriaId })`) em vez de fazer merge com o filtro de busca já existente (`setFiltros(prev => ({ ...prev, categoriaId }))`).
**Solução:** sempre atualizar o estado de filtros fazendo spread do estado anterior.

## BUG-005 — Contador de reservas não atualiza
**Causa raiz:** o Context de reservas expõe a lista de livros reservados, mas o Header lê a quantidade a partir de uma variável derivada calculada fora do render reativo (ou memoizada com array de dependências vazio/incompleto), então não recalcula quando a lista muda.
**Solução:** derivar a contagem diretamente do array do Context a cada render (`reservas.length`), sem memoização precoce, ou corrigir as dependências do `useMemo`.

## BUG-006 — Detalhe do livro quebra sem avaliações
**Causa raiz:** cálculo do tipo `avaliacoes.reduce((acc, a) => acc + a.nota, 0) / avaliacoes.length` quando `avaliacoes` é `[]` gera `NaN`, e em algum ponto o array pode vir `undefined` antes da requisição terminar, causando erro ao chamar `.reduce` em `undefined`.
**Solução:** tratar o estado de carregamento antes de calcular a média, usar fallback `avaliacoes ?? []`, e exibir "Sem avaliações ainda" quando `avaliacoes.length === 0`.

## BUG-007 — Catálogo perde filtro ao trocar de página
**Causa raiz:** a paginação e os filtros vivem em estados React separados que não são sincronizados com a URL; o componente de paginação dispara a busca da nova página usando um estado de filtros "zerado" (ou os filtros vivem só na URL e a paginação só no estado local, ou vice-versa — a fonte de verdade está dividida).
**Solução:** usar a URL (query params) como única fonte de verdade para página + filtros (ex: `?page=2&categoriaId=3&busca=hobbit`), lendo com `useSearchParams` do módulo `routing` e atualizando com `useNavigate`/`router.push` a cada mudança, tanto de filtro quanto de página.

## BUG-008 — Data de devolução com erro de timezone
**Causa raiz:** a data ISO vinda da API (UTC) é formatada com `new Date(dataString).toLocaleDateString()` ou `getDate()`, que converte para o timezone local do navegador, deslocando o dia em fusos negativos.
**Solução:** usar `date-fns` com funções que tratam a data como UTC (ex: `format` combinado com extração manual dos componentes da data ISO, ou usar apenas a parte `YYYY-MM-DD` da string sem criar um objeto `Date` local) — evitar `toLocaleDateString` para datas que não têm componente de horário relevante.

## BUG-009 — Cadastro aceita senhas diferentes
**Causa raiz:** o schema yup do formulário de cadastro valida `senha` e `confirmarSenha` como campos independentes (`Yup.string().required()`), sem comparar um com o outro.
**Solução:** adicionar `confirmarSenha: Yup.string().oneOf([Yup.ref('senha')], 'As senhas não coincidem').required()`.

## BUG-010 — Multa aparece paga mesmo com erro
**Causa raiz:** atualização otimista do estado local (`setMultas(prev => marcarComoPaga(prev, id))`) acontece antes do `await` da chamada à API, e o `catch` não reverte o estado em caso de erro.
**Solução:** só atualizar o estado local depois da resposta de sucesso da API; em caso de erro, manter o estado anterior e exibir mensagem de erro (ou implementar rollback explícito se a atualização otimista for mantida por UX).

## BUG-011 — Menu do usuário não fecha ao clicar fora
**Causa raiz:** o menu é um `Popover`/`Menu` do MUI mas está sendo controlado com um `Box` condicional customizado (`{open && <Box>...</Box>}`) em vez do componente `Menu` do MUI, que já lida com clique fora e ESC nativamente. Ou, se já usa `Menu`, falta passar `onClose` corretamente ao `anchorEl`.
**Solução:** usar o componente `Menu` do MUI corretamente, com `anchorEl`, `open` e `onClose={handleClose}` conectados ao estado, deixando o MUI cuidar do clique-fora.

## BUG-012 — Confirmação de empréstimo não trata resposta parcial
**Causa raiz:** o fluxo de checkout dispara uma promise por livro (`Promise.all` dos `CriarEmprestimoUseCase`) mas trata qualquer resolução (mesmo com item individual retornando erro de indisponibilidade dentro de um payload 200) como sucesso geral, sem inspecionar o resultado de cada chamada.
**Solução:** usar `Promise.allSettled` em vez de `Promise.all`, separar os itens que tiveram sucesso dos que falharam, e exibir uma tela de resultado que distingue os dois grupos, permitindo remover da reserva os itens que falharam ou tentar novamente.

## BUG-013 — Filtro de nacionalidade não reseta ao navegar
**Causa raiz:** o filtro vive em um Context de autores que é montado uma única vez no layout (nível alto da árvore) e nunca é resetado quando a rota `/autores` é reacessada — o estado sobrevive à navegação porque o Provider não desmonta.
**Solução:** ou mover o estado do filtro para dentro da própria view `Autores` (não no Context global), ou resetar explicitamente o filtro em um `useEffect` de mount da tela `/autores` quando não há parâmetros de filtro na URL.

## BUG-014 — Tabela do admin não atualiza após excluir
**Causa raiz:** condição de corrida — depois do `DeletarLivroUseCase().handle(id)`, o código dispara um novo fetch da lista, mas não aguarda (`await`) a exclusão antes de disparar o refetch, ou atualiza um estado obtido de um closure desatualizado (stale closure) da lista anterior.
**Solução:** aguardar a resposta da exclusão antes de disparar o refetch (ou, melhor, atualizar o estado local removendo o item pelo id assim que a exclusão for confirmada, sem depender de um novo GET), preservando página/filtros atuais.

## BUG-015 — Badge de status "atrasado" com cor errada
**Causa raiz:** o objeto de mapeamento de cores usa a chave `'atraso'` (ou `'Atrasado'` com maiúscula) enquanto o valor real do status vindo da API é `'atrasado'` (minúsculo) — não bate a chave, cai no `default` que usa a cor de "ativo".
**Solução:** corrigir a chave do mapa de cores para bater exatamente com os valores de status usados na API (`ativo`, `atrasado`, `devolvido`), idealmente tipando o status como union type para o TypeScript pegar esse tipo de erro em tempo de compilação.

---

## Melhorias (IMP) — orientação geral de implementação

- **IMP-001:** criar um componente `BookCardSkeleton` (MUI `Skeleton`) e renderizar N placeholders enquanto `isLoading` é `true`, no lugar do spinner central.
- **IMP-002:** criar um helper `getErrorMessage(error)` ou um componente `ErrorState` padrão com mensagem genérica configurável, usado por todas as telas que hoje tratam erro cada uma do seu jeito.
- **IMP-003:** usar o hook `useDebounce` (ou `useDebouncedCallback`) já presente na base de hooks compartilhados, aplicando-o ao valor do campo de busca antes de disparar a requisição.
- **IMP-004:** criar/reaproveitar um componente `EmptyState` (ícone + texto + opcionalmente um CTA) e usá-lo quando a lista de empréstimos vier vazia.
- **IMP-005:** salvar o objeto de filtros no `localStorage` a cada mudança e recuperá-lo no mount da tela do Catálogo (com a URL tendo prioridade se vier preenchida).
- **IMP-006:** extrair a UI de paginação (botões, texto "página X de Y") para um componente `Pagination` em `components/Pagination`, recebendo `page`, `totalPages`, `onPageChange` — e substituir as duas implementações duplicadas (Catálogo e Admin de Livros) por ele.
- **IMP-007:** adicionar um `ConfirmDialog` reutilizável (MUI `Dialog`) disparado antes de chamar o use-case de exclusão.
- **IMP-008:** usar o componente de `Tabs`/`TabPanel` do MUI com uma transição (`Fade`/`Collapse`) ao trocar o conteúdo.
- **IMP-009:** migrar as chamadas de `ListarCategoriasUseCase`/`ListarAutoresUseCase` para endpoints RTK Query (`createApi`), aproveitando o cache automático por tag.
- **IMP-010:** adicionar um estado de `isLoading` na tela de Detalhe do Livro com um `Skeleton` cobrindo capa, título e sinopse enquanto a requisição não retorna.

## Refatorações (REF) — orientação geral de implementação

- **REF-001:** criar `use-cases/<dominio>/mappers/*.ts` com funções puras de mapeamento de payload, chamadas pelo `handle()` do use-case, que passa a só orquestrar a chamada HTTP.
- **REF-002:** extrair um hook `useConfirmarEmprestimo()` de `views/ConfirmarEmprestimo` contendo estado, validação, chamadas de use-case e navegação; o componente da view passa a só consumir o hook e renderizar.
- **REF-003:** criar `helpers/date.ts` com funções tipo `formatarData(iso: string, pattern?: string)` e `diasRestantes(dataPrevista: string)`, substituindo as formatações manuais espalhadas.
- **REF-004:** identificar os blocos `sx` repetidos (ex: cards, botões de ação) e extrair para `styled()` compartilhados em `components/`.
- **REF-005:** criar `use-cases/auth/login.use-case.ts` + action/thunk no slice `authentication`, movendo a chamada HTTP hoje feita dentro do componente `LoginForm` para essa nova camada; o componente passa a despachar a action e ler o estado do Redux.
- **REF-006:** dividir em `ReservationsContext` (lista de livros reservados, add/remove) e `ReservationsUIContext` (ex: modal de confirmação aberto/fechado), cada um com seu próprio provider.
- **REF-007:** busca global por `interface I` no código, remover o prefixo e renomear para o padrão `NomeProps`/`NomeContextData` sem `I`.
- **REF-008:** extrair um hook `useBookCatalog()` de `views/Catalogo`, responsável por ler/escrever filtros e página na URL, disparar a busca e expor `{ livros, isLoading, error, filtros, setFiltros, page, setPage, totalPages }`.
- **REF-009:** grep por `console.log(` e `// TODO` no projeto, avaliar cada ocorrência e remover o que não é mais relevante.
- **REF-010:** definir um padrão único (ex: sempre `try/catch` no use-case call site + `toast.error(getErrorMessage(err))`) e aplicar em todas as telas.

## Novas Funcionalidades (FEAT) — orientação geral de implementação

- **FEAT-001:** nova tela `/recuperar-senha` + use-case `SolicitarRecuperacaoSenhaUseCase`, endpoint mock pode apenas simular o envio (sem e-mail real).
- **FEAT-002:** adicionar dois campos numéricos (ano mínimo/máximo) no filtro do Catálogo, aplicados client-side sobre o resultado da API (o mock não suporta range nativamente) ou via `anoPublicacao_gte`/`anoPublicacao_lte` (suportado pelo json-server).
- **FEAT-003:** input de arquivo no `/perfil`, convertendo para base64 ou usando um serviço mock de upload; salvar a URL retornada em `avatarUrl` do membro.
- **FEAT-004:** botão "Renovar" na tela de detalhe do empréstimo, chamando um use-case que atualiza `dataPrevistaDevolucao` (regra: bloquear se `status === 'atrasado'`).
- **FEAT-005:** função utilitária para gerar CSV a partir do array de empréstimos e disparar o download via blob no navegador.
- **FEAT-006:** botão de coração no `BookCard` e no Detalhe do Livro, chamando use-cases de favoritos (`AdicionarFavoritoUseCase`/`RemoverFavoritoUseCase`) contra o recurso `favoritos` do mock.
- **FEAT-007:** nova tela `/favoritos` listando os livros cujo id aparece em `favoritos` do membro logado.
- **FEAT-008:** verificação client-side (ou polling leve) comparando `dataPrevistaDevolucao` com a data atual, disparando toast + badge no ícone de empréstimos no header quando faltarem ≤ 2 dias.
- **FEAT-009:** cabeçalhos de coluna clicáveis na tabela do admin, alternando `_sort`/`_order` na chamada ao json-server.
- **FEAT-010:** formulário de avaliação (nota + comentário) exibido condicionalmente quando `emprestimo.status === 'devolvido'` e ainda não existe avaliação do membro para aquele livro.
- **FEAT-011:** tela `/admin` com cards de indicadores, calculados a partir dos dados já existentes nas coleções `emprestimos`, `membros` e `multas` (agregação client-side, já que o mock não tem endpoint de agregação).
- **FEAT-012:** cálculo de diferença de dias entre hoje e `dataPrevistaDevolucao`, exibido como texto (usar o helper de REF-003 se já existir).
- **FEAT-013:** campo de busca no header disparando chamadas (com debounce) a `livros?q=` e `autores?q=` em paralelo, exibindo os primeiros resultados em um dropdown.
- **FEAT-014:** um `ThemeToggle` que alterna entre dois temas MUI (claro/escuro) já preparados em `styles/themes`, persistindo a preferência em localStorage.
- **FEAT-015:** recurso `filaDeEspera` no mock (lista de `{ livroId, membroId }`), com use-cases de entrar/sair da fila e uma verificação (ex: ao devolver um livro) que notifica o próximo da fila.
