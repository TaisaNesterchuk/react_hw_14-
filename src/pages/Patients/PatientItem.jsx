import { useDeletePatientMutation } from '@/api'
import { frontRoutes } from '@/router/frontRoutes'
import { Link } from 'react-router'
function PatientItem({ patientData }) {
  const [deletePatient, { isLoading }] = useDeletePatientMutation()
  const onDelete = () => {
    deletePatient(patientData.id)
  }
  return (
    <div  className="grid grid-cols-6 gap-2 items-center border-b py-2"
      style={{ alignItems: 'center' }}>
      <div className="px-3 py-2 border-r border-gray-700">{patientData.fullName}</div>
      <div className="px-3 py-2 border-r border-gray-700">{patientData.phone}</div>
      <div className="px-3 py-2 border-r border-gray-700">{patientData.email}</div>
      <div className="px-3 py-2 border-r border-gray-700">{patientData.notes}</div>
      <Link className="flex items-center justify-center text-emerald-600 border border-emerald-600 px-2 py-1 rounded hover:bg-emerald-600 hover:text-white transition" to={frontRoutes.navigate.patients.edit(patientData.id)}>Змінити</Link>
      <button onClick={onDelete}
      className="text-amber-600 border border-amber-600 px-2 py-1 rounded hover:bg-amber-600 hover:text-white transition">
         {isLoading ? 'Is deleting' : 'Видалити'}</button>
    </div>
  )
}

export default PatientItem
