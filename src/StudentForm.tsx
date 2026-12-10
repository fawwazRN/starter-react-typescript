import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { studentSchema, studentType } from "./StudentSchema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function StudentForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<studentType>({
    resolver: zodResolver(studentSchema),
    mode: "onChange",
  });

  const [hasil, setHasil] = useState<studentType | null>(null);

  function onSubmitFunction(data: studentType) {
    console.log("data siswa: ", data);
    setHasil(data);
  }

  return (
    <div className="flex flex-col justify-center bg-gray-200 p-5 rounded-2xl">
      <h1 className="font-bold text-3xl">Form untuk siswa</h1>
      <form onSubmit={handleSubmit(onSubmitFunction)}>
        {/* -- nama -- */}
        <div>
          <input
            type="text"
            placeholder="masukkan nama lengkap..."
            className="pl-3 border rounded-xl"
            {...register("nama")}
          />
          {errors.nama && (
            <p className="text-red-400 text-sm">{errors.nama.message}</p>
          )}
        </div>
        {/* -- usia -- */}
        <div>
          <input
            type="number"
            placeholder="masukkan umur"
            className="pl-3 border rounded-xl"
            {...register("umur", { valueAsNumber: true })}
          />
          {errors.umur && (
            <p className="text-red-400 text-sm">{errors.umur.message}</p>
          )}
        </div>
        {/* -- NIS -- */}
        <div>
          <input
            type="number"
            placeholder="masukkan nis"
            className="pl-3 border rounded-xl"
            {...register("nis", { valueAsNumber: true })}
          />
          {errors.nis && (
            <p className="text-red-400 text-sm">{errors.nis.message}</p>
          )}
        </div>
        {/* -- kelamin -- */}
        <div>
          <label htmlFor="lk">
            <input
              type="radio"
              value={"Laki - Laki"}
              id="lk"
              {...register("kelamin")}
            />
            Laki - Laki
          </label>
          <label htmlFor="pr">
            <input
              type="radio"
              id="pr"
              value={"Perempuan"}
              {...register("kelamin")}
            />
            Perempuan
          </label>

          {errors.kelamin && (
            <p className="text-red-400 text-sm">{errors.kelamin.message}</p>
          )}
        </div>
        {/* -- bidang -- */}
        <div>
          <select {...register("bidang")}>
            <option value="">Pilih bidang!</option>
            <option value="Frontend Web">Frontend Web</option>
            <option value="Backend API">Backend API</option>
            <option value="UI/UX Design">UI/UX Design</option>
          </select>
          {errors.bidang && (
            <p className="text-red-400 text-sm">{errors.bidang.message}</p>
          )}
        </div>
        {/* -- tools -- */}
        <div>
          <p className="font-semibold text-xl">pilih tools</p>
          <input type="checkbox" value={"vs-code"} {...register("tools")} />
          VS Code <br />
          <input type="checkbox" value={"git/github"} {...register("tools")} />
          GIT / GITHUB <br />
          <input type="checkbox" value={"figma"} {...register("tools")} />
          figma <br />
          <input type="checkbox" value={"postman"} {...register("tools")} />
          postman
          {errors.tools && (
            <p className="text-red-400 text-sm">{errors.tools.message}</p>
          )}
        </div>
        {/* -- persetujuan -- */}
        <div>
          <input type="checkbox" {...register("persetujuan")} />
          dengan ini saya menyetujui S&K yang berlaku
          {errors.persetujuan && (
            <p className="text-red-400 text-sm">{errors.persetujuan.message}</p>
          )}
        </div>
        <button type="submit" disabled={!isValid}>
          Kirim Jawaban
        </button>
      </form>
      <hr />
      <div>
        <h1 className="font-bold text-3xl">Hasil</h1>

        <p>nama: {hasil?.nama}</p>
        <p>kelamin: {hasil?.kelamin}</p>
        <p>bidang: {hasil?.bidang}</p>
        <p>nis: {hasil?.nis}</p>
        <p>tools: {hasil?.tools}</p>
        <p>umur: {hasil?.umur}</p>
      </div>
    </div>
  );
}
