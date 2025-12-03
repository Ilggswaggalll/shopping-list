const KEY = 'shopping_items_v1'

export function loadItems() {
    try {
        const raw = localStorage.getItem(KEY)
        return raw ? JSON.parse(raw) : []
    } catch (e) {
        console.error('Ошибка чтения localStorage', e)
        return []
    }
}

export function saveItems(items) {
    try {
        localStorage.setItem(KEY, JSON.stringify(items))
    } catch (e) {
        console.error('Ошибка записи localStorage', e)
    }
}
