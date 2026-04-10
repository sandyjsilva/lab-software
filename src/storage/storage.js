// Funções utilitárias para gravar e ler dados do localStorage

export function getStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (error) {
    console.warn('Erro ao ler storage:', error)
    return fallback
  }
}

export function setStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn('Erro ao gravar storage:', error)
  }
}
