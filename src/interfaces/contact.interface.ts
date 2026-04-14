export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  userId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ContactCreate {
  name: string;
  email: string;
  phone: string;
  address?: string;
  userEmail: string;
}

export interface ContactCreateData {
  name: string;
  email: string;
  phone: string;
  address?: string;
  userId: string;
}

export interface ContactRepository {
  create(data: ContactCreateData): Promise<Contact>;
  findByEmailOrPhone(email: string, phone: string): Promise<Contact | null>;
  findAllContacts(userId: string): Promise<Contact[]>;
  updateContact(contact: Contact): Promise<Contact>;
  delete(id: string): Promise<boolean>;
}
