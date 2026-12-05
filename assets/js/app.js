/* ==========================================================================
   RAG Holdings · Client Portal — Alpine.js application
   Hash router + demo data. Every array below is a stand-in for an API call;
   the shape of each object is what the backend should return.
   ========================================================================== */

/* ---------- Icons (Heroicons outline, MIT) ---------- */
const ICONS = {
  home: 'm2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
  building: 'M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21',
  users: 'M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z',
  ticket: 'M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 0 1 0 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 0 1 0-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375Z',
  globe: 'M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418',
  briefcase: 'M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z',
  calendar: 'M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5',
  invoice: 'M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z',
  user: 'M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  chat: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
  phone: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z',
  mail: 'M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75',
  bell: 'M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0',
  bagplus: 'M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM12 12v5.25M9.375 14.625h5.25',
  bag: 'M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z',
  pin: 'M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z',
  search: 'm21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z',
  menu: 'M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5',
  x: 'M6 18 18 6M6 6l12 12',
  check: 'm4.5 12.75 6 6 9-13.5',
  arrow: 'M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3',
  back: 'M15.75 19.5 8.25 12l7.5-7.5',
  next: 'm8.25 4.5 7.5 7.5-7.5 7.5',
  down: 'm19.5 8.25-7.5 7.5-7.5-7.5',
  download: 'M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3',
  upload: 'M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z',
  wifi: 'M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z',
  coffee: 'M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm12 1.5h1.25a2.25 2.25 0 0 1 0 4.5H16M8 3.5v2.5m4-2.5v2.5M3 21h14',
  printer: 'M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229 2.523a1.125 1.125 0 0 1-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0 0 21 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 0 0-1.913-.247M6.34 18H5.25A2.25 2.25 0 0 1 3 15.75V9.456c0-1.081.768-2.015 1.837-2.175a48.041 48.041 0 0 1 1.913-.247m10.5 0a48.536 48.536 0 0 0-10.5 0m10.5 0V3.375c0-.621-.504-1.125-1.125-1.125h-8.25c-.621 0-1.125.504-1.125 1.125v3.659M18 10.5h.008v.008H18V10.5Zm-3 0h.008v.008H15V10.5Z',
  clock: 'M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  wallet: 'M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3',
  card: 'M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z',
  bank: 'M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z',
  logout: 'M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9',
  shield: 'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
  plus: 'M12 4.5v15m7.5-7.5h-15',
  minus: 'M5 12h14',
  idcard: 'M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z',
  doccheck: 'M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125v-9M10.125 2.25h.375a9 9 0 0 1 9 9v.375M10.125 2.25A3.375 3.375 0 0 1 13.5 5.625v1.5c0 .621.504 1.125 1.125 1.125h1.5a3.375 3.375 0 0 1 3.375 3.375M9 15l2.25 2.25L15 12',
  sparkles: 'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z',
  monitor: 'M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25',
  lock: 'M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z',
  chair: 'M6 10V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5M4 14h16M5 10h14a1 1 0 0 1 1 1v3H4v-3a1 1 0 0 1 1-1Zm2 4-1 7m12-7 1 7',
  key: 'M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z',
  trash: 'm14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0',
  edit: 'm16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10',
  star: 'M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z',
  info: 'm11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z',
  tour: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12c0 1.66 4.03 3 9 3s9-1.34 9-3M12 3c-1.66 0-3 4.03-3 9s1.34 9 3 9',
  expand: 'M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15',
  chevup: 'm4.5 15.75 7.5-7.5 7.5 7.5',
  share: 'M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z',
  pause: 'M15.75 5.25v13.5m-7.5-13.5v13.5',
  play: 'M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z',
  grid: 'M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z',
};

function icon(name, cls = 'w-5 h-5', sw = 1.6) {
  const d = ICONS[name] || ICONS.info;
  return `<svg class="${cls}" fill="none" viewBox="0 0 24 24" stroke-width="${sw}" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="${d}"/></svg>`;
}
window.icon = icon;

