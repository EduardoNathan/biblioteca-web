export type Livro = {
  id: number;
  titulo: string;
  autorId: number;
  categoriaId: number;
  isbn: string;
  anoPublicacao: number;
  sinopse: string;
  capaUrl: string;
  quantidadeTotal: number;
  quantidadeDisponivel: number;
};
