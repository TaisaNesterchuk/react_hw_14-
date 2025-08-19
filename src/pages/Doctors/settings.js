export const doctorInputFields = [
  {
    name: 'fullName',
    type: 'text',
    placeholder: 'Повне ім’я лікаря',
  },
  {
    name: 'specialty',
    type: 'text',
    placeholder: 'Спеціалізація лікаря',
  },
    {
    name: 'email',
    type: 'email',
    placeholder: 'Електронна адреса лікаря',
  },
  {
    name: 'phone',
    type: 'tel',
    placeholder: 'Контактний номер телефону',
  },

  {
    name: 'room',
    type: 'text',
    placeholder: 'Номер кабінету лікаря',
  },
  {
    name: 'notes',
    type: 'textarea',
    placeholder: 'Додаткові примітки (наприклад, графік роботи)',
  },
]

export const emptyDoctorData = {
  fullName: '',
  specialty: '',
  email: '',
  phone: '',
  room: '',
  notes: '',
}
//   {
//     "id": "d001",
//     "fullName": "Олена Ковальчук",
//     "specialty": "Терапевт",
//     "email": "olena.kov@example.com",
//     "phone": "+380501112233",
//     "room": "101",
//     "notes": "Працює з 09:00 до 15:00"
//   },