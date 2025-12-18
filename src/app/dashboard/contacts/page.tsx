"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { type EmergencyContact } from "@/lib/types";
import { ContactCard } from "@/components/dashboard/ContactCard";
import { AddContactForm } from "@/components/dashboard/AddContactForm";
import { SidebarTrigger } from "@/components/ui/sidebar";

const mockContacts: EmergencyContact[] = [
  { id: "1", name: "Mom", phone: "(123) 456-7890", isPrimary: true },
  { id: "2", name: "David Chen", phone: "(098) 765-4321", isPrimary: false },
];

export default function ContactsPage() {
  const [contacts, setContacts] = useState<EmergencyContact[]>(mockContacts);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | undefined>(undefined);

  const handleAddContact = (contact: Omit<EmergencyContact, "id">) => {
    setContacts((prev) => [
      ...prev,
      { ...contact, id: new Date().toISOString() },
    ]);
  };

  const handleUpdateContact = (updatedContact: EmergencyContact) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === updatedContact.id ? updatedContact : c))
    );
  };

  const handleDeleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };
  
  const openAddForm = () => {
    setEditingContact(undefined);
    setIsFormOpen(true);
  }

  const openEditForm = (contact: EmergencyContact) => {
    setEditingContact(contact);
    setIsFormOpen(true);
  }


  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="md:hidden" />
          <h1 className="text-xl font-semibold md:text-2xl font-headline">
            Emergency Contacts
          </h1>
        </div>
        <Button onClick={openAddForm} disabled={contacts.length >= 3}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Contact
        </Button>
      </header>

      <main className="flex-1 p-4 md:p-6">
        {contacts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full rounded-lg border-2 border-dashed">
            <p className="text-muted-foreground">No contacts yet.</p>
            <p className="text-sm text-muted-foreground">
              Add up to 3 emergency contacts.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onEdit={() => openEditForm(contact)}
                onDelete={() => handleDeleteContact(contact.id)}
              />
            ))}
          </div>
        )}
        {contacts.length < 3 && (
            <div className="text-sm text-muted-foreground mt-4 text-center">
                You can add {3 - contacts.length} more contact(s).
            </div>
        )}
      </main>

      <AddContactForm 
        isOpen={isFormOpen}
        setIsOpen={setIsFormOpen}
        onAdd={handleAddContact}
        onUpdate={handleUpdateContact}
        contact={editingContact}
      />
    </div>
  );
}
