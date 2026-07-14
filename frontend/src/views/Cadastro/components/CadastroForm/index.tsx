'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { toast } from 'react-toastify';
import { FormTextField } from 'components/FormTextField';
import { Button } from 'components/Button';
import { useNavigate } from 'routing';
import { RegistrarMembroUseCase } from 'use-cases/auth/registrar-membro.use-case';

type CadastroFormValues = {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
  confirmarSenha: string;
};

// BUG-009: `senha` e `confirmarSenha` são validados como campos
// independentes — falta o `.oneOf([Yup.ref('senha')])` em confirmarSenha,
// então o formulário aceita senhas diferentes normalmente.
const schema = Yup.object({
  nome: Yup.string().required('Informe seu nome'),
  email: Yup.string().email('E-mail inválido').required('Informe o e-mail'),
  telefone: Yup.string().required('Informe o telefone'),
  senha: Yup.string().min(6, 'Mínimo de 6 caracteres').required('Informe a senha'),
  confirmarSenha: Yup.string().min(6, 'Mínimo de 6 caracteres').required('Confirme a senha')
});

export function CadastroForm() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { isValid }
  } = useForm<CadastroFormValues>({
    resolver: yupResolver(schema),
    mode: 'onChange',
    defaultValues: { nome: '', email: '', telefone: '', senha: '', confirmarSenha: '' }
  });

  async function onSubmit(values: CadastroFormValues) {
    setLoading(true);

    try {
      await new RegistrarMembroUseCase().handle({
        nome: values.nome,
        email: values.email,
        telefone: values.telefone,
        senha: values.senha
      });

      toast.success('Cadastro realizado com sucesso! Faça login para continuar.');
      navigate('/login');
    } catch {
      toast.error('Não foi possível concluir o cadastro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h5" fontWeight={600}>
        Criar conta
      </Typography>

      <FormTextField name="nome" control={control} label="Nome completo" />
      <FormTextField name="email" control={control} label="E-mail" type="email" />
      <FormTextField name="telefone" control={control} label="Telefone" />
      <FormTextField name="senha" control={control} label="Senha" type="password" />
      <FormTextField name="confirmarSenha" control={control} label="Confirmar senha" type="password" />

      <Button type="submit" variant="contained" size="large" disabled={loading || !isValid}>
        {loading ? 'Cadastrando...' : 'Cadastrar'}
      </Button>
    </Box>
  );
}
