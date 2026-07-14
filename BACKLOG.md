# Backlog — biblioteca-web

Projeto de estudos: sistema de gestão de biblioteca (empréstimos, reservas, catálogo, membros).
Arquitetura replicada de um projeto real de e-commerce (Next.js + MUI + Redux Toolkit + use-cases + Context API).

Legenda de dificuldade:
- 🟢 Fácil (10–30 min)
- 🟡 Médio (30 min – 2h)
- 🔴 Difícil (2–6h)

---

## Bugs

### BUG-001 🟢
**Status:** ⚠️ Não reproduzido — testado ao vivo com Playwright (carregar página, limpar "Nome", preencher de novo, tudo sem submeter): o botão habilita/desabilita corretamente em tempo real, sem precisar de `mode: 'onChange'` explícito nem de submissão prévia. Pode já não se aplicar nesta versão do react-hook-form (7.81) — revisar/remover este item do backlog.

**Título:** Botão "Salvar" no perfil do membro fica desabilitado mesmo com formulário válido

Ao editar os dados do membro em `/perfil`, em algumas situações o botão "Salvar" permanece desabilitado mesmo após preencher todos os campos corretamente.

**Critérios de aceite**
- O botão deve habilitar assim que o formulário estiver válido, sem precisar de uma submissão anterior.
- Não deve alterar o comportamento de validação das outras telas com formulário (cadastro, login).

---

### BUG-002 🟢
**Status:** ✅ Confirmado no código atual

**Título:** Botão de login trava em loading quando a requisição falha

Se a requisição de login falhar (ex: credenciais inválidas, erro de rede), o botão "Entrar" continua no estado de carregamento indefinidamente, obrigando o usuário a recarregar a página.

**Critérios de aceite**
- O estado de loading deve ser desfeito tanto em caso de sucesso quanto de erro.
- A mensagem de erro deve ser exibida ao usuário.

---

### BUG-003 🟢
**Status:** ✅ Confirmado no componente `RatingStars` — obs: ainda não está plugado em nenhuma tela, então precisa ser praticado isoladamente (ex: Storybook/teste), não é reproduzível navegando no app hoje

**Título:** Estrelas de avaliação não refletem o valor ao editar uma avaliação existente

No componente de avaliação por estrelas (`RatingStars`), ao abrir o formulário para editar uma avaliação já existente, as estrelas sempre iniciam vazias, mesmo que o membro já tenha dado uma nota anteriormente.

**Critérios de aceite**
- Ao editar, o componente deve exibir a nota atual salva.
- Ao criar uma nova avaliação (sem nota prévia), o componente deve continuar iniciando vazio.

---

### BUG-004 🟡
**Status:** ✅ Confirmado no código atual

**Título:** Busca por texto é resetada ao aplicar filtro de categoria no catálogo

Na tela de Catálogo, ao selecionar uma categoria no filtro, o texto digitado no campo de busca é apagado sozinho e a lista volta a mostrar todos os livros da categoria (ignorando o termo buscado).

**Critérios de aceite**
- Selecionar uma categoria não deve limpar o campo de busca.
- Os dois filtros (categoria + texto) devem ser aplicados em conjunto.

---

### BUG-005 🟢
**Status:** ✅ Confirmado no código atual

**Título:** Contador de reservas no header não atualiza ao remover um livro

Ao remover um livro da lista de reservas (`/reservas`), o número exibido no ícone do header não é atualizado — continua mostrando a contagem antiga até a página ser recarregada manualmente.

**Critérios de aceite**
- O contador do header deve refletir a quantidade correta imediatamente após adicionar ou remover um item.

---

### BUG-006 🟡
**Status:** ✅ Confirmado no código atual (mecanismo real é uma race condition entre dois `useEffect`, não só divisão por zero)

**Título:** Tela de detalhe do livro quebra quando o livro não tem avaliações

Ao acessar o detalhe de um livro que ainda não recebeu nenhuma avaliação, a página quebra (tela em branco / erro no console) ao tentar calcular a nota média.

