'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';

import { FormTextField } from 'components/FormTextField';
import { Button } from 'components/Button';
import { Autor, Categoria, Livro } from 'types';

export type LivroFormValues = {
  titulo: string;
  autorId: number;
  categoriaId: number;
  isbn: string;
  anoPublicacao: number;
  sinopse: string;
  quantidadeTotal: number;
};

const schema = Yup.object({
  titulo: Yup.string().required('Informe o título'),
  autorId: Yup.number().required('Selecione o autor'),
  categoriaId: Yup.number().required('Selecione a categoria'),
  isbn: Yup.string().required('Informe o ISBN'),
  anoPublicacao: Yup.number()
    .typeError('Informe um ano válido')
    .required('Informe o ano de publicação'),
  sinopse: Yup.string().required('Informe a sinopse'),
  quantidadeTotal: Yup.number()
    .typeError('Informe uma quantidade válida')
    .min(1, 'Mínimo de 1 exemplar')
    .required('Informe a quantidade de exemplares')
});

type LivroFormDialogProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: LivroFormValues) => Promise<void>;
  livro?: Livro | null;
  autores: Autor[];
  categorias: Categoria[];
};

export function LivroFormDialog({
  open,
  onClose,
  onSubmit,
  livro,
  autores,
  categorias
}: LivroFormDialogProps) {
  const { control, handleSubmit, reset, formState } = useForm<LivroFormValues>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: {
      titulo: '',
      autorId: undefined,
      categoriaId: undefined,
      isbn: '',
      anoPublicacao: undefined,
      sinopse: '',
      quantidadeTotal: 1
    }
  });

  useEffect(() => {
    if (livro) {
      reset({
        titulo: livro.titulo,
        autorId: livro.autorId,
        categoriaId: livro.categoriaId,
        isbn: livro.isbn,
        anoPublicacao: livro.anoPublicacao,
        sinopse: livro.sinopse,
        quantidadeTotal: livro.quantidadeTotal
      });
    } else {
      reset({
        titulo: '',
        autorId: undefined,
        categoriaId: undefined,
        isbn: '',
        anoPublicacao: undefined,
        sinopse: '',
        quantidadeTotal: 1
      });
    }
  }, [livro, reset]);

  async function handleFormSubmit(values: LivroFormValues) {
    await onSubmit(values);
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{livro ? 'Editar livro' : 'Novo livro'}</DialogTitle>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormTextField name="titulo" control={control} label="Título" />
          <FormTextField name="autorId" control={control} label="Autor" select>
            {autores.map((autor) => (
              <MenuItem key={autor.id} value={autor.id}>
                {autor.nome}
              </MenuItem>
            ))}
          </FormTextField>
          <FormTextField name="categoriaId" control={control} label="Categoria" select>
            {categorias.map((categoria) => (
              <MenuItem key={categoria.id} value={categoria.id}>
                {categoria.nome}
              </MenuItem>
            ))}
          </FormTextField>
          <FormTextField name="isbn" control={control} label="ISBN" />
          <FormTextField name="anoPublicacao" control={control} label="Ano de publicação" type="number" />
          <FormTextField name="sinopse" control={control} label="Sinopse" multiline rows={3} />
          <FormTextField
            name="quantidadeTotal"
            control={control}
            label="Quantidade de exemplares"
            type="number"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose}>Cancelar</Button>
          <Button type="submit" variant="contained" disabled={!formState.isValid}>
            Salvar
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
