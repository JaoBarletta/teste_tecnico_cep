import { useState } from 'react';
import { api } from '../services/api';
import type { Customer } from '../types/Customer';

type CustomerFormProps = {
  onCreated: () => void;
};

function CustomerForm({ onCreated }: CustomerFormProps) {
  const [form, setForm] = useState<Customer>({
    name: '',
    email: '',
    cep: '',
    logradouro: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    uf: '',
  });

  const [loadingCep, setLoadingCep] = useState(false);
  const [message, setMessage] = useState('');

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  async function handleCepBlur() {
    const cleanCep = form.cep.replace(/\D/g, '');

    if (cleanCep.length !== 8) {
      return;
    }

    try {
      setLoadingCep(true);
      setMessage('');

      const response = await api.get(`/cep/${cleanCep}`);

      setForm((prev) => ({
        ...prev,
        cep: response.data.cep,
        logradouro: response.data.logradouro,
        bairro: response.data.bairro,
        cidade: response.data.cidade,
        uf: response.data.uf,
      }));
    } catch {
      setMessage('CEP não encontrado.');
    } finally {
      setLoadingCep(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      setMessage('');

      await api.post('/customers', form);

      setMessage('Cadastro realizado com sucesso!');
      onCreated();

      setForm({
        name: '',
        email: '',
        cep: '',
        logradouro: '',
        numero: '',
        complemento: '',
        bairro: '',
        cidade: '',
        uf: '',
      });
    } catch {
      setMessage('Erro ao realizar cadastro.');
    }
  }

  return (
    <section className="panel panel--form">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Entrada de dados</p>
          <h2>Cadastro de Cliente</h2>
        </div>
        <p className="panel__subtitle">O CEP preenche automaticamente os campos de endereço quando encontrado.</p>
      </div>

      <form className="customer-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Nome completo" value={form.name} onChange={handleChange} required />

        <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />

        <input name="cep" placeholder="CEP" value={form.cep} onChange={handleChange} onBlur={handleCepBlur} required />

        {loadingCep && <p className="form-status form-status--loading">Buscando CEP...</p>}

        <input name="logradouro" placeholder="Logradouro" value={form.logradouro} onChange={handleChange} required />

        <input name="numero" placeholder="Número" value={form.numero} onChange={handleChange} required />

        <input name="complemento" placeholder="Complemento" value={form.complemento} onChange={handleChange} />

        <input name="bairro" placeholder="Bairro" value={form.bairro} onChange={handleChange} required />

        <input name="cidade" placeholder="Cidade" value={form.cidade} onChange={handleChange} required />

        <input name="uf" placeholder="UF" value={form.uf} onChange={handleChange} required maxLength={2} />

        <button className="button-primary" type="submit">Salvar cliente</button>
      </form>

      {message && <p className="form-status form-status--message">{message}</p>}
    </section>
  );
}

export default CustomerForm;