import fs from 'node:fs';
import path from 'node:path';

type MockDb = {
  livros: { id: number }[];
  autores: { id: number }[];
  emprestimos: { id: number }[];
};

/**
 * Helper usado só em generateStaticParams (Server-side, nunca vai pro
 * bundle do client). Como o app usa `output: 'export'`, as rotas
 * dinâmicas precisam saber de antemão quais ids existem — lemos direto o
 * db.json do mock-api (dado que é o mesmo dado seedado que a API expõe)
 * em vez de fazer uma chamada HTTP durante o build.
 */
export function lerMockDb(): MockDb {
  const caminho = path.join(process.cwd(), '..', 'mock-api', 'db.json');
  const conteudo = fs.readFileSync(caminho, 'utf-8');
  return JSON.parse(conteudo) as MockDb;
}
