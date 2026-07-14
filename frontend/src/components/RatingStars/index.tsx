'use client';

import { useState } from 'react';
import Rating from '@mui/material/Rating';

type RatingStarsProps = {
  value?: number;
  onChange?: (novaNota: number) => void;
  readOnly?: boolean;
};

// BUG-003: o estado interno só é inicializado uma vez a partir de `value`
// (via useState) e nunca é resincronizado quando a prop muda depois da
// montagem — por isso, ao abrir o formulário de edição com uma nota já
// existente, as estrelas continuam aparecendo vazias.
export function RatingStars({ value, onChange, readOnly }: RatingStarsProps) {
  const [nota, setNota] = useState(value ?? 0);

  return (
    <Rating
      value={nota}
      readOnly={readOnly}
      onChange={(_event, novoValor) => {
        setNota(novoValor ?? 0);
        onChange?.(novoValor ?? 0);
      }}
    />
  );
}
