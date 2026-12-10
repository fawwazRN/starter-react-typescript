import z from "zod";

export const studentSchema = z.object({
  nama: z.string().min(3, "harus lebih dari 3 karakter"),
  nis: z.number().min(100, "harus lebih dari 100 angka"),
  umur: z
    .number()
    .min(15, "harus diatas 15 tahun")
    .max(20, "harus dibawah 20 tahun"),
  kelamin: z.string().min(1, "harus pilih salah 1"),
  bidang: z.enum(["Frontend Web", "Backend API", "UI/UX Design"], {
    message: "pilih salah satu",
  }),
  tools: z.array(z.string()).min(1, "harus pilih minimal 1"),
  persetujuan: z.literal(true, { message: "harus menyetujui persyaratan!" }),
});

export type studentType = z.infer<typeof studentSchema>;
