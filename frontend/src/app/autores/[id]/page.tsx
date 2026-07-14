import { AutorDetalhe } from 'views/AutorDetalhe';
import { lerMockDb } from 'app/_utils/mock-db';

// Necessário por causa de `output: 'export'` no next.config.js — geramos
// os params a partir dos ids seedados no mock-api para que as páginas de
// detalhe funcionem em `next dev`.
export function generateStaticParams() {
  try {
    return lerMockDb().autores.map((autor) => ({ id: String(autor.id) }));
  } catch {
    return [];
  }
}

export default function AutorDetalhePage({ params }: { params: { id: string } }) {
  return <AutorDetalhe autorId={params.id} />;
}
