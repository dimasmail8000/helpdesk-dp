export const categories=[['it-support','IT Support'],['mabar','Mabar'],['nongkrong','Nongkrong'],['lainnya','Bantuan lainnya']] as const
export const priorities=[['low','Rendah'],['normal','Normal'],['high','Tinggi'],['urgent','Mendesak']] as const
export const statuses=[['open','Menunggu'],['in-progress','Diproses'],['waiting-user','Menunggu user'],['resolved','Selesai'],['closed','Ditutup']] as const
export const label=(items:readonly(readonly string[])[], value:string)=>items.find(x=>x[0]===value)?.[1]||value
