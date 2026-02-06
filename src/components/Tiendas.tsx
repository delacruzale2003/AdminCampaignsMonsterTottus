import React from 'react';

const tiendasData = [
    { id: 1, name: 'Tienda Uno', location: 'Madrid' },
    { id: 2, name: 'Tienda Dos', location: 'Barcelona' },
    { id: 3, name: 'Tienda Tres', location: 'Valencia' },
];

const Tiendas: React.FC = () => (
    <div>
        <h1>Tiendas</h1>
        <p>Explora nuestra lista de tiendas y sus ubicaciones.</p>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Ubicación</th>
                </tr>
            </thead>
            <tbody>
                {tiendasData.map(tienda => (
                    <tr key={tienda.id}>
                        <td>{tienda.id}</td>
                        <td>{tienda.name}</td>
                        <td>{tienda.location}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

export default Tiendas;