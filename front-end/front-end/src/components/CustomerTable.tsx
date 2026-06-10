import { useEffect, useState } from 'react';
import { api } from '../services/api';
import type { Customer } from '../types/Customer';

type CustomerTableProps = {
  refreshKey: number;
};

function CustomerTable({ refreshKey }: CustomerTableProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);

  async function loadCustomers() {
    try {
      const response = await api.get('/customers');
      setCustomers(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, [refreshKey]);

  return (
    <section className="panel panel--table">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Resultado consolidado</p>
          <h2>Lista de Clientes</h2>
        </div>
        <p className="panel__subtitle">Os cadastros salvos ficam reunidos aqui com os dados principais para conferência rápida.</p>
      </div>

      <div className="table-wrap">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>CEP</th>
              <th>Cidade</th>
              <th>UF</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td className="customer-table__empty" colSpan={5}>
                  Nenhum cliente cadastrado ainda.
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.cep}</td>
                  <td>{customer.cidade}</td>
                  <td>{customer.uf}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default CustomerTable;