import {
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from './firebase';

export type DepartmentKey = 'primary' | 'maintenance' | 'civil_manpower' | 'admin_support';
export type InquiryStatus = 'new' | 'reviewed' | 'quoted' | 'closed';

export interface InquiryRecord {
  id: string;
  ownerUid: string;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  serviceName: string;
  department: DepartmentKey;
  message: string;
  status: InquiryStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface CreateInquiryInput {
  ownerUid: string;
  fullName: string;
  company: string;
  phone: string;
  email: string;
  serviceName: string;
  department: DepartmentKey;
  message: string;
}

export function generateInquiryId(): string {
  const randomPart = Math.random().toString(36).slice(2, 8);
  return `inq_${Date.now()}_${randomPart}`;
}

export async function saveInquiry(input: CreateInquiryInput): Promise<string> {
  const id = generateInquiryId();
  const docPath = `inquiries/${id}`;

  const payload = {
    id,
    ownerUid: input.ownerUid,
    fullName: input.fullName.trim().slice(0, 120),
    company: input.company.trim().slice(0, 160),
    phone: input.phone.trim().slice(0, 32),
    email: input.email.trim().slice(0, 160),
    serviceName: input.serviceName.trim().slice(0, 160),
    department: input.department,
    message: input.message.trim().slice(0, 2000),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'inquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  const docPath = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteInquiryRecord(inquiryId: string): Promise<void> {
  const docPath = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