**Critérios de aceite**
- Livros sem avaliação devem exibir "Sem avaliações ainda" no lugar da nota média.
- Não deve gerar erro no console.

---

### BUG-007 🟡
**Status:** ✅ Confirmado no código atual

**Título:** Catálogo de livros perde o filtro ao trocar de página

Ao aplicar um filtro (categoria, autor ou busca) na listagem de livros e depois navegar para a página 2, os filtros aplicados são perdidos e a lista volta a mostrar todos os livros.

**Critérios de aceite**
- Trocar de página deve manter os filtros ativos.
- Trocar de página deve manter a paginação sincronizada com a URL (para permitir compartilhar o link ou usar o botão voltar do navegador).

---

### BUG-008 🟢
**Status:** ✅ Confirmado no código atual (fuso do navegador precisa estar bem deslocado do fuso de referência pra reproduzir visualmente)

**Título:** Data prevista de devolução exibida incorretamente

Em alguns fusos horários, a data prevista de devolução exibida em "Meus Empréstimos" aparece um dia antes ou depois da data real armazenada.

**Critérios de aceite**
- A data exibida deve corresponder exatamente à data prevista de devolução armazenada, independentemente do fuso horário do navegador do usuário.

---

### BUG-009 🟡
**Status:** ✅ Confirmado no código atual

**Título:** Cadastro permite senha e confirmação de senha diferentes

O formulário de cadastro de novo membro (`/cadastro`) permite finalizar o cadastro mesmo quando o campo "Confirmar senha" é diferente do campo "Senha".

**Critérios de aceite**
- O formulário não deve permitir submissão se as senhas não forem iguais.
- Deve exibir uma mensagem de erro clara no campo de confirmação.

---

### BUG-010 🟡
**Status:** ✅ Confirmado no código atual

**Título:** Multa aparece como "paga" mesmo quando o pagamento falha

Ao tentar pagar uma multa em `/multas` e a requisição falhar (ex: erro de rede), a interface ainda mostra a multa como "paga", pois o estado local é atualizado antes de confirmar a resposta da API.

**Critérios de aceite**
- A multa só deve mudar visualmente para "paga" após confirmação da API.
- Em caso de erro, a multa deve continuar como "pendente" e uma mensagem de erro deve ser exibida.

---

### BUG-011 🟢
**Status:** ✅ Confirmado no código atual

**Título:** Menu do usuário no header não fecha ao clicar fora

O menu dropdown do usuário (avatar no header) só fecha se o usuário clicar em uma das opções do menu. Clicar em qualquer outra parte da tela não fecha o menu.

**Critérios de aceite**
- Clicar fora do menu deve fechá-lo.
- Pressionar "Esc" também deve fechá-lo (bônus, não obrigatório).

---

### BUG-012 🔴
**Status:** ✅ Confirmado no código atual

**Título:** Confirmação de empréstimo não trata resposta parcial da API

Ao confirmar um empréstimo com múltiplos livros na lista de reservas, se um dos livros ficar indisponível entre o momento da reserva e a confirmação (ex: outro membro pegou o último exemplar), a tela de sucesso é exibida para todos os livros mesmo que apenas parte deles tenha sido efetivamente emprestada — gerando inconsistência entre o que o membro acha que pegou emprestado e o que realmente está registrado.

**Critérios de aceite**
- O fluxo de confirmação deve tratar o caso em que nem todos os itens da reserva puderam virar empréstimo.
- O membro deve ser informado claramente quais livros foram emprestados com sucesso e quais não, com a possibilidade de tentar novamente ou remover o item indisponível.

---

### BUG-013 🟡
**Status:** ✅ Confirmado no código atual

**Título:** Filtro de nacionalidade na tela de Autores não é resetado ao navegar

Ao aplicar um filtro de nacionalidade em `/autores`, navegar para outra tela e depois voltar para `/autores`, o filtro permanece aplicado internamente (o estado do Context não é limpo), mas a URL e o campo visual mostram o filtro "limpo" — dando a impressão de que a busca não está mais ativa quando na verdade ainda está.

