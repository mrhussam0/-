import { ThemeProvider } from './components/theme-provider'
import { ModeToggle } from './components/mode-toggle'
import { ChatInterface } from './components/chat-interface'

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="egypt-traffic-theme">
      <div className="min-h-screen bg-background flex flex-col">
        <header className="border-b border-border p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">مساعد حركة المرور المصري</h1>
          <ModeToggle />
        </header>
        
        <main className="flex-1 p-4 container max-w-4xl mx-auto" role="main">
          <ChatInterface />
        </main>
        
        <footer className="border-t border-border p-4 text-center text-sm text-muted-foreground">
          مساعد حركة المرور المصري - يساعدك في معرفة حالة الطرق والمرور في مصر
        </footer>
      </div>
    </ThemeProvider>
  )
}

export default App