/* ---------- Imagery (Unsplash, free licence — https://unsplash.com/license) ---------- */
const unsplash = (id, w = 1200, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=75`;
const IMG = {
  heroDashboard: unsplash('1634007626524-f47fa37810a7', 1800),
  heroWorkspace: unsplash('1765729003706-355ca161736d', 1800),
  heroCorporate: unsplash('1651467606797-e1c660cf3fda', 1800),
  heroSupport: unsplash('1758448656987-cfae6bf225e4', 1800),
  centreTower: unsplash('1508385082359-f38ae991e8f2', 1000),
  centreBizhq: unsplash('1758448721149-aa0ce8e1b2c9', 1000),
  centreGlobal: unsplash('1497366754035-f200968a6e72', 1000),
  hotDesk: unsplash('1604328727766-a151d1045ab4', 1000),
  hotDesk2: unsplash('1527192491265-7e15c55b1ed2', 1000),
  office4: unsplash('1764410481612-7544525b2991', 1000),
  office2: unsplash('1778731525532-d2ab833c8463', 1000),
  meeting6: unsplash('1706074740295-d7a79c079562', 1000),
  meeting4: unsplash('1606836576983-8b458e75221d', 1000),
  boardroom: unsplash('1706074793638-da28b90ea8ae', 1000),
  boardroomView: unsplash('1779700210487-a01758a3c55a', 1000),
  virtual: unsplash('1758448511255-ac2a24a135d7', 1000),
  virtualPremium: unsplash('1774953037913-af0cf688491a', 1000),
  executive: unsplash('1793993438341-0b18d5d522e0', 1000),
  lounge: unsplash('1759301495186-d3787210df5b', 1000),
  csFormation: unsplash('1758519288905-38b7b00c1023', 900),
  csVisa: unsplash('1581553673739-c4906b5d0de8', 900),
  csAttestation: unsplash('1763729805496-b5dbf7f00c79', 900),
};
window.IMG = IMG;

// If a remote photo fails (offline, blocked), fall back to a bundled local image.
document.addEventListener('error', e => {
  const el = e.target;
  if (el.tagName === 'IMG' && !el.dataset.fellBack) { el.dataset.fellBack = '1'; el.src = 'assets/img/photo-fallback.jpg'; }
}, true);


/* ==========================================================================
   MOTION — Alpine directives
   x-reveal[:left|right]="delayMs"  scroll-triggered entrance
   x-tilt                                     3D tilt + pointer spotlight (fine pointers only)
   x-parallax="0.12"                          scroll parallax for hero photography
   x-count[.aed]="number"                     count-up when visible
   x-burst                                    gold particle burst on mount
   All of them respect prefers-reduced-motion.
   ========================================================================== */
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Parallax registry driven by one rAF-throttled scroll listener
const parallaxEls = new Set();
let parallaxTick = false;
function runParallax() {
  parallaxTick = false;
  const vh = window.innerHeight;
  parallaxEls.forEach(({ el, speed }) => {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    const offset = (r.top + r.height / 2 - vh / 2) * -speed;
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
}
window.addEventListener('scroll', () => { if (!parallaxTick && parallaxEls.size) { parallaxTick = true; requestAnimationFrame(runParallax); } }, { passive: true });

document.addEventListener('alpine:init', () => {
  const revealIO = new IntersectionObserver(entries => {
    // Elements entering together are staggered in DOM order, so grids cascade naturally.
    entries.filter(e => e.isIntersecting).forEach((e, idx) => {
      const el = e.target;
      const delay = Math.min((Number(el.dataset.revealDelay) || 0) + idx * 75, 900);
      el.style.setProperty('--reveal-delay', delay + 'ms');
      el.classList.add('is-revealed');
      revealIO.unobserve(el);
      // Hand control back to the element's own hover transitions once revealed
      setTimeout(() => el.classList.remove('reveal', 'reveal-left', 'reveal-right', 'is-revealed'), 1200 + delay);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  Alpine.directive('reveal', (el, { value, expression }, { evaluate, cleanup }) => {
    if (REDUCED) return;
    el.dataset.revealDelay = expression ? Number(evaluate(expression)) || 0 : 0;
    el.classList.add('reveal');
    if (value) el.classList.add('reveal-' + value);
    revealIO.observe(el);
    cleanup(() => revealIO.unobserve(el));
  });

  Alpine.directive('tilt', (el, { expression }, { evaluate, cleanup }) => {
    if (REDUCED || !FINE_POINTER) return;
    const max = expression ? Number(evaluate(expression)) : 5;
    el.classList.add('tilt');
    let raf = null;
    const move = e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.classList.add('is-tilting');
        el.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg) translateY(-4px)`;
      });
    };
    const leave = () => { cancelAnimationFrame(raf); el.classList.remove('is-tilting'); el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanup(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
  });

  Alpine.directive('parallax', (el, { expression }, { evaluate, cleanup }) => {
    if (REDUCED) return;
    const entry = { el, speed: expression ? Number(evaluate(expression)) : 0.12 };
    parallaxEls.add(entry);
    requestAnimationFrame(runParallax);
    cleanup(() => parallaxEls.delete(entry));
  });

  Alpine.directive('count', (el, { modifiers, expression }, { evaluateLater, effect, cleanup }) => {
    const getValue = evaluateLater(expression);
    const fmt = v => (modifiers.includes('aed') ? aed(v) : Math.round(v).toLocaleString('en-US'));
    let shown = 0, seen = REDUCED, target = 0, raf = null;
    const animate = () => {
      if (REDUCED) { shown = target; el.textContent = fmt(target); return; }
      const from = shown, start = performance.now(), dur = 1400;
      cancelAnimationFrame(raf);
      const step = now => {
        const t = Math.min(1, (now - start) / dur);
        shown = from + (target - from) * easeOutExpo(t);
        el.textContent = t < 1 ? fmt(modifiers.includes('aed') ? Math.round(shown) : shown) : fmt(target);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    el.textContent = fmt(0);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen = true; io.disconnect(); animate(); } }, { threshold: 0.4 });
    io.observe(el);
    effect(() => getValue(v => { target = Number(v) || 0; if (seen) animate(); else if (REDUCED) el.textContent = fmt(target); }));
    cleanup(() => { io.disconnect(); cancelAnimationFrame(raf); });
  });

  Alpine.directive('burst', el => {
    if (REDUCED) return;
    const colors = ['#f3da95', '#dcbc7a', '#c9a257', '#b8862f', '#ffffff'];
    for (let i = 0; i < 34; i++) {
      const p = document.createElement('span');
      const angle = (Math.PI * 2 * i) / 34 + Math.random() * 0.4;
      const dist = 90 + Math.random() * 120;
      p.className = 'burst-piece';
      p.style.background = colors[i % colors.length];
      p.style.width = p.style.height = `${4 + Math.random() * 6}px`;
      if (i % 3 === 0) p.style.borderRadius = '999px';
      p.style.setProperty('--x', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--y', `${Math.sin(angle) * dist}px`);
      p.style.setProperty('--r', `${Math.random() * 540 - 270}deg`);
      p.style.setProperty('--delay', `${250 + Math.random() * 200}ms`);
      el.appendChild(p);
    }
  });
});

// Ripple feedback on every button
document.addEventListener('pointerdown', e => {
  const btn = e.target.closest('.btn');
  if (!btn || btn.disabled || REDUCED) return;
  const r = btn.getBoundingClientRect();
  const size = Math.max(r.width, r.height) * 2.2;
  const span = document.createElement('span');
  span.className = 'ripple';
  span.style.width = span.style.height = `${size}px`;
  span.style.left = `${e.clientX - r.left - size / 2}px`;
  span.style.top = `${e.clientY - r.top - size / 2}px`;
  btn.appendChild(span);
  setTimeout(() => span.remove(), 700);
});

// Soft fade-in for photography once loaded
document.addEventListener('load', e => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
function markLoadedImages() { document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth) i.classList.add('is-loaded'); }); }

/* ---------- Formatting ---------- */
function aed(n) {
  const v = Number(n) || 0;
  const hasFils = Math.round(v * 100) % 100 !== 0;
  return 'AED ' + v.toLocaleString('en-US', { minimumFractionDigits: hasFils ? 2 : 0, maximumFractionDigits: 2 });
}
function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function todayISO(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

/* ---------- Demo data (replace with API) ---------- */
/* ---------- 360° virtual tours ----------
   Equirectangular panoramas (2:1). Placeholders are CC0 interiors from Poly Haven
   (https://polyhaven.com/license) until RAG's own 360° photos are shot.
   To use real tours: drop 2:1 panoramas in assets/img/360/ and change `img` (and the small `thumb`) below.
   each `links` entry places a gold hotspot (yaw/pitch in degrees) that walks to another scene. */
const pano = id => `https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/${id}.jpg`;
const panoThumb = id => `https://cdn.polyhaven.com/asset_img/primary/${id}.png?width=360&format=webp`;
const TOURS = {
  tower: [
    { id: 'tower-lobby', title: 'Reception Lobby', img: pano('st_fagans_interior'), thumb: panoThumb('st_fagans_interior'), yaw: 20, links: [{ to: 'tower-cafe', yaw: 38, pitch: -14 }] },
    { id: 'tower-cafe', title: 'Café Lounge', img: pano('comfy_cafe'), thumb: panoThumb('comfy_cafe'), yaw: 0, links: [{ to: 'tower-lobby', yaw: -30, pitch: -14 }] },
  ],
  bizhq: [
    { id: 'bizhq-lounge', title: 'Members’ Lounge', img: pano('wooden_lounge'), thumb: panoThumb('wooden_lounge'), yaw: 0, links: [{ to: 'bizhq-meeting', yaw: 28, pitch: -14 }] },
    { id: 'bizhq-meeting', title: 'Meeting Suite', img: pano('cayley_interior'), thumb: panoThumb('cayley_interior'), yaw: -60, links: [{ to: 'bizhq-lounge', yaw: -82, pitch: -20 }] },
  ],
  global: [
    { id: 'global-reception', title: 'Reception', img: pano('cinema_lobby'), thumb: panoThumb('cinema_lobby'), yaw: 0, links: [{ to: 'global-hall', yaw: 3, pitch: -9 }] },
    { id: 'global-hall', title: 'Event Hall', img: pano('music_hall_02'), thumb: panoThumb('music_hall_02'), yaw: 0, links: [{ to: 'global-reception', yaw: -110, pitch: -9 }] },
  ],
};
const PANNELLUM = 'https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum';
let pannellumReady = null;
function loadPannellum() {
  if (window.pannellum) return Promise.resolve();
  if (pannellumReady) return pannellumReady;
  pannellumReady = new Promise((resolve, reject) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = PANNELLUM + '.css'; document.head.appendChild(css);
    const js = document.createElement('script'); js.src = PANNELLUM + '.js'; js.onload = resolve;
    js.onerror = () => { pannellumReady = null; reject(new Error('viewer')); };
    document.head.appendChild(js);
  });
  return pannellumReady;
}
let tourViewer = null;