**Critérios de aceite**
- Ao entrar em `/autores` a partir de outra tela (sem parâmetros de filtro na URL), o filtro deve realmente iniciar limpo, tanto visualmente quanto no estado interno.

---

### BUG-014 🟡
**Status:** ✅ Confirmado no código atual (race condition — delete não é aguardado antes do refetch)

**Título:** Tabela de livros no admin nem sempre atualiza após excluir um registro

Na tela `/admin/livros`, ao excluir um livro, a tabela às vezes continua mostrando o item excluído até a página ser recarregada manualmente. O comportamento é inconsistente (às vezes funciona, às vezes não).

**Critérios de aceite**
- Após excluir um livro com sucesso, a tabela deve refletir a remoção imediatamente, de forma consistente.
- Deve manter a paginação/filtros atuais após a exclusão (não voltar para a página 1 sem necessidade).

---

### BUG-015 🟢
**Status:** ✅ Confirmado no código atual

**Título:** Badge de status "atrasado" aparece com a cor errada

Na listagem de "Meus Empréstimos", o badge de status exibe a cor de "ativo" (verde) para empréstimos com status "atrasado", em vez da cor de alerta (vermelho).

**Critérios de aceite**
- Empréstimos com status "atrasado" devem exibir o badge em vermelho.
- As demais cores de status (ativo, devolvido) não devem ser alteradas.

---

## Melhorias

### IMP-001 🟢
Adicionar skeleton de carregamento na listagem do Catálogo, no lugar do spinner genérico atual.

---

### IMP-002 🟢
Padronizar as mensagens de erro exibidas quando uma requisição falha. Hoje cada tela escreve seu próprio texto de erro; criar uma mensagem padrão reaproveitável (com possibilidade de mensagem customizada quando fizer sentido).

---

### IMP-003 🟡
Adicionar debounce na busca do Catálogo. Hoje cada tecla digitada dispara uma nova requisição à API.

---

### IMP-004 🟢
Adicionar um estado vazio (empty state) ilustrado na tela "Meus Empréstimos" quando o membro não possui nenhum empréstimo.

---

### IMP-005 🟡
Persistir os filtros do Catálogo (categoria, autor, texto buscado) para que sejam mantidos ao voltar para a tela em uma nova sessão (ex: localStorage).

---

### IMP-006 🟡
Criar um componente reutilizável de paginação. Hoje a lógica de paginação está duplicada (e ligeiramente diferente) entre o Catálogo e o Admin de Livros.

---

### IMP-007 🟢
Adicionar um diálogo de confirmação antes de excluir um livro na tela `/admin/livros` (hoje a exclusão acontece direto ao clicar no ícone).

---

### IMP-008 🟡
Adicionar uma transição suave entre as abas (ativos / atrasados / devolvidos) da tela "Meus Empréstimos".

---

### IMP-009 🔴
Implementar cache de requisições GET para dados que mudam pouco (categorias e autores), usando RTK Query, evitando refetch desnecessário toda vez que essas listas são exibidas.

---

### IMP-010 🟡
Adicionar feedback visual (skeleton ou spinner) durante o carregamento da tela de Detalhe do Livro — hoje a tela fica em branco enquanto a requisição está em andamento.

---

## Refatorações

### REF-001 🔴
A camada de use-cases mistura, dentro do método `handle()`, a responsabilidade de mapear o payload (camelCase do frontend para o formato esperado pela API) com a chamada HTTP em si. Extrair essa conversão para funções/mapeadores dedicados, mantendo os use-cases focados apenas na chamada.

---

### REF-002 🔴
A tela de confirmação de empréstimo (checkout) possui lógica demais dentro do componente: validação de datas, cálculo de prazos, chamada às APIs de empréstimo, tratamento de erros e navegação, tudo misturado. Extrair essa lógica para um hook customizado (ex: `useConfirmarEmprestimo`), deixando o componente responsável apenas pela renderização.

---

### REF-003 🟡
Existe duplicação de lógica de formatação de datas espalhada em vários componentes (cada um formata datas "na mão" de um jeito ligeiramente diferente). Centralizar em um helper único (ex: `helpers/date.ts`).

