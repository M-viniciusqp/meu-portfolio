// Monta o link que abre uma conversa no WhatsApp já com a mensagem escrita.
export function linkWhatsApp(numero, texto) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`
}
