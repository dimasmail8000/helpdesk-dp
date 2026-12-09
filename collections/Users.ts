import type { CollectionConfig } from 'payload'
const cms=({req}:any)=>req.user?.collection==='cms-editors'
const ownerOnly=({req}:any)=>{if(cms({req}))return true;if(!req.user)return false;return {id:{equals:req.user.id}}}
export const Users:CollectionConfig={slug:'users',auth:{cookies:{sameSite:'Lax',secure:true}},admin:{useAsTitle:'name'},fields:[{name:'name',type:'text',required:true},{name:'role',type:'select',defaultValue:'user',options:['user','admin'],access:{update:({req})=>cms({req})||Boolean(req.user?.role==='admin')}},{name:'avatar',type:'relationship',relationTo:'profile-avatars'}],access:{read:ownerOnly,update:ownerOnly,create:()=>true}}
