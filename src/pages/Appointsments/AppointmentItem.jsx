import { useDeleteAppointmentMutation, useGetPatientsQuery, useGetDoctorsQuery } from '@/api'
import { frontRoutes } from '@/router/frontRoutes'
import { Link } from 'react-router'

function AppointmentItem({ appointmentData }) {
  const [deleteAppointment, { isLoading }] = useDeleteAppointmentMutation()
  const onDelete = () => {
    deleteAppointment(appointmentData.id)
  }
   const { data: patientsList } = useGetPatientsQuery()
   const { data: doctorsList } = useGetDoctorsQuery()

   const patient = patientsList?.find(p => p.id === appointmentData.patientId)
   const doctor = doctorsList?.find(d => d.id === appointmentData.doctorId)

   const dt = new Date(appointmentData.date)
   const datePart = dt.toLocaleDateString("uk-UA")  
   const timePart = dt.toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" })

   const statusTranslations = {
      active: 'Активний',
      completed: 'Завершений',
      scheduled: 'Запланований',
      cancelled: 'Скасований',
      }

  return (
   <div
      className="grid grid-cols-[1fr_1fr_1.1fr_1fr_1fr_0.5fr_0.5fr] gap-1 items-center border-b py-2"
      style={{ alignItems: 'center' }}
   >
      <div className="px-2 py-1 border-r border-gray-700 truncate">{patient ? patient.fullName : appointmentData.patientId}</div>
      <div className="px-2 py-1 border-r border-gray-700 truncate">{doctor ? doctor.fullName : appointmentData.doctorId}</div>
      <div className="px-2 py-1 border-r border-gray-700">{datePart}; {timePart}</div>
      <div className="px-2 py-1 border-r border-gray-700 truncate">{appointmentData.reason}</div>
      <div className="px-2 py-1 border-r border-gray-700">{statusTranslations[appointmentData.status] || appointmentData.status}</div>
      <Link
         className="flex items-center justify-center text-emerald-600 border border-emerald-600 px-2 py-1 rounded hover:bg-emerald-600 hover:text-white transition text-sm w-24"
         to={frontRoutes.navigate.appointments.edit(appointmentData.id)}
      >
         Змінити
      </Link>
      <button
         onClick={onDelete}
         className="text-amber-600 border border-amber-600 px-2 py-1 rounded hover:bg-amber-600 hover:text-white transition text-sm w-24"
      >
         {isLoading ? '...' : 'Видалити'}
      </button>
   </div>
  )
}

export default AppointmentItem

