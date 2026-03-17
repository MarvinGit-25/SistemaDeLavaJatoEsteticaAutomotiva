import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
    const telefoneWhatsApp = "559491096777" // Número inserido pelo usuário
    const mensagem = encodeURIComponent("Olá! Gostaria de tirar uma dúvida sobre o LavaJato.")
    const url = `https://wa.me/${telefoneWhatsApp}?text=${mensagem}`

    return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="whatsapp-button">
            <MessageCircle size={28} />
        </a>
    )
}
