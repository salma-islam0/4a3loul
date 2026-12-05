"use client"
import type { Prisma } from "@/generated/prisma/client";
import axios from "axios";
import Link from "next/link";
import { useState, useEffect, use } from "react";


const PatientPage =  ({params} : {params:  Promise<{ id: string }>}) => { 
    const  {id}  = use(params);

    type PatientwithVisits = Prisma.PatientGetPayload<{include: {visits : true}}>

    const [patient, setPatient] = useState<PatientwithVisits | null>(null);
    const [loading, setLoading] = useState<Boolean>(true)

    const getPatient =async () => {
        try {
            setLoading(true)
            const res= await axios.get(`/api/patients/${id}`)
            setPatient(res.data)
        }catch(error) {
            console.log(error)
        }finally {
            setLoading(false)

        }
    }

    useEffect(() => { 
        getPatient();
    },[id])


    if (loading) {
    return (
      <>
        <h1 className="mt-6 text-center text-xl font-bold sm:text-2xl">Patient Page</h1>
        <p dir="ltr" className="mt-6 text-center text-gray-500 dark:text-gray-400">Loading.....</p>
      </>
    );
  }

    return (
        <>
        <h1 className="mt-6 text-center text-xl font-bold sm:text-2xl">Patient Page</h1>
        
    
        <div dir="ltr" className="mx-auto my-4 flex w-full max-w-3xl min-w-0 flex-col justify-center break-words rounded-lg bg-gray-100 p-4 text-gray-700 sm:my-5 sm:p-6 dark:bg-gray-800 dark:text-gray-100">
            <h1 className="text-xl font-semibold mb-4" >{patient?.name}</h1>
            <h6>{patient?.phone}</h6>
            <p>{patient?.gender}</p> 
            <p>Age: {patient?.age}</p> 
            <p>Conditions: {patient?.conditions}</p> 
            <p>Notes: {patient?.notes}</p> 
            <div className="mt-4 border-t border-gray-300 pt-4 dark:border-gray-600">
            <h2 className="mb-2 font-semibold text-black dark:text-gray-100">
                Visits ({patient?.visits?.length ?? 0})
            </h2>

            {patient?.visits && patient.visits.length > 0 ? (
                <ul className="space-y-2">
                {patient.visits.map((visit) => (
                    <li
                    key={visit.id}
                    className="rounded border border-gray-200 bg-white p-3 text-sm dark:border-gray-700 dark:bg-gray-900"
                    >
                    <p className="font-semibold text-teal-700 dark:text-teal-300">
                        {new Date(visit.date).toLocaleDateString()}
                    </p>
                    <p>{visit.complaint}</p>
                    <p>{visit.diagnosis}</p>
                    <p>{visit.treatment}</p>
                    <p>{visit.notes}</p>
                    {visit.nextVisit && 
                        (<p>{new Date(visit.nextVisit).toLocaleDateString()}</p>)
                    }
                    </li>
                ))}
                </ul>
            ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400">No visits recorded.</p>
            )}
            </div>
            <Link href={`/admin/get-patients/${id}/visits`} className="mx-auto inline-flex min-h-11 w-fit items-center rounded bg-teal-700 px-6 py-2 text-white hover:bg-teal-900">New Visit?</Link>
        </div>
        </>
    )
}

export default PatientPage;