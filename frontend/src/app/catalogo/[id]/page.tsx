import { LivroDetalhe } from 'views/LivroDetalhe';
import { lerMockDb } from 'app/_utils/mock-db';

// Necessário por causa de `output: 'export'` no next.config.js — geramos
// os params a partir dos ids seedados no mock-api para que as páginas de
// detalhe funcionem em `next dev`.
export function generateStaticParams() {
  try {
    return lerMockDb().livros.map((livro) => ({ id: String(livro.id) }));
  } catch {
    return [];
  }
}

export default function LivroDetalhePage({ params }: { params: { id: string } }) {
  return <LivroDetalhe livroId={params.id} />;
}
