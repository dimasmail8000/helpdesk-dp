import type { Config } from 'tailwindcss'
export default { content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], darkMode:'class', theme:{extend:{colors:{brand:'#2563eb', ink:'#0f172a'}}}, plugins:[] } satisfies Config
