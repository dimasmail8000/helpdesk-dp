import type { CollectionConfig } from 'payload'
export const CmsEditors:CollectionConfig={slug:'cms-editors',auth:true,admin:{useAsTitle:'email'},fields:[{name:'name',type:'text',required:true}],access:{read:({req})=>Boolean(req.user),create:({req})=>Boolean(req.user),update:({req})=>Boolean(req.user),delete:({req})=>Boolean(req.user)}}
