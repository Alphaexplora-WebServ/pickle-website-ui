import { useAdminLoginViewModel } from '../viewModels/useAdminLoginViewModel';
import { Mark } from '../../../shared/components/art/Mark';
import { ErrorNote, Field } from '../../../shared/components/ui';

export const LoginForm = () => {
  const vm = useAdminLoginViewModel();
  return (
    <form className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 text-ink [&_:focus-visible]:outline-ink" onSubmit={(e) => { e.preventDefault(); void vm.signIn(); }}>
      <Mark className="size-20" />
      <h1 className="text-3xl">Admin sign in</h1>
      {vm.isSampleData && <p className="rounded-xl bg-aqua p-3">Sample mode: any email and password will work.</p>}
      <Field label="Email"><input className="input" type="email" required autoComplete="username" value={vm.email} onChange={(e) => vm.setEmail(e.target.value)} /></Field>
      <Field label="Password"><input className="input" type="password" required autoComplete="current-password" value={vm.password} onChange={(e) => vm.setPassword(e.target.value)} /></Field>
      {vm.error && <ErrorNote message={vm.error} />}
      <button className="btn btn-ink w-full" disabled={vm.isSending}>{vm.isSending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
};
