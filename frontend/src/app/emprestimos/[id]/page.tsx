import { EmprestimoDetalhe } from 'views/EmprestimoDetalhe';
import { lerMockDb } from 'app/_utils/mock-db';

// Necessário por causa de `output: 'export'` no next.config.js — geramos
// os params a partir dos ids seedados no mock-api para que as páginas de
// detalhe funcionem em `next dev`.
export function generateStaticParams() {
  try {
    return lerMockDb().emprestimos.map((emprestimo) => ({ id: String(emprestimo.id) }));
  } catch {
    return [];
  }
}

export default function EmprestimoDetalhePage({ params }: { params: { id: string } }) {
  return <EmprestimoDetalhe emprestimoId={params.id} />;
}
