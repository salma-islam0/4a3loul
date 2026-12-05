

"use client"
import axios from "axios";
import Link from "next/link";
import {useState, useEffect} from "react";
import SearchBox from "@/app/posts/components/search";
import Pagination from "@/app/posts/components/pagination";
import { Patient } from "@/generated/prisma/client";


const Patients =  () => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const getAllPatients = async() => {
        try {
            const res = await axios.get<Patient[]>(`/api/patients`);
            setPatients(res.data)
        } catch (error) {
            console.log(error)
            setError("Could not load patients. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }
    
    useEffect(() => {
        getAllPatients();
    },[])

  

    return (
        <>

            <SearchBox/>
            <div className="flex min-h-[calc(100vh-80px)] flex-col">

            <h1 className="text-center m-5 font-bold text-xl">Patients</h1>
            {error && <p role="alert" className="text-center text-red-600">{error}</p>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {patients.slice(0,6).map((patient) => (
                    <div key={patient.id} className="min-w-0 rounded-lg border border-gray-200 bg-white p-4 sm:p-5 dark:border-gray-700 dark:bg-gray-800">
                        <h2 className="text-lg font-semibold line-clamp-1">{patient.name}</h2>
                        <p className="mb-4 break-words text-gray-600 line-clamp-4 dark:text-gray-300">{patient.phone}</p>
                        <Link href={`/admin/get-patients/${patient.id}`} className="inline-flex min-h-10 items-center rounded bg-teal-700 px-6 text-white hover:bg-teal-900">
                             More
                        </Link>
                    </div>
                ))}
            </div>
            <div className="sticky bottom-0 z-10 mt-auto border-t bg-teal-700 py-4">
                <Pagination/>
            </div>
            </div>

        </>
    )
}   

export default Patients
