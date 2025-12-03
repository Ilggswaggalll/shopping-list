import React from 'react'
import Item from './Item'

export default function ShoppingList({ items, onToggle, onRemove, onEdit }) {
    if (!items.length) {
        return <p className="empty">Список пуст — добавьте первую позицию.</p>
    }

    return (
        <ul className="shopping-list">
            {items.map(item => (
                <Item
                    key={item.id}
                    item={item}
                    onToggle={() => onToggle(item.id)}
                    onRemove={() => onRemove(item.id)}
                    onEdit={(newData) => onEdit(item.id, newData)}
                />
            ))}
        </ul>
    )
}
