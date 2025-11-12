import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Avatar } from '../ui/avatar';
import { SendIcon } from 'lucide-react';

export function Chat() {
  const [selectedContact, setSelectedContact] = useState(0);

  const contacts = [
    { id: 1, name: 'Sarah Johnson', role: 'Designer', lastMessage: 'Thanks for the update!', time: '2m ago', unread: 2 },
    { id: 2, name: 'Mike Chen', role: 'Developer', lastMessage: 'I\'ll send the files soon', time: '1h ago', unread: 0 },
    { id: 3, name: 'Emma Davis', role: 'Client', lastMessage: 'Looking forward to it', time: '3h ago', unread: 1 },
    { id: 4, name: 'Alex Rivera', role: 'Designer', lastMessage: 'Perfect, let\'s do it', time: '1d ago', unread: 0 },
  ];

  const messages = [
    { id: 1, sender: 'them', text: 'Hi! How is the project coming along?', time: '10:30 AM' },
    { id: 2, sender: 'me', text: 'Great! I\'m about 75% done with the design.', time: '10:32 AM' },
    { id: 3, sender: 'them', text: 'That\'s awesome! Can you share a preview?', time: '10:35 AM' },
    { id: 4, sender: 'me', text: 'Sure, I\'ll send it over in a few minutes.', time: '10:37 AM' },
    { id: 5, sender: 'them', text: 'Thanks for the update!', time: '10:40 AM' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Messages</h1>
        <p className="text-muted-foreground">Communicate with clients and talents.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Contacts List */}
        <Card className="glass-card border-accent/20 overflow-hidden">
          <div className="p-4 border-b border-border/50">
            <Input
              placeholder="Search conversations..."
              className="bg-muted/50 border-border text-foreground"
            />
          </div>
          <div className="overflow-y-auto h-[calc(100%-80px)]">
            {contacts.map((contact, index) => (
              <button
                key={contact.id}
                onClick={() => setSelectedContact(index)}
                className={`w-full p-4 flex items-start gap-3 border-b border-border/50 transition-colors ${
                  selectedContact === index ? 'bg-primary/20' : 'hover:bg-muted/20'
                }`}
              >
                <Avatar className="w-12 h-12 bg-gradient-1 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">{contact.name[0]}</span>
                </Avatar>
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-foreground font-medium">{contact.name}</h3>
                    <span className="text-muted-foreground text-xs">{contact.time}</span>
                  </div>
                  <p className="text-muted-foreground text-sm truncate">{contact.lastMessage}</p>
                </div>
                {contact.unread > 0 && (
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                    <span className="text-accent-foreground text-xs font-bold">{contact.unread}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </Card>

        {/* Chat Window */}
        <Card className="glass-card border-accent/20 lg:col-span-2 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-border/50 flex items-center gap-3">
            <Avatar className="w-10 h-10 bg-gradient-1 flex items-center justify-center">
              <span className="text-primary-foreground font-bold">{contacts[selectedContact].name[0]}</span>
            </Avatar>
            <div>
              <h3 className="text-foreground font-medium">{contacts[selectedContact].name}</h3>
              <p className="text-muted-foreground text-sm">{contacts[selectedContact].role}</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.sender === 'me'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 text-foreground'
                  }`}
                >
                  <p className="mb-1">{message.text}</p>
                  <span className={`text-xs ${message.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border/50">
            <div className="flex gap-3">
              <Input
                placeholder="Type a message..."
                className="flex-1 bg-muted/50 border-border text-foreground"
              />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                <SendIcon className="w-5 h-5" strokeWidth={2} />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
