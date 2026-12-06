'use strict';
/* ===== CONFIG — edit here ===== */
const CONFIG = {
  brand: 'PASSIONE',
  telegram: 'https://t.me/Passionecrm',   // group / community link
  owner: 'https://t.me/doppiocrimson',     // site owner's profile
  founded: { ru: '12 марта 2024 г.', en: 'March 12, 2024' }, // demo value
  id: 'PSN-0001-A',                                // demo value
  description: {
    ru: 'Закрытое сообщество для тех, кто ценит',
    en: 'A closed community for those who value'
  },
  year: 2026
};

/* ===== TRANSLATIONS — add keys to both dictionaries ===== */
const I18N = {
ru: {
  ld1:'Инициализация защищённого канала…', ld2:'Проверка посетителя…', ld3:'Уровень доступа: ограничен', ld4:'Доступ разрешён', ld5:'Нажмите, чтобы пропустить',
  tag:'Secret Community', n1:'Главная', n2:'О нас', n3:'Досье', n4:'Правила', n5:'Доступ',
  h_eye:'Файл 001 / Точка входа', h_title:'Ты нашёл нас не случайно', h_sub:'Некоторые двери открыты для всех. Другие существуют только для тех, кто знает, куда смотреть.',
  h_b1:'Получить доступ', h_b2:'Узнать о нас', h_b3:'Написать владельцу ↗', scroll:'Листайте вниз', access:'Access: Restricted',
  a_title:'Не для каждого', a_text:'PASSIONE — закрытое сообщество людей, объединённых общими интересами, атмосферой и собственными правилами. Здесь важны не слова, а отношение, уважение и репутация.',
  c1t:'Closed Community', c1d:'Закрытое сообщество. Пространство, в которое не попадают случайно.',
  c2t:'Private Access', c2d:'Доступ по приглашению. Двери открываются только для тех, кто готов уважать всё, что внутри.',
  c3t:'Our Rules', c3d:'Собственные правила. У каждого круга свой кодекс, и мы его чтим.',
  c4t:'One Community', c4d:'Единая команда. Поддержка и репутация важнее громких слов.',
  d_eye:'Засекречено', d_copy:'Не копировать / Документ на учёте', d_stamp:'Секретно', d_name:'Название', d_status:'Статус сообщества', d_statusv:'Закрытое сообщество',
  d_founded:'Дата основания', d_id:'Уникальный ID', d_desc:'Краткое описание', d_red:'атмосферу и репутацию', d_desc2:'Вход — только по приглашению.', d_access:'Статус доступа', d_accessv:'Ограничен — только по приглашению',
  r_title:'У каждого круга есть свои правила', r1:'Уважай участников сообщества.', r2:'Соблюдай установленные правила.', r3:'Не нарушай доверие.', r4:'Цени своё окружение.', r5:'Сохраняй атмосферу сообщества.',
  i_title:'Твой доступ начинается здесь', i_text:'Ты можешь просто закрыть эту страницу. А можешь стать частью нашего сообщества PASSIONE.', i_btn:'Присоединиться к нам →', i_only:'Invitation only / PASSIONE Telegram Community',
  f_quote:'Some things are better kept private.', toast_lang:'Язык: русский', toast_dark:'Тёмная тема включена', toast_light:'Светлая тема включена', rights:'Все права защищены.'
},
en: {
  ld1:'Initializing secure channel…', ld2:'Verifying visitor…', ld3:'Access level: restricted', ld4:'Access granted', ld5:'Click to skip',
  tag:'Secret Community', n1:'Home', n2:'About', n3:'Dossier', n4:'Rules', n5:'Access',
  h_eye:'File 001 / Entry point', h_title:"You didn't find us by accident", h_sub:'Some doors are open to everyone. Others exist only for those who know where to look.',
  h_b1:'Get access', h_b2:'About us', h_b3:'Message the owner ↗', scroll:'Scroll down', access:'Access: Restricted',
  a_title:'Not for everyone', a_text:'PASSIONE is a closed community of people united by shared interests, atmosphere and rules of their own. Words matter less here than attitude, respect and reputation.',
  c1t:'Closed Community', c1d:'A closed community. A space you do not stumble into by chance.',
  c2t:'Private Access', c2d:'Entry by invitation. Doors open only to those ready to respect everything inside.',
  c3t:'Our Rules', c3d:'Rules of our own. Every circle has its code, and we honor it.',
  c4t:'One Community', c4d:'One team. Support and reputation outweigh loud words.',
  d_eye:'Classified', d_copy:'Do not copy / Document on record', d_stamp:'Secret', d_name:'Name', d_status:'Community status', d_statusv:'Closed community',
  d_founded:'Founded', d_id:'Unique ID', d_desc:'Brief description', d_red:'atmosphere and reputation', d_desc2:'Entry by invitation only.', d_access:'Access status', d_accessv:'Restricted — invitation only',
  r_title:'Every circle has its rules', r1:'Respect the members of the community.', r2:'Follow the established rules.', r3:'Do not break trust.', r4:'Value your circle.', r5:'Preserve the atmosphere of the community.',
  i_title:'Your access starts here', i_text:'You can simply close this page. Or you can become part of PASSIONE.', i_btn:'Join us →', i_only:'Invitation only / PASSIONE Telegram Community',
  f_quote:'Some things are better kept private.', toast_lang:'Language: English', toast_dark:'Dark theme on', toast_light:'Light theme on', rights:'All rights reserved.'
}};
