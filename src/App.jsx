import { useState } from 'react';
import './App.css';

export default function Lista() {
  const nomes = [
    {id: 0, nome: "Nicolas"},
    {id: 1, nome: "Thomas"},
    {id: 2, nome: "Maria Luisa"},
  ];

  const [mostrarLista, setMostrarLista] = useState(false);
  const toggleLista = () => {
    setMostrarLista(!mostrarLista);
  };

  return (
    <div className='container'>
      <section>
      <h1>Usuários</h1>
            <button onClick={toggleLista}>
        {mostrarLista ? "Ocultar lista" : "Mostrar Lista"}
      </button>

      {mostrarLista && (
        <ul>
          {nomes.map((item) => (
            <li key={item.id}>
              ID: {item.id} - O usuário é {item.nome}
            </li>
          ))}
        </ul>
      )}
      </section>
    </div>
  );
}