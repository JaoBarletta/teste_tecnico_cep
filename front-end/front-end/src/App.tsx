import { useState } from 'react';
import CustomerForm from './components/CustomerForm';
import CustomerTable from './components/CustomerTable';

function App() {
  const [refreshCustomersKey, setRefreshCustomersKey] = useState(0);

  function handleCustomerCreated() {
    setRefreshCustomersKey((current) => current + 1);
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero__copy">
          <p className="hero__eyebrow">Teste técnico | Consumo de API externa</p>
          <h1>Cadastro de clientes com consulta automática de CEP</h1>
          <p className="hero__description">
            Interface objetiva, responsiva e alinhada ao fluxo do sistema: o formulário consulta o endereço via API externa e mantém a lista de clientes organizada em um painel único.
          </p>
        </div>

        <div className="hero__card">
          <span className="hero__card-label">Fluxo principal</span>
          <strong>Cadastro + enriquecimento de endereço + listagem</strong>
          <p>Preencha o CEP, aguarde a busca automática e salve o registro para visualizar na tabela.</p>
        </div>
      </header>

      <div className="app-grid">
        <CustomerForm onCreated={handleCustomerCreated} />
        <CustomerTable refreshKey={refreshCustomersKey} />
      </div>
    </main>
  );
}

export default App;