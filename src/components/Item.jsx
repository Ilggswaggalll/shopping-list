import React, { useState } from 'react'

export default function Item({ item, onToggle, onRemove, onEdit }) {
    const [editing, setEditing] = useState(false)
    const [name, setName] = useState(item.name)
    const [qty, setQty] = useState(item.qty)

    const save = () => {
        const trimmed = name.trim()
        if (!trimmed) return
        onEdit({ name: trimmed, qty: Number(qty) || 1 })
        setEditing(false)
    }

    return (
        <li className={`item ${item.bought ? 'bought' : ''}`}>
            <div className="left">
                <input type="checkbox" checked={item.bought} onChange={onToggle} />
            </div>

            <div className="content">
                {editing ? (
                    <div className="edit">
                        <input value={name} onChange={e => setName(e.target.value)} />
                        <input type="number" min="1" value={qty} onChange={e => setQty(e.target.value)} className="qty"/>
                        <button onClick={save}>Сохранить</button>
                        <button onClick={() => { setEditing(false); setName(item.name); setQty(item.qty); }}>Отмена</button>
                    </div>
                ) : (
                    <div className="view">
                        <span className="name">{item.name}</span>
                        <span className="meta">×{item.qty}</span>
                    </div>
                )}
            </div>

            <div className="actions">
                {!editing && <button onClick={() => setEditing(true)}>Ред.</button>}
                <button onClick={onRemove}>Удалить</button>
            </div>
        </li>
    )
}
