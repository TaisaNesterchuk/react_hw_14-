import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { apiRoutes } from './apiRoutes'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://react-back-hw14.onrender.com/' }),
  tagTypes: ['Patients', 'Doctors', 'Appointments'],

  endpoints: (builder) => ({

   // Patients endpoints
    getPatients: builder.query({
      query: () => apiRoutes.patients.getAll,
      providesTags: ['Patients'],
    }),
    getPatientById: builder.query({
      query: (id) => apiRoutes.patients.getById(id),
      providesTags: (result, error, id) => [{ type: 'Patients', id }],
    }),
    getPatientsFilterByName: builder.query({
      query: (name) => apiRoutes.patients.filterByName(name),
      providesTags: (result, error, name) => [{ type: 'Patients', name }],
    }),
    createPatient: builder.mutation({
      query: (data) => ({
        url: apiRoutes.patients.create,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Patients'],
    }),
    updatePatient: builder.mutation({
      query: ({ id, ...data }) => ({
        url: apiRoutes.patients.update(id),
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, id) => [
        'Patients',
        { type: 'Patients', id },
      ],
    }),
    deletePatient: builder.mutation({
      query: (id) => ({
        url: apiRoutes.patients.delete(id),
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        'Patients',
        { type: 'Patients', id },
      ],
    }),

   // Doctors endpoints
      getDoctors: builder.query({
         query: () => apiRoutes.doctors.getAll,
         providesTags: ['Doctors'],
      }),
      getDoctorById: builder.query({
         query: (id) => apiRoutes.doctors.getById(id),
         providesTags: (result, error, id) => [{ type: 'Doctors', id }],
      }),
      createDoctor: builder.mutation({
         query: (data) => ({
         url: apiRoutes.doctors.create,
         method: 'POST',
         body: data,
         }),
         invalidatesTags: ['Doctors'],
      }),
      updateDoctor: builder.mutation({
         query: ({ id, ...data }) => ({
         url: apiRoutes.doctors.update(id),
         method: 'PUT',
         body: data,
         }),
         invalidatesTags: (result, error, id) => [
         'Doctors',
         { type: 'Doctors', id },
         ],
      }),
      deleteDoctor: builder.mutation({
         query: (id) => ({
         url: apiRoutes.doctors.delete(id),
         method: 'DELETE',
         }),
         invalidatesTags: (result, error, id) => [
         'Doctors',
         { type: 'Doctors', id },
         ],
      }),
   // Appointments endpoints
      getAppointments: builder.query({
         query: () => apiRoutes.appointments.getAll,
         providesTags: ['Appointments'],
      }),
      getAppointmentById: builder.query({
         query: (id) => apiRoutes.appointments.getById(id),
         providesTags: (result, error, id) => [{ type: 'Appointments', id }],
      }),
      getAppointmentsFilterByPatientName: builder.query({
         query: (name) => apiRoutes.appointments.filterByPatientName(name),
         providesTags: (result, error, name) => [{ type: 'Appointments', name }],
      }),
      createAppointment: builder.mutation({
         query: (data) => ({
         url: apiRoutes.appointments.create,
         method: 'POST',
         body: data,
         }),
         invalidatesTags: ['Appointments'],
      }),
      updateAppointment: builder.mutation({
         query: ({ id, ...data }) => ({
         url: apiRoutes.appointments.update(id),
         method: 'PUT',
         body: data,
         }),
         invalidatesTags: (result, error, id) => [
         'Appointments',
         { type: 'Appointments', id },
         ],
      }),
      deleteAppointment: builder.mutation({
         query: (id) => ({
         url: apiRoutes.appointments.delete(id),
         method: 'DELETE',
         }),
         invalidatesTags: (result, error, id) => [
         'Appointments',
         { type: 'Appointments', id },
         ],
      }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const {
  useGetPatientsQuery,
  useGetPatientByIdQuery,
  useGetPatientsFilterByNameQuery,
  useDeletePatientMutation,
  useUpdatePatientMutation,
  useCreatePatientMutation,

  useGetDoctorsQuery,    
  useGetDoctorByIdQuery,
  useDeleteDoctorMutation,
  useUpdateDoctorMutation,
  useCreateDoctorMutation,

  useGetAppointmentsQuery,
  useGetAppointmentByIdQuery,
  useGetAppointmentsFilterByPatientNameQuery,
  useDeleteAppointmentMutation,
  useUpdateAppointmentMutation,
  useCreateAppointmentMutation,
} = api
