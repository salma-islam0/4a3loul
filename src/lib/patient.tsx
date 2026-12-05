import z from "zod"
import { toLatin } from "./clinic"


export type TsentPatient = {
    name: string, 
    phone: string, 
    age?: string, 
    gender?: string, 
    conditions?: string, 
    notes?: string
}
export type TgetpatientID = {
    params: Promise<{id:string}>
}

export const sentDataSchema = z.object({
  name: z.string().trim().min(2, "الاسم قصير").max(80),
  phone: z
    .string()
    .transform((s) => toLatin(s).replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^01[0125]\d{8}$/, "رقم الموبايل غير صحيح")),
  age: z.string().max(40).optional(),
  gender: z.string().max(20).optional(),
  conditions: z.string().max(1000).optional(),
  notes: z.string().max(2000).optional(),
});