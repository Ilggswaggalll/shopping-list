import React, { useState, useEffect } from 'react'
import ItemForm from './components/ItemForm.jsx'
import ShoppingList from './components/ShoppingList.jsx'
import { loadItems, saveItems } from './utils/storage'


export default function App() {
    const [items, setItems] = useState(() => loadItems() || [])
    const [filter, setFilter] = useState('all') // all | active | bought

    useEffect(() => {
        saveItems(items)
    }, [items])

    const addItem = (item) => {
        setItems(prev => [{ id: Date.now().toString(), ...item }, ...prev])
    }

    const toggleBought = (id) => {
        setItems(prev => prev.map(it => it.id === id ? { ...it, bought: !it.bought } : it))
    }

    const removeItem = (id) => {
        setItems(prev => prev.filter(it => it.id !== id))
    }

    const editItem = (id, newData) => {
        setItems(prev => prev.map(it => it.id === id ? { ...it, ...newData } : it))
    }

    const filtered = items.filter(item => {
        if (filter === 'all') return true
        if (filter === 'active') return !item.bought
        if (filter === 'bought') return item.bought
        return true
    })

    const total = items.length
    const remaining = items.filter(i => !i.bought).length

    return (
        <div className="app">
            <header className="header">
                <h1>Список покупок</h1>
                <p className="subtitle">Добавляйте позиции и отмечайте купленное</p>
            </header>

            <main className="container">
                <ItemForm onAdd={addItem} />

                <section className="controls">
                    <div className="counts">
                        <span>Всего: <strong>{total}</strong></span>
                        <span>Не куплено: <strong>{remaining}</strong></span>
                    </div>
                    <div className="filters">
                        <button onClick={() => setFilter('all')} className={filter==='all'?'active':''}>Все</button>
                        <button onClick={() => setFilter('active')} className={filter==='active'?'active':''}>Не куплено</button>
                        <button onClick={() => setFilter('bought')} className={filter==='bought'?'active':''}>Куплено</button>
                    </div>
                </section>

                <ShoppingList
                    items={filtered}
                    onToggle={toggleBought}
                    onRemove={removeItem}
                    onEdit={editItem}
                />
            </main>

            <footer className="footer">
                <small>Учебный проект — Список покупок</small>
            </footer>
        </div>
    )
}
