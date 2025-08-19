import { useGetDoctorsQuery } from '@/api'
import DoctorItem from './DoctorItem'
import { frontRoutes } from '@/router/frontRoutes'
import { Link } from 'react-router'

function DoctorsList() {
  const { data: doctorsList, isLoading } = useGetDoctorsQuery()

  return (
    <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg mt-10 mx-16 mb-6">
      <h1 className="text-2xl font-bold mb-4 border-b border-gray-700 pb-2 text-center">
        Список лікарів
      </h1>

      {isLoading && (
        <div className="text-indigo-400 animate-pulse py-4">
          Завантаження...
        </div>
      )}

      <div>
        <Link className="text-sky-400 border border-sky-400 px-33 py-2 rounded hover:bg-sky-500 hover:text-white text-lg mb-4 inline-block" to={frontRoutes.navigate.doctors.create}>
          Додати нового лікаря
        </Link>
        <hr />
        {doctorsList?.map((doctorData) => (
          <DoctorItem key={doctorData.id} doctorData={doctorData} />
        ))}
      </div>
    </div>
  )
}

export default DoctorsList