---

### REF-004 🟡
Vários componentes repetem os mesmos blocos de estilo via prop `sx`. Extrair os estilos repetidos para componentes `styled-components` compartilhados.

---

### REF-005 🔴
O fluxo de autenticação (chamada de login) está implementado diretamente dentro do componente de formulário de login, chamando o cliente HTTP direto no componente. Mover essa lógica para a camada de use-case + slice do Redux, seguindo o mesmo padrão usado nos outros domínios (livros, empréstimos etc.).

---

### REF-006 🟡
O Context de reservas mistura estado de UI (ex: modal de confirmação aberto/fechado) com estado de domínio (lista de livros reservados). Separar em dois contexts distintos.

---

### REF-007 🟡
Os nomes de interfaces de props estão inconsistentes pelo projeto — algumas usam prefixo `I` (ex: `IProps`), outras não (ex: `ButtonProps`). Padronizar em uma única convenção (sem prefixo `I`) em todo o código.

---

### REF-008 🔴
Extrair a lógica de paginação e filtros do Catálogo (hoje dentro do componente da tela) para um hook customizado (ex: `useBookCatalog`), deixando o componente focado apenas em renderização.

---

### REF-009 🟢
Fazer uma varredura no código em busca de `console.log` esquecidos e comentários `// TODO` que já perderam o sentido, removendo o que não é mais necessário.

---

### REF-010 🟡
Padronizar o tratamento de erro das chamadas aos use-cases — hoje cada tela trata erro de uma forma diferente (algumas com toast, outras com texto na tela, outras silenciosamente no console). Definir e aplicar um padrão único.

---

## Novas Funcionalidades

### FEAT-001 🟡
Implementar fluxo de "esqueci minha senha" (recuperação de senha) na tela de login.

---

### FEAT-002 🟡
Adicionar filtro por faixa de ano de publicação no Catálogo (ex: livros publicados entre 1950 e 2000).

---

### FEAT-003 🟡
Adicionar upload de avatar na tela de perfil do membro.

---

### FEAT-004 🔴
Implementar renovação de empréstimo (permitir que o membro estenda o prazo de devolução de um empréstimo ativo, respeitando regras de negócio simples, ex: não permitir renovar se já estiver atrasado ou se já houver reserva de outro membro para o mesmo livro).

---

### FEAT-005 🟡
Adicionar exportação da listagem de empréstimos em CSV na tela de admin.

---

### FEAT-006 🟡
Permitir favoritar livros no Catálogo e no Detalhe do Livro (ícone de coração).

---

### FEAT-007 🟡
Criar a tela "Meus Favoritos", listando os livros favoritados pelo membro (depende de FEAT-006).

---

### FEAT-008 🔴
Implementar notificação (toast + indicador no header) quando um empréstimo do membro estiver próximo do vencimento (ex: faltando 2 dias ou menos).

---

### FEAT-009 🟡
Adicionar ordenação na tabela de admin de livros (por título, ano de publicação e quantidade disponível).

---

### FEAT-010 🟡
Permitir que o membro avalie um livro (nota + comentário) depois que o empréstimo for marcado como devolvido.

---

### FEAT-011 🔴
Implementar um dashboard simples para o admin, com indicadores básicos (livros mais emprestados, membros mais ativos, total de multas pendentes).

---

### FEAT-012 🟢
Adicionar um contador de dias restantes para devolução na listagem de "Meus Empréstimos" (ex: "faltam 3 dias").

---

### FEAT-013 🟡
Adicionar um campo de busca global no header (livros e autores) com resultados rápidos em um dropdown.

---

### FEAT-014 🟢
Adicionar suporte a modo escuro (dark mode), reaproveitando o `ThemeProvider` já existente no projeto.

---

### FEAT-015 🔴
Implementar fila de espera para livros indisponíveis: o membro pode entrar na fila de um livro sem exemplares disponíveis e é notificado quando um exemplar for devolvido e ficar livre para ele.
