import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { ScrollArea } from './ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Separator } from './ui/separator'
import { cn } from '@/lib/utils'
import { getTrafficResponse } from '@/lib/traffic-service'

type Message = {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  
  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages])

  const handleSendMessage = async () => {
    if (!input.trim()) return
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    
    try {
      const response = await getTrafficResponse(input)
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: 'assistant',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error getting response:', error)
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: 'عفواً، حدث خطأ في النظام. حاول مرة أخرى.',
        role: 'assistant',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">مساعد حركة المرور</h2>
        <p className="text-sm text-muted-foreground">اسأل عن حالة المرور في أي منطقة في مصر</p>
      </div>
      
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
            <div className="rounded-full bg-primary/10 p-4">
              <Send className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">مرحباً بك!</h3>
              <p className="text-muted-foreground">
                اسأل عن حالة المرور في أي منطقة في مصر وسأحاول مساعدتك.
              </p>
            </div>
            <div className="w-full max-w-xs space-y-2">
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setInput('إيه أخبار طريق صلاح سالم دلوقتي؟')}
              >
                إيه أخبار طريق صلاح سالم دلوقتي؟
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setInput('فيه زحمة في كوبري أكتوبر؟')}
              >
                فيه زحمة في كوبري أكتوبر؟
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start" 
                onClick={() => setInput('أفضل طريق من مدينة نصر للمهندسين؟')}
              >
                أفضل طريق من مدينة نصر للمهندسين؟
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div 
                key={message.id}
                className={cn(
                  "flex items-start gap-3 p-2 rounded-lg",
                  message.role === 'user' ? 'flex-row-reverse' : ''
                )}
              >
                <Avatar>
                  {message.role === 'user' ? (
                    <>
                      <AvatarImage src="/user-avatar.svg" />
                      <AvatarFallback>أنت</AvatarFallback>
                    </>
                  ) : (
                    <>
                      <AvatarImage src="/bot-avatar.svg" />
                      <AvatarFallback>🚦</AvatarFallback>
                    </>
                  )}
                </Avatar>
                <div 
                  className={cn(
                    "rounded-lg p-3 max-w-[80%]",
                    message.role === 'user' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted'
                  )}
                  dir="rtl"
                >
                  {message.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 p-2">
                <Avatar>
                  <AvatarFallback>🚦</AvatarFallback>
                </Avatar>
                <div className="rounded-lg p-3 bg-muted flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-current animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>
        )}
      </ScrollArea>
      
      <div className="p-4 border-t">
        <form 
          onSubmit={(e) => {
            e.preventDefault()
            handleSendMessage()
          }}
          className="flex items-center gap-2"
        >
          <Input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="اكتب رسالتك هنا..." 
            className="flex-1"
            dir="rtl"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  )
}