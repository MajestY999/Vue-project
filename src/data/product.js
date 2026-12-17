import coworkingRoom from "../assets/reference/coworking-photo.png";
import meetingRoom from "../assets/reference/meeting-room-photo.png";
import anastasiaPhoto from "../assets/reference/anastasia.png";
import ivanPhoto from "../assets/reference/ivan.png";
import profileAvatar from "../assets/reference/profile-avatar.png";

export const navigationTabs = ["Аппаратура", "Люди", "Пространство", "Профиль"];

export const monthNames = [
  "Январь",
  "Февраль",
  "Март",
  "Апрель",
  "Май",
  "Июнь",
  "Июль",
  "Август",
  "Сентябрь",
  "Октябрь",
  "Ноябрь",
  "Декабрь",
];

export const monthNamesGenitive = [
  "января",
  "февраля",
  "марта",
  "апреля",
  "мая",
  "июня",
  "июля",
  "августа",
  "сентября",
  "октября",
  "ноября",
  "декабря",
];

export const timeSlots = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

export const people = [
  {
    id: 1,
    name: "Иван Иванов",
    role: "Руководитель проектной группы",
    interests: "Дизайн · Презентации · Исследования",
    image: ivanPhoto,
    badge: "Сотрудник",
    activity: 8,
  },
  {
    id: 2,
    name: "Анастасия Ремизова",
    role: "Ведущий специалист",
    interests: "Коммуникации · Образование · Арт",
    image: anastasiaPhoto,
    badge: "Фотограф",
    activity: 6,
  },
  {
    id: 3,
    name: "Иван Иванов",
    role: "Руководитель проектной группы",
    interests: "Дизайн · Презентации · Исследования",
    image: ivanPhoto,
    badge: "Сотрудник",
    activity: 4,
  },
  {
    id: 4,
    name: "Анастасия Ремизова",
    role: "Ведущий специалист",
    interests: "Коммуникации · Образование · Арт",
    image: anastasiaPhoto,
    badge: "Фотограф",
    activity: 7,
  },
  {
    id: 5,
    name: "Иван Иванов",
    role: "Руководитель проектной группы",
    interests: "Дизайн · Презентации · Исследования",
    image: ivanPhoto,
    badge: "Сотрудник",
    activity: 5,
  },
  {
    id: 6,
    name: "Анастасия Ремизова",
    role: "Ведущий специалист",
    interests: "Коммуникации · Образование · Арт",
    image: anastasiaPhoto,
    badge: "Фотограф",
    activity: 3,
  },
  {
    id: 7,
    name: "Иван Иванов",
    role: "Руководитель проектной группы",
    interests: "Дизайн · Презентации · Исследования",
    image: ivanPhoto,
    badge: "Сотрудник",
    activity: 2,
  },
  {
    id: 8,
    name: "Анастасия Ремизова",
    role: "Ведущий специалист",
    interests: "Коммуникации · Образование · Арт",
    image: anastasiaPhoto,
    badge: "Фотограф",
    activity: 1,
  },
];

export const products = [
  {
    id: "coworking",
    name: "Коворкинг ИРНИТУ",
    type: "Пространство",
    image: coworkingRoom,
  },
  {
    id: "meeting-room",
    name: "Переговорная ИРНИТУ",
    type: "Пространство",
    image: meetingRoom,
  },
  {
    id: "presentation-kit",
    name: "Комплект для презентаций",
    type: "Аппаратура",
    capacity: "Проектор · экран · звук",
    image: coworkingRoom,
  },
  {
    id: "media-kit",
    name: "Медиаоборудование",
    type: "Аппаратура",
    capacity: "Камера · микрофон · свет",
    image: meetingRoom,
  },
];

export const invitations = [
  {
    id: "photo-session",
    title: "Съёмки с презентацией",
    time: "10:00–12:00",
    people: "Иван И. · В. Волков",
    place: "Переговорная",
  },
  {
    id: "team-meeting",
    title: "Встреча команды",
    time: "10:00–12:00",
    people: "Иван И. · В. Волков",
    place: "Переговорная",
  },
];

export const currentProfile = {
  name: "Новый пользователь",
  role: "Сотрудник",
  avatar: profileAvatar,
};
