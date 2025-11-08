import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Intelliwave - Agence d\'Automatisation AI & Chatbots sur Mesure',
  description: 'Spécialiste en automatisation avec n8n et création de chatbots intelligents personnalisés pour votre entreprise.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
