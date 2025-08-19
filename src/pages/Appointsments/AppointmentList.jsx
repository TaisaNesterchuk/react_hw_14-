import { useGetAppointmentsQuery, useGetAppointmentsFilterByPatientNameQuery } from '@/api'
import AppointmentItem from './AppointmentItem'
import { useState } from 'react'
import { frontRoutes } from '@/router/frontRoutes'
import { Link } from 'react-router'

function AppointmentList() {
   const [searchName, setSearchName] = useState('')

   const {data: appointmentsList, isLoading: isLoadingAll,} = useGetAppointmentsQuery(undefined, {
   skip: searchName !== '',
   })
   const {data: appointmentsFilterList, isLoading: isLoadingSearch,} = useGetAppointmentsFilterByPatientNameQuery(searchName, {
   skip: searchName === '',
   })
   
   const finalAppointmentsList = searchName ? appointmentsFilterList : appointmentsList
   const isLoading = searchName ? isLoadingSearch : isLoadingAll

  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg mt-10 mx-16 mb-6">
      <h1 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2 text-center">
        Список прийомів
      </h1>

      {isLoading && (
        <div className="text-indigo-400 animate-pulse py-4">
          Завантаження...
        </div>
      )}

      <div>
         <div className="flex items-center justify-between mb-6">
            <input
               type="text"
               placeholder="Введіть ім'я пацієнта для пошуку"
               value={searchName}
               onChange={(e) => setSearchName(e.target.value)}
               className="px-4 py-2 rounded border border-gray-700 bg-gray-800 text-white focus:outline-none focus:border-blue-500 transition w-72"
            />
            <Link
               className="text-sky-400 border border-sky-400 px-28 py-2 rounded hover:bg-sky-500 hover:text-white text-lg ml-4 transition"
               to={frontRoutes.navigate.appointments.create}
            >
               Додати новий прийом
            </Link>
         </div>

        <hr />
        {finalAppointmentsList?.map((appointmentData) => (
          <AppointmentItem key={appointmentData.id} appointmentData={appointmentData} />
        ))}
      </div>
    </div>
  )
}

export default AppointmentList

