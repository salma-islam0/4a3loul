import Header from "@/components/Header copy";
import InfoBar from "@/components/InfoBar";
import Booking from "@/components/Booking copy";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer copy";
import WhatsAppButton from "@/components/WhatsAppButton";
import  islam  from "../../public/imgs/islam.png"
import Image from "next/image";
import walaa from "../../public/imgs/walaaremoved.png"
import { ChatIcon, CheckIcon, PlusIcon, PulseIcon } from "@/components/icons";
import { clinic } from "@/lib/clinic";
import { Reveal, Stagger, StaggerItem, CountUp, HeroFloat, HeroGlow } from "@/components/motion";
import { GiArchiveResearch } from "react-icons/gi";
import { FaHandHoldingMedical, FaHouseMedicalCircleCheck, FaUser } from "react-icons/fa6";

export default function Home() {
  const mainDoctor = clinic.doctor[0];
  return (
    <>
      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-white text-slate-900 dark:bg-gray-950 dark:text-white">
              <HeroGlow />
              <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-20">
                <div className="flex flex-col items-start gap-6">
                  <Reveal delay={0.1} y={16}><span className="inline-flex min-h-9 items-center rounded-full bg-teal-50 px-4 text-sm  font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-200">
                    {clinic.specialty} - {clinic.area}
                  </span></Reveal>
        
                  <Reveal delay={0.2}><h1 className="text-4xl font-extrabold leading-tight md:text-5xl dark:text-white">
                    رعاية طبية تثق فيها، وحجز في دقيقة واحدة
                  </h1></Reveal>
        
                  <Reveal delay={0.35}><p className="max-w-lg text-lg text-slate-600 md:text-xl dark:text-slate-300">
                    عيادة {clinic.name} بإشراف {mainDoctor.name}. كشف دقيق، ووقت كافي
                    لكل مريض، ومتابعة بعد الزيارة.
                  </p></Reveal>
        
                  <Reveal delay={0.5} y={20}><div className="flex flex-wrap gap-3">
                    <a
                      href="#booking"
                      className="inline-flex min-h-13 items-center rounded-xl bg-teal-700 px-8 text-lg font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-teal-800 hover:shadow-lg hover:shadow-teal-700/30 active:scale-95"
                    >
                      احجز موعد الآن
                    </a>
                    <a
                      href={`https://wa.me/${clinic.whatsapp}`}
                      className="inline-flex min-h-13 items-center gap-2 rounded-xl border-2 border-teal-700 bg-white px-7 text-lg font-bold text-teal-800 transition duration-300 hover:-translate-y-1 hover:bg-teal-50 active:scale-95 dark:border-teal-400 dark:bg-slate-800 dark:text-teal-300 dark:hover:bg-slate-700"
                    >
                      <ChatIcon className="h-5 w-5" />
                      كلمنا على واتساب
                    </a>
                  </div></Reveal>
                </div>
        
                {/* استبدليه بصورة حقيقية: */}
                <Reveal delay={0.2} y={16}>
                <Image src={islam} alt={mainDoctor.name} width={700} height={540} className="mx-auto -mt-10 h-[550px] w-auto rounded-3xl object-contain lg:ml-10 lg:mr-auto" />
                </Reveal>
                
              </div>
        </section>
        <InfoBar/>
        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl px-6 pt-20 text-slate-900 dark:text-white">
              <Reveal><h2 className="mb-10 text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">خدماتنا</h2></Reveal>
        
              <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {clinic.services.map((s, i) => (
                  <StaggerItem
                    key={i} lift
                    className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-550 dark:text-teal-950">
                      <PlusIcon className="h-6 w-6" />
                    </span>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{s.description}</p>
                    <span className="font-bold text-teal-800 dark:text-teal-300">{s.price} جنيه</span>
                  </StaggerItem>
                ))}
              </Stagger>
         </section>
      {/* Doctor */}
        <section id="doctor" className="mx-auto max-w-6xl px-6 pt-20 text-slate-900 dark:text-white">

                {clinic.doctor.map((doctor)=> (
                  <>
                  <Reveal key={doctor.name}><div className="grid items-center gap-10 mb-10 rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-[1fr_1.6fr] md:p-10 dark:border-slate-700 dark:bg-slate-800">
                    <Image src={doctor.img} alt={doctor.name} width={700} height={850} className="mx-auto h-100 w-auto rounded-2xl lg:mx-0" />
                {/* <div className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 p-4 text-center font-semibold text-teal-800">
                  
                </div> */}
        
                <div className="flex flex-col gap-4">
                  <span className="font-bold text-teal-700 dark:text-teal-300">عن الدكتور</span>
                  <h2 className="text-3xl font-extrabold md:text-4xl">{doctor.name}</h2>
                  <p className="text-lg text-slate-600 dark:text-slate-300">{doctor.bio}</p>
                  <ul className="flex flex-col gap-3 text-lg">
                    {doctor.credentials.map((c) => (
                      <li key={c} className="flex items-center gap-3">
                        <CheckIcon className="h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300" />
                        {c}
                      </li>
                    ))}
                  </ul>
                  <button className="primary py-3 px-5 mt-3 w-fit cursor-pointer rounded-xl bg-gray-900 text-start text-2xl font-bold text-teal-700 dark:bg-slate-700 dark:text-teal-300">اعرف أكتر</button>
                </div>
              </div></Reveal>
                  </>
                ))}
              
        </section>
        {/* Stats */}
        <div id="stats" className=" m-15 max-w-6xl flex items-center justify-center text-center ">
                    <Stagger className="container grid gap-5 sm:grid-cols-2 lg:grid-cols-3 text-slate-900 dark:text-white">
                        <StaggerItem lift className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800">
                            <FaUser className="text-5xl"/>
                            <h1 className="font-bold text-3xl"><CountUp to={727} /></h1>
                            <p className="text-xl">Patients</p>
                        </StaggerItem>
                        <StaggerItem lift className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800">
                            <FaHandHoldingMedical className="text-5xl" />
        
                            <h4 className="font-bold text-3xl"><CountUp to={60} /></h4>
                            <p className="text-xl">Surgeries</p>
                        </StaggerItem>
                        <StaggerItem lift className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800">
                            <FaHouseMedicalCircleCheck className="text-5xl"/>
                            <h4 className="font-bold text-3xl"><CountUp to={2} /></h4>
                            <p className="text-xl">Clinics</p>
                        </StaggerItem>
                        <StaggerItem lift className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-700 dark:bg-slate-800">
                            <GiArchiveResearch className="text-5xl"/>
                            <h4 className="font-bold text-3xl"><CountUp to={3} /></h4>
                            <p className="text-xl">Research Papers</p>
                        </StaggerItem>
                    </Stagger>
        </div>
        <Booking/>
        <Reviews/>
        {/* Faq */}
        <section id="faq" className="mx-auto max-w-6xl px-6 pt-20 text-slate-900 dark:text-white">
          <Reveal><h2 className="mb-8 text-3xl font-extrabold text-gray-900 md:text-4xl dark:text-white">أسئلة شائعة</h2></Reveal>

          <Stagger gap={0.12} className="flex flex-col gap-4">
            {clinic.faq.map((f) => (
              <StaggerItem key={f.q}><details
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-colors duration-300 hover:border-teal-400 open:border-teal-700 dark:border-slate-700 dark:bg-slate-800"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                  {f.q}
                  <span className="text-2xl text-teal-700 transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{f.a}</p>
              </details></StaggerItem>
            ))}
          </Stagger>
        </section>
        <Contact/>
      </main>
      <Footer/>
      <WhatsAppButton/>
    </>
  );
}
