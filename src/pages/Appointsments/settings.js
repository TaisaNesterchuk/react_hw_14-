export const appointmentInputFields = [
  {
    name: 'patientId',
    type: 'text',
    fieldType: 'select',
    placeholder: 'Повне ім’я пацієнта',
  },
  {
    name: 'doctorId',
    type: 'text',
    fieldType: 'select',
    placeholder: 'Повне ім’я лікаря',
  },
    {
    name: 'date',
    type: 'date',
    fieldType: 'input',
    placeholder: 'Дата прийому',
  },
  {
    name: 'reason',
    type: 'text',
    fieldType: 'input',
    placeholder: 'Причина прийому',
  },

  {
    name: 'status',
    type: 'text',
    fieldType: 'select',
    placeholder: 'Статус прийому (наприклад, заплановано/завершено)',
  },
]

export const emptyAppointmentData = {
  patientId: '',
  doctorId: '',
  date: '',
  reason: '',
  status: '',
}
//   {
//     "id": "a003",
//     "patientId": "p003",
//     "doctorId": "d002",
//     "date": "2025-08-02T10:30:00Z",
//     "reason": "Біль у серці",
//     "status": "completed"
//   }