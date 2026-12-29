import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { errorMessage } from '../../../shared/hooks/useAsync';
import { apiService, isSampleData } from '../../../shared/models/apiService';
import { setToken } from '../../../shared/models/session';

export const useAdminLoginViewModel = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async () => {
    setIsSending(true);
    setError(null);
    try {
      setToken((await apiService.login(email, password)).token);
      navigate('/admin');
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setIsSending(false);
    }
  };
  return { email, setEmail, password, setPassword, isSending, error, signIn, isSampleData };
};
