"use server";

import { httpClient } from "@/lib/axios/httpClient";
import { IDoctor } from "@/types/doctor.types";

export const getDoctors = async () => {
    try {
        const doctors = await httpClient.get<IDoctor[]>('/doctors');
        return doctors;
    } catch (error: any) {
        console.log("From Doctor Server Action", error);
        throw error; // Rethrow the error to be handled by the caller
    }
} 