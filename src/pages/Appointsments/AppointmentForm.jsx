import { useNavigate, useParams } from 'react-router'
import {
  useGetAppointmentByIdQuery,
  useUpdateAppointmentMutation,
  useCreateAppointmentMutation,
  useGetDoctorsQuery,
  useGetPatientsQuery,
  useGetAppointmentsQuery,
} from '@/api'
import { useEffect, useState } from 'react'
import { frontRoutes } from '@/router/frontRoutes'

function AppointmentForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: appointmentData, isLoading } = useGetAppointmentByIdQuery(id, {
    skip: !id,
  })
  const [updateAppointment, { isLoading: saving }] = useUpdateAppointmentMutation()
  const [createAppointment, { isLoading: creating }] = useCreateAppointmentMutation()

  const { data: doctors = [], isLoading: doctorsLoading } = useGetDoctorsQuery()
  const { data: patients = [], isLoading: patientsLoading } = useGetPatientsQuery()
  const { data: appointments = [], isLoading: appointmentsLoading } = useGetAppointmentsQuery()

  const uniqueStatuses = [...new Set(appointments.map(a => a.status))]

  const statusTranslations = {
  active: 'Активний',
  completed: 'Завершений',
  scheduled: 'Запланований',
  cancelled: 'Скасований',
}

  const [formData, setFormData] = useState({
    doctorId: '',
    patientId: '',
    date: '',
    reason: '',
    status: '',
  })

   useEffect(() => {
   if (appointmentData) {
      setFormData({
         ...appointmentData,
         date: appointmentData.date 
         ? new Date(appointmentData.date).toISOString().slice(0,16) 
         : ""
      })
   }
   }, [appointmentData])

  const saveButtonTitle = id ? 'Зберегти' : 'Додати'

  const handleInput = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const onSave = async (e) => {
    e.preventDefault()
    if (id) await updateAppointment(formData)
    else await createAppointment(formData)
    navigate(frontRoutes.navigate.appointments.list)
  }

  return (
    <div className="bg-gray-900 text-white p-8 rounded-lg shadow-lg max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">{id ? 'Редагування візиту' : 'Додавання нового візиту'}</h2>
      {isLoading && <div className="text-indigo-400 animate-pulse py-4 text-center">Loading ...</div>}
      {!isLoading && (
        <form onSubmit={onSave} className="space-y-4">

          <div className="flex flex-col gap-1">
            <label className="text-gray-300 font-semibold">Пацієнт</label>
            <select
              name="patientId"
              value={formData.patientId}
              onChange={handleInput}
              disabled={patientsLoading}
              className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white"
            >
              <option value="">-- Оберіть пацієнта --</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.fullName}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 font-semibold">Лікар</label>
            <select
              name="doctorId"
              value={formData.doctorId}
              onChange={handleInput}
              disabled={doctorsLoading}
              className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white"
            >
              <option value="">-- Оберіть лікаря --</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.fullName}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 font-semibold">Дата</label>
            <input
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleInput}
              className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white"
            />
          </div>
            <div className="flex flex-col gap-1">
            <label className="text-gray-300 font-semibold">Причина</label>
            <input
              type="text"
              name="reason"
              value={formData.reason}
              onChange={handleInput}
              className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-gray-300 font-semibold">Статус</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInput}
              disabled={appointmentsLoading}
              className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white"
            >
               <option value="">-- Оберіть статус --</option>
               {uniqueStatuses.map((status) => (
                  <option key={status} value={status}>
               {statusTranslations[status] || status}
                  </option>
              ))}
            </select>
          </div>
          <button type="submit"
            className="w-full bg-sky-600 hover:bg-sky-700  text-white font-bold py-2 px-4 rounded transition"
            disabled={saving || creating}>
            {saving || creating ? 'Saving...' : saveButtonTitle}
          </button>
        </form>
      )}
    </div>
  )
}

export default AppointmentForm