const CONCIERGE_PHONE = '+971586046586';
const CENTRES = [
  { id: 'tower', name: 'RAG Tower', area: 'Al Barsha, Dubai', img: IMG.centreTower, spaces: 32, rating: 4.8, tag: 'Flagship' },
  { id: 'bizhq', name: 'RAG BIZ HQ', area: 'Sheikh Zayed Road, Dubai', img: IMG.centreBizhq, spaces: 24, rating: 4.9, tag: 'Business Centre' },
  { id: 'global', name: 'RAG Global', area: 'Al Qusais, Dubai', img: IMG.centreGlobal, spaces: 18, rating: 4.7, tag: 'Business Hub' },
];

const SPACE_TYPES = [
  { id: 'all', label: 'All Types' },
  { id: 'daypass', label: 'Day Pass', icon: 'ticket' },
  { id: 'meeting', label: 'Meeting Room', icon: 'users' },
  { id: 'office', label: 'Private Office', icon: 'building' },
  { id: 'virtual', label: 'Virtual Office', icon: 'globe' },
];

const AMENITIES = {
  wifi: { label: 'High Speed Wi-Fi', icon: 'wifi' },
  coffee: { label: 'Coffee & Tea', icon: 'coffee' },
  print: { label: 'Printing', icon: 'printer' },
  chairs: { label: 'Ergonomic Chairs', icon: 'chair' },
  meeting: { label: 'Meeting Room Access', icon: 'users' },
  access: { label: '24/7 Access', icon: 'key' },
  reception: { label: 'Reception Service', icon: 'sparkles' },
  screen: { label: '75" Display & VC', icon: 'monitor' },
  mail: { label: 'Mail Handling', icon: 'mail' },
  address: { label: 'Business Address', icon: 'pin' },
};

const SPACES = [
  { id: 'hot-desk-tower', title: 'Hot Desk – Day Pass', type: 'daypass', centre: 'tower', price: 75, unit: 'Day', pax: 1, rating: 4.7, reviews: 38, img: IMG.hotDesk, gallery: [IMG.lounge, IMG.hotDesk2], amenities: ['wifi', 'coffee', 'print', 'chairs'], about: 'Drop in and work from a premium open-plan lounge with natural light, barista coffee and fast fibre internet.' },
  { id: 'private-office-4', title: 'Private Office – 4 Pax', type: 'office', centre: 'tower', price: 650, unit: 'Day', pax: 4, rating: 4.8, reviews: 12, img: IMG.office4, gallery: [IMG.executive, IMG.meeting6], amenities: ['wifi', 'chairs', 'meeting', 'coffee', 'access', 'reception'], about: 'A modern private office for 4 people with natural light, ergonomic furniture and access to all shared amenities.' },
  { id: 'meeting-6', title: 'Meeting Room – 6 Pax', type: 'meeting', centre: 'tower', price: 120, unit: 'Hour', pax: 6, rating: 4.9, reviews: 54, img: IMG.meeting6, gallery: [IMG.boardroom, IMG.lounge], amenities: ['wifi', 'coffee', 'screen', 'print'], about: 'A bright meeting room with a 75" display, video conferencing and whiteboard — ideal for client meetings and team huddles.' },
  { id: 'virtual-1y', title: 'Virtual Office – 1 Year', type: 'virtual', centre: 'tower', price: 1999, unit: 'Year', pax: 0, rating: 4.8, reviews: 91, img: IMG.virtual, gallery: [IMG.centreBizhq, IMG.executive], amenities: ['address', 'mail', 'reception', 'meeting'], about: 'A prestigious Al Barsha business address with mail handling, reception services and discounted meeting rooms.' },
  { id: 'boardroom-12', title: 'Boardroom – 12 Pax', type: 'meeting', centre: 'bizhq', price: 280, unit: 'Hour', pax: 12, rating: 4.9, reviews: 27, img: IMG.boardroom, gallery: [IMG.boardroomView, IMG.lounge], amenities: ['wifi', 'coffee', 'screen', 'reception'], about: 'Executive boardroom on Sheikh Zayed Road with skyline views, catering on request and full AV.' },
  { id: 'private-office-2', title: 'Private Office – 2 Pax', type: 'office', centre: 'bizhq', price: 380, unit: 'Day', pax: 2, rating: 4.8, reviews: 19, img: IMG.office2, gallery: [IMG.executive, IMG.lounge], amenities: ['wifi', 'chairs', 'access', 'coffee'], about: 'A quiet, fully furnished two-person office — move in with your laptop and start working.' },
  { id: 'virtual-premium', title: 'Virtual Office – Premium', type: 'virtual', centre: 'bizhq', price: 3499, unit: 'Year', pax: 0, rating: 4.9, reviews: 44, img: IMG.virtualPremium, gallery: [IMG.centreBizhq, IMG.executive], amenities: ['address', 'mail', 'reception', 'meeting', 'print'], about: 'Sheikh Zayed Road address with a dedicated phone line, call answering and 10 meeting-room hours a month.' },
  { id: 'hot-desk-global', title: 'Hot Desk – Day Pass', type: 'daypass', centre: 'global', price: 60, unit: 'Day', pax: 1, rating: 4.6, reviews: 22, img: IMG.hotDesk2, gallery: [IMG.lounge, IMG.hotDesk], amenities: ['wifi', 'coffee', 'print'], about: 'Flexible hot desk at our Al Qusais business hub, close to the metro and Dubai Airport.' },
  { id: 'meeting-4-global', title: 'Meeting Room – 4 Pax', type: 'meeting', centre: 'global', price: 90, unit: 'Hour', pax: 4, rating: 4.7, reviews: 16, img: IMG.meeting4, gallery: [IMG.meeting6, IMG.lounge], amenities: ['wifi', 'coffee', 'screen'], about: 'Compact meeting room for interviews, calls and small client meetings.' },
];

const PACKAGES = [
  { id: 'daypass', title: 'Day Pass', sub: 'Flexible workspace for a day', price: 75, features: ['Hot desk 9 AM – 6 PM', 'Wi-Fi, coffee & tea', 'Printing on request'] },
  { id: 'daypass-vo', title: 'Day Pass + 1 Year Virtual Office', sub: 'Work anywhere with a professional address', price: 1999, popular: true, features: ['Prestigious business address', 'Mail & courier handling', 'Day pass included'] },
  { id: 'daypass-meeting', title: 'Day Pass + Meeting Room (5 Hours)', sub: 'Perfect for team meetings', price: 499, features: ['Hot desk for the day', '5 meeting-room hours', 'AV & video conferencing'] },
  { id: 'custom', title: 'Custom Package', sub: 'Build your own package', price: null, features: ['Pick your add-ons', 'Flexible dates & hours', 'Tailored to your team'] },
];

