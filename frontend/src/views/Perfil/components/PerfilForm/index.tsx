'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import { toast } from 'react-toastify';

import { FormTextField } from 'components/FormTextField';
import { Button } from 'components/Button';
import { useAppDispatch } from 'store';
import { updateMembro } from 'store/authentication/authenticationSlice';
import { AtualizarMembroUseCase } from 'use-cases/membros/atualizar-membro.use-case';
import { Membro } from 'types';

type PerfilFormValues = {
  nome: string;
  telefone: string;
};

const schema = Yup.object({
  nome: Yup.string().required('Informe seu nome'),
  telefone: Yup.string().required('Informe o telefone')
});

type PerfilFormProps = {
  membro: Membro;
};

// BUG-001: o `useForm` abaixo não usa `mode: 'onChange'` (nem 'onTouched'),
// então `formState.isValid` só é recalculado depois de uma tentativa de
// submissão — antes disso ele começa em `false` e o botão "Salvar"
// (disabled={!isValid}) não habilita organicamente ao digitar.
export function PerfilForm({ membro }: PerfilFormProps) {
  const [salvando, setSalvando] = useState(false);
  const dispatch = useAppDispatch();

  const {
    control,
    handleSubmit,
    formState: { isValid }
  } = useForm<PerfilFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { nome: membro.nome, telefone: membro.telefone }
  });

  async function onSubmit(values: PerfilFormValues) {
    setSalvando(true);

    try {
      const atualizado = await new AtualizarMembroUseCase().handle(membro.id, values);
      dispatch(updateMembro(atualizado));
      toast.success('Dados atualizados com sucesso.');
    } catch {
      toast.error('Não foi possível salvar suas alterações.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <FormTextField name="nome" control={control} label="Nome completo" />
      <FormTextField name="telefone" control={control} label="Telefone" />

      <Button type="submit" variant="contained" disabled={salvando || !isValid} sx={{ alignSelf: 'flex-start' }}>
        {salvando ? 'Salvando...' : 'Salvar'}
      </Button>
    </Box>
  );
}
