'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import { FormTextField } from 'components/FormTextField';
import { Button } from 'components/Button';
import { useNavigate } from 'routing';
import { useAppDispatch } from 'store';
import { loginSuccess } from 'store/authentication/authenticationSlice';
import { apiClient } from 'config/services/api-client';
import { Membro } from 'types';

type LoginFormValues = {
  email: string;
  senha: string;
};

const schema = Yup.object({
  email: Yup.string().email('E-mail inválido').required('Informe o e-mail'),
  senha: Yup.string().required('Informe a senha')
});

// REF-005 (ainda não implementado): o fluxo de autenticação deveria estar em
// use-cases/auth + no slice do Redux, seguindo o mesmo padrão dos outros
// domínios. Aqui a chamada HTTP acontece direto dentro do componente.
export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: { email: '', senha: '' }
  });

  async function onSubmit(values: LoginFormValues) {
    setErro(null);
    setLoading(true);

    try {
      const { data } = await apiClient.get<Membro[]>('/membros', {
        params: { email: values.email, senha: values.senha }
      });

      const membro = data[0];

      if (!membro) {
        setErro('E-mail ou senha inválidos.');
        return;
      }

      dispatch(loginSuccess({ membro, token: `mock-token-${membro.id}` }));
      navigate('/');
      setLoading(false);
    } catch {
      // BUG-002: falta um `finally` aqui — setLoading(false) só acontece no
      // caminho de sucesso acima, então qualquer erro (credenciais inválidas
      // ou falha de rede) deixa o botão preso no estado de carregamento.
      setErro('Não foi possível entrar. Tente novamente.');
    }
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h5" fontWeight={600}>
        Entrar
      </Typography>

      {erro && <Alert severity="error">{erro}</Alert>}

      <FormTextField name="email" control={control} label="E-mail" type="email" />
      <FormTextField name="senha" control={control} label="Senha" type="password" />

      <Button type="submit" variant="contained" size="large" disabled={loading}>
        {loading ? 'Entrando...' : 'Entrar'}
      </Button>
    </Box>
  );
}
