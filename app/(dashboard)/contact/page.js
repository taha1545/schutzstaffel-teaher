"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Mail, Calendar, User } from "lucide-react"
import { getAllMessages } from "@/services/contactService"
import { Badge as BadgeComponent } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { format } from "date-fns"

//
export default function ContactPage() {
  //
  const [selectedContact, setSelectedContact] = useState(null)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10 })

  useEffect(() => {
    fetchMessages(currentPage)
  }, [currentPage])

  const fetchMessages = async (page = 1) => {
    try {
      setLoading(true)
      const data = await getAllMessages(page)
      setMessages(data.data || data || [])
      if (data.pagination) setPagination(data.pagination)
    } catch (err) {
      console.error("Failed to load messages", err)
    } finally {
      setLoading(false)
    }
  }
  //
  return (
    <div className="space-y-6 relative z-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Contact Messages</h1>
        <p className="text-sm text-muted-foreground">
          View messages received from parents and administrators
        </p>
      </div>

      <div className="space-y-3">
        {messages.map((contact, index) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className="group cursor-pointer rounded-2xl border border-border bg-card backdrop-blur-xl p-5 shadow-lg transition-all hover:shadow-xl hover:scale-[1.01]"
            onClick={() => setSelectedContact(contact)}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center ">
                  <h3 className="font-bold text-foreground">{contact.subject}</h3>
                  <BadgeComponent variant="outline" className="text-xs border-primary/30 text-primary bg-primary/10">
                    New
                  </BadgeComponent>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="size-3" />
                    <span>{contact.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="size-3" />
                    <span>{contact.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="size-3" />
                    <span suppressHydrationWarning>{format(new Date(contact.createdAt), "MMM d, yyyy")}</span>
                  </div>
                </div>
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {contact.message}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-muted-foreground">
            Page {currentPage} of {pagination.pages} • {pagination.total} messages
          </p>
          <div className="flex gap-2">
            <button
              className="btn btn-outline"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </button>
            <button
              className="btn btn-outline"
              onClick={() => setCurrentPage((p) => Math.min(pagination.pages, p + 1))}
              disabled={currentPage === pagination.pages || loading}
            >
              Next
            </button>
          </div>
        </div>
      )}

      <Dialog open={!!selectedContact} onOpenChange={() => setSelectedContact(null)}>
        <DialogContent className="max-w-2xl bg-card backdrop-blur-xl border-border overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-foreground">{selectedContact?.subject}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Message from {selectedContact?.name}
            </DialogDescription>
          </DialogHeader>

          {selectedContact && (
            <div className="px-6 pb-6 max-h-[60vh] overflow-auto">
              <div className="space-y-4 py-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-muted-foreground">From</div>
                    <div className="flex items-center gap-2 text-foreground">
                      <User className="size-4 text-muted-foreground" />
                      <span>{selectedContact.name}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-muted-foreground">Email</div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Mail className="size-4 text-muted-foreground" />
                      <span>{selectedContact.email}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-muted-foreground">Date</div>
                    <div className="flex items-center gap-2 text-foreground">
                      <Calendar className="size-4 text-muted-foreground" />
                      <span suppressHydrationWarning>{format(new Date(selectedContact.createdAt), "MMM d, yyyy 'at' h:mm a")}</span>
                    </div>
                  </div>
                </div>
                <Separator className="bg-border" />
                {/* Find this section inside your Dialog */}
                <div className="space-y-2">
                  <div className="text-sm font-medium text-muted-foreground">Message</div>
                  <div className="
                    rounded-lg 
                    border border-border 
                   bg-background/50 
                   backdrop-blur-sm 
                    p-4 
                     text-sm 
                  text-foreground 
                   whitespace-pre-wrap 
                     break-words  {/* PREVENTS HORIZONTAL OVERFLOW */}
                     max-h-[300px] {/* LIMITS HEIGHT */}
                      overflow-y-auto {/* ADDS SCROLLBAR IF NEEDED */}
                    ">
                    {selectedContact.message}
                  </div>
                </div>

              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
