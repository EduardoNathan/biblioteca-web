'use client';

import { useState } from 'react';
import Rating from '@mui/material/Rating';

type RatingStarsProps = {
  value?: number;
  onChange?: (novaNota: number) => void;
  readOnly?: boolean;
};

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
