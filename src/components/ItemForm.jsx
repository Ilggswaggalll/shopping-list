import React, { useState } from 'react'

export default function ItemForm({ onAdd }) {
    const [name, setName] = useState('')
    const [qty, setQty] = useState(1)

    const submit = (e) => {
        e.preventDefault()
        const trimmed = name.trim()
        if (!trimmed) return
        onAdd({ name: trimmed, qty: Number(qty) || 1, bought: false })
        setName('')
        setQty(1)
    }

    return (
        <form className="item-form" onSubmit={submit}>
            <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Название товара"
            />
            <input
                type="number"
                min="1"
                value={qty}
                onChange={e => setQty(e.target.value)}
                className="qty"
            />
            <button type="submit">Добавить</button>
        </form>
    )
}