const ADDONS = [
  { id: 'meeting', name: 'Meeting Room', unit: 'Per Hour', price: 120, icon: 'users' },
  { id: 'print', name: 'Printing Credits', unit: 'Per 50 pages', price: 25, icon: 'printer' },
  { id: 'locker', name: 'Locker', unit: 'Per Day', price: 20, icon: 'lock' },
  { id: 'monitor', name: 'Extra Monitor', unit: 'Per Day', price: 30, icon: 'monitor' },
];

const TIME_SLOTS = ['08:00 AM - 05:00 PM', '09:00 AM - 06:00 PM', '10:00 AM - 06:00 PM', '10:00 AM - 12:00 PM', '02:00 PM - 04:00 PM', 'Full Day (24h access)'];

const ACTIVITY_CATS = ['All', 'Trading', 'Consultancy', 'IT & Tech', 'Services'];
const ACTIVITIES = [
  { id: 'gen-trading', name: 'General Trading', desc: 'Import, export and trading of general goods', cat: 'Trading' },
  { id: 'food-trading', name: 'Foodstuff Trading', desc: 'Trading of packaged food and beverages', cat: 'Trading' },
  { id: 'elec-trading', name: 'Electronics Trading', desc: 'Mobile phones, accessories and devices', cat: 'Trading' },
  { id: 'build-trading', name: 'Building Materials Trading', desc: 'Cement, tiles, sanitary ware', cat: 'Trading' },
  { id: 'garment-trading', name: 'Garments Trading', desc: 'Ready-made clothes and textiles', cat: 'Trading' },
  { id: 'perfume-trading', name: 'Perfumes & Cosmetics Trading', desc: 'Fragrances and personal care', cat: 'Trading' },
  { id: 'mgmt-consult', name: 'Management Consultancy', desc: 'Business strategy and advisory services', cat: 'Consultancy' },
  { id: 'mkt-consult', name: 'Marketing Consultancy', desc: 'Brand, digital and market research', cat: 'Consultancy' },
  { id: 'hr-consult', name: 'HR Consultancy', desc: 'Recruitment and HR advisory', cat: 'Consultancy' },
  { id: 'software', name: 'Software Development', desc: 'Custom software, apps and SaaS', cat: 'IT & Tech' },
  { id: 'it-services', name: 'IT Services & Support', desc: 'Networks, infrastructure and support', cat: 'IT & Tech' },
  { id: 'ecommerce', name: 'E-Commerce', desc: 'Online retail through websites and platforms', cat: 'IT & Tech' },
  { id: 'events', name: 'Event Management', desc: 'Corporate events and exhibitions', cat: 'Services' },
  { id: 'real-estate', name: 'Real Estate Brokerage', desc: 'Buying, selling and leasing property', cat: 'Services' },
];

const FREE_ZONES = ['Not sure — advise me', 'DMCC', 'Dubai South', 'IFZA', 'Meydan Free Zone', 'RAKEZ', 'SHAMS', 'Ajman Free Zone', 'Dubai Silicon Oasis'];
const VISA_TYPES = [
  { id: 'investor', name: 'Investor / Partner Visa', icon: 'briefcase' },
  { id: 'employment', name: 'Employment Visa', icon: 'idcard' },
  { id: 'family', name: 'Family Visa', icon: 'users' },
  { id: 'golden', name: 'Golden Visa', icon: 'star' },
  { id: 'renewal', name: 'Visa Renewal', icon: 'calendar' },
  { id: 'cancellation', name: 'Visa Cancellation', icon: 'x' },
];
const ATTEST_TYPES = [
  { id: 'educational', name: 'Educational', desc: 'Degree, diploma, transcripts', docs: ["Bachelor's degree", "Master's degree", 'Diploma', 'Transcripts', 'School certificate'] },
  { id: 'commercial', name: 'Commercial', desc: 'Licence, MOA, invoices, POA', docs: ['Trade licence', 'MOA / AOA', 'Commercial invoice', 'Power of attorney', 'Certificate of origin'] },
  { id: 'personal', name: 'Personal', desc: 'Marriage, birth, police clearance', docs: ['Marriage certificate', 'Birth certificate', 'Police clearance', 'Medical report', 'Experience letter'] },
];
const COUNTRIES = ['India', 'United Kingdom', 'United States', 'Pakistan', 'Philippines', 'Egypt', 'Qatar', 'Singapore', 'Saudi Arabia', 'Other'];
const NATIONALITIES = ['Indian', 'British', 'American', 'Pakistani', 'Filipino', 'Egyptian', 'Emirati', 'Other'];

const DOC_SUGGESTIONS = {
  formation: ['Passport copy (each shareholder)', 'Passport-size photo', 'Emirates ID / UAE visa (if any)', 'Proposed trade names (up to 3)', 'No Objection Letter (if employed in UAE)'],
  visa: ['Passport copy (each applicant)', 'Passport-size photo', 'Current visa / entry stamp', 'Company trade licence (if existing)', 'Attested degree (employment visa)'],
  attestation: ['Scan of original document (front & back)', 'Passport copy', 'Emirates ID (if any)'],
};

const CS_FLOWS = {
  formation: { title: 'Company Formation', steps: ['Jurisdiction', 'Business Activities', 'Upload Documents', 'Call Back'] },
  visa: { title: 'Visa Services', steps: ['Visa Details', 'Upload Documents', 'Call Back'] },
  attestation: { title: 'Attestation', steps: ['Document Details', 'Upload Documents', 'Call Back'] },
  general: { title: 'General Enquiry', steps: ['Call Back'] },
};

