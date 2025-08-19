import { useNavigate, useParams } from 'react-router'
import {
  useGetDoctorByIdQuery,
  useUpdateDoctorMutation,
  useCreateDoctorMutation,
} from '@/api'
import { doctorInputFields, emptyDoctorData } from './settings'
import { useEffect, useState } from 'react'
import { frontRoutes } from '@/router/frontRoutes'

function DoctorForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: doctorData, isLoading } = useGetDoctorByIdQuery(id, {
    skip: !id,
  })
  const [updateDoctor, { isLoading: saving }] = useUpdateDoctorMutation()
  const [createDoctor, { isLoading: creating }] = useCreateDoctorMutation()

  const [formData, setFormData] = useState(() => emptyDoctorData)

  useEffect(() => {
    if (doctorData) setFormData(doctorData)
  }, [doctorData])

  const saveButtonTitle = id ? 'Зберегти' : 'Додати'

  const handleInput = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }))
  }
  const onSave = async (e) => {
    e.preventDefault()
    if (id) await updateDoctor(formData)
    else await createDoctor(formData)
    navigate(frontRoutes.navigate.doctors.list)
  }

  return (
    <div className="bg-gray-900 text-white p-8 rounded-lg shadow-lg max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">{id ? 'Редагування лікаря' : 'Додавання нового лікаря'}</h2>
      {isLoading && <div className="text-indigo-400 animate-pulse py-4 text-center">Loading ...</div>}
      {!isLoading && (
        <form onSubmit={onSave} className="space-y-4">
          {doctorInputFields.map((field, index) => (
            <div key={index} className="flex flex-col gap-1">
               <label className="text-gray-300 font-semibold">
               {field.label || field.placeholder || field.name}
               </label>
              <input
                {...field}
                id={field.name}
                className="px-3 py-2 rounded border border-gray-700 bg-gray-800 text-white focus:outline-none focus:border-blue-500 transition"
                value={formData[field.name]}
                onChange={handleInput}
              />
            </div>
          ))}
          <button type="submit"
          className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded transition"
            disabled={saving || creating}
            >
            {saving || creating ? 'Saving...' : saveButtonTitle}
          </button>
        </form>
      )}
    </div>
  )
}

export default DoctorForm


