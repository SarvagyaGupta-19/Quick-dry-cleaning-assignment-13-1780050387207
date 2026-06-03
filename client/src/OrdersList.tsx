import React from 'react';
import type { GarmentStatus, Order } from './App';

interface Props {
  orders: Order[];
  selectedStatus: 'all' | GarmentStatus;
}

const statusLabel: Record<string, string> = {
  received: 'Received',
  in_cleaning: 'In Cleaning',
  ready: 'Ready for Pickup',
  delivered: 'Delivered',
};

export const OrdersList: React.FC<Props> = ({ orders, selectedStatus }) => {
  if (orders.length === 0) {
    return <p>No active orders.</p>;
  }

  const hasMatchingGarments = orders.some((order) =>
    order.garments.some((garment) => selectedStatus === 'all' || garment.status === selectedStatus),
  );

  if (!hasMatchingGarments) {
    return <p>No garments match the selected status.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: '1px solid #ccc',
            borderRadius: 4,
            padding: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{order.id}</strong>
            <span>{order.customerName}</span>
          </div>
          <small>Created: {new Date(order.createdAt).toLocaleString()}</small>
          {order.garments.some((g) => selectedStatus === 'all' || g.status === selectedStatus) ? (
            <ul>
              {order.garments
                .filter((g) => selectedStatus === 'all' || g.status === selectedStatus)
                .map((g) => (
                  <li key={g.id}>
                    {g.description} - <em>{statusLabel[g.status] ?? g.status}</em>
                  </li>
                ))}
            </ul>
          ) : (
            <p style={{ marginTop: '0.5rem' }}>No garments in this order match the selected status.</p>
          )}
        </div>
      ))}
    </div>
  );
};