/* ---------- App ---------- */
function portal() {
  return {
    // ---- shell state
    route: 'dashboard', param: null, query: {},
    drawer: false, userMenu: false, notifOpen: false, toastMsg: '', toastTimer: null, scrolled: false, scrollPct: 0,
    icon, aed, fmtDate, IMG,

    // ---- reference data
    centres: CENTRES, spaceTypes: SPACE_TYPES, amenities: AMENITIES, spaces: SPACES,
    packages: PACKAGES, addons: ADDONS, timeSlots: TIME_SLOTS,
    activityCats: ACTIVITY_CATS, activities: ACTIVITIES, freeZones: FREE_ZONES,
    visaTypes: VISA_TYPES, attestTypes: ATTEST_TYPES, countries: COUNTRIES, nationalities: NATIONALITIES,
    docSuggestions: DOC_SUGGESTIONS, csFlows: CS_FLOWS,

    nav: [
      { id: 'dashboard', label: 'Dashboard', icon: 'home' },
      { id: 'workspace', label: 'Find Workspace', icon: 'building' },
      { id: 'tour/tower', label: '360° Virtual Tours', icon: 'tour' },
      { id: 'spaces?type=meeting', label: 'Meeting Rooms', icon: 'users' },
      { id: 'spaces?type=daypass', label: 'Day Pass', icon: 'ticket' },
      { id: 'spaces?type=virtual', label: 'Virtual Office', icon: 'globe' },
      { id: 'corporate', label: 'Corporate Services', icon: 'briefcase', isNew: true },
      { divider: true },
      { id: 'bookings', label: 'My Bookings', icon: 'calendar' },
      { id: 'invoices', label: 'Invoices', icon: 'invoice' },
      { id: 'profile', label: 'My Profile', icon: 'user' },
      { id: 'support', label: 'Support', icon: 'chat' },
    ],

    // ---- user & account
    user: {
      first: 'John', last: 'Doe', email: 'john.doe@example.com', phone: '+971 50 123 4567',
      nationality: 'Indian', dob: '1988-04-12',
      company: 'ABC Technologies LLC', license: '1234567', vat: '100225344900003', licenseExpiry: '2026-11-30',
      address: 'Office 1204, RAG Tower, Al Barsha', city: 'Dubai', country: 'United Arab Emirates', member: 'Gold Member', since: '2023',
    },
    wallet: 1250,
    notifications: [
      { title: 'Booking confirmed', body: 'Private Office – 4 Pax · RAG Tower', time: '2h ago', icon: 'check', unread: true },
      { title: 'Invoice available', body: 'INV-2025-001254 is ready to download', time: 'Yesterday', icon: 'invoice', unread: true },
      { title: 'Virtual office renewal', body: 'Your address renews in 30 days', time: '3 days ago', icon: 'globe', unread: false },
    ],

    // ---- transactional state (persisted locally for the demo)
    cart: [],
    bookings: [
      { id: 'RAG125410', title: 'Private Office – 4 Pax', centre: 'RAG Tower · Al Barsha', date: todayISO(3), time: '10:00 AM - 06:00 PM', status: 'upcoming', total: 682.5, img: IMG.office4 },
      { id: 'RAG125398', title: 'Meeting Room – 6 Pax', centre: 'RAG Tower · Al Barsha', date: todayISO(9), time: '02:00 PM - 04:00 PM', status: 'upcoming', total: 252, img: IMG.meeting6 },
      { id: 'RAG125201', title: 'Meeting Room – 6 Pax', centre: 'RAG Tower · Al Barsha', date: todayISO(-12), time: '02:00 PM - 04:00 PM', status: 'completed', total: 240, img: IMG.meeting6 },
      { id: 'RAG125118', title: 'Private Office – 4 Pax', centre: 'RAG Tower · Al Barsha', date: todayISO(-21), time: '09:00 AM - 06:00 PM', status: 'completed', total: 650, img: IMG.office4 },
      { id: 'RAG124977', title: 'Boardroom – 12 Pax', centre: 'RAG BIZ HQ · Sheikh Zayed Road', date: todayISO(-30), time: '11:00 AM - 01:00 PM', status: 'cancelled', total: 560, img: IMG.boardroom },
    ],
    serviceRequests: [
      { id: 'CS-10471', service: 'Visa Services', detail: 'Employment Visa · 2 applicants', date: todayISO(-6), status: 'In progress', consultant: 'Sara K.' },
    ],
    invoices: [
      { id: 'INV-2025-001254', date: todayISO(-1), amount: 2245.95, status: 'Paid', desc: 'Day Pass + 1 Year Virtual Office' },
      { id: 'INV-2025-001190', date: todayISO(-4), amount: 682.5, status: 'Unpaid', desc: 'Private Office – 4 Pax' },
      { id: 'INV-2025-001145', date: todayISO(-12), amount: 240, status: 'Paid', desc: 'Meeting Room – 6 Pax (2h)' },
      { id: 'INV-2025-001005', date: todayISO(-21), amount: 650, status: 'Paid', desc: 'Private Office – 4 Pax' },
      { id: 'INV-2025-000865', date: todayISO(-45), amount: 1999, status: 'Paid', desc: 'Virtual Office – 1 Year' },
    ],

    // ---- page-level UI state
    filters: { centre: 'tower', type: 'all', date: todayISO(1), time: TIME_SLOTS[2] },
    finder: { centre: '', type: 'all' },
    galleryIdx: 0,
    draft: { spaceId: null, packageId: 'daypass-vo', date: todayISO(1), time: TIME_SLOTS[2], addons: { meeting: 1, print: 0, locker: 1, monitor: 0 } },
    addedModal: false,
    checkoutStep: 1,
    checkout: { name: 'John Doe', email: 'john.doe@example.com', phone: '+971 50 123 4567', createAccount: true, company: 'ABC Technologies LLC', trn: '100225344900003', address: 'Office 1204, RAG Tower, Al Barsha', city: 'Dubai', country: 'United Arab Emirates', method: 'card', agree: true },
    lastOrder: null,
    bookingTab: 'upcoming',
    bookingDetail: null,
    invoiceTab: 'All',
    invoicePreview: null,
    profileTab: 'overview',
    editing: false,
    faqOpen: 0,
    ticket: { subject: '', category: 'Booking', message: '' },

    // ---- corporate services wizard
    cs: null,

    /* ================= lifecycle ================= */
    init() {
      try {
        const saved = JSON.parse(localStorage.getItem('rag.portal.v2') || '{}');
        if (saved.cart) this.cart = saved.cart;
        if (saved.bookings) this.bookings = saved.bookings;
        if (saved.invoices) this.invoices = saved.invoices;
        if (saved.serviceRequests) this.serviceRequests = saved.serviceRequests;
        if (typeof saved.wallet === 'number') this.wallet = saved.wallet;
      } catch (e) { /* ignore */ }
      const persist = () => localStorage.setItem('rag.portal.v2', JSON.stringify({ cart: this.cart, bookings: this.bookings, invoices: this.invoices, serviceRequests: this.serviceRequests, wallet: this.wallet }));
      ['cart', 'bookings', 'invoices', 'serviceRequests', 'wallet'].forEach(k => this.$watch(k, persist));

      this.parseRoute();
      window.addEventListener('hashchange', () => this.parseRoute());
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.scrolled = window.scrollY > 8;
        this.scrollPct = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('keydown', e => { if (e.key === 'Escape') { this.drawer = false; this.userMenu = false; this.notifOpen = false; this.addedModal = false; this.bookingDetail = null; this.invoicePreview = null; this.closeTour(); } });
    },

    parseRoute() {
      const raw = location.hash.replace(/^#\/?/, '') || 'dashboard';
      const [path, qs] = raw.split('?');
      const [r, p] = path.split('/');
      this.route = r || 'dashboard';
      this.param = p || null;
      this.query = Object.fromEntries(new URLSearchParams(qs || ''));
      this.drawer = false; this.userMenu = false; this.notifOpen = false;
      this.addedModal = false; this.bookingDetail = null; this.invoicePreview = null;
      if (this.route === 'tour') {           // shareable link: #/tour/tower
        const id = TOURS[this.param] ? this.param : 'tower';
        this.route = 'workspace'; this.param = null;
        this.openTour(id);
      } else this.closeTour();

      if (this.route === 'spaces') {
        if (this.query.type) this.filters.type = this.query.type;
        if (this.query.centre) this.filters.centre = this.query.centre;
      }
      if (this.route === 'space') this.galleryIdx = 0;
      if (this.route === 'packages' && this.param) this.draft.spaceId = this.param;
      if (this.route === 'checkout' && !this.cart.length) return this.go('cart');
      if (this.route === 'checkout') this.checkoutStep = 1;
      if (this.route === 'cs' && (!this.cs || this.cs.submitted || this.cs.service !== this.param)) this.startCs(this.param || 'general');
      if (this.route === 'bookings' && this.query.tab) this.bookingTab = this.query.tab;

      document.title = `${this.pageTitle} · RAG Client Portal`;
      window.scrollTo({ top: 0 });
      const bar = document.getElementById('routebar');
      if (bar && !REDUCED) { bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run'); }
      this.$nextTick(() => { markLoadedImages(); setTimeout(markLoadedImages, 300); requestAnimationFrame(runParallax); });
    },

    go(path) { location.hash = '/' + path; },
    isActive(item) {
      if (!item.id) return false;
      const [id, qs] = item.id.split('?');
      if (qs) return this.route === 'spaces' && this.filters.type === new URLSearchParams(qs).get('type');
      if (id === 'workspace') return ['workspace', 'space', 'packages', 'customize'].includes(this.route) || (this.route === 'spaces' && !['meeting', 'daypass', 'virtual'].includes(this.filters.type));
      if (id === 'corporate') return ['corporate', 'cs', 'cs-done'].includes(this.route);
      if (id === 'bookings') return ['bookings'].includes(this.route);
      return this.route === id;
    },
    // ---- 360° virtual tour
    tour: { open: false, centre: null, scene: null, loading: false, error: false, rotating: true, progress: 0 },
    tourTimer: null, tourIntroTimer: null,
    hasTour(id) { return !!TOURS[id]; },
    tourScenes() { return this.tour.centre ? TOURS[this.tour.centre] : []; },
    tourCentre() { return this.centres.find(c => c.id === this.tour.centre) || {}; },
    async openTour(centreId) {
      if (!TOURS[centreId]) return;
      this.destroyTour();
      Object.assign(this.tour, { open: true, centre: centreId, scene: TOURS[centreId][0].id, loading: true, error: false, rotating: !REDUCED, first: true, copied: false });
      document.documentElement.classList.add('overflow-hidden');
      try { await loadPannellum(); } catch (e) { this.tour.loading = false; this.tour.error = true; return; }
      await this.$nextTick();
      if (!this.tour.open) return;
      const scenes = {};
      TOURS[centreId].forEach(sc => {
        const hotSpots = (sc.links || []).map(l => {
          const target = TOURS[centreId].find(t => t.id === l.to);
          return { type: 'scene', sceneId: l.to, yaw: l.yaw, pitch: l.pitch, cssClass: 'tour-hotspot',
            createTooltipFunc: (el, label) => { el.innerHTML = '<span class="tour-hotspot-floor"><span class="tour-hotspot-ring">' + icon('chevup', 'w-6 h-6', 2.4) + '</span></span><span class="tour-hotspot-label">' + label + '</span>'; },
            createTooltipArgs: target ? target.title : '' };
        });
        scenes[sc.id] = { type: 'equirectangular', panorama: sc.img, yaw: sc.yaw, pitch: 0, hfov: 105, hotSpots };
      });
      tourViewer = window.pannellum.viewer('tour-pano', {
        default: { firstScene: this.tour.scene, sceneFadeDuration: 900, autoLoad: true, showControls: false, compass: false,
          autoRotate: REDUCED ? 0 : -2, autoRotateInactivityDelay: 4000, minHfov: 50, maxHfov: 120, crossOrigin: 'anonymous' },
        scenes,
      });
      clearInterval(this.tourTimer);
      this.tourTimer = setInterval(() => {   // mirror Pannellum's download bar into our loader
        const bar = document.querySelector('#tour-pano .pnlm-lbar-fill');
        if (bar) this.tour.progress = parseFloat(bar.style.width) || 0;
      }, 200);
      tourViewer.on('load', () => { this.tour.loading = false; this.tour.progress = 0; this.tourIntro(); });
      tourViewer.on('scenechange', id => { this.tour.scene = id; this.tour.loading = true; this.tour.progress = 0; });
      tourViewer.on('error', () => { this.tour.loading = false; this.tour.error = true; });
      tourViewer.on('mousedown', () => { this.tour.rotating = false; });
      tourViewer.on('touchstart', () => { this.tour.rotating = false; });
    },
    // Entrance animation: the first room "rises" from the floor with a sweep (like a drone
    // landing); later rooms do a short step-in zoom. Skipped for reduced motion.
    tourIntro() {
      if (!tourViewer || REDUCED) return;
      const sc = TOURS[this.tour.centre].find(t => t.id === this.tour.scene);
      tourViewer.stopAutoRotate();
      const delay = this.tour.first ? 2900 : 1300;
      if (this.tour.first) {
        this.tour.first = false;
        tourViewer.setPitch(-90, false); tourViewer.setYaw(sc.yaw - 120, false); tourViewer.setHfov(120, false);
        tourViewer.lookAt(0, sc.yaw, 105, 2800);
      } else {
        tourViewer.setHfov(80, false);
        tourViewer.setHfov(105, 1200);
      }
      clearTimeout(this.tourIntroTimer);
      this.tourIntroTimer = setTimeout(() => { if (tourViewer && this.tour.rotating) tourViewer.startAutoRotate(-2); }, delay);
    },
    tourIndex() { return this.tourScenes().findIndex(s => s.id === this.tour.scene); },
    tourStep(d) {
      const list = this.tourScenes(); if (!list.length) return;
      this.tourGo(list[(this.tourIndex() + d + list.length) % list.length].id);
    },
    tourLink() { return location.origin + location.pathname + '#/tour/' + this.tour.centre; },
    async tourShare() {
      const url = this.tourLink(), title = this.tourCentre().name + ' · 360° Virtual Tour';
      try {
        if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title, url }); return; }
        await navigator.clipboard.writeText(url);
      } catch (e) { return; }
      this.tour.copied = true; setTimeout(() => (this.tour.copied = false), 2200);
    },
    tourCall() { return 'tel:' + CONCIERGE_PHONE; },
    tourDirections() { const c = this.tourCentre(); return 'https://maps.google.com/?q=' + encodeURIComponent(c.name + ' ' + c.area); },
    tourGo(sceneId) { if (tourViewer && sceneId !== this.tour.scene) tourViewer.loadScene(sceneId); },
    tourZoom(d) { if (tourViewer) tourViewer.setHfov(tourViewer.getHfov() + d, 400); },
    tourToggleRotate() {
      if (!tourViewer) return;
      this.tour.rotating = !this.tour.rotating;
      this.tour.rotating ? tourViewer.startAutoRotate(-2) : tourViewer.stopAutoRotate();
    },
    tourFullscreen() {
      const el = document.getElementById('tour-shell');
      if (document.fullscreenElement) document.exitFullscreen(); else el?.requestFullscreen?.();
    },
    destroyTour() { clearInterval(this.tourTimer); clearTimeout(this.tourIntroTimer); if (tourViewer) { tourViewer.destroy(); tourViewer = null; } },
    closeTour() {
      if (!this.tour.open) return;
      if (document.fullscreenElement) document.exitFullscreen();
      this.tour.open = false;
      document.documentElement.classList.remove('overflow-hidden');
      if (location.hash.startsWith('#/tour/')) history.replaceState(null, '', '#/workspace');
      setTimeout(() => { if (!this.tour.open) this.destroyTour(); }, 350);
    },

    toast(msg) {
      this.toastMsg = msg; clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => (this.toastMsg = ''), 2800);
    },
    logout() { localStorage.removeItem('rag.portal.v2'); window.location.href = 'index.html'; },

    /* ================= computed ================= */
    get pageTitle() {
      const map = {
        dashboard: 'Dashboard', workspace: 'Find Workspace', spaces: 'Available Spaces', space: 'Space Details', packages: 'Select a Package',
        customize: 'Customize Package', cart: 'Your Cart', checkout: 'Checkout', confirmed: 'Booking Confirmed', bookings: 'My Bookings',
        invoices: 'Invoices', profile: 'My Profile', support: 'Support', corporate: 'Corporate Services', cs: 'Corporate Services', 'cs-done': 'Request Submitted',
      };
      return map[this.route] || 'Dashboard';
    },
    get breadcrumbs() {
      const c = [{ label: 'Home', to: 'dashboard' }];
      if (['spaces', 'space', 'packages', 'customize'].includes(this.route)) c.push({ label: 'Find Workspace', to: 'workspace' });
      if (['space', 'packages', 'customize'].includes(this.route) && this.currentSpace) c.push({ label: this.currentSpace.title, to: 'space/' + this.currentSpace.id });
      if (['checkout'].includes(this.route)) c.push({ label: 'Cart', to: 'cart' });
      if (['cs', 'cs-done'].includes(this.route)) c.push({ label: 'Corporate Services', to: 'corporate' });
      c.push({ label: this.route === 'cs' && this.cs ? this.csFlows[this.cs.service].title : this.pageTitle });
      return c;
    },
    get greeting() {
      const h = new Date().getHours();
      return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    },
    get unreadCount() { return this.notifications.filter(n => n.unread).length; },
    get cartCount() { return this.cart.length; },
    centre(id) { return this.centres.find(c => c.id === id) || this.centres[0]; },
    centreLabel(id) { const c = this.centre(id); return `${c.name} · ${c.area.split(',')[0]}`; },
    space(id) { return this.spaces.find(s => s.id === id); },
    get currentSpace() { return this.space(this.route === 'space' ? this.param : this.draft.spaceId) || this.spaces[1]; },
    get filteredSpaces() {
      return this.spaces.filter(s => (this.filters.centre === 'all' || s.centre === this.filters.centre) && (this.filters.type === 'all' || s.type === this.filters.type));
    },
    typeLabel(id) { return (this.spaceTypes.find(t => t.id === id) || {}).label; },
    get upcoming() { return this.bookings.filter(b => b.status === 'upcoming').sort((a, b) => a.date.localeCompare(b.date)); },
    get nextBooking() { return this.upcoming[0]; },
    get visibleBookings() { return this.bookings.filter(b => b.status === this.bookingTab); },
    get visibleInvoices() { return this.invoiceTab === 'All' ? this.invoices : this.invoices.filter(i => i.status === this.invoiceTab); },
    get unpaidTotal() { return this.invoices.filter(i => i.status === 'Unpaid').reduce((s, i) => s + i.amount, 0); },
    get gallery() {
      const s = this.currentSpace;
      return [s.img, ...(s.gallery || []), this.centre(s.centre).img].filter((v, i, a) => a.indexOf(v) === i);
    },

    // ---- package / draft pricing
    get draftPackage() { return this.packages.find(p => p.id === this.draft.packageId) || this.packages[0]; },
    get draftBase() { return this.draft.packageId === 'custom' ? this.currentSpace.price : this.draftPackage.price; },
    get draftTitle() { return this.draft.packageId === 'custom' ? `${this.currentSpace.title} (Custom)` : this.draftPackage.title; },
    get draftAddons() {
      return this.addons.filter(a => this.draft.addons[a.id] > 0).map(a => ({ name: a.name, unit: a.unit, qty: this.draft.addons[a.id], price: a.price }));
    },
    get draftTotal() { return this.draftBase + this.draftAddons.reduce((s, a) => s + a.qty * a.price, 0); },
    bump(id, d) { this.draft.addons[id] = Math.max(0, Math.min(20, (this.draft.addons[id] || 0) + d)); },

    // ---- cart totals
    itemTotal(it) { return it.price + it.addons.reduce((s, a) => s + a.qty * a.price, 0); },
    get subtotal() { return this.cart.reduce((s, it) => s + this.itemTotal(it), 0); },
    get vat() { return Math.round(this.subtotal * 0.05 * 100) / 100; },
    get total() { return Math.round((this.subtotal + this.vat) * 100) / 100; },

    /* ================= actions ================= */
    bookSpace(id) { this.draft.spaceId = id; const s = this.space(id); this.draft.packageId = s.type === 'virtual' ? 'daypass-vo' : s.type === 'meeting' ? 'daypass-meeting' : 'daypass'; this.go('packages/' + id); },
    // One-tap add from a space card or the details page: base price, no add-ons.
    quickAdd(id, ev) {
      const s = this.space(id);
      if (!s) return;
      const date = this.route === 'space' ? this.draft.date : this.filters.date;
      const time = this.route === 'space' ? this.draft.time : this.filters.time;
      this.cart.push({ key: Date.now(), title: s.title, spaceId: s.id, centre: this.centreLabel(s.centre), img: s.img, date, time, price: s.price, unit: s.unit, addons: [] });
      this.flyToCart(ev, s.img);
      this.toast(`${s.title} added to cart`);
    },
    inCart(id) { return this.cart.some(i => i.spaceId === id); },
    flyToCart(ev, img) {
      const target = document.getElementById('cart-icon');
      const bump = () => { if (!target) return; target.classList.remove('cart-bump'); void target.offsetWidth; target.classList.add('cart-bump'); };
      const from = ev?.currentTarget?.getBoundingClientRect?.();
      if (REDUCED || !target || !from || typeof document.body.animate !== 'function') return bump();
      const to = target.getBoundingClientRect();
      const dot = document.createElement('div');
      dot.className = 'fly-dot';
      dot.style.backgroundImage = `url("${img}")`;
      dot.style.left = `${from.left + from.width / 2 - 28}px`;
      dot.style.top = `${from.top + from.height / 2 - 28}px`;
      document.body.appendChild(dot);
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      dot.animate([
        { transform: 'translate(0,0) scale(.4)', opacity: 0 },
        { transform: `translate(${dx * 0.35}px, ${dy * 0.35 - 90}px) scale(1.05)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: .6 },
      ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { dot.remove(); bump(); };
    },
    addToCart() {
      const s = this.currentSpace;
      this.cart.push({
        key: Date.now(), title: this.draftTitle, spaceId: s.id, centre: this.centreLabel(s.centre), img: s.img,
        date: this.draft.date, time: this.draft.time, price: this.draftBase, addons: this.draftAddons,
      });
      this.addedModal = true;
    },
    removeFromCart(key) { this.cart = this.cart.filter(i => i.key !== key); this.toast('Item removed from cart'); },
    get lastCartItem() { return this.cart[this.cart.length - 1]; },

    nextCheckout() {
      if (this.checkoutStep === 1 && (!this.checkout.name || !this.checkout.email || !this.checkout.phone)) return this.toast('Please complete your details');
      if (this.checkoutStep < 3) { this.checkoutStep++; window.scrollTo({ top: 0, behavior: 'smooth' }); }
    },
    pay() {
      if (this.checkout.method === 'wallet' && this.wallet < this.total) return this.toast('Insufficient wallet balance');
      const id = 'RAG' + Math.floor(125500 + Math.random() * 400);
      const first = this.cart[0];
      const order = { id, title: this.cart.map(i => i.title).join(', '), centre: first.centre, date: first.date, time: first.time, total: this.total, method: this.checkout.method, items: this.cart.length };
      this.cart.forEach((it, i) => this.bookings.unshift({ id: i ? `${id}-${i}` : id, title: it.title, centre: it.centre, date: it.date, time: it.time, status: 'upcoming', total: this.itemTotal(it) * 1.05, img: it.img }));
      this.invoices.unshift({ id: 'INV-2025-00' + Math.floor(1300 + Math.random() * 600), date: todayISO(), amount: this.total, status: this.checkout.method === 'bank' ? 'Unpaid' : 'Paid', desc: order.title });
      if (this.checkout.method === 'wallet') this.wallet = Math.round((this.wallet - this.total) * 100) / 100;
      this.notifications.unshift({ title: 'Booking confirmed', body: order.title, time: 'Just now', icon: 'check', unread: true });
      this.lastOrder = order;
      this.cart = [];
      this.go('confirmed');
    },
    cancelBooking(b) { b.status = 'cancelled'; this.bookingDetail = null; this.toast('Booking cancelled'); },
    payInvoice(inv) { inv.status = 'Paid'; this.toast(`${inv.id} marked as paid`); },
    submitTicket() {
      if (!this.ticket.subject || !this.ticket.message) return this.toast('Please add a subject and message');
      this.ticket = { subject: '', category: 'Booking', message: '' };
      this.toast('Ticket raised — our team will reply within 4 working hours');
    },

    /* ---- corporate services wizard ---- */
    startCs(service) {
      this.cs = {
        service, step: 0,
        jurisdiction: 'Mainland', freeZone: FREE_ZONES[0], shareholders: '2',
        activityCat: 'All', activityQuery: '', selected: ['gen-trading', 'elec-trading', 'perfume-trading'], otherActivity: '',
        visaType: 'employment', applicants: '2', nationality: '', inUae: 'Yes', licence: '',
        attestType: 'educational', document: "Bachelor's degree", issuingCountry: 'India', docCount: '1', stages: { home: true, embassy: true, mofa: true, translation: false },
        uploads: service === 'formation' ? { 0: 'passport_john_doe.pdf', 1: 'photo_john_doe.jpg' } : {},
        name: 'John Doe', phone: '+971 50 123 4567', email: 'john.doe@example.com', when: 'Morning', channel: 'Phone call', notes: '',
      };
    },
    get csFlow() { return this.cs ? this.csFlows[this.cs.service] : this.csFlows.general; },
    get csStepName() { return this.cs ? this.csFlow.steps[this.cs.step] : ''; },
    get filteredActivities() {
      const q = (this.cs?.activityQuery || '').toLowerCase();
      return this.activities.filter(a => (this.cs.activityCat === 'All' || a.cat === this.cs.activityCat) && (!q || (a.name + a.desc).toLowerCase().includes(q)));
    },
    toggleActivity(id) { const s = this.cs.selected; const i = s.indexOf(id); i > -1 ? s.splice(i, 1) : s.push(id); },
    activityName(id) { return (this.activities.find(a => a.id === id) || {}).name; },
    get attestDocs() { return (this.attestTypes.find(t => t.id === this.cs.attestType) || this.attestTypes[0]).docs; },
    get uploadCount() { return Object.keys(this.cs?.uploads || {}).length; },
    handleUpload(idx, ev) { const f = ev.target.files?.[0]; if (f) { this.cs.uploads[idx] = f.name; this.toast(`${f.name} uploaded`); } },
    handleDrop(ev) {
      const files = [...(ev.dataTransfer?.files || ev.target.files || [])];
      const list = this.docSuggestions[this.cs.service] || [];
      files.forEach(f => { const free = list.findIndex((_, i) => !this.cs.uploads[i]); this.cs.uploads[free > -1 ? free : 'x' + Date.now() + f.name] = f.name; });
      if (files.length) this.toast(`${files.length} file${files.length > 1 ? 's' : ''} uploaded`);
    },
    get csSummary() {
      const c = this.cs; if (!c) return [];
      const rows = [['Service', this.csFlow.title]];
      if (c.service === 'formation') {
        rows.push(['Jurisdiction', c.jurisdiction + (c.jurisdiction === 'Free Zone' && c.freeZone !== FREE_ZONES[0] ? ` · ${c.freeZone}` : '')]);
        rows.push(['Shareholders', c.shareholders]);
        rows.push(['Activities', c.selected.map(id => this.activityName(id)).concat(c.otherActivity ? [c.otherActivity] : []).join(', ') || '—']);
      }
      if (c.service === 'visa') {
        rows.push(['Visa type', (this.visaTypes.find(v => v.id === c.visaType) || {}).name]);
        rows.push(['Applicants', c.applicants]);
        if (c.nationality) rows.push(['Nationality', c.nationality]);
        rows.push(['In the UAE', c.inUae]);
      }
      if (c.service === 'attestation') {
        rows.push(['Document', `${c.document} · ${c.issuingCountry}`]);
        rows.push(['Quantity', c.docCount]);
        rows.push(['Stages', Object.entries({ home: 'Home country', embassy: 'UAE Embassy', mofa: 'UAE MOFA', translation: 'Translation' }).filter(([k]) => c.stages[k]).map(([, v]) => v).join(', ') || 'Advise me']);
      }
      if (c.service !== 'general') rows.push(['Documents', this.uploadCount ? `${this.uploadCount} uploaded` : 'To share later']);
      return rows;
    },
    csNext() {
      if (this.csStepName === 'Business Activities' && !this.cs.selected.length && !this.cs.otherActivity) return this.toast('Select at least one activity, or describe yours');
      if (this.cs.step < this.csFlow.steps.length - 1) { this.cs.step++; window.scrollTo({ top: 0, behavior: 'smooth' }); }
    },
    csBack() { if (this.cs.step > 0) { this.cs.step--; window.scrollTo({ top: 0, behavior: 'smooth' }); } else this.go('corporate'); },
    csSubmit() {
      if (!this.cs.name || !this.cs.phone) return this.toast('Please add your name and phone number');
      const id = 'CS-' + Math.floor(10480 + Math.random() * 500);
      const c = this.cs;
      const detail = c.service === 'formation' ? `${c.jurisdiction} · ${c.selected.length} activit${c.selected.length === 1 ? 'y' : 'ies'}`
        : c.service === 'visa' ? `${(this.visaTypes.find(v => v.id === c.visaType) || {}).name} · ${c.applicants} applicant${c.applicants === '1' ? '' : 's'}`
        : c.service === 'attestation' ? `${c.document} · ${c.issuingCountry}` : 'Consultation';
      this.serviceRequests.unshift({ id, service: this.csFlow.title, detail, date: todayISO(), status: 'Call back requested', consultant: 'Assigning…' });
      this.notifications.unshift({ title: 'Call back requested', body: `${this.csFlow.title} · ${id}`, time: 'Just now', icon: 'briefcase', unread: true });
      this.lastRequest = { id, service: this.csFlow.title, detail, when: `${c.when} · ${c.channel}`, phone: c.phone };
      this.cs.submitted = true;
      this.go('cs-done');
    },
    lastRequest: null,
  };
}
window.portal = portal;
