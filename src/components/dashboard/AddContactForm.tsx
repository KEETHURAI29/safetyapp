"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { type EmergencyContact } from "@/lib/types";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/
);

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().regex(phoneRegex, "Invalid phone number"),
  isPrimary: z.boolean(),
});

interface AddContactFormProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  contact?: EmergencyContact;
  onAdd: (contact: Omit<EmergencyContact, "id">) => void;
  onUpdate: (contact: EmergencyContact) => void;
}

export function AddContactForm({
  isOpen,
  setIsOpen,
  contact,
  onAdd,
  onUpdate,
}: AddContactFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      isPrimary: false,
    },
  });

  useEffect(() => {
    if (contact) {
      form.reset(contact);
    } else {
      form.reset({ name: "", phone: "", isPrimary: false });
    }
  }, [contact, isOpen, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (contact) {
      onUpdate({ ...contact, ...values });
      toast({ title: "Contact Updated", description: `${values.name} has been updated.`});
    } else {
      onAdd(values);
      toast({ title: "Contact Added", description: `${values.name} has been added.`});
    }
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{contact ? "Edit" : "Add"} Contact</DialogTitle>
          <DialogDescription>
            {contact ? "Update the details of your emergency contact." : "Add a new person to notify in an emergency."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Mom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="(123) 456-7890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isPrimary"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Primary Contact</FormLabel>
                    <p className="text-sm text-muted-foreground">This contact will be called automatically during an SOS.</p>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">{contact ? "Save Changes" : "Add Contact"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
