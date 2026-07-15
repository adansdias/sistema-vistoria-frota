import './globals.css';
import { AuthProvider } from '@/presentation/contexts/AuthContext';

export const metadata = {
  title: 'Vistoria de Frota Municipal',
  description: 'Sistema de vistoria de frota municipal',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